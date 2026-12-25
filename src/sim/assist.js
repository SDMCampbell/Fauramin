// Assist: unified edge following. Measures every step (so the HUD line gauge works in 'off'), steers only in
// 'soft' / 'gps'. Lines and boundaries are TRIMMED (added to the player's input, dropped the moment the player
// steers); pole rings are LOCKED while the player holds the turn toward the pole inside the capture window.
import { clamp, smooth, expK } from './util.js';
import { DRIFT_TUNE, DriftFit } from './drift.js';
import { makeSense, senseEdges } from './edges.js';
import { makeEdge, makeShape, findEdgeAhead, solveShape, releaseReaches } from './predict.js';

export const ASSIST_TUNE = {
  soft: { capE: 0.9, capPsi: Math.sin(8 * Math.PI / 180), Ld: 4.5, trim: 0.3, inLo: 0.1, inHi: 0.3, orbE: 1.0, orbPsi: Math.sin(16 * Math.PI / 180), orbAhead: 14, orbIn: 1.2, orbOut: 2.0, landE: 2.5, landPsi: Math.sin(22 * Math.PI / 180), landTrim: 0.55, rise: 0.22 },
  gps: { capE: 2.5, capPsi: Math.sin(25 * Math.PI / 180), Ld: 3.6, trim: 0.75, inLo: 0.35, inHi: 0.7, orbE: 2.2, orbPsi: Math.sin(28 * Math.PI / 180), orbAhead: 22, orbIn: 2.0, orbOut: 4.0, landE: 0, landPsi: 0, landTrim: 0.75, rise: 0.15 },
  zeta: 1.0, lockout: 0.35, hyst: 1.6, orbitHold: 0.14, landMemory: 3, orbitFb: 0.55,
  // turn-in shaping: a turn the player holds while cutting toward an edge is given just the lock that lands the outer
  // bar end flush, and is rolled out for them when it gets there. tiHold = s of deliberate hold before it takes over,
  // tiLate / tiEarly = most overshoot / shortfall (m) it will still take on, tiGrace = s the roll-out outranks a key that is still down.
  turnIn: true, tiHold: 0.12, tiLate: 1.5, tiEarly: 2.5, tiGrace: 0.5, tiInsist: 0.8,
};

export class Assist {
  constructor(field) {
    this.field = field;
    this.mode = 'soft'; this.fit = new DriftFit(field);
    this.sense = makeSense(); this._edge = makeEdge(); this._shape = makeShape();
    this.state = { engaged: false, side: 'L', kind: 'line', error: 0, strength: 0, dev: 0, tracking: false, ready: false, turnIn: 0, key: 0, ring: -1 };
    this.reset();
  }
  reset() {
    this.fit.reset(); this._slid = 0; this._lock = 0; this._orbAbeam = false; this._inSign = 0; this._inT = 99; this._orbJoined = false; this._orbHold = 0; this._orbPole = -1; this._orbLatch = false; this._cmd = 0; this._side = ''; this._kind = '';
    this._ti = 0; this._cap = 1; this._tiDir = 0; this._tiLam = 1; this._tiYaw = 0; this._tiT = 0; this._tiHeld = 0; this._tiSign = 0; this._tiTried = false; this._tiAgo = 9; this._tiLast = 0; this.state.turnIn = 0;
    const s = this.state; s.engaged = false; s.strength = 0; s.error = 0; s.dev = 0; s.tracking = false;
  }

