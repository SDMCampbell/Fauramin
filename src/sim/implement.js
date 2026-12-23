// Implement: pose (mounted = rigid, trailed = tractrix), fold/unfold sequencing with momentum and flex,
// lowering, reversible-plough flip, and swept-quad stroke emission.
import { clamp, smooth, wrapPi } from './util.js';

export const IMPLEMENT_TUNE = {
  strokeDist: 0.15, strokeAngle: 0.0175, // emit a stroke every 0.15 m or 1 degree
  clockAccel: 6,                          // 1/s^2: how fast the fold sequence picks up / reverses
  flexW: 13, flexZeta: 0.2, flexC: 0.2,   // wing flex spring (rad/s, damping ratio, coupling to reference accel)
  downAt: 0.985,                          // `lower` above this = in the soil
  minCutSpeed: 0.2,
};
const T = IMPLEMENT_TUNE;
const EMPTY = Object.freeze([]);

// Unfold motion profile E(t): slow break-away, gathers speed over the top (gravity takes it), still moving when
// it lands so the stop is a thunk and the flex spring overshoots.
const LUT_N = 128;
const LUT = (() => {
  const a = new Float64Array(LUT_N + 1);
  let acc = 0; const w = (t) => 0.03 + Math.pow(t, 1.25) * Math.pow(1 - t, 0.4) + 0.3 * t * t * t;
  for (let i = 1; i <= LUT_N; i++) { acc += 0.5 * (w((i - 1) / LUT_N) + w(i / LUT_N)); a[i] = acc; }
  for (let i = 0; i <= LUT_N; i++) a[i] /= acc;
  return a;
})();
export function unfoldEase(t) {
  if (t <= 0) return 0; if (t >= 1) return 1;
  const f = t * LUT_N, i = f | 0;
  return LUT[i] + (LUT[i + 1] - LUT[i]) * (f - i);
}

export class ImplementSim {
  constructor(def) {
    this.def = def;
    this.trailed = def.hitch === 'trailed';
    this.secs = def.sections.map((s, i) => ({ id: s.id, a: s.a, b: s.b, hinged: s.hinge != null, foldAngle: s.foldAngle || 0, delay: s.delay || 0, dur: s.dur || 1, parent: s.parent || null, bit: 1 << i, def: s }));
    for (const s of this.secs) s.parentSec = s.parent ? this.secs.find((p) => p.id === s.parent) : null;
    this.T = 0;
    for (const s of this.secs) if (s.hinged) this.T = Math.max(this.T, s.delay + s.dur);
    this.wings = {};
    for (const s of this.secs) this.wings[s.id] = { t: 0, angle: 0, flex: 0, flexV: 0, ref: 0, refV: 0 };
    this._segCache = new Map();
    this._strokes = [];
    this.prev = { x: 0, z: 0, yaw: 0, lower: 0, flip: 1 };
    this.passId = 0;
    this.x = 0; this.z = 0; this.yaw = 0;
    this._resetState();
  }

  _resetState() {
    this.clock = 0; this.clockV = 0;
    this.targetUnfold = this.T > 0 ? 0 : 1;
    this.unfolded = this.T === 0; this.folded = this.T > 0;
    this.lower = 0; this.lowerV = 0; this.targetLower = 0;
    this.side = 1; this.flip = 1; this._flipArmed = false; this._cutSinceFlip = false;
    this.working = false; this.load = 0; this.cutWidth = 0;
    this._cut = false; this._cutKey = -1; this._cutSegs = EMPTY; this.s = 0;
    this._lx = 0; this._lz = 0; this._lyaw = 0;
    this._flatKey = 0; this._wasDown = false;
    this._strokes.length = 0;
    for (const s of this.secs) {
      const w = this.wings[s.id];
      w.t = s.hinged ? 0 : 1; w.flex = 0; w.flexV = 0; w.ref = s.hinged ? s.foldAngle : 0; w.refV = 0; w.angle = w.ref;
    }
    this._updateFlatKey();
  }

