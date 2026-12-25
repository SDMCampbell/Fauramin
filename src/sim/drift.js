// Drift aim: while the tail is out, where would she run if the brake were let go right now, and does the bar come
// down beside an earlier pass or the field's edge there? The release is the bite half of VehicleSim._slideStep with the
// wheel let go and the speed held. Pure, deterministic and allocation-free after construction.
import { VEHICLE_TUNE as VT } from './vehicle.js';
import { makeSense, senseEdges } from './edges.js';
import { clamp } from './util.js';

export const DRIFT_TUNE = {
  length: 26, step: 0.5,                          // m of track after the release, and between samples
  catchE: 2.2, catchPsi: Math.sin(17 * Math.PI / 180), // m / heading error the assist will still take on just after a slide
  goldE: 1.9, goldPsi: Math.sin(13 * Math.PI / 180),   // ...and what lights the aim line: a little inside that
  after: 2.5,                                     // s after the bite in which the wider catch holds
  trim: 0.6,
  fit: { lo: 0.32, hi: 2.4, miss: 1.0 },                     // least and most the slide is tightened to fit the till
  notch: 1.0,                                     // s she holds the new line with the brake and wheel still held, before sliding on
};
const T = DRIFT_TUNE;

export function makeAim() {
  const n = Math.ceil(T.length / T.step) + 2;
  return { n: 0, lx: new Float32Array(n), lz: new Float32Array(n), rx: new Float32Array(n), rz: new Float32Array(n), s: new Float32Array(n), good: false, side: '', x: 0, z: 0, tx: 0, tz: 1, dev: 0,
    _v: { def: null, x: 0, z: 0, yaw: 0, minRadius: () => 0 }, _i: { def: null, x: 0, z: 0, yaw: 0, trailed: false, segs: null, _cut: false, passId: 0, s: 0, flatSegments() { return this.segs; } }, _s: makeSense() };
}

export function aimRelease(o, field, v, im) {
  const V = o._v, I = o._i, h = v.def.rearAxleToHitch, d = im.def.hitchToWork, sp = Math.max(v.v, 0.5), dt = 1 / 60, segs = im.flatSegments();
  o.n = 0; o.good = false; if (!segs.length) return o;
  const a = segs[0].a, b = segs[segs.length - 1].b, lim = VT.biteLat / sp;
  let x = v.x, z = v.z, yaw = v.yaw, sl = v.slide, rate = v.slideRate, iyaw = im.yaw, s = 0, next = 0, tested = 0, best = Infinity;
  V.def = v.def; V.minRadius = () => v.minRadius(0); I.def = im.def; I.trailed = im.trailed; I.segs = segs; I._cut = im._cut; I.passId = im.passId; I.s = im.s;
  for (let k = 0; k < 900 && s < T.length; k++) {
    const hx = x + Math.sin(yaw) * h, hz = z + Math.cos(yaw) * h, ix = hx + Math.sin(iyaw) * d, iz = hz + Math.cos(iyaw) * d;
    if (s >= next && o.n < o.s.length) {
      const c = Math.cos(iyaw), q = Math.sin(iyaw), i = o.n++; o.lx[i] = ix + c * a; o.lz[i] = iz - q * a; o.rx[i] = ix + c * b; o.rz[i] = iz - q * b; o.s[i] = s; next += T.step;
      // once she runs straight: is there an edge alongside to settle on? (looked for at a few places, it may begin further on)
      if (Math.abs(sl) < 0.02 && (i & 7) === 0 && tested < 4) {
        tested++; V.x = x; V.z = z; V.yaw = yaw; I.x = ix; I.z = iz; I.yaw = iyaw; const S = senseEdges(field, V, I, T.catchE, o._s);
        for (let side = 0; side < 2; side++) { const l = (side ? S.R : S.L).line; if (!l.valid || Math.abs(l.eR) > T.goldE || Math.abs(l.sinPsi) > T.goldPsi || Math.abs(l.eR) >= best) continue; best = Math.abs(l.eR); o.good = true; o.side = side ? 'R' : 'L'; o.dev = l.eR; o.x = side ? o.rx[i] : o.lx[i]; o.z = side ? o.rz[i] : o.lz[i]; o.tx = -q; o.tz = -c; }
      }
    }
    const bite = clamp(sl / VT.biteTau, -lim, lim); rate *= Math.exp(-dt / 0.12); sl -= bite * dt; if (Math.abs(sl) < 0.004) { sl = 0; rate = 0; }
    const course = yaw - sl; yaw += rate * dt; x -= Math.sin(course) * sp * dt; z -= Math.cos(course) * sp * dt; s += sp * dt;
    if (im.trailed) { const nx = x + Math.sin(yaw) * h, nz = z + Math.cos(yaw) * h; iyaw = Math.atan2(ix - nx, iz - nz); } else iyaw = yaw;
  }
  return o;
}