  /**
   * Turn-in shaping. Returns the steering input the rest of the assist (and the wheel) should see.
   * Only ever acts on a key the player is holding, only while cutting, and only toward an edge the turn can land on;
   * letting go or steering the other way ends it at once.
   */
  _turnIn(raw, vehicle, implement, allowed, dt) {
    const A = ASSIST_TUNE, sgn = raw > 0.5 ? 1 : raw < -0.5 ? -1 : 0;
    this._cap = 1;
    this._tiAgo += dt;
    if (sgn === 0 || sgn !== this._tiSign) {
      if (this._ti > 0) { this._tiAgo = 0; this._tiLast = this._tiDir; } // a shaped press just ended
      this._tiSign = sgn; this._tiHeld = 0; this._ti = 0;
      // pressing the same way again straight after means "no, more": that press is the player's, full lock
      this._tiTried = sgn !== 0 && sgn === this._tiLast && this._tiAgo < A.tiInsist;
      if (sgn === 0) return raw;
    }
    this._tiHeld += dt;
    if (!allowed || !implement.working) { this._ti = 0; return raw; }
    if (this._ti === 0) {
      if (this._tiTried || this._tiHeld < A.tiHold) return raw;
      this._tiTried = true; // one look per press
      // a key held to get onto an edge alongside is a correction, not a turn-in: leave it be
      for (let i = 0; i < 2; i++) { const o = (i ? this.sense.R : this.sense.L).line, d = Math.abs(o.dev); if (o.valid && d > 0.35 && d < 2.8 && Math.abs(o.sinPsi) < 0.5) return raw; }
      const sh = this._shape;
      if (!findEdgeAhead(this._edge, this.field, vehicle, implement) || !solveShape(sh, vehicle, implement, sgn, this._edge) || sh.err > A.tiLate || sh.short > A.tiEarly) return raw;
      this._ti = 1; this._tiDir = sgn; this._tiLam = sh.lam; this._tiYaw = sh.yawT; this._tiT = sh.hold + 1;
      if (this._kind !== 'orbit') this.state.strength = 0; // the line trim lets go at once: from here the key is the key, as predicted
    }
    if (this._ti === 1) {
      this._tiT -= dt;
      if (this._tiT < 0) { this._ti = 0; return raw; }
      // the key winds the wheel on exactly as it always does, only not as far
      if (!releaseReaches(vehicle, implement, this._tiYaw, this._tiDir)) { this._cap = this._tiLam; return raw; }
      this._ti = 2; this._tiT = A.tiGrace;
    }
    this._tiT -= dt;
    if (this._tiT < 0) { this._ti = 0; return raw; }
    return 0;
  }