  reset(vehicle) {
    this._resetState();
    const h = vehicle.hitch(), d = this.def.hitchToWork;
    this.yaw = vehicle.yaw;
    this.x = h.x + Math.sin(this.yaw) * d; this.z = h.z + Math.cos(this.yaw) * d;
    this._savePrev();
  }

  _savePrev() { const p = this.prev; p.x = this.x; p.z = this.z; p.yaw = this.yaw; p.lower = this.lower; p.flip = this.flip; }

  toggleFold() { if (this.T > 0) this.targetUnfold = this.targetUnfold ? 0 : 1; }
  toggleLower() { this.targetLower = this.targetLower ? 0 : 1; }
  setFold(unfolded) { if (this.T > 0) this.targetUnfold = unfolded ? 1 : 0; }
  setLower(down) { this.targetLower = down ? 1 : 0; }
  /** explicit plough turnover (only acts while lifted; otherwise it happens automatically on the next lift) */
  flipNow() { if (this.def.reversible) this._flipArmed = true; }

  _updateFlatKey() {
    let key = 0;
    for (const s of this.secs) {
      const flat = !s.hinged || (this.wings[s.id].t >= 1 && (!s.parentSec || this.wings[s.parentSec.id].t >= 1));
      if (flat) key |= s.bit;
    }
    this._flatKey = key;
  }

  /** merged lateral intervals of every section that is flat (regardless of lift state) */
  flatSegments() {
    const key = this._flatKey;
    let segs = this._segCache.get(key);
    if (!segs) {
      const list = this.secs.filter((s) => key & s.bit).map((s) => ({ a: Math.min(s.a, s.b), b: Math.max(s.a, s.b) })).sort((p, q) => p.a - q.a);
      segs = [];
      for (const it of list) {
        const last = segs[segs.length - 1];
        if (last && it.a <= last.b + 1e-6) last.b = Math.max(last.b, it.b); else segs.push({ a: it.a, b: it.b });
      }
      this._segCache.set(key, segs);
    }
    return segs;
  }
  /** merged lateral intervals currently able to cut (flat AND frame down) */
  segments() { return this.lower >= T.downAt && this.flip >= 1 ? this.flatSegments() : EMPTY; }
  strokes() { return this._strokes; }

