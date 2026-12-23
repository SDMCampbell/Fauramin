// Autopilot: drives a Simulation ONLY through its controls (throttle / steer / brake / fold / lower), like a player.
// Plan: unfold, straight lanes with headland turns just outside the field, a full orbit round every pole the
// first time a lane meets it (inside tip on the keepR ring), part-orbits for later lanes, then clean-up passes
// over whatever is left. Paths are lines + arcs (Dubins turns), tracked with curvature feed-forward + PD on the
// rear axle, the same law the assist uses.
import { clamp, wrapPi, TAU } from './util.js';

const mod = (a) => { a %= TAU; return a < 0 ? a + TAU : a; };

// ---------- Dubins (unit radius, standard maths frame) ----------
function dubinsWords(d, a, b) {
  const sa = Math.sin(a), sb = Math.sin(b), ca = Math.cos(a), cb = Math.cos(b), cab = Math.cos(a - b);
  const out = [];
  let p2 = 2 + d * d - 2 * cab + 2 * d * (sa - sb);
  if (p2 >= 0) { const tmp = Math.atan2(cb - ca, d + sa - sb); out.push(['L', mod(-a + tmp), 'S', Math.sqrt(p2), 'L', mod(b - tmp)]); }
  p2 = 2 + d * d - 2 * cab + 2 * d * (sb - sa);
  if (p2 >= 0) { const tmp = Math.atan2(ca - cb, d - sa + sb); out.push(['R', mod(a - tmp), 'S', Math.sqrt(p2), 'R', mod(-b + tmp)]); }
  p2 = -2 + d * d + 2 * cab + 2 * d * (sa + sb);
  if (p2 >= 0) { const p = Math.sqrt(p2), tmp = Math.atan2(-ca - cb, d + sa + sb) - Math.atan2(-2, p); out.push(['L', mod(-a + tmp), 'S', p, 'R', mod(-mod(b) + tmp)]); }
  p2 = d * d - 2 + 2 * cab - 2 * d * (sa + sb);
  if (p2 >= 0) { const p = Math.sqrt(p2), tmp = Math.atan2(ca + cb, d - sa - sb) - Math.atan2(2, p); out.push(['R', mod(a - tmp), 'S', p, 'L', mod(b - tmp)]); }
  let t8 = (6 - d * d + 2 * cab + 2 * d * (sa - sb)) / 8;
  if (Math.abs(t8) <= 1) { const p = mod(TAU - Math.acos(t8)), t = mod(a - Math.atan2(ca - cb, d - sa + sb) + p / 2); out.push(['R', t, 'L', p, 'R', mod(a - b - t + p)]); }
  t8 = (6 - d * d + 2 * cab + 2 * d * (sb - sa)) / 8;
  if (Math.abs(t8) <= 1) { const p = mod(TAU - Math.acos(t8)), t = mod(-a - Math.atan2(ca - cb, d + sa - sb) + p / 2); out.push(['L', t, 'R', p, 'L', mod(mod(b) - a - t + p)]); }
  return out;
}

class PathBuilder {
  constructor(x, z, yaw) { this.x = x; this.z = z; this.yaw = yaw; this.prims = []; }
  line(len, work = false) {
    if (len <= 1e-6) return this;
    this.prims.push({ x0: this.x, z0: this.z, yaw0: this.yaw, len, dir: 0, r: Infinity, work });
    this.x -= Math.sin(this.yaw) * len; this.z -= Math.cos(this.yaw) * len;
    return this;
  }
  /** dir +1 = right turn, -1 = left */
  arc(dir, r, angle, work = false) {
    if (angle <= 1e-6) return this;
    const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw), cx = this.x + dir * r * rx, cz = this.z + dir * r * rz;
    this.prims.push({ x0: this.x, z0: this.z, yaw0: this.yaw, len: r * angle, dir, r, cx, cz, phi0: Math.atan2(this.z - cz, this.x - cx), work });
    this.yaw -= dir * angle;
    this.x = cx - dir * r * Math.cos(this.yaw); this.z = cz + dir * r * Math.sin(this.yaw);
    return this;
  }
  /** shortest Dubins path to a pose; returns false if none lands */
  dubinsTo(x, z, yaw, R, avoid) {
    const X0 = this.x, Y0 = -this.z, T0 = this.yaw + Math.PI / 2, X1 = x, Y1 = -z, T1 = yaw + Math.PI / 2;
    const dx = X1 - X0, dy = Y1 - Y0, D = Math.hypot(dx, dy), th = Math.atan2(dy, dx);
    const words = dubinsWords(D / R, mod(T0 - th), mod(T1 - th));
    let best = null, bestCost = Infinity;
    for (const w of words) {
      const b = new PathBuilder(this.x, this.z, this.yaw);
      let len = 0;
      for (let i = 0; i < 6; i += 2) { const k = w[i], v = w[i + 1]; len += v * R; if (k === 'S') b.line(v * R); else b.arc(k === 'R' ? 1 : -1, R, v); }
      if (Math.hypot(b.x - x, b.z - z) > 0.05 || Math.abs(wrapPi(b.yaw - yaw)) > 0.01) continue;
      const cost = len + (avoid ? avoid(b.prims) : 0);
      if (cost < bestCost) { bestCost = cost; best = b; }
    }
    if (!best) return false;
    for (const p of best.prims) this.prims.push(p);
    this.x = best.x; this.z = best.z; this.yaw = best.yaw; this.cost = bestCost;
    return true;
  }
}

