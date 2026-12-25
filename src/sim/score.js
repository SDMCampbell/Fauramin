// Score: line quality along followed edges (streak + multiplier), corner fills, pole orbits, overlap efficiency,
// milestones. Reads the edge measurement the Assist makes every step (works with assist 'off').
import { clamp, wrapPi } from './util.js';
import { UNTILLED } from './field.js';

export const SCORE_TUNE = { lineLen: 20, lineTol: 0.45, streakAt: 0.8, orbitTouch: 1.2, orbitKeep: 4, ringBand: 0.75, cornerR: 3, cornerRun: 12, cornerLeave: 14,
  driftTurn: 1.9, driftFrom: 9, driftTo: 20, driftTol: 0.8, driftWait: 6 }; // a landed drift: at least this much turned on the brake, then judged from..to metres of settled line
const MILES = [0.25, 0.5, 0.75, 0.9];
// Labels, from quality (0..1), best first: 'PERFECT' >= 0.92, 'GREAT' >= 0.78, 'GOOD' >= 0.55, 'OK' below.
// Orbit events use 'ARC' instead for a part orbit (turns < 0.97). See _endOrbit / _cornerDone for what quality means.
export const SCORE_LABELS = [['PERFECT', 0.92], ['GREAT', 0.78], ['GOOD', 0.55], ['OK', 0]];
const label = (q) => (q >= 0.92 ? 'PERFECT' : q >= 0.78 ? 'GREAT' : q >= 0.55 ? 'GOOD' : 'OK');

export class Score {
  constructor(field) {
    this.field = field;
    this.stats = { area: 0, overlapArea: 0, efficiency: 1, lineAccuracy: 1, streak: 0, bestStreak: 0, multiplier: 1, points: 0, corners: 0, orbits: 0, time: 0, distance: 0, lines: 0, bumps: 0, drifts: 0 };
    // corner watch lists: required cells in the cornerR x cornerR square tucked into each polygon vertex
    const f = field, c = f.cell, R = SCORE_TUNE.cornerR, E = f.edges, nE = E.length;
    this.corners = f.def.polygon.map(([x, z], k) => {
      const eA = E[k], eB = E[(k + nE - 1) % nE], cells = [];
      const i0 = Math.max(0, Math.floor((x - 2 * R - f.minX) / c)), i1 = Math.min(f.nx - 1, Math.ceil((x + 2 * R - f.minX) / c));
      const j0 = Math.max(0, Math.floor((z - 2 * R - f.minZ) / c)), j1 = Math.min(f.nz - 1, Math.ceil((z + 2 * R - f.minZ) / c));
      for (let iz = j0; iz <= j1; iz++) for (let ix = i0; ix <= i1; ix++) {
        const px = f.minX + (ix + 0.5) * c, pz = f.minZ + (iz + 0.5) * c;
        const dA = -((px - eA.x0) * eA.nx + (pz - eA.z0) * eA.nz), dB = -((px - eB.x0) * eB.nx + (pz - eB.z0) * eB.nz);
        if (dA > 0 && dA < R && dB > 0 && dB < R && f.state[iz * f.nx + ix] === UNTILLED) cells.push(iz * f.nx + ix);
      }
      return { x, z, cells, eA, eB, done: cells.length === 0, sum: [0, 0], len: [0, 0], at: [-9, -9], best: [Infinity, Infinity], filled: false };
    });
    // per pole: orbit tracker + the cells of the band just outside keepR (is the ring actually closed?)
    this.orb = f.obstacles.map((o) => {
      const cells = [], r1 = o.keepR + SCORE_TUNE.ringBand;
      const i0 = Math.max(0, Math.floor((o.x - r1 - f.minX) / c)), i1 = Math.min(f.nx - 1, Math.ceil((o.x + r1 - f.minX) / c));
      const j0 = Math.max(0, Math.floor((o.z - r1 - f.minZ) / c)), j1 = Math.min(f.nz - 1, Math.ceil((o.z + r1 - f.minZ) / c));
      for (let iz = j0; iz <= j1; iz++) for (let ix = i0; ix <= i1; ix++) {
        const d = Math.hypot(f.minX + (ix + 0.5) * c - o.x, f.minZ + (iz + 0.5) * c - o.z);
        if (d < r1 && f.state[iz * f.nx + ix] === UNTILLED) cells.push(iz * f.nx + ix);
      }
      return { ang: 0, last: 0, on: false, gap: 0, started: false, n: 0, k: 0, dev: new Float32Array(1024), cells };
    });
    this.reset();
  }