  step(vehicle, controls, dt, events) {
    this._savePrev();
    const def = this.def;

    let doneEvent = null;
    // ---------- fold sequence clock (runs both ways; sections derive their stagger from it) ----------
    if (this.T > 0) {
      const want = this.targetUnfold * this.T;
      const canRun = this.lower <= 0.02;
      let dv = 0;
      if (canRun && want !== this.clock) dv = want > this.clock ? 1 : -1;
      if (dv !== 0 && this.clockV === 0 && events) {
        events.push({ type: 'unfold-start', x: this.x, z: this.z, dir: dv });
        // break-away jolt
        for (const s of this.secs) if (s.hinged) this.wings[s.id].flexV += dv > 0 ? -0.5 : 0.35;
      }
      const ca = T.clockAccel * dt;
      this.clockV += clamp(dv - this.clockV, -ca, ca);
      if (this.clockV !== 0) {
        this.clock += this.clockV * dt;
        if (this.clock >= this.T && this.clockV > 0) { this.clock = this.T; this.clockV = 0; doneEvent = 'unfold-done'; }
        else if (this.clock <= 0 && this.clockV < 0) { this.clock = 0; this.clockV = 0; doneEvent = 'fold-done'; }
      }
      this.unfolded = this.clock >= this.T; this.folded = this.clock <= 0;
    }
    const clockBusy = this.T > 0 && (this.clockV !== 0 || this.clock !== this.targetUnfold * this.T);

    // ---------- sections ----------
    const fw = T.flexW, fz = T.flexZeta;
    let changed = false;
    for (const s of this.secs) {
      const w = this.wings[s.id];
      if (s.hinged) {
        const t = this.clock >= this.T ? 1 : this.clock <= 0 ? 0 : clamp((this.clock - s.delay) / s.dur, 0, 1);
        const ref = s.foldAngle * (1 - unfoldEase(t));
        const rv = (ref - w.ref) / dt;
        w.flexV -= T.flexC * (rv - w.refV);
        if (t !== w.t) {
          if (t >= 1) { changed = true; if (events) events.push({ type: 'wing-down', x: this.x, z: this.z, section: s.id, speed: Math.abs(w.refV) }); }
          else if (w.t >= 1) changed = true;
        }
        w.t = t; w.ref = ref; w.refV = rv;
      }
      w.flexV += (-fw * fw * w.flex - 2 * fz * fw * w.flexV) * dt;
      w.flex += w.flexV * dt;
      if (s.hinged && w.t <= 0 && w.flex > 0.015) { w.flex = 0.015; if (w.flexV > 0) w.flexV *= -0.25; } // resting on the frame
      if (w.flex > 0.22) w.flex = 0.22; else if (w.flex < -0.22) w.flex = -0.22;
      w.angle = w.ref + w.flex;
    }
    if (changed) this._updateFlatKey();
    if (doneEvent && events) events.push({ type: doneEvent, x: this.x, z: this.z });

    // ---------- reversible plough turnover ----------
    if (def.reversible) {
      if (this._flipArmed && this.flip >= 1 && this.lower <= 0.35) {
        this._flipArmed = false; this.side = -this.side; this.flip = 0;
        if (events) events.push({ type: 'flip', x: this.x, z: this.z, side: this.side });
      }
      if (this.flip < 1) this.flip = Math.min(1, this.flip + dt / (def.flipTime || 1.5));
    }

    // ---------- lift / lower ----------
    const reversing = vehicle.v < -0.15;
    const goal = this.targetLower && !clockBusy && this.flip >= 1 ? (reversing ? 0.5 : 1) : 0;
    const maxRate = 1.2 / def.lowerTime, acc = maxRate / (0.3 * def.lowerTime);
    const dl = goal - this.lower;
    const wantV = dl > 0 ? maxRate : Math.max(-maxRate, dl * 9);
    this.lowerV += clamp(wantV - this.lowerV, -acc * dt, acc * dt);
    const wasDown = this.lower >= T.downAt;
    this.lower += this.lowerV * dt;
    if (this.lower >= goal && this.lowerV > 0) {
      const sp = this.lowerV; this.lower = goal; this.lowerV = 0;
      if (goal >= 1) {
        if (events) events.push({ type: 'lower', x: this.x, z: this.z, speed: sp });
        for (const s of this.secs) this.wings[s.id].flexV -= 0.35 * (s.hinged ? 1 : 0.3); // thunk
      }
    } else if (this.lower <= 0) { this.lower = 0; if (this.lowerV < 0) this.lowerV = 0; }
    if (wasDown && this.lower < T.downAt) {
      if (events) events.push({ type: 'lift', x: this.x, z: this.z });
      if (def.reversible && this._cutSinceFlip && !this.targetLower) { this._flipArmed = true; this._cutSinceFlip = false; }
    }

    // ---------- pose ----------
    const h = vehicle.hitch(), d = def.hitchToWork;
    if (!this.trailed) {
      this.yaw = vehicle.yaw;
      this.x = h.x + Math.sin(this.yaw) * d; this.z = h.z + Math.cos(this.yaw) * d;
    } else {
      const dx = h.x - this.x, dz = h.z - this.z, len = Math.hypot(dx, dz);
      if (len > 1e-9) {
        let yaw = this.yaw + wrapPi(Math.atan2(-dx, -dz) - this.yaw);
        const rel = wrapPi(yaw - vehicle.yaw);
        if (rel > 1.25) yaw = vehicle.yaw + 1.25 + (yaw - vehicle.yaw - rel); else if (rel < -1.25) yaw = vehicle.yaw - 1.25 + (yaw - vehicle.yaw - rel);
        this.yaw = yaw;
        this.x = h.x + Math.sin(yaw) * d; this.z = h.z + Math.cos(yaw) * d;
      }
    }

    // ---------- cutting + strokes ----------
    const segs = this.segments();
    const cutting = segs.length > 0 && vehicle.v > T.minCutSpeed;
    this._strokes.length = 0;
    if (cutting) {
      if (!this._cut || this._flatKey !== this._cutKey) {
        if (this._cut) this._flush(true, vehicle.v);
        this.passId++; this.s = 0; this._cut = true; this._cutKey = this._flatKey; this._cutSegs = segs;
        this._lx = this.x; this._lz = this.z; this._lyaw = this.yaw;
      } else this._flush(false, vehicle.v);
      this._cutSinceFlip = true;
    } else if (this._cut) { this._flush(true, vehicle.v); this._cut = false; }
    if (cutting !== this.working) {
      this.working = cutting;
      if (events) events.push({ type: cutting ? 'soil-enter' : 'soil-exit', x: this.x, z: this.z });
    }
    let cw = 0; const fs = this.flatSegments();
    for (let i = 0; i < fs.length; i++) cw += fs[i].b - fs[i].a;
    this.cutWidth = cutting ? cw : 0;
    this.load = smooth(0.55, 1, this.lower) * (cw / def.width);
  }