function primPoint(p, s, out) {
  if (p.dir === 0) { out.x = p.x0 - Math.sin(p.yaw0) * s; out.z = p.z0 - Math.cos(p.yaw0) * s; }
  else { const a = p.phi0 + p.dir * s / p.r; out.x = p.cx + p.r * Math.cos(a); out.z = p.cz + p.r * Math.sin(a); }
  return out;
}

export function makeAutopilot(sim, opts = {}) { return new Autopilot(sim, opts); }

export class Autopilot {
  constructor(sim, opts = {}) {
    this.sim = sim; this.opts = opts;
    this.done = false; this.phase = 'prep';
    this.out = { throttle: 0, steer: 0, brake: 0, boost: false, analog: true, pilot: true, fold: false, lower: false };
    this.route = []; this.idx = 0; this.s = 0;
    this.cleanups = 0; this.skip = []; this.tried = []; this._target = null; this._stuck = 0; this._wait = 0;
    const v = sim.vehicle, im = sim.implement, td = v.def, id = im.def;
    this.half = id.width / 2;
    this.h = td.rearAxleToHitch; this.d = id.hitchToWork; this.D = this.h + this.d;
    this.vWork = td.workSpeed;
    this.Rslow = v.minRadius(4.5) * (td.maxSteer / td.steerRate > 0.4 ? 1.5 : 1.22);
    this.Rfillet = Math.max(v.minRadius(this.vWork) * (td.maxSteer / td.steerRate > 0.4 ? 1.55 : 1.3), 6);
    this.Ld = td.articulated ? 5.2 : td.drive === 'tracks' ? 4.6 : 4.0;
    this.lowerLead = this.vWork * id.lowerTime * 1.25 + 2.5;
    this.preview = 0.15 + 0.3 * td.maxSteer / td.steerRate;
    this.slowSteer = td.maxSteer / td.steerRate > 0.4;
    this._tmp = { x: 0, z: 0 };
  }

