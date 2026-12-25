// Vehicle: rear-axle-referenced kinematic core (held turn = exact circle, hands-off = exactly straight)
// wrapped in feel dynamics: governed engine with turbo-ish lag (lug and recover), mass, coasting, brakes,
// shaped steering (tap = precise, hold = winds on), curvature relaxation for weight, body pitch/roll springs.
import { clamp, smooth, expK } from './util.js';

const G = 9.81;
export const VEHICLE_TUNE = {
  powerK: 1.25,        // feel multiplier on rated power (gives ~2 s to work speed light)
  vPowerFloor: 1.0,    // m/s, below this drive force is traction limited anyway
  govKp: 1 / 1.1,      // full demand when 1.1 m/s under target
  govKi: 0.9,
  tauUp: 0.26, tauDown: 0.1, thrustTau: 0.11, // engine power response (s)
  roll0: 0.22, roll1: 0.018, // rolling resistance a = roll0 + roll1*|v| (m/s^2)
  eng0: 0.32, eng1: 0.085,   // driveline drag when off the power (long coast, but not endless)
  retard: 1.6,         // extra decel when above the governed target with throttle still applied
  brake: 6.8,          // m/s^2 full brake
  brakeTau: 0.07,
  shiftBeat: 0.2,      // s at rest before forward<->reverse engages
  holdTime: 0.42,      // s for a held steer input to reach full wind-on rate
  rate0: 0.3,          // initial fraction of steer rate (tap precision)
  relaxLen: 0.9,       // m, curvature relaxation length (wheels)
  relaxLenTracks: 1.35,
  relaxTau0: 0.28,     // s, relaxation when nearly stopped
  soilLock: 0.28,      // most of the steering lock that wide gear working in the soil takes away (wider turns; lift it and she is nimble)
  swing: 0.3, swingV0: 0.4, swingV1: 3.5, // articulated: rear half swings the other way as the joint bends, only near standstill
  // the slide (e-brake): the nose swings away from the way she is travelling. While it is held the wheel sets how far the tail hangs out and the
  // tyres drag her course round after the nose; let go and they bite, and she drives off wherever the nose is pointing.
  slideMin: 2.5, slideFull: 5.5,       // m/s: no slide below, all of it above
  slideW: 4.6, slideZeta: 0.72,        // the tail's swing: rad/s, damping ratio
  slideLat: 9.5,                       // m/s^2 the sliding tyres pull across, at 90 degrees
  biteLat: 17, biteTau: 0.13,          // after letting go: m/s^2 at most, and s for the last of it
  slideDrag: 1.0, slideScrub: 2.5, lockDrag: 5.2, slideTight: 2.6, // m/s^2: always, by angle, and dead ahead with the wheel straight (a plain skid); and more when the assist pulls the slide tight for a narrow till
  slideDraft: 0.55,                    // share of the pull of gear in the soil that is left while it skates
  pitchPerAccel: 0.0125, rollPerLat: 0.0058, bodyW: 9.5, bodyZeta: 0.38,
};
const T = VEHICLE_TUNE;

export class Vehicle {
  constructor(def) {
    this.def = def;
    this.tracked = def.drive === 'tracks';
    this.articulated = !!def.articulated;
    this.L = def.wheelbase;
    this._counter = this.articulated ? 0.45 : 0.8; // share of the slide the front end steers into
    this.mu = this.tracked ? 0.8 : def.duals ? 0.68 : 0.6;
    this.pm = (def.power * 1000 * T.powerK) / def.mass; // W/kg
    this.draftRef = this.pm / def.workSpeed;            // m/s^2 at load=1, v=workSpeed
    this.relax = this.tracked ? T.relaxLenTracks : T.relaxLen;
    this.wheelR = def.rearWheelR || (this.tracked ? 0.6 : 0.95);
    this._hitch = { x: 0, z: 0 };
    this.prev = { x: 0, z: 0, yaw: 0, steer: 0, artic: 0, pitch: 0, roll: 0, wheelAngle: 0, v: 0, slide: 0 };
    this.reset({ x: 0, z: 0, yaw: 0 });
  }

  reset(p) {
    this.x = p.x; this.z = p.z; this.yaw = p.yaw || 0;
    this.soil = 0; this.v = 0; this.steer = 0; this.yawRate = 0; this.artic = 0; this.kappa = 0;
    this.rpm = 0.22; this.throttle = 0; this.load = 0; this.slip = 0;
    this.pitch = 0; this.roll = 0; this.pitchV = 0; this.rollV = 0; this.wheelAngle = 0;
    this.accel = 0; this.gear = 1; this.dist = 0; this.power = 0; this.demand = 0; this.braking = 0;
    this.slide = 0; this.slideRate = 0; this.loose = false; this.hand = false;
    this._gi = 0; this._aDrive = 0; this._beat = 0; this._hold = 0; this._holdSign = 0; this._brake = 0;
    this._savePrev();
  }