  reset() {
    const s = this.stats;
    s.area = 0; s.overlapArea = 0; s.efficiency = 1; s.lineAccuracy = 1; s.streak = 0; s.bestStreak = 0; s.multiplier = 1; s.points = 0;
    s.corners = 0; s.orbits = 0; s.time = 0; s.distance = 0; s.lines = 0; s.bumps = 0; s.drifts = 0; this._dr = { on: false, turn: 0, last: 0, wait: 0, d: 0, sum: 0, len: 0, x: 0, z: 0 };
    this._workD = 0; this._lineD = 0; this._lineGap = 0; this._lineAbs = 0; this._lineSigned = 0; this._qSum = 0; this._qLen = 0; this._mile = 0; this._cornerT = 0;
    for (const c of this.corners) { c.done = c.cells.length === 0; c.filled = false; c.sum[0] = c.sum[1] = c.len[0] = c.len[1] = 0; c.at[0] = c.at[1] = -9; c.best[0] = c.best[1] = Infinity; }
    for (const o of this.orb) { o.ang = 0; o.on = false; o.gap = 0; o.n = 0; o.k = 0; o.started = false; }
  }

  _endLine(events, x, z, force) {
    const T = SCORE_TUNE, s = this.stats;
    if (this._lineD >= (force ? T.lineLen * 0.5 : T.lineLen)) {
      const mean = this._lineAbs / this._lineD, q = clamp(1 - mean / T.lineTol, 0, 1);
      this._qSum += q * this._lineD; this._qLen += this._lineD; s.lineAccuracy = this._qSum / this._qLen; s.lines++;
      if (q >= T.streakAt) { s.streak++; if (s.streak > s.bestStreak) s.bestStreak = s.streak; } else s.streak = 0;
      s.multiplier = 1 + Math.min(s.streak, 10) * 0.1;
      s.points += Math.round(40 * q * s.multiplier);
      events.push({ type: 'line', x, z, quality: q, error: this._lineSigned / this._lineD, streak: s.streak });
      this._lineD = 0; this._lineAbs = 0; this._lineSigned = 0;
    } else if (force) { this._lineD = 0; this._lineAbs = 0; this._lineSigned = 0; }
  }

