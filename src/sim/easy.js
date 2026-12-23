// One-thumb driving. The player only steers (and can hold Back up); everything a farmhand would do without being asked
// happens here: pulling away, easing off for tight turns, dropping the till into standing crop and lifting it clear of
// finished ground, running clear straights faster, and stopping when nobody is steering and the field is behind.
// It only ever produces ordinary controls and lower / fold presses, so recording and replay need to know nothing about it.
import { clamp, smooth } from './util.js';
import { UNTILLED } from './field.js';

export const EASY_TUNE = {
  turnEase: 0.38,              // share of the throttle taken off at full lock
  nearEase: 0.3, nearIn: 16,   // ...and on the way into a turn: starts this many m before the place it is needed
  dropLead: 1.2, dropMin: 2.5, // drop this many lowering-times (and at least this many m) ahead of the crop
  liftLook: 1.3,               // s of clean ground that must lie ahead before it is worth lifting
  liftWait: 0.2,
  hardTurn: 0.5,               // while turning harder than this it waits for the bar to come round before dropping
  paceMax: 3, paceT: 1.4,      // time runs so that the next decision is always at least paceT real seconds away
  paceWait: 0.45,              // s of hands off before time picks up
  ringWait: 0.45,              // s
  lookMax: 80, turnRoom: 8,
  parkWait: 1.4,               // s hands off, outside and heading away, before it stops and waits
};
const E = EASY_TUNE;

export class Easy {
  constructor() { this.out = { throttle: 0, steer: 0, brake: 0, boost: false, analog: true }; this.reset(); }
  reset() { this.started = false; this.parked = false; this.pace = 1; this.clear = 0; this.stalled = false; this._idle = 0; this._away = 0; this._lift = 0; this._stall = 0; this._slide = 0; this._sx = 0; this._sz = 0; this._scan = 0; }

  /** standing crop under the bar once it has moved on `s` metres: share of the bar's width, 0..1 */
  _crop(sim, s) {
    const v = sim.vehicle, im = sim.implement, seg = im.flatSegments(), a = seg[0].a, b = seg[seg.length - 1].b;
    const k = v.kappa * 0.6, yaw = im.yaw - k * s, mid = im.yaw - k * s * 0.5; // the turn is assumed to be easing out
    const x = im.x - Math.sin(mid) * s, z = im.z - Math.cos(mid) * s, rx = Math.cos(yaw), rz = -Math.sin(yaw), n = Math.max(4, Math.round((b - a) / 0.5));
    let hit = 0;
    for (let i = 0; i < n; i++) { const u = a + 0.3 + ((b - a - 0.6) * i) / (n - 1); if (sim.field.stateAt(x + rx * u, z + rz * u) === UNTILLED) hit++; }
    return hit / n;
  }

  _implement(sim, dt) {
    const im = sim.implement, v = sim.vehicle, sp = Math.max(0, v.v);
    if (im.targetLower) {
      const far = Math.max(2.5, sp * E.liftLook); let crop = false;
      for (let s = 0.2; s <= far && !crop; s += 1) crop = this._crop(sim, s) > 0;
      this._lift = crop ? 0 : this._lift + dt;
      if (this._lift > E.liftWait) { sim.toggleLower(); this._lift = 0; }
      return;
    }
    if (v.v < -0.1) return;
    const lead = Math.max(E.dropMin, sp * im.def.lowerTime * E.dropLead + 0.6), hard = Math.abs(v.steer) / v.lockAt(v.v) > E.hardTurn, late = sim.field.progress > 0.9;
    let best = 0; for (let s = 0; s <= lead; s += 0.8) best = Math.max(best, this._crop(sim, s));
    if (best > (hard ? (late ? 0.12 : 0.6) : 0)) sim.toggleLower();
  }