  _savePrev() {
    const p = this.prev;
    p.x = this.x; p.z = this.z; p.yaw = this.yaw; p.steer = this.steer; p.artic = this.artic;
    p.pitch = this.pitch; p.roll = this.roll; p.slide = this.slide; p.wheelAngle = this.wheelAngle; p.v = this.v;
  }

  /** the way she is travelling (yaw - slide): the same as the nose unless she is sliding. slide > 0: nose to the left of it */
  get course() { return this.yaw - this.slide; }
  /** how far this machine can hang its tail out (rad) with this much steering, right now */
  slideMax() { return (this.def.slide ?? 0.95) * (1 - 0.25 * this.soil); }

  /** fraction of the steering lock left with gear working in the soil (1 = none in the ground) */
  soilFactor() { return 1 - T.soilLock * this.soil; }
  /** usable steering lock (rad) at speed */
  lockAt(speed) {
    const d = this.def;
    const k = this.tracked ? 0.14 : 0.27;
    return d.maxSteer * (1 - k * smooth(4, d.maxSpeed + 1, Math.abs(speed))) * this.soilFactor();
  }
  /** how much of the articulation swing is left at speed (rolling tyres hold the rear half on its line) */
  swingAt(speed) { return T.swing * (1 - smooth(T.swingV0, T.swingV1, Math.abs(speed))); }
  /** path curvature (1/m, + = right) of the rear axle for a wheel/articulation angle */
  curvatureFor(steer) { return this.articulated ? Math.tan(steer * 0.5) / (this.L * 0.5) : Math.tan(steer) / this.L; }
  steerFor(kappa) { return this.articulated ? 2 * Math.atan(kappa * this.L * 0.5) : Math.atan(kappa * this.L); }
  minRadius(speed) { return 1 / this.curvatureFor(this.lockAt(speed)); }

  hitch() {
    const h = this._hitch, d = this.def.rearAxleToHitch;
    h.x = this.x + Math.sin(this.yaw) * d; h.z = this.z + Math.cos(this.yaw) * d;
    return h;
  }