  /** ctx: { vehicle, implement, assist, fresh, overlap } (areas painted this step, m^2) */
  step(ctx, dt, events) {
    const s = this.stats, f = this.field, v = ctx.vehicle, im = ctx.implement, T = SCORE_TUNE;
    s.time += dt;
    const dd = Math.abs(v.v) * dt; s.distance += dd;
    if (ctx.fresh || ctx.overlap) {
      s.area += ctx.fresh; s.overlapArea += ctx.overlap;
      s.efficiency = s.area / (s.area + s.overlapArea || 1);
      s.points += ctx.fresh * s.multiplier;
    }
    const working = im.working;
    const sense = ctx.assist.sense;

    // ---- line quality: the better-followed tip edge ----
    let g = null;
    if (working && Math.abs(v.slide) < 0.12) { // (sideways is not a line, however close the tip runs)
      const a = sense.L.line, b = sense.R.line;
      if (a.valid && Math.abs(a.dev) < 1) g = a;
      if (b.valid && Math.abs(b.dev) < 1 && (!g || Math.abs(b.dev) < Math.abs(g.dev))) g = b;
    }
    if (g) { this._lineD += dd; this._lineAbs += Math.abs(g.dev) * dd; this._lineSigned += g.dev * dd; this._lineGap = 0; if (this._lineD >= T.lineLen) this._endLine(events, im.x, im.z, false); }
    else if (this._lineD > 0) { this._lineGap += dt; if (this._lineGap > 0.6 || !working) this._endLine(events, im.x, im.z, true); }

    this._drift(g, v, im, dd, dt, events);

    // ---- orbits ----
    const obs = f.obstacles;
    for (let i = 0; i < obs.length; i++) {
      const o = obs[i], st = this.orb[i];
      const dx = v.x - o.x, dz = v.z - o.z;
      if (!st.on && dx * dx + dz * dz > 1600) continue;
      const cand = sense.L.orbit.valid && sense.L.orbit.pole === i ? sense.L.orbit : sense.R.orbit.valid && sense.R.orbit.pole === i ? sense.R.orbit : null;
      // An orbit starts when the working tip first touches the ring and runs for as long as the rig keeps
      // circling that pole (even while the tip swings wide on the way in), up to one full turn plus a little.
      const dev = cand ? Math.abs(cand.dev) : Infinity;
      // (the tip has not "arrived" while the pole is still ahead of the bar: approaching dead on line is not an error)
      const arrived = st.on || (o.x - im.x) * -Math.sin(im.yaw) + (o.z - im.z) * -Math.cos(im.yaw) < v.def.rearAxleToHitch + im.def.hitchToWork + 1; // (in a steady orbit the pole sits that far ahead of the bar)
      const near = working && arrived && (st.on ? dev < T.orbitKeep : dev < T.orbitTouch);
      const ang = Math.atan2(dz, dx);
      if (near) {
        if (!st.on) { st.on = true; st.ang = 0; st.n = 0; st.k = 0; st.started = false; }
        else st.ang += wrapPi(ang - st.last);
        st.gap = 0;
        if ((st.k++ & 3) === 0 && st.n < st.dev.length) st.dev[st.n++] = dev;
        if (!st.started && Math.abs(st.ang) > 0.5) { st.started = true; events.push({ type: 'orbit-start', x: o.x, z: o.z, pole: i }); }
        if (Math.abs(st.ang) >= 2 * Math.PI + 1.2) { this._endOrbit(i, events); } // normally it ends when they peel away; this caps a player who just keeps circling
      } else if (st.on) { st.gap += dt; st.ang += wrapPi(ang - st.last); if (st.gap > 0.5) this._endOrbit(i, events); }
      st.last = ang;
    }

    // ---- corners ----
    // Flushness is measured continuously: how closely a bar end ran along either edge that meets at the corner,
    // over the last cornerRun metres of that edge. The corner is judged once its square is filled AND the rig has
    // left (or lifted), so a corner filled in the first metre of a pass is scored on the pass that follows.
    this._cornerT -= dt;
    const check = this._cornerT <= 0; if (check) this._cornerT = 0.25;
    const segs = im.flatSegments(), rx = Math.cos(im.yaw), rz = -Math.sin(im.yaw);
    for (let ci = 0; ci < this.corners.length; ci++) {
      const c = this.corners[ci];
      if (c.done) continue;
      const dx = im.x - c.x, dz = im.z - c.z, d2 = dx * dx + dz * dz;
      if (d2 > 1600) { if (c.filled && check) this._cornerDone(c, 1, events); continue; }
      if (working && dd > 0) for (let k = 0; k < 2; k++) {
        const lat = k ? segs[segs.length - 1].b : segs[0].a, tx = im.x + lat * rx, tz = im.z + lat * rz;
        for (let j = 0; j < 2; j++) {
          const e = j ? c.eB : c.eA;
          const along = j ? e.len - ((tx - e.x0) * e.dx + (tz - e.z0) * e.dz) : (tx - e.x0) * e.dx + (tz - e.z0) * e.dz; // from the corner
          if (along < -1.5 || along > T.cornerRun) continue;
          const off = Math.abs((tx - e.x0) * e.nx + (tz - e.z0) * e.nz - 0.1);
          if (off < 1.5) {
            if (s.time - c.at[j] > 1) this._cornerVisit(c, j); // a new pass along this edge: judge each on its own, keep the best
            c.sum[j] += off * dd; c.len[j] += dd; c.at[j] = s.time;
          }
        }
      }
      if (!check) continue;
      if (!c.filled) {
        let left = 0;
        for (let k = 0; k < c.cells.length; k++) if (f.state[c.cells[k]] === UNTILLED) left++;
        if (left <= c.cells.length * 0.03) c.filled = true;
      }
      if (c.filled && (!working || d2 > T.cornerLeave * T.cornerLeave)) this._cornerDone(c, 1, events);
    }

    // ---- milestones ----
    while (this._mile < MILES.length && f.progress >= MILES[this._mile]) {
      events.push({ type: 'milestone', x: v.x, z: v.z, pct: Math.round(MILES[this._mile] * 100) }); this._mile++;
    }
  }

  /**
   * corner event: { quality 0..1, label, fill 0..1, flush (mean m off the edge, or null) }
   *   quality = fill * (0.3 + 0.7 * flushQ);  flushQ = 1 at <= 5 cm mean off the edge, 0 at 50 cm, 0.25 if no bar end ran the edge
   *   label (from quality): >= 0.92 'PERFECT', >= 0.78 'GREAT', >= 0.55 'GOOD', else 'OK'
   */
  _cornerDone(c, fill, events) {
    const s = this.stats;
    c.done = true;
    this._cornerVisit(c, 0); this._cornerVisit(c, 1);
    const flush = Math.min(c.best[0], c.best[1]) === Infinity ? null : Math.min(c.best[0], c.best[1]);
    const fq = flush === null ? 0.25 : clamp(1 - (flush - 0.05) / 0.45, 0, 1), q = fill * (0.3 + 0.7 * fq);
    s.corners++;
    s.points += Math.round(100 * q * s.multiplier);
    events.push({ type: 'corner', x: c.x, z: c.z, quality: q, label: label(q), fill, flush });
  }

  _cornerVisit(c, j) {
    if (c.len[j] >= 4) { const m = c.sum[j] / c.len[j]; if (m < c.best[j]) c.best[j] = m; }
    c.sum[j] = 0; c.len[j] = 0;
  }

