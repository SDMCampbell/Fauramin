// Edge sensing shared by assist and score.
// An "edge" is whatever an implement tip can run beside: the field boundary, the keepR ring round a pole, or the
// side of an earlier pass. All three are measured analytically (exact lines / circles / recorded tip polylines);
// the grid is only used to check a pass edge still has untilled land on our side of it.
// Every edge is reduced to a target LINE or CIRCLE for the REAR AXLE (the implement sits behind the axle, so the
// tip path differs from the axle path; steady-state geometry is solved exactly, mounted and trailed).
const BUCKET = 4;

export class EdgeMap {
  constructor() {
    this.cap = 4096;
    this.px = new Float64Array(this.cap); this.pz = new Float64Array(this.cap); this.ps = new Float32Array(this.cap);
    this.pass = new Int32Array(this.cap); this.nxt = new Int32Array(this.cap); this.prv = new Int32Array(this.cap);
    this.buckets = new Map();
    this.reset();
  }
  reset() { this.n = 0; this.buckets.clear(); this._last = [-1, -1]; this._lastPass = [-1, -1]; }
  _grow() {
    const cap = this.cap * 2;
    for (const k of ['px', 'pz', 'ps', 'pass', 'nxt', 'prv']) { const a = new this[k].constructor(cap); a.set(this[k]); this[k] = a; }
    this.cap = cap;
  }
  /** append a tip sample (side 0 = left, 1 = right) of pass `passId` */
  add(passId, side, x, z, s, force) {
    let last = this._last[side];
    if (this._lastPass[side] !== passId) last = -1;
    if (last >= 0) {
      const dx = x - this.px[last], dz = z - this.pz[last], d2 = dx * dx + dz * dz;
      if (d2 < (force ? 0.0025 : 0.16)) return;
    }
    if (this.n >= this.cap) this._grow();
    const i = this.n++;
    this.px[i] = x; this.pz[i] = z; this.ps[i] = s; this.pass[i] = passId; this.nxt[i] = -1; this.prv[i] = last;
    if (last >= 0) {
      this.nxt[last] = i;
      const key = ((Math.floor(this.px[last] / BUCKET) + 4096) << 13) | (Math.floor(this.pz[last] / BUCKET) + 4096);
      let b = this.buckets.get(key); if (!b) { b = []; this.buckets.set(key, b); }
      b.push(last);
    }
    this._last[side] = i; this._lastPass[side] = passId;
  }
}

/** nearest recorded pass-edge segment to (x, z) within `range`: fills out {x, z, nx, nz} (foot point, unit normal) */
export function passEdgeNear(pe, x, z, range, out) {
  const bx0 = Math.floor((x - range) / BUCKET), bx1 = Math.floor((x + range) / BUCKET), bz0 = Math.floor((z - range) / BUCKET), bz1 = Math.floor((z + range) / BUCKET);
  let best = range * range, found = false;
  for (let bx = bx0; bx <= bx1; bx++) for (let bz = bz0; bz <= bz1; bz++) {
    const b = pe.buckets.get(((bx + 4096) << 13) | (bz + 4096));
    if (!b) continue;
    for (let k = 0; k < b.length; k++) {
      const i = b[k], j = pe.nxt[i];
      const sx = pe.px[j] - pe.px[i], sz = pe.pz[j] - pe.pz[i], l2 = sx * sx + sz * sz;
      if (l2 < 1e-8) continue;
      let t = ((x - pe.px[i]) * sx + (z - pe.pz[i]) * sz) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const qx = pe.px[i] + t * sx, qz = pe.pz[i] + t * sz, d2 = (x - qx) * (x - qx) + (z - qz) * (z - qz);
      if (d2 >= best) continue;
      const il = 1 / Math.sqrt(l2);
      best = d2; found = true; out.x = qx; out.z = qz; out.nx = sz * il; out.nz = -sx * il;
    }
  }
  return found;
}

function blank() { return { valid: false, kind: 'line', eTip: 0, ov: 0, dev: 0, kff: 0, eR: 0, sinPsi: 0, c: 0, Ra: 0, pole: -1, r: 0, ahead: 0, dT: 0, sinT: 0 }; }
export function makeSense() { return { L: { line: blank(), orbit: blank() }, R: { line: blank(), orbit: blank() } }; }

export const EDGE_TUNE = { overlap: 0.1, ringOverlap: 0.1, boundaryOverlap: 0.1 };

/**
 * Fill `out` (from makeSense) with the best line-like edge and the best pole ring for each implement tip.
 *  eTip : signed tip position across the edge, + = overlap (tip past the edge), ov = ideal value, dev = eTip - ov
 *  kff  : feed-forward curvature for the axle (+ = right);  eR : axle lateral error, + = axle is right of its target
 *  sinPsi : sine of heading error, + = pointing right of the target direction
 */