  step(c, load, dt) {
    this._savePrev();
    const d = this.def;
    const thr = clamp(+c.throttle || 0, -1, 1), st = clamp(+c.steer || 0, -1, 1), brk = clamp(+c.brake || 0, 0, 1);
    load = load > 0 ? load : 0;
    const sp = Math.abs(this.v);

    // ---------- e-brake ----------
    const hand = !!c.hand; this.hand = hand;
    if (hand && !this.loose && this.v > T.slideMin) { this.loose = true; this.slideRate = 0; }

    // ---------- steering: shaped rate, progressive hold, eased self-centring ----------
    const lock = this.lockAt(sp);
    // (c.cap, 0..1: the assist may limit how far a held key winds the wheel on, without changing how it winds on)
    // (sliding, the front wheels point the way she is going: the wheel in the driver's hands is asking for angle instead)
    const target = this.loose && hand ? clamp(this.slide * this._counter, -lock, lock) : st * lock * (c.cap > 0 && c.cap < 1 ? c.cap : 1);
    const stSign = st > 0.05 ? 1 : st < -0.05 ? -1 : 0;
    if (stSign !== 0 && stSign === this._holdSign) this._hold = Math.min(1, this._hold + dt / T.holdTime);
    else if (stSign !== 0) { this._holdSign = stSign; this._hold = 0; }
    else { this._hold = Math.max(0, this._hold - dt / 0.15); if (this._hold === 0) this._holdSign = 0; }
    const diff = target - this.steer;
    const prevSteer = this.steer;
    if (diff !== 0) {
      const away = Math.abs(target) > Math.abs(this.steer) && target * this.steer >= 0;
      let rate;
      if (away) {
        const rs = 1 / (1 + (sp / 15) * (sp / 15));
        // keys (raw -1/0/1) wind on progressively; analogue / assisted targets are followed directly
        const digital = !c.analog && Math.abs(st) >= 0.999;
        rate = d.steerRate * rs * (digital ? T.rate0 + (1 - T.rate0) * this._hold : 1);
      } else {
        const ease = 0.3 + 0.7 * Math.min(1, Math.abs(diff) / 0.1);
        rate = d.steerReturn * (0.55 + 0.45 * Math.min(1, sp / 3)) * ease;
      }
      const ds = rate * dt;
      this.steer = Math.abs(diff) <= ds ? target : this.steer + (diff > 0 ? ds : -ds);
    }
    if (this.articulated) this.artic = this.steer;

    // ---------- engine / longitudinal ----------
    // throttle against the direction of travel = firm braking; the gear only swaps after a short beat at rest
    let braking = hand && !this.loose ? Math.max(brk, 0.75) : brk;
    const want = thr > 0.02 ? 1 : thr < -0.02 ? -1 : 0;
    if (want !== 0 && want !== this.gear) {
      if (this.v * this.gear > 0.05) { braking = Math.max(braking, Math.abs(thr)); this._beat = 0; }
      else { braking = Math.max(braking, 0.6); this._beat += dt; if (this._beat >= T.shiftBeat) { this.gear = want; this._beat = 0; } }
    } else this._beat = 0;
    const gear = this.gear;
    const driving = braking < 0.02 && Math.abs(thr) > 0.02 && thr * gear > 0;
    const vs = this.v * gear;
    const top = gear > 0 ? (c.boost ? d.maxSpeed : d.workSpeed) : d.reverseSpeed;
    const vT = driving ? Math.abs(thr) * top : 0;
    let u = 0, err = 0;
    if (driving) {
      err = vT - vs;
      const up = T.govKp * err;
      if (up < 1 || err < 0) this._gi = clamp(this._gi + T.govKi * err * dt, 0, 1);
      u = clamp(up + this._gi, 0, 1);
    } else this._gi = 0;
    this.demand = u;
    this.power += (u - this.power) * expK(dt, u > this.power ? T.tauUp : T.tauDown);
    if (this.power < 1e-4 && u === 0) this.power = 0;
    const p = this.power;
    const trac = this.mu * G;
    const aPow = (p * this.pm) / Math.max(vs, T.vPowerFloor);
    // tyres/driveline take a moment to load up: no step in thrust, so the launch squats instead of snapping
    this._aDrive += (Math.min(trac, aPow) - this._aDrive) * expK(dt, T.thrustTau);
    if (p === 0 && this._aDrive < 1e-4) this._aDrive = 0;
    const aDrive = this._aDrive;
    this._brake += (braking - this._brake) * expK(dt, T.brakeTau);
    if (braking === 0 && this._brake < 1e-3) this._brake = 0;
    const kap = Math.abs(this.kappa);
    const scrub = (this.tracked ? 0.07 : 0.028) * sp * sp * kap;
    const skate = this.loose ? Math.min(1, Math.abs(this.slide) / 0.5) : 0;
    const draft = (1 - (1 - T.slideDraft) * skate) * load * this.draftRef * (0.45 + 0.55 * sp / d.workSpeed);
    let res = T.roll0 + T.roll1 * sp + (T.eng0 + T.eng1 * sp) * (1 - p) + scrub + draft + T.brake * this._brake;
    if (driving && err < -0.3) res += T.retard * clamp((-err - 0.3) / 1.2, 0, 1);
    if (this.loose) res += hand ? T.slideDrag + T.slideScrub * skate + T.lockDrag * (1 - skate) * (1 - Math.abs(st)) + T.slideTight * skate * Math.max(0, (c.slideGain ?? 1) - 1) : T.slideScrub * skate;
    let vNew = this.v + gear * aDrive * dt;
    const dec = res * dt;
    if (vNew > dec) vNew -= dec; else if (vNew < -dec) vNew += dec; else vNew = 0;
    this.accel = (vNew - this.v) / dt;
    this.v = vNew;
    this.throttle = thr; this.load = load; this.braking = this._brake;
    this.slip = clamp((aPow > trac ? 0.35 + 0.65 * smooth(1, 4, aPow / trac) : 0.35 * aPow / trac) * (this.tracked ? 0.5 : 1) * (p > 0.02 ? 1 : 0), 0, 1);
    // rpm: governed to the throttle, dips while the engine cannot yet meet demand (lug), recovers as power builds
    const over = u >= 1 && err > 0.4 && vs > 1.5 ? clamp((err - 0.4) / 2.5, 0, 1) : 0;
    const rpmT = 0.22 + 0.36 * Math.abs(thr) + 0.34 * p + (c.boost && driving ? 0.06 : 0) - 0.26 * clamp(u - p, 0, 1) * Math.min(1, vs / 2 + load) - 0.2 * over;
    this.rpm += (clamp(rpmT, 0.16, 1) - this.rpm) * expK(dt, 0.16);

    // ---------- kinematics (exact arc integration) ----------
    // sliding, the front wheels only turn her by what they are off the way she is going; while the tyres bite the wheel comes back in with the grip,
    // so letting go sends her where the nose was pointing and nowhere else
    const kT = this.curvatureFor(!this.loose ? this.steer : hand ? this.steer - clamp(this.slide * this._counter, -lock, lock) : st * lock * (1 - Math.min(1, Math.abs(this.slide) / 0.5)));
    const spN = Math.abs(this.v);
    this.kappa += (kT - this.kappa) * (1 - Math.exp(-dt * (spN / this.relax + 1 / T.relaxTau0)));
    if (kT === 0 && Math.abs(this.kappa) < 1e-9) this.kappa = 0;
    let w = -this.v * this.kappa;
    if (this.articulated) {
      // articulation swing: bending the joint rotates the rear half the other way, even when stopped
      const gd = (this.steer - prevSteer) / dt, lf = this.L * 0.5;
      w += this.swingAt(this.v) * (lf * gd) / (lf * Math.cos(this.steer) + lf);
    }
    if (this.loose) return this._slideStep(w, st, hand, load, dt, c.slideGain ?? 1);
    const dy = w * dt, half = dy * 0.5;
    const sinc = Math.abs(half) < 1e-6 ? 1 - half * half / 6 : Math.sin(half) / half;
    const ds = this.v * dt * sinc, mid = this.yaw + half;
    this.x -= Math.sin(mid) * ds; this.z -= Math.cos(mid) * ds;
    this.yaw += dy; this.yawRate = w;
    this.dist += spN * dt;
    this.wheelAngle += (this.v * dt) / this.wheelR;
    this._body(this.kappa, load, dt);
  }