  step(controls, vehicle, implement, dt) {
    const st = this.state, mode = this.mode;
    st.landed = mode !== 'off' && !controls.pilot && this.fit.hold(controls, vehicle, dt) && this.fit.landed;
    const P = mode === 'gps' ? ASSIST_TUNE.gps : ASSIST_TUNE.soft;
    const orbiting = this._kind === 'orbit' && st.strength > 0.3, raw0 = clamp(+controls.steer || 0, -1, 1);
    // just out of a slide: a line she has landed near is taken from further off and squinter than usual
    if (vehicle.loose) this._slid = DRIFT_TUNE.after; else if (this._slid > 0) this._slid -= dt;
    controls.slideGain = this.fit.step(vehicle, implement, raw0, !!controls.hand, mode !== 'off' && !controls.pilot, dt);
    const slid = !vehicle.loose && this._slid > 0 && mode !== 'off', capE = slid ? Math.max(P.capE, DRIFT_TUNE.catchE) : P.capE, capPsi = slid ? Math.max(P.capPsi, DRIFT_TUNE.catchPsi) : P.capPsi;
    const sense = senseEdges(this.field, vehicle, implement, Math.max(capE * ASSIST_TUNE.hyst, P.landE + 0.3), this.sense, orbiting ? this._orbPole : -1, orbiting ? (this._side === 'R' ? 1 : 0) : -1);
    const raw = clamp(+controls.steer || 0, -1, 1);
    const active = mode !== 'off' && vehicle.v > 0.5 && !controls.pilot && !vehicle.loose && !controls.hand; // (the autopilot steers itself; the gauge still runs)
    const u = ASSIST_TUNE.turnIn ? this._turnIn(raw, vehicle, implement, active && !orbiting, dt) : raw, au = Math.abs(u);

    // ---- pick an edge ----
    let pick = null, pickSide = '', orbitPick = false, holdAny = false, ring = -1;
    for (let i = 0; i < 2; i++) {
      const name = i ? 'R' : 'L', o = sense[name].orbit;
      if (!o.valid) continue;
      const was = this._kind === 'orbit' && this._orbPole === o.pole && st.strength > 0.3;
      // capture is judged at the TIP (is the wing brushing the ring, roughly tangent?); once locked it holds on
      // through the turn-in transient, where the axle still has a metre or two to come across
      // ...or EARLY: still short of the pole but lined up on the tangent that joins its circle. Holding the turn key
      // from there lets the assist time and shape the turn-in, so the tip meets the ring instead of swinging wide.
      // (Not while the wheel is wound on much harder than the orbit needs: a headland turn is never hijacked.)
      const off = Math.sqrt(Math.max(0, o.r * o.r - o.ahead * o.ahead)) - o.Ra; // how far outside (+) / inside (-) the axle circle the current line passes
      const approach = o.ahead > 0 && o.r > o.Ra;
      const lined = off > -P.orbIn && off < P.orbOut;
      const notHard = Math.abs(vehicle.steer) / vehicle.soilFactor() < 1.5 * Math.abs(vehicle.steerFor(o.kff)) + 0.03;
      const inWin = was ? (Math.abs(o.eR) < 3.5 && Math.abs(o.sinPsi) < 0.5) || (approach && o.ahead < P.orbAhead * 1.3 && off > -2.5 && off < 4.5)
        : ((Math.abs(o.dev) < P.orbE || Math.abs(o.eR) < P.orbE) && Math.abs(o.sinPsi) < P.orbPsi) || (approach && notHard && lined && o.ahead < P.orbAhead);
      if (inWin && active && !was) ring = o.pole; // hold toward it now and the ring takes hold
      const toward = u * o.c;
      // a quick tap toward a pole is still just a tap: the ring only takes hold after a short deliberate hold
      if (toward > 0.12) holdAny = true;
      const hold = (toward > 0.12 && (was || this._orbHold >= ASSIST_TUNE.orbitHold)) || (mode === 'gps' && was && this._orbLatch && toward > -0.1);
      if (inWin && hold && (!pick || Math.abs(o.eR) < Math.abs(pick.eR))) { pick = o; pickSide = name; orbitPick = true; }
    }
    this._orbHold = holdAny ? this._orbHold + dt : 0;
    let gauge = null, gaugeSide = '', landing = false;
    if (au > 0.3) { this._inSign = u > 0 ? 1 : -1; this._inT = 0; } else if (this._ti === 2) { this._inSign = this._tiDir; this._inT = 0; } else this._inT += dt;
    for (let i = 0; i < 2; i++) {
      const name = i ? 'R' : 'L', o = sense[name].line;
      if (!o.valid) continue;
      if (!gauge || Math.abs(o.dev) < Math.abs(gauge.dev) * (this._side === gaugeSide ? 0.6 : 1)) { gauge = o; gaugeSide = name; }
    }
    if (!pick && gauge) {
      const was = this._kind !== 'orbit' && this._side === gaugeSide && st.strength > 0.3;
      const k = was ? ASSIST_TUNE.hyst : 1;
      if (Math.abs(gauge.eR) < capE * k && Math.abs(gauge.sinPsi) < capPsi * k && Math.abs(gauge.dev) < capE * k) { pick = gauge; pickSide = gaugeSide; }
      // LANDING: the player has just steered in toward this edge and is closing on it at a sensible angle. Let go of
      // the key and the assist rolls the turn out onto the line. (Never when merely crossing an edge hands-off.)
      else if (gauge.eR * gauge.sinPsi < 0 && Math.abs(gauge.eR) < P.landE && Math.abs(gauge.sinPsi) < P.landPsi && Math.abs(gauge.sinPsi) > Math.abs(gauge.eR) / 16
        && (was || (this._inT < ASSIST_TUNE.landMemory && this._inSign * gauge.eR < 0))) { pick = gauge; pickSide = gaugeSide; landing = true; }
    }

    // ---- authority ----
    if (au > P.inHi && !orbitPick) this._lock = ASSIST_TUNE.lockout; else if (this._lock > 0) this._lock -= dt;
    let want = 0;
    if (active && pick) {
      if (orbitPick) want = 1;
      else if (this._lock <= 0 || landing) want = 1 - smooth(P.inLo, P.inHi, au); // (a landing takes over the moment the key is released)
    }
    const newKind = pick ? (orbitPick ? 'orbit' : pick.kind) : this._kind, newSide = pick ? pickSide : this._side;
    if (pick && st.strength > 0 && (newKind !== this._kind || newSide !== this._side) && (newKind === 'orbit') !== (this._kind === 'orbit')) st.strength = 0; // never carry authority across ring <-> line
    const s0 = st.strength;
    st.strength += (want - s0) * expK(dt, want > s0 ? (orbitPick || landing ? 0.1 : P.rise) : (this._kind === 'orbit' ? 0.12 : 0.05));
    if (st.strength < 1e-3 && want === 0) st.strength = 0;

    let steer = u;
    if (pick) {
      const Ld = P.Ld;
      // (a ring is joined gently: a hard correction would swing the trailing tip away from it)
      const eMax = (orbitPick ? 0.3 : 0.6) * Ld;
      const kfb = clamp(pick.eR, -eMax, eMax) / (Ld * Ld) + (2 * ASSIST_TUNE.zeta * pick.sinPsi) / Ld;
      let kap = pick.kff - (orbitPick ? clamp(kfb, -ASSIST_TUNE.orbitFb * Math.abs(pick.kff), ASSIST_TUNE.orbitFb * Math.abs(pick.kff)) : kfb);
      if (orbitPick) {
        // approach: hold the tangent line onto the axle circle, then wind the wheel on half a steering-lag early.
        // Once the tangent point is reached the circle law above owns it for the rest of this orbit.
        if (this._kind !== 'orbit' || this._orbPole !== pick.pole) { this._orbJoined = false; this._orbAbeam = false; }
        const sp = Math.abs(vehicle.v), rate = vehicle.def.steerRate / (1 + (sp / 15) * (sp / 15));
        const lead = sp * (0.1 + 0.5 * Math.abs(vehicle.steerFor(pick.kff)) / rate);
        // Steer for the tangent while there is room to swing onto it. When there is not (the line already cuts
        // inside the circle and the pole is close) carry straight on and join where the pole comes abeam: a late
        // swerve away would only drag the trailing tip across the pad.
        const inside = Math.abs(pick.sinT) * 14 > pick.dT;
        const dJoin = inside ? pick.ahead : pick.dT;
        if (!(pick.ahead > 0 && pick.r > pick.Ra + 0.02 && dJoin > 0.5 * lead)) this._orbJoined = true;
        if (!this._orbJoined) kap = pick.kff * (1 - smooth(0.5 * lead, 1.5 * lead, dJoin)) - (inside ? 0 : clamp((2 * ASSIST_TUNE.zeta * pick.sinT) / Ld, -0.07, 0.07));
      }
      const lock = vehicle.lockAt(vehicle.v);
      const cmd = vehicle.steerFor(kap) / lock;
      const trim = landing ? P.landTrim : slid ? Math.max(P.trim, DRIFT_TUNE.trim) : P.trim;
      this._cmd = orbitPick ? clamp(cmd, -1, 1) : clamp(cmd, -trim, trim);
      this._side = pickSide; this._kind = orbitPick ? 'orbit' : pick.kind;
      if (orbitPick) { this._orbPole = pick.pole; this._orbLatch = true; }
    } else if (st.strength === 0) { this._kind = ''; this._side = ''; this._orbLatch = false; }
    if (!orbitPick && this._kind === 'orbit' && !(mode === 'gps')) this._orbLatch = false;
    if (st.strength > 0) {
      if (this._kind === 'orbit') steer = u + (this._cmd - u) * st.strength;
      else steer = clamp(u + this._cmd * st.strength, -1, 1);
      controls.steer = steer;
      controls.analog = true; // an assisted target is followed directly, not key-shaped
    } else if (this._ti === 2) controls.steer = steer;
    if (this._ti === 1 && !orbitPick) controls.cap = this._cap;
    if (orbitPick) this._ti = 0;
    st.turnIn = this._ti; st.key = raw > 0.5 ? 1 : raw < -0.5 ? -1 : 0; st.ring = ring;

    // ---- gauge (pure measurement, also in 'off') ----
    const near = (o) => o.valid && Math.abs(o.dev) < 2;
    const g = orbitPick ? pick : gauge || (near(sense.L.orbit) ? sense.L.orbit : near(sense.R.orbit) ? sense.R.orbit : null);
    st.engaged = st.strength > 0.5;
    st.ready = mode !== 'off' && !!pick; // an edge is in the capture window: let go (or, for a ring, hold) and the assist has it
    st.tracking = !!g && Math.abs(g.dev) < 1.5;
    if (g) {
      st.side = orbitPick ? pickSide : gauge ? gaugeSide : g === sense.L.orbit ? 'L' : 'R';
      st.kind = g.kind; st.error = g.eTip; st.dev = g.dev;
    } else { st.error = 0; st.dev = 0; }
    return steer;
  }
}