// ---- fitting the slide to the till: half a turn on the brake should end one bar width over, whatever is on the back ----
/** sideways distance (m, toward the turn) covered from now until she has let go and runs along `goal`; gain scales how hard the sliding tyres pull the course round */
function drifted(v, st, goal, gain, x0, z0, rx, rz) {
  const dt = 1 / 60, sp = Math.max(v.v, 1), W = VT.slideW * (v.def.slideQuick ?? 1), want = -st * v.slideMax(), lim = VT.biteLat / sp, dir = Math.sign(-st);
  let x = v.x, z = v.z, yaw = v.yaw, sl = v.slide, rate = v.slideRate, k = 0;
  for (; k < 420 && (goal - yaw) * dir > 0; k++) {
    rate += (W * W * (want - sl) - 2 * VT.slideZeta * W * rate) * dt; const turn = gain * VT.slideLat * Math.sin(sl) / sp; sl += rate * dt; yaw += (turn + rate) * dt;
    const c = yaw - sl; x -= Math.sin(c) * sp * dt; z -= Math.cos(c) * sp * dt;
  }
  for (k = 0; k < 90 && Math.abs(sl) > 0.004; k++) { const b = clamp(sl / VT.biteTau, -lim, lim); sl -= b * dt; const c = yaw - sl; x -= Math.sin(c) * sp * dt; z -= Math.cos(c) * sp * dt; }
  return (x - x0) * rx + (z - z0) * rz;
}

/** Remembers the last straight pass and, while the brake is held in a turn off it, works out the gain that lands on the pass beside it. */
export class DriftFit {
  constructor(field) { this.field = field; this.reset(); }
  reset() { this.len = 0; this.age = 99; this.x = this.z = this.yaw = 0; this.gain = 1; this.want = 1; this.dir = 0; this.tick = 0; this.on = false; this.notch = 0; this.took = 0; this.landed = false; }
  /** Square with the next pass: the tyres bite by themselves and the wheel comes straight, for as long as the notch lasts. Edits controls. */
  hold(c, v, dt) {
    const steer = +c.steer || 0; this.landed = false;
    if (this.notch > 0) {
      if (Math.abs(steer) > 0.3 && Math.sign(steer) !== this.took) this.notch = 0; // steering the other way is an answer
      else { this.notch -= dt; if (!c.hand && Math.abs(steer) < 0.1) this.notch = Math.min(this.notch, 0.3); c.hand = false; c.steer = 0; c.analog = true; return true; }
    }
    if (!this.on || !this.fitted || !v.loose || !c.hand) return false;
    const goal = this.yaw - this.dir * Math.PI, left = (v.yaw - goal) * this.dir; if (left > -v.slideRate * this.dir * 0.12 + 0.02 || left < -0.3) return false;
    this.notch = T.notch; this.took = this.dir; this.on = false; this.landed = true; c.hand = false; c.steer = 0; c.analog = true; return true;
  }
  step(v, im, steer, hand, active, dt) {
    if (!v.loose) {
      if (im.working && v.v > 1 && Math.abs(v.kappa) < 0.012) { this.len += v.v * dt; if (this.len > 8) { this.x = v.x; this.z = v.z; this.yaw = v.yaw; this.age = 0; } } else { this.len = 0; this.age += dt; }
      this.dir = 0; this.gain = this.want = 1; this.on = false; return 1;
    }
    this.age += dt; this.len = 0;
    if (!active || !hand || Math.abs(steer) < 0.35) return this.gain;
    const dir = steer > 0 ? 1 : -1; if (this.dir !== dir) { this.dir = dir; this.on = this.age < 5; this.fitted = false; this.tick = 0; this.want = 1; }
    if (this.on && this.tick-- <= 0) { this.tick = 11; this._fit(v, im, steer, dir); }
    this.gain += (this.want - this.gain) * Math.min(1, dt / 0.12);
    return this.gain;
  }
  _fit(v, im, steer, dir) {
    const F = T.fit, goal = this.yaw - dir * Math.PI, left = (v.yaw - goal) * dir; if (left < 0.35) return; // nearly round: what is done is done
    if (left > Math.PI + 0.6) { this.on = false; this.want = 1; return; }
    const rx = Math.cos(this.yaw) * dir, rz = -Math.sin(this.yaw) * dir, over = im.def.width - 0.1, cx = this.x + rx * over, cz = this.z + rz * over, bx = Math.sin(this.yaw), bz = Math.cos(this.yaw);
    if (!this.field.inside(cx + bx * 14, cz + bz * 14) || this.field.stateAt(cx + bx * 14, cz + bz * 14) !== 1) { this.on = false; this.want = 1; return; } // nothing there to till
    let lo = F.lo, hi = F.hi; // more gain = tighter = less far over
    for (let k = 0; k < 7; k++) { const g = (lo + hi) / 2; if (drifted(v, steer, goal, g, this.x, this.z, rx, rz) > over) lo = g; else hi = g; }
    this.want = (lo + hi) / 2; this.fitted = Math.abs(drifted(v, steer, goal, this.want, this.x, this.z, rx, rz) - over) < F.miss;
  }
}