  _flush(force, v) {
    const dx = this.x - this._lx, dz = this.z - this._lz;
    const moved = Math.hypot(dx, dz), turned = Math.abs(this.yaw - this._lyaw);
    if (!force && moved < T.strokeDist && turned < T.strokeAngle) return;
    if (moved < 1e-5 && turned < 1e-5) return;
    const y0 = this._lyaw, y1 = this.yaw;
    const r0x = Math.cos(y0), r0z = -Math.sin(y0), r1x = Math.cos(y1), r1z = -Math.sin(y1);
    const ym = (y0 + y1) * 0.5, fx = -Math.sin(ym), fz = -Math.cos(ym);
    // forward travel of the point at lateral u is g0 + u*g1; split where it changes sign (pivot inside the bar)
    const g0 = dx * fx + dz * fz, g1 = (r1x - r0x) * fx + (r1z - r0z) * fz;
    const pivot = Math.abs(g1) > 1e-12 ? -g0 / g1 : Infinity;
    const s0 = this.s, s1 = this.s + moved;
    const segs = this._cutSegs;
    for (let i = 0; i < segs.length; i++) {
      const a = segs[i].a, b = segs[i].b;
      if (pivot > a + 0.02 && pivot < b - 0.02) {
        this._push(a, pivot, r0x, r0z, r1x, r1z, s0, s1, v, g0 + a * g1 < 0);
        this._push(pivot, b, r0x, r0z, r1x, r1z, s0, s1, v, g0 + b * g1 < 0);
      } else this._push(a, b, r0x, r0z, r1x, r1z, s0, s1, v, g0 + (a + b) * 0.5 * g1 < 0);
    }
    this.s = s1; this._lx = this.x; this._lz = this.z; this._lyaw = this.yaw;
  }

  _push(a, b, r0x, r0z, r1x, r1z, s0, s1, v, back) {
    this._strokes.push({
      l0: { x: this._lx + a * r0x, z: this._lz + a * r0z }, r0: { x: this._lx + b * r0x, z: this._lz + b * r0z },
      l1: { x: this.x + a * r1x, z: this.z + a * r1z }, r1: { x: this.x + b * r1x, z: this.z + b * r1z },
      a, b, s0, s1, passId: this.passId, side: this.side, def: this.def, v, back,
    });
  }
}