export function senseEdges(field, vehicle, implement, range, out, latch = -1, latchSide = -1) {
  const segs = implement.flatSegments();
  const latL = segs[0].a, latR = segs[segs.length - 1].b;
  const ay = vehicle.yaw, ax = vehicle.x, az = vehicle.z;
  const fx = -Math.sin(ay), fz = -Math.cos(ay), rx = Math.cos(ay), rz = -Math.sin(ay);
  const iy = implement.yaw, irx = Math.cos(iy), irz = -Math.sin(iy), ifx = -Math.sin(iy), ifz = -Math.cos(iy);
  const h = vehicle.def.rearAxleToHitch, d = implement.def.hitchToWork, D = h + d, trailed = implement.trailed;
  const minR = vehicle.minRadius(0) * 1.02;
  const pe = field.passEdges;
  const curPass = implement._cut ? implement.passId : -1, curS = implement.s;

  for (let sideI = 0; sideI < 2; sideI++) {
    const lat = sideI ? latR : latL, sg = sideI ? 1 : -1, alat = Math.abs(lat);
    const side = sideI ? out.R : out.L, line = side.line, orbit = side.orbit;
    line.valid = false; orbit.valid = false;
    const tx = implement.x + lat * irx, tz = implement.z + lat * irz;
    const ox = sg * irx, oz = sg * irz; // outboard

    const setLine = (o, kind, nx, nz, qx, qz, ov, eTip) => {
      const sn = nx * rx + nz * rz >= 0 ? 1 : -1;
      const ea = (ax - qx) * nx + (az - qz) * nz - (ov - alat);
      o.valid = true; o.kind = kind; o.eTip = eTip; o.ov = ov; o.dev = eTip - ov; o.kff = 0; o.eR = ea * sn; o.sinPsi = sn * (fx * nx + fz * nz); o.c = 0; o.Ra = 0; o.pole = -1;
    };
    const setCircle = (o, kind, cx, cz, rhoE, nToC, ov, eTip, pole) => {
      const c = (cx - ax) * rx + (cz - az) * rz > 0 ? 1 : -1; // centre to the right = right turn
      const rho = rhoE - ov * nToC, inside = sg === c;
      let Ra;
      if (trailed) { const Rw = inside ? rho + alat : rho - alat; const q = Rw * Rw + d * d - h * h; if (Rw <= 0 || q <= 0) return false; Ra = Math.sqrt(q); }
      else { const q = rho * rho - D * D; if (q <= 0) return false; Ra = inside ? alat + Math.sqrt(q) : Math.sqrt(q) - alat; }
      if (!(Ra >= minR)) return false;
      const dx = cx - ax, dz = cz - az, r = Math.hypot(dx, dz);
      if (r < 1e-6) return false;
      o.valid = true; o.kind = kind; o.eTip = eTip; o.ov = ov; o.dev = eTip - ov; o.kff = c / Ra; o.eR = -c * (r - Ra);
      o.sinPsi = c * (fx * dx + fz * dz) / r; o.c = c; o.Ra = Ra; o.pole = pole;
      // approach geometry: how far the pole still is ahead, and the heading of the tangent from here onto the axle circle
      o.r = r; o.ahead = fx * dx + fz * dz;
      if (r > Ra) { o.dT = Math.sqrt(r * r - Ra * Ra); o.sinT = Math.sin(Math.atan2(-dx, -dz) + c * Math.asin(Ra / r) - ay); }
      else { o.dT = 0; o.sinT = o.sinPsi; }
      return true;
    };

    let best = range;
    // ---- field boundary ----
    const E = field.edges;
    for (let i = 0; i < E.length; i++) {
      const e = E[i];
      if (ox * e.nx + oz * e.nz < 0.8) continue;
      const s = (tx - e.x0) * e.dx + (tz - e.z0) * e.dz;
      if (s < 0 || s > e.len) continue;
      const dist = (tx - e.x0) * e.nx + (tz - e.z0) * e.nz, dev = Math.abs(dist - EDGE_TUNE.boundaryOverlap);
      if (dev < best) { best = dev; setLine(line, 'edge', e.nx, e.nz, tx - dist * e.nx, tz - dist * e.nz, EDGE_TUNE.boundaryOverlap, dist); }
    }
    // ---- earlier pass edges ----
    if (pe.n > 1) {
      const R = range + 0.6;
      const bx0 = Math.floor((tx - R) / BUCKET), bx1 = Math.floor((tx + R) / BUCKET), bz0 = Math.floor((tz - R) / BUCKET), bz1 = Math.floor((tz + R) / BUCKET);
      let bi = -1, bnx = 0, bnz = 0, bqx = 0, bqz = 0, be = 0;
      const ov = EDGE_TUNE.overlap;
      for (let bx = bx0; bx <= bx1; bx++) for (let bz = bz0; bz <= bz1; bz++) {
        const b = pe.buckets.get(((bx + 4096) << 13) | (bz + 4096));
        if (!b) continue;
        for (let k = 0; k < b.length; k++) {
          const i = b[k], j = pe.nxt[i];
          if (pe.pass[i] === curPass && pe.ps[i] > curS - 8) continue;
          const sx = pe.px[j] - pe.px[i], sz = pe.pz[j] - pe.pz[i], l2 = sx * sx + sz * sz;
          if (l2 < 1e-8) continue;
          const t = ((tx - pe.px[i]) * sx + (tz - pe.pz[i]) * sz) / l2;
          if (t < 0 || t > 1) continue;
          const il = 1 / Math.sqrt(l2);
          let nx = sz * il, nz = -sx * il;
          let dot = nx * ox + nz * oz;
          if (dot < 0) { nx = -nx; nz = -nz; dot = -dot; }
          if (dot < 0.85) continue;
          const qx = pe.px[i] + t * sx, qz = pe.pz[i] + t * sz;
          const eTip = (tx - qx) * nx + (tz - qz) * nz, dev = Math.abs(eTip - ov);
          if (dev >= best) continue;
          // still a live edge? tilled beyond it, untilled on our side, a little way ahead
          const al = (sx * ifx + sz * ifz) * il >= 0 ? il : -il;
          const px = qx + sx * al * 1.2, pz = qz + sz * al * 1.2;
          const so = field.stateAt(px + nx * 0.4, pz + nz * 0.4);
          if (so !== 2 && so !== 4) continue;
          if (field.stateAt(px - nx * 0.5, pz - nz * 0.5) !== 1) continue;
          best = dev; bi = i; bnx = nx; bnz = nz; bqx = qx; bqz = qz; be = eTip;
        }
      }
      if (bi >= 0) {
        // local curvature from the recorded tip path (+-2 m)
        let ip = bi, inx = bi;
        for (let k = 0; k < 5; k++) { if (pe.prv[ip] >= 0) ip = pe.prv[ip]; if (pe.nxt[inx] >= 0) inx = pe.nxt[inx]; }
        let done = false;
        if (ip !== bi && inx !== bi) {
          const x1 = pe.px[ip], z1 = pe.pz[ip], x2 = pe.px[bi], z2 = pe.pz[bi], x3 = pe.px[inx], z3 = pe.pz[inx];
          const cr = (x2 - x1) * (z3 - z1) - (z2 - z1) * (x3 - x1);
          const la = Math.hypot(x2 - x1, z2 - z1), lb = Math.hypot(x3 - x2, z3 - z2), lc = Math.hypot(x3 - x1, z3 - z1);
          const kap = (2 * cr) / (la * lb * lc + 1e-12);
          if (Math.abs(kap) > 1 / 150) {
            const dd = 2 * (x1 * (z2 - z3) + x2 * (z3 - z1) + x3 * (z1 - z2));
            const a1 = x1 * x1 + z1 * z1, a2 = x2 * x2 + z2 * z2, a3 = x3 * x3 + z3 * z3;
            const cx = (a1 * (z2 - z3) + a2 * (z3 - z1) + a3 * (z1 - z2)) / dd, cz = (a1 * (x3 - x2) + a2 * (x1 - x3) + a3 * (x2 - x1)) / dd;
            const rhoE = Math.hypot(bqx - cx, bqz - cz);
            const nToC = bnx * (cx - bqx) + bnz * (cz - bqz) > 0 ? 1 : -1;
            done = setCircle(line, 'line', cx, cz, rhoE, nToC, ov, be, -1);
          }
        }
        if (!done) setLine(line, 'line', bnx, bnz, bqx, bqz, ov, be);
      }
    }
    // ---- pole rings ----
    const obs = field.obstacles;
    let bestO = 24; // poles are sensed from well back so a turn-in can be shaped onto the ring
    for (let i = 0; i < obs.length; i++) {
      const o = obs[i], dx = o.x - tx, dz = o.z - tz, rho = Math.hypot(dx, dz);
      if (rho < 1e-6) continue;
      const eTip = o.keepR - rho, dev = Math.abs(eTip - EDGE_TUNE.ringOverlap);
      if (latch === i && latchSide === sideI) { // already orbiting this pole: keep measuring it through the turn-in swing
        if (dev < 26 && setCircle(orbit, 'orbit', o.x, o.z, o.keepR, 1, EDGE_TUNE.ringOverlap, eTip, i)) break;
        continue;
      }
      if (rho > o.keepR + bestO + 1) continue;
      if (ox * dx + oz * dz <= 0) continue; // the pole has to be outboard of this tip (it sits well ahead of the bar in a steady orbit)
      if (dev < bestO && setCircle(orbit, 'orbit', o.x, o.z, o.keepR, 1, EDGE_TUNE.ringOverlap, eTip, i)) bestO = dev;
    }
  }
  return out;
}