  /**
   * drift event: { quality 0..1, label, turn (rad on the brake), error (mean m off the line) }, only for a big enough turn that
   * comes down on a live edge and runs along it. Sliding about for fun is free: no points, no penalty.
   */
  _drift(g, v, im, dd, dt, events) {
    const T = SCORE_TUNE, d = this._dr, s = this.stats, c = v.course;
    if (v.loose && Math.abs(v.slide) > 0.2) {
      if (!d.on) { d.on = true; d.turn = 0; } else d.turn += wrapPi(c - d.last);
      d.last = c; d.wait = 0; return;
    }
    if (d.on && !v.loose) { d.on = false; if (Math.abs(d.turn + wrapPi(c - d.last)) >= T.driftTurn) { d.wait = T.driftWait; d.d = d.sum = d.len = 0; d.x = im.x; d.z = im.z; } }
    if (d.wait <= 0) return;
    d.wait -= dt; if (g) d.d += dd; // (a till dropped a little late still counts: metres run beside the line, not since the slide)
    if (g && d.d > T.driftFrom) { d.sum += Math.abs(g.dev) * dd; d.len += dd; }
    if (d.d < T.driftTo) return;
    const error = d.sum / d.len, q = clamp(1 - error / T.driftTol, 0, 1); d.wait = 0; if (q < 0.55) return;
    s.drifts++; s.points += Math.round(80 * q * s.multiplier);
    events.push({ type: 'drift', x: im.x, z: im.z, quality: q, label: label(q), turn: Math.abs(d.turn), error });
  }

  /** at completion: corners the last pass (nearly) filled are judged before the specks are auto-finished */
  finalCorners(events) {
    const f = this.field;
    for (const c of this.corners) {
      if (c.done) continue;
      let left = 0;
      for (let k = 0; k < c.cells.length; k++) if (f.state[c.cells[k]] === UNTILLED) left++;
      const fill = 1 - left / c.cells.length;
      if (fill < 0.4) { c.done = true; continue; }
      this._cornerDone(c, c.filled ? 1 : fill, events);
    }
  }

  /**
   * orbit event: { quality 0..1, label, turns 0..1, rms (m, tip-to-ring over the whole orbit), ring (0..1 closed) }
   * A FULL orbit (turns >= 0.97) is judged as a closed ring, not on its turn-in:
   *   quality = 0.45 * track + 0.35 * ringQ + 0.20 * entry
   *     track : rms tip-to-ring error with the worst fifth of the samples dropped (1 at <= 3 cm, 0 at 53 cm)
   *     ringQ : share of the 0.75 m band just outside keepR that is tilled (1 at >= 99.5 %, 0 at 85 %)
   *     entry : rms over everything, turn-in swing included (1 at 0, 0 at 1.2 m)
   *   label (from quality): >= 0.92 'PERFECT', >= 0.78 'GREAT', >= 0.55 'GOOD', else 'OK'
   * A PART orbit (0.4 <= turns < 0.97) has label 'ARC' and quality = 0.7 * track + 0.3 * entry.
   * Labels are a convenience; UI may word its own from quality + turns.
   */
  _endOrbit(i, events) {
    const st = this.orb[i], o = this.field.obstacles[i], s = this.stats, f = this.field;
    const turn = Math.abs(st.ang) / (2 * Math.PI);
    if (turn >= 0.4 && st.n > 4) {
      const d = st.dev.subarray(0, st.n).slice().sort();
      let all = 0, trim = 0; const nt = Math.max(1, Math.floor(st.n * 0.8));
      for (let k = 0; k < st.n; k++) { all += d[k] * d[k]; if (k < nt) trim += d[k] * d[k]; }
      const rms = Math.sqrt(all / st.n), rmsT = Math.sqrt(trim / nt), full = turn >= 0.97;
      const track = clamp(1 - (rmsT - 0.03) / 0.5, 0, 1), entry = clamp(1 - rms / 1.2, 0, 1);
      let ring = 1;
      if (st.cells.length) { let left = 0; for (let k = 0; k < st.cells.length; k++) if (f.state[st.cells[k]] === UNTILLED) left++; ring = 1 - left / st.cells.length; }
      const ringQ = clamp((ring - 0.85) / 0.145, 0, 1);
      const q = full ? 0.45 * track + 0.35 * ringQ + 0.2 * entry : 0.7 * track + 0.3 * entry;
      if (full) s.orbits++;
      s.points += Math.round(300 * q * Math.min(1, turn) * s.multiplier);
      events.push({ type: 'orbit', x: o.x, z: o.z, pole: i, quality: q, label: full ? label(q) : 'ARC', turns: Math.min(1, turn), rms, ring });
    }
    st.on = false; st.ang = 0; st.gap = 0; st.started = false; st.n = 0;
  }
}
