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
  pitchPerAccel: 0.0125, rollPerLat: 0.0058, bodyW: 9.5, bodyZeta: 0.38,
};
const T = VEHICLE_TUNE;

export class Vehicle {
  constructor(def) {
    this.def = def;
    this.tracked = def.drive === 'tracks';
    this.articulated = !!def.articulated;
    this.L = def.wheelbase;
    this.mu = this.tracked ? 0.8 : def.duals ? 0.68 : 0.6;
    this.pm = (def.power * 1000 * T.powerK) / def.mass; // W/kg
    this.draftRef = this.pm / def.workSpeed;            // m/s^2 at load=1, v=workSpeed
    this.relax = this.tracked ? T.relaxLenTracks : T.relaxLen;
    this.wheelR = def.rearWheelR || (this.tracked ? 0.6 : 0.95);
    this._hitch = { x: 0, z: 0 };
    this.prev = { x: 0, z: 0, yaw: 0, steer: 0, artic: 0, pitch: 0, roll: 0, wheelAngle: 0, v: 0 };
    this.reset({ x: 0, z: 0, yaw: 0 });
  }

  reset(p) {
    this.x = p.x; this.z = p.z; this.yaw = p.yaw || 0;
    this.soil = 0; this.v = 0; this.steer = 0; this.yawRate = 0; this.artic = 0; this.kappa = 0;
    this.rpm = 0.22; this.throttle = 0; this.load = 0; this.slip = 0;
    this.pitch = 0; this.roll = 0; this.pitchV = 0; this.rollV = 0; this.wheelAngle = 0;
    this.accel = 0; this.gear = 1; this.dist = 0; this.power = 0; this.demand = 0; this.braking = 0;
    this._gi = 0; this._aDrive = 0; this._beat = 0; this._hold = 0; this._holdSign = 0; this._brake = 0;
    this._savePrev();
  }

  _savePrev() {
    const p = this.prev;
    p.x = this.x; p.z = this.z; p.yaw = this.yaw; p.steer = this.steer; p.artic = this.artic;
    p.pitch = this.pitch; p.roll = this.roll; p.wheelAngle = this.wheelAngle; p.v = this.v;
  }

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

    // ---------- steering: shaped rate, progressive hold, eased self-centring ----------
    const lock = this.lockAt(sp);
    // (c.cap, 0..1: the assist may limit how far a held key winds the wheel on, without changing how it winds on)
    const target = st * lock * (c.cap > 0 && c.cap < 1 ? c.cap : 1);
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
    let braking = brk;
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
    const draft = load * this.draftRef * (0.45 + 0.55 * sp / d.workSpeed);
    let res = T.roll0 + T.roll1 * sp + (T.eng0 + T.eng1 * sp) * (1 - p) + scrub + draft + T.brake * this._brake;
    if (driving && err < -0.3) res += T.retard * clamp((-err - 0.3) / 1.2, 0, 1);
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
    const kT = this.curvatureFor(this.steer);
    const spN = Math.abs(this.v);
    this.kappa += (kT - this.kappa) * (1 - Math.exp(-dt * (spN / this.relax + 1 / T.relaxTau0)));
    if (kT === 0 && Math.abs(this.kappa) < 1e-9) this.kappa = 0;
    let w = -this.v * this.kappa;
    if (this.articulated) {
      // articulation swing: bending the joint rotates the rear half the other way, even when stopped
      const gd = (this.steer - prevSteer) / dt, lf = this.L * 0.5;
      w += this.swingAt(this.v) * (lf * gd) / (lf * Math.cos(this.steer) + lf);
    }
    const dy = w * dt, half = dy * 0.5;
    const sinc = Math.abs(half) < 1e-6 ? 1 - half * half / 6 : Math.sin(half) / half;
    const ds = this.v * dt * sinc, mid = this.yaw + half;
    this.x -= Math.sin(mid) * ds; this.z -= Math.cos(mid) * ds;
    this.yaw += dy; this.yawRate = w;
    this.dist += spN * dt;
    this.wheelAngle += (this.v * dt) / this.wheelR;

    // ---------- body: pitch (+ = nose up) and roll (+ = leans right), spring-damper ----------
    const W = T.bodyW, Z = T.bodyZeta;
    const pT = clamp(T.pitchPerAccel * this.accel + 0.012 * Math.min(load, 1.5), -0.09, 0.09);
    const rT = clamp(-T.rollPerLat * this.v * this.v * this.kappa, -0.075, 0.075);
    this.pitchV += (W * W * (pT - this.pitch) - 2 * Z * W * this.pitchV) * dt; this.pitch += this.pitchV * dt;
    this.rollV += (W * W * (rT - this.roll) - 2 * Z * W * this.rollV) * dt; this.roll += this.rollV * dt;
  }
}