  /** metres of straight running before the player has something to do: the end of the crop, a boundary, or a pole */
  _look(sim) {
    const v = sim.vehicle, im = sim.implement, f = sim.field, fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw), half = im.def.width / 2;
    let end = E.lookMax, gap = 0;
    for (let s = 1; s < E.lookMax; s += 1) {
      const c = this._cropAhead(f, im, fx, fz, s, half); gap = c ? 0 : gap + 1;
      if (gap >= 6) { end = s - 6; break; }
    }
    end -= half + E.turnRoom;
    for (const o of f.obstacles) {
      const dx = o.x - v.x, dz = o.z - v.z, ahead = dx * fx + dz * fz, lat = Math.abs(dx * fz - dz * fx);
      if (ahead < -4 || lat > half + o.keepR + 7) continue;
      let todo = lat < half + o.towerR + 1;
      for (let i = 0; i < 10 && !todo; i++) { const a = i * 0.6283; todo = f.stateAt(o.x + Math.cos(a) * (o.keepR + 0.6), o.z + Math.sin(a) * (o.keepR + 0.6)) === UNTILLED; }
      if (todo) end = Math.min(end, ahead - 8);
    }
    return Math.max(0, end);
  }
  _cropAhead(f, im, fx, fz, s, half) { for (let i = -2; i <= 2; i++) { const u = i * 0.45 * half; if (f.stateAt(im.x + fx * s - fz * u, im.z + fz * s + fx * u) === UNTILLED) return true; } return false; }

  /** not in the field, and nothing of it in front */
  _away_(sim) {
    const v = sim.vehicle, fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
    for (let s = 0; s <= 60; s += 3) if (sim.field.inside(v.x + fx * s, v.z + fz * s)) return false;
    return true;
  }

  /** t: {steer -1..1, held, back, tap}. Call once per frame with the game time that is about to pass. */
  controls(t, sim, dt) {
    const o = this.out, im = sim.implement, v = sim.vehicle, touched = t.held || t.back || !!t.tap; // tap: a touch that came and went since the last frame still counts
    o.throttle = 0; o.brake = 0; o.steer = t.steer; o.analog = true;
    if (sim.finished) { this.pace = 1; o.brake = 1; o.steer = 0; return o; }
    if (!this.started) { if (!touched) { this.pace = 1; return o; } this.started = true; if (im.T > 0 && !im.targetUnfold) sim.toggleFold(); }
    this._idle = touched ? 0 : this._idle + dt / this.pace; // real seconds
    if (!im.unfolded) { this.pace = 1; o.brake = Math.abs(v.v) > 0.05 ? 1 : 0; return o; }
    if (dt > 0) this._implement(sim, dt);
    if (t.back) { o.throttle = -1; this.pace = 1; this.parked = false; this._stall = 0; this.stalled = false; return o; }

    // nobody steering and the field is behind us: roll to a stop rather than off across the parish
    this._away = !touched && this._away_(sim) ? this._away + dt : 0;
    if (touched) this.parked = false; else if (this._away > E.parkWait) this.parked = true;
    if (this.parked) { this.pace = 1; o.brake = 0.5; return o; }
    if (v.v < 0.2 && im.targetLower && im.lower < 0.9) { this.pace = 1; return o; } // let it bite before pulling away

    if ((this._scan -= dt) <= 0) { this._scan = 0.05; this.clear = this._look(sim); }
    const st = sim.assist.state, orbit = st.kind === 'orbit' && st.strength > 0.3, turn = Math.abs(t.steer);
    const near = im.working && !orbit ? 1 - smooth(0, E.nearIn, this.clear) : 0;
    o.throttle = 1 - (orbit ? 0 : Math.max(E.turnEase * smooth(0.45, 0.95, turn), E.nearEase * near));
    // a turn the assist is shaping counts as held right over, and full travel is a held key: both are what its forecasts assume
    if (st.turnIn === 1 && turn > 0.5) o.steer = Math.sign(t.steer);
    // lined up on a pole and sliding toward it: a thumb throws the wheel over faster than a key, which would read as a headland
    // turn, so for the first moment give it no more wheel than the circle needs; the ring then takes hold (or it does not)
    this._slide = turn > 0.12 ? this._slide + dt : 0;
    if (st.ring >= 0 && !orbit && turn > 0.12 && this._slide < E.ringWait) {
      const p = sim.field.obstacles[st.ring], toward = (p.x - v.x) * Math.cos(v.yaw) - (p.z - v.z) * Math.sin(v.yaw);
      if (toward * o.steer > 0) { const need = 1.25 * v.steerFor(1 / (im.def.width / 2 + p.keepR - 1)) * v.soilFactor() / v.lockAt(v.v); o.steer = clamp(o.steer, -need, need); }
    }
    o.analog = Math.abs(o.steer) < 0.999;

    const calm = this._idle > E.paceWait && im.working && Math.abs(v.steer) < 0.05 && v.v > 0.6 * v.def.workSpeed * o.throttle;
    this.pace = calm ? clamp(this.clear / (Math.max(3, v.v) * E.paceT), 1, E.paceMax) : 1;
    // wedged: driving, but not getting anywhere (against a pole the wheels keep turning, so speed alone does not tell)
    if (Math.hypot(v.x - this._sx, v.z - this._sz) > 0.8) { this._sx = v.x; this._sz = v.z; this._stall = 0; } else this._stall += dt;
    this.stalled = this._stall > 1.5;
    return o;
  }
}