  // ---------- geometry helpers ----------
  /** axle radius that puts the inside tip on a circle of radius rho round a pole (NaN if unreachable) */
  orbitRadius(rho) {
    let Ra;
    if (this.sim.implement.trailed) { const Rw = rho + this.half; Ra = Math.sqrt(Math.max(0, Rw * Rw + this.d * this.d - this.h * this.h)); }
    else { const q = rho * rho - this.D * this.D; Ra = q > 0.04 ? this.half + Math.sqrt(q) : NaN; }
    return Ra;
  }
  speedFor(r) {
    const v = this.sim.vehicle;
    for (const s of [this.vWork, 7.5, 6, 4.8]) if (v.minRadius(s) * (this.slowSteer ? 1.5 : 1.18) <= r) return s;
    return 3.6;
  }
  clearance() { return Math.hypot(this.half, this.D) + 0.8; }
  avoidCost(prims) {
    const obs = this.sim.field.obstacles, clr = this.clearance(), pt = this._tmp;
    let cost = 0;
    for (const p of prims) for (let s = 0; s <= p.len; s += 1.5) {
      primPoint(p, s, pt);
      for (const o of obs) { const dd = Math.hypot(pt.x - o.x, pt.z - o.z) - o.towerR - clr; if (dd < 0) cost += 60; }
    }
    return cost;
  }
  spanAt(x, lo, hi, axisZ) {
    // extent of the polygon along z (axisZ) or x for a swath lo..hi across
    const poly = this.sim.fieldDef.polygon; let a = Infinity, b = -Infinity;
    for (const u of [lo, (lo + hi) / 2, hi]) for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length];
      const pu = axisZ ? p[0] : p[1], qu = axisZ ? q[0] : q[1], pv = axisZ ? p[1] : p[0], qv = axisZ ? q[1] : q[0];
      if ((pu <= u && qu >= u) || (qu <= u && pu >= u)) {
        if (Math.abs(qu - pu) < 1e-9) { a = Math.min(a, pv, qv); b = Math.max(b, pv, qv); }
        else { const w = pv + ((u - pu) / (qu - pu)) * (qv - pv); a = Math.min(a, w); b = Math.max(b, w); }
      }
    }
    return [a, b];
  }

  // ---------- planning ----------
  planLanes() {
    const sim = this.sim, f = sim.field, B = f.bounds, v = sim.vehicle;
    const W = this.half * 2, ovB = 0.15, wEff = W - 0.12;
    const span = B.maxX - B.minX + 2 * ovB - W;
    const n = span <= 0 ? 1 : Math.ceil(span / wEff - 1e-6) + 1, spacing = wEff;
    // fixed spacing (a constant ~0.1 m seam overlap); the last lane is pulled in to sit on the far boundary
    const xs = []; for (let i = 0; i < n; i++) xs.push(n > 1 ? Math.min(B.minX - ovB + this.half + i * spacing, B.maxX + ovB - this.half) : (B.minX + B.maxX) / 2);
    // start from the side the tractor is on
    if (Math.abs(v.x - xs[n - 1]) < Math.abs(v.x - xs[0])) xs.reverse();
    let north = v.z > (B.minZ + B.maxZ) / 2;
    const Rt = Math.max(this.Rslow, Math.min(spacing / 2, v.minRadius(this.vWork) * 1.3));
    const runIn = sim.implement.trailed ? 10 : this.slowSteer ? 9 : 5;
    const b = new PathBuilder(v.x, v.z, v.yaw);
    const orbited = new Set();
    const rho = (o) => o.keepR - 0.1;
    for (let i = 0; i < n; i++) {
      const xl = xs[i], [zLo, zHi] = this.spanAt(xl, xl - this.half, xl + this.half, true);
      const dz = north ? -1 : 1, yaw = north ? 0 : Math.PI;
      const zIn = (north ? zHi : zLo) - dz * (this.D + 1.2), zOut = (north ? zLo : zHi) + dz * (this.D + 1.0);
      // get onto the lane
      const along0 = (b.z - zIn) * dz, lat0 = Math.abs(b.x - xl);
      let zStart = zIn;
      if (i === 0 && lat0 < 2 && Math.abs(wrapPi(b.yaw - yaw)) < 0.2 && along0 > -40 && (b.z - (north ? zHi : zLo)) * dz < this.D - 0.3) {
        zStart = b.z; b.x = xl; b.yaw = yaw; // close enough: the tracker pulls it onto the line
      } else {
        const ok = b.dubinsTo(xl, zIn - dz * runIn, yaw, Rt, (p) => this.avoidCost(p));
        if (!ok) { b.x = xl; b.z = zIn - dz * runIn; b.yaw = yaw; }
        b.line(runIn);
      }
      this.buildLane(b, xl, zStart, zOut, dz, orbited, rho);
      north = !north;
    }
    return b.prims;
  }

  /** straight working lane from zStart to zOut at x = xl, bending round any pole it would hit */
  buildLane(b, xl, zStart, zOut, dz, orbited, rho) {
    const obs = this.sim.field.obstacles, v = this.sim.vehicle;
    const rxs = dz < 0 ? 1 : -1; // lane-right in world x
    let along = 0; const total = (zOut - zStart) * dz;
    const list = obs.map((o, k) => ({ o, k, tp: (o.z - zStart) * dz, yp: (o.x - xl) * rxs })).sort((p, q) => p.tp - q.tp);
    for (const it of list) {
      const o = it.o;
      let Rd = this.orbitRadius(rho(o));
      const Rmin = Math.max(this.Rslow, o.towerR + v.def.width / 2 + 0.9);
      const trueOrbit = Rd >= Rmin;
      if (!trueOrbit) Rd = Math.max(Rmin, o.towerR + this.half + 2.2); // ring unreachable: just go round with room
      // does the swath (or the tractor) reach the tower / ring on this lane?
      const need = Math.abs(it.yp) < Math.min(Rd, this.half + o.keepR - 0.05);
      if (!need || it.tp < 0 || it.tp > total) continue;
      const delta = Math.abs(it.yp), side = it.yp <= 0 ? 1 : -1;
      // fillet radius: as gentle as possible, but the lane must not leave its line before its swath is inside the
      // annulus the full orbit tills (inside tip rho .. rho + width), or a wedge is left between the two
      let rf = this.Rfillet;
      if (trueOrbit) for (; rf > this.Rslow + 0.5; rf -= 0.5) {
        const Rj = Rd + 1, sj = Math.sqrt(Math.max(0, (Rj + rf) * (Rj + rf) - (delta + rf) * (delta + rf)));
        if (Math.hypot(this.half + 0.3, sj) < Math.hypot(Rd + this.half, this.sim.implement.trailed ? 0 : this.D) - 0.5) break; // outer tip radius of the orbit
      }
      // Turning away from the pole swings the trailing inside tip toward the tower. Join and leave on a slightly
      // wider concentric circle (by e) so the tip clears it, and only ride the true ring radius in between.
      const swing = (R) => R + rf - Math.hypot(rf + this.half, this.D);
      const e = trueOrbit ? clamp(o.towerR + 1.0 - swing(Rd), 0, 2) : 0, Re = Rd + e;
      const s = Math.sqrt(Math.max(0, (Re + rf) * (Re + rf) - (delta + rf) * (delta + rf))), alpha = Math.atan2(s, delta + rf);
      if (it.tp - s < along + 0.5 || it.tp + s > total - 0.5) continue;
      const laps = orbited.has(it.k) ? 0 : 1; orbited.add(it.k);
      const sweep = 2 * alpha + laps * TAU;
      b.line(it.tp - s - along, true);
      const k0 = b.prims.length;
      b.arc(side, rf, alpha, true);
      if (e > 0.05 && laps) {
        const aIn = Math.min(0.2, sweep * 0.1), aOut = Math.min(alpha, 8 / Re);
        b.arc(-side, Re, aIn, true);
        b.x += (b.x - o.x) * (Rd / Re - 1); b.z += (b.z - o.z) * (Rd / Re - 1); // step in to the ring (the tracker eases across)
        b.arc(-side, Rd, sweep - aIn - aOut, true);
        b.x += (b.x - o.x) * (Re / Rd - 1); b.z += (b.z - o.z) * (Re / Rd - 1);
        b.arc(-side, Re, aOut, true);
      } else b.arc(-side, Re, sweep, true);
      b.arc(side, rf, alpha, true);
      if (this.slowSteer) { b.prims[k0].vmax = 5.5; b.prims[k0 + 1].vEntry = 5.5; b.prims[b.prims.length - 1].vmax = 5.5; } // ease a long, slow-steering rig on and off the ring
      along = it.tp + s;
    }
    b.line(total - along, true);
  }

  planCleanup() {
    const sim = this.sim, f = sim.field, v = sim.vehicle;
    if (sim.finished || this.cleanups >= 60) return null;
    const patches = f.remainingPatches().filter((p) => !this.skip.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 2.5));
    if (!patches.length) return null;
    const p = patches[0], W = this.half * 2, c = f.cell, tipR = (o) => o.keepR - 0.1 + this.half;
    const cands = [];
    const addAxis = (axisZ) => { // axisZ: lane runs along z (N-S) at fixed x
      const lo = axisZ ? p.minX : p.minZ, hi = axisZ ? p.maxX : p.maxZ, mid = (lo + hi) / 2;
      const offs = hi - lo <= W - 0.6 ? [mid, hi - this.half + 0.3, lo + this.half - 0.3] : [lo + this.half - 0.3, hi - this.half + 0.3];
      for (const o of f.obstacles) { const u = axisZ ? o.x : o.z; offs.push(u + tipR(o), u - tipR(o)); }
      for (const u of offs) if (!this.tried.some((t) => t.axisZ === axisZ && Math.abs(t.u - u) < 0.6 && Math.hypot(t.x - p.x, t.z - p.z) < 5)) cands.push({ axisZ, u });
    };
    addAxis(true); addAxis(false);
    let best = null;
    for (const cd of cands) {
      // cells of this patch the swath would cover, and the along-range they span
      let n = 0, a0 = Infinity, a1 = -Infinity;
      const ix0 = Math.max(0, Math.floor((p.minX - f.minX) / c)), ix1 = Math.min(f.nx - 1, Math.ceil((p.maxX - f.minX) / c));
      const iz0 = Math.max(0, Math.floor((p.minZ - f.minZ) / c)), iz1 = Math.min(f.nz - 1, Math.ceil((p.maxZ - f.minZ) / c));
      for (let iz = iz0; iz <= iz1; iz++) for (let ix = ix0; ix <= ix1; ix++) {
        if (f.state[iz * f.nx + ix] !== 1) continue;
        const x = f.minX + (ix + 0.5) * c, z = f.minZ + (iz + 0.5) * c;
        const across = cd.axisZ ? x : z, al = cd.axisZ ? z : x;
        if (Math.abs(across - cd.u) > this.half - 0.1) continue;
        n++; if (al < a0) a0 = al; if (al > a1) a1 = al;
      }
      if (!n) continue;
      // keep the bar and the tractor clear of towers over the whole run
      let ok = true;
      const lead = this.D + this.lowerLead + 1, tail = this.D + 2.5;
      for (const o of f.obstacles) {
        const across = Math.abs((cd.axisZ ? o.x : o.z) - cd.u), al = cd.axisZ ? o.z : o.x;
        if (across < this.half + o.towerR + 0.7 && al > a0 - lead - 3 && al < a1 + lead + 3) ok = false;
      }
      if (!ok) continue;
      if (!best || n > best.n) best = { ...cd, n, a0, a1, lead, tail };
    }
    this._target = { x: p.x, z: p.z, area: p.area };
    if (!best) { this.skip.push({ x: p.x, z: p.z }); return this.planCleanup(); }
    // both directions; take the cheaper transit
    let pick = null;
    for (const dir of [1, -1]) {
      const b = new PathBuilder(v.x, v.z, v.yaw);
      const yaw = best.axisZ ? (dir > 0 ? Math.PI : 0) : (dir > 0 ? -Math.PI / 2 : Math.PI / 2); // +z is yaw pi; +x is yaw -pi/2
      const aS = dir > 0 ? best.a0 - best.lead : best.a1 + best.lead, len = best.a1 - best.a0 + best.lead + best.tail;
      const sx = best.axisZ ? best.u : aS, sz = best.axisZ ? aS : best.u;
      if (!b.dubinsTo(sx, sz, yaw, this.Rslow * 1.15, (pp) => this.avoidCost(pp))) continue;
      const cost = b.cost;
      b.line(this.lowerLead, false); b.line(len - this.lowerLead, true);
      if (!pick || cost < pick.cost) pick = { prims: b.prims, cost };
    }
    if (!pick) { this.skip.push({ x: p.x, z: p.z }); return this.planCleanup(); }
    this.cleanups++;
    this.tried.push({ axisZ: best.axisZ, u: best.u, x: p.x, z: p.z });
    return pick.prims;
  }

  // ---------- driving ----------
  controls(dt) {
    const sim = this.sim, v = sim.vehicle, im = sim.implement, out = this.out;
    out.fold = false; out.lower = false; out.throttle = 0; out.steer = 0; out.brake = 0;
    if (this.phase === 'prep') {
      if (!im.unfolded) { if (!im.targetUnfold) out.fold = true; /* held until the sim has taken it: controls() may be polled more than once per step */ out.brake = 1; return out; }
      this.route = this.planLanes(); this.idx = 0; this.s = 0; this.phase = 'route';
    }
    if (sim.finished && this.phase !== 'stop') this.phase = 'stop';
    if (this.phase === 'stop') {
      if (im.targetLower) out.lower = true;
      out.brake = 1;
      if (Math.abs(v.v) < 0.05) this.done = true;
      return out;
    }
    // advance along the route
    let p = this.route[this.idx];
    let m = p ? this.measure(p) : null;
    while (p && this.s >= p.len) {
      this.idx++; this.s = 0; p = this.route[this.idx]; m = p ? this.measure(p) : null;
    }
    if (!p) {
      // route finished: judge the last clean-up target, then plan the next
      if (this._target) {
        const t = this._target, now = sim.field.remainingPatches().find((q) => Math.hypot(q.x - t.x, q.z - t.z) < 2.5);
        this._target = null;
      }
      // give the sim a moment to call it finished (slivers auto-complete) before chasing leftovers
      if ((this._idle = (this._idle || 0) + dt) < 0.8) { if (im.targetLower) out.lower = true; out.throttle = 0.3; return out; }
      this._idle = 0;
      const next = this.planCleanup();
      if (!next) { this.phase = 'stop'; return this.controls(dt); }
      this.route = next; this.idx = 0; this.s = 0;
      return this.controls(dt);
    }
    // curvature feed-forward with a short preview so the wheel is already moving at a join
    const sp = Math.abs(v.v);
    // (switch to the next primitive's curvature half a steering-transition early)
    let kff = p.dir === 0 ? 0 : p.dir / p.r;
    const nx = this.route[this.idx + 1];
    if (nx) {
      const kn = nx.dir === 0 ? 0 : nx.dir / nx.r;
      const rate = v.def.steerRate / (1 + (sp / 15) * (sp / 15));
      const tNeed = 0.08 + 0.5 * Math.abs(v.steerFor(kn) - v.steerFor(kff)) / rate;
      if (p.len - this.s < sp * tNeed) kff = kn;
    }
    const Ld = this.Ld + Math.max(0, sp - 6) * 0.25;
    const kap = kff - clamp(m.eR, -0.6 * Ld, 0.6 * Ld) / (Ld * Ld) - (2 * m.sinPsi) / Ld;
    out.steer = clamp(v.steerFor(kap) / v.lockAt(v.v), -1, 1);

    // speed: the tightest radius within braking distance
    let vT = this.vWork, look = 0, qi = this.idx, qs = this.s;
    const horizon = 3 + (sp * sp) / (2 * 3.0);
    while (qi < this.route.length && look < horizon) {
      const q = this.route[qi];
      if (q.dir !== 0) vT = Math.min(vT, this.speedFor(q.r));
      if (q.vmax) vT = Math.min(vT, q.vmax);
      if (q.vEntry && (qi > this.idx || this.s < 8)) vT = Math.min(vT, q.vEntry);
      look += q.len - qs; qs = 0; qi++;
    }
    if (Math.abs(m.eR) > 2.5 || Math.abs(m.sinPsi) > 0.5) vT = Math.min(vT, 5);
    out.throttle = clamp(vT / this.vWork, 0, 1);
    out.brake = sp > vT + 0.4 ? clamp((sp - vT - 0.4) / 1.2, 0, 1) : 0;
    if (out.brake > 0) out.throttle = 0;

    // implement: down on working stretches (dropping early enough to be in the soil when they start)
    let want = p.work;
    if (!want) {
      let rem = p.len - this.s, k = this.idx + 1;
      const lead = sp * im.def.lowerTime * 1.3 + 1.5;
      while (k < this.route.length && !this.route[k].work && rem < lead) { rem += this.route[k].len; k++; }
      if (k < this.route.length && this.route[k].work && rem < lead) want = true;
    }
    if (!!im.targetLower !== want) out.lower = true;

    // stuck against something: back off briefly
    if (sp < 0.3 && out.throttle > 0.3) this._stuck += dt; else if (sp > 1) this._stuck = 0;
    if (this._stuck > 3) { this._wait = 1.6; this._stuck = 0; }
    if (this._wait > 0) { this._wait -= dt; out.throttle = -0.7; out.brake = 0; out.steer = -out.steer; }
    return out;
  }

  /** tracking errors of the rear axle against a primitive; updates this.s */
  measure(p) {
    const v = this.sim.vehicle, m = this._m || (this._m = { eR: 0, sinPsi: 0 });
    const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
    if (p.dir === 0) {
      const tx = -Math.sin(p.yaw0), tz = -Math.cos(p.yaw0), rx = Math.cos(p.yaw0), rz = -Math.sin(p.yaw0);
      const dx = v.x - p.x0, dz = v.z - p.z0;
      this.s = dx * tx + dz * tz; m.eR = dx * rx + dz * rz; m.sinPsi = fx * rx + fz * rz;
    } else {
      const dx = v.x - p.cx, dz = v.z - p.cz, r = Math.hypot(dx, dz) || 1e-6;
      let dphi = p.dir * (Math.atan2(dz, dx) - p.phi0);
      const prev = this.s / p.r;
      dphi = prev + wrapPi(dphi - prev);
      if (dphi < -1) dphi += TAU;
      this.s = dphi * p.r; m.eR = -p.dir * (r - p.r); m.sinPsi = -p.dir * (fx * dx + fz * dz) / r;
    }
    return m;
  }
}