  /** one step with the tail loose. w: yaw rate the wheels would give her with grip (dies away while the brake is held) */
  _slideStep(w, st, hand, load, dt, gain = 1) {
    const v = Math.max(this.v, 0.5);
    let turn; // how fast her course comes round
    if (hand) {
      const goal = -st * this.slideMax() * smooth(T.slideMin * 0.6, T.slideFull, this.v), W = T.slideW * (this.def.slideQuick ?? 1);
      this.slideRate += (W * W * (goal - this.slide) - 2 * T.slideZeta * W * this.slideRate) * dt;
      turn = w + (gain * T.slideLat * Math.sin(this.slide)) / v;
      this.slide = clamp(this.slide + this.slideRate * dt, -1.35, 1.35);
      this.yawRate = turn + this.slideRate;
    } else {
      // biting: the course swings round to meet the nose; the nose itself only does what the wheel says (plus the last of its swing)
      const lim = T.biteLat / v, bite = clamp(this.slide / T.biteTau, -lim, lim);
      this.slideRate *= Math.exp(-dt / 0.12);
      turn = w + bite + this.slideRate; this.slide -= bite * dt; this.yawRate = w + this.slideRate;
      if (Math.abs(this.slide) < 0.004) { this.slide = 0; this.slideRate = 0; this.loose = false; }
    }
    if (this.v < 0.4 && hand) { this.slideRate = 0; this.slide *= Math.exp(-dt / 0.5); if (Math.abs(this.slide) < 0.01) { this.slide = 0; this.loose = false; } }
    const mid = this.course; // (steps are 8 ms: the straight chord is within a millimetre)
    this.yaw += this.yawRate * dt;
    this.x -= Math.sin(mid) * this.v * dt; this.z -= Math.cos(mid) * this.v * dt;
    this.dist += Math.abs(this.v) * dt;
    this.wheelAngle += hand ? 0 : (this.v * dt) / this.wheelR; // the brake has the back wheels
    this._body(-turn / v, load, dt);
  }

  _body(kappa, load, dt) {

    // ---------- body: pitch (+ = nose up) and roll (+ = leans right), spring-damper ----------
    const W = T.bodyW, Z = T.bodyZeta;
    const pT = clamp(T.pitchPerAccel * this.accel + 0.012 * Math.min(load, 1.5), -0.09, 0.09);
    const rT = clamp(-T.rollPerLat * this.v * this.v * kappa, -0.075, 0.075);
    this.pitchV += (W * W * (pT - this.pitch) - 2 * Z * W * this.pitchV) * dt; this.pitch += this.pitchV * dt;
    this.rollV += (W * W * (rT - this.roll) - 2 * Z * W * this.rollV) * dt; this.roll += this.rollV * dt;
  }
}
