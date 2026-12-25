// Simulation: owns one run. Fixed-step, deterministic. Every input that can change the outcome (controls, fold /
// lower presses, assist mode, teleports) goes through the recorder, so makeReplay() reproduces the run exactly by
// re-simulating it (cheap: tens of microseconds per step, so 10x-50x fast-forward is free).
import { DT, clamp } from './util.js';
import { Vehicle } from './vehicle.js';
import { ImplementSim } from './implement.js';
import { FieldSim } from './field.js';
import { Assist } from './assist.js';
import { Score } from './score.js';
import { Collider } from './collide.js';

export { DT };
const MODES = ['off', 'soft', 'gps'];
const LOAD_K = 1.1; // implement minPower / tractor power -> draft load 1.0 = needs all the tractor has at work speed

export class Recorder {
  constructor() { this.reset(); }
  reset() {
    this.cap = 1024; this.n = 0; this.steps = 0; this.dt = DT;
    this.at = new Uint32Array(this.cap); this.thr = new Float32Array(this.cap); this.steer = new Float32Array(this.cap);
    this.brake = new Float32Array(this.cap); this.flags = new Uint8Array(this.cap);
    this.teleports = []; // {step, kind:'vehicle'|'implement', x, z, yaw}
  }
  push(thr, steer, brake, flags) {
    const i = this.n - 1;
    if (i < 0 || this.thr[i] !== thr || this.steer[i] !== steer || this.brake[i] !== brake || this.flags[i] !== flags) {
      if (this.n >= this.cap) {
        const cap = this.cap * 2;
        for (const k of ['at', 'thr', 'steer', 'brake', 'flags']) { const a = new this[k].constructor(cap); a.set(this[k]); this[k] = a; }
        this.cap = cap;
      }
      const j = this.n++;
      this.at[j] = this.steps; this.thr[j] = thr; this.steer[j] = steer; this.brake[j] = brake; this.flags[j] = flags;
    }
    this.steps++;
  }
  get duration() { return this.steps * this.dt; }
  get bytes() { return this.n * 17 + this.teleports.length * 32; }
}

export class Simulation {
  constructor({ fieldDef, tractorDef, implementDef, record = true }) {
    this.fieldDef = fieldDef; this.tractorDef = tractorDef; this.implementDef = implementDef;
    this.vehicle = new Vehicle(tractorDef);
    this.implement = new ImplementSim(implementDef);
    this.field = new FieldSim(fieldDef);
    this.assist = new Assist(this.field);
    this.score = new Score(this.field);
    this.collider = new Collider(this.field);
    this.events = []; this.strokes = [];
    this.recorder = record ? new Recorder() : null;
    this.loadScale = clamp((implementDef.minPower / tractorDef.power) * LOAD_K, 0, 3);
    this._c = { throttle: 0, steer: 0, brake: 0, boost: false, analog: false, pilot: false, hand: false, cap: 1 };
    this._ctx = { vehicle: this.vehicle, implement: this.implement, assist: this.assist, field: this.field, fresh: 0, overlap: 0 };
    this._pendFold = false; this._pendLower = false;
    // Route direct calls on the parts (the PM / UI call these) through the recorder.
    const sim = this, im = this.implement, ve = this.vehicle, IP = ImplementSim.prototype, VP = Vehicle.prototype;
    im.toggleFold = () => { sim._pendFold = !sim._pendFold; };
    im.toggleLower = () => { sim._pendLower = !sim._pendLower; };
    im.setFold = (b) => { if (!!b !== !!(im.targetUnfold ^ (sim._pendFold ? 1 : 0))) sim._pendFold = !sim._pendFold; };
    im.setLower = (b) => { if (!!b !== !!(im.targetLower ^ (sim._pendLower ? 1 : 0))) sim._pendLower = !sim._pendLower; };
    ve.reset = (p) => { VP.reset.call(ve, p); if (sim.recorder && !sim._quiet) sim.recorder.teleports.push({ step: sim.recorder.steps, kind: 'vehicle', x: p.x, z: p.z, yaw: p.yaw || 0 }); };
    im.reset = (v) => { IP.reset.call(im, v || ve); sim.assist.reset(); if (sim.recorder && !sim._quiet) sim.recorder.teleports.push({ step: sim.recorder.steps, kind: 'implement' }); };
    this.reset();
  }

  reset() {
    this._quiet = true;
    this.field.reset();
    this.vehicle.reset(this.fieldDef.start);
    this.implement.reset(this.vehicle);
    this._quiet = false;
    this.assist.reset(); this.score.reset(); this.collider.reset();
    this.events.length = 0; this.strokes.length = 0;
    this.time = 0; this.stepCount = 0; this.finished = false; this._finCheck = 0; this._freshT = 0;
    this._pendFold = false; this._pendLower = false;
    if (this.recorder) this.recorder.reset();
  }

  toggleFold() { this.implement.toggleFold(); }
  toggleLower() { this.implement.toggleLower(); }
  /** teleport back to the field start, keeping progress (recorded) */
  respawn() { this.vehicle.reset(this.fieldDef.start); this.implement.reset(this.vehicle); }

  /** controls: {throttle, steer, brake, boost, analog, hand (e-brake), fold?, lower?} (fold/lower are one-shot presses) */
  step(controls, dt = DT) {
    const c = this._c, im = this.implement, ve = this.vehicle, events = this.events;
    c.throttle = Math.fround(clamp(+controls.throttle || 0, -1, 1));
    c.steer = Math.fround(clamp(+controls.steer || 0, -1, 1));
    c.brake = Math.fround(clamp(+controls.brake || 0, 0, 1));
    c.boost = !!controls.boost; c.analog = !!controls.analog; c.pilot = !!controls.pilot; c.hand = !!controls.hand; c.cap = 1;
    const fold = this._pendFold !== !!controls.fold, lower = this._pendLower !== !!controls.lower;
    this._pendFold = false; this._pendLower = false;
    if (this.recorder) {
      if (this.recorder.steps === 0) this.recorder.dt = dt;
      this.recorder.push(c.throttle, c.steer, c.brake, (c.boost ? 1 : 0) | (fold ? 2 : 0) | (lower ? 4 : 0) | (c.analog ? 8 : 0) | (Math.max(0, MODES.indexOf(this.assist.mode)) << 4) | (c.pilot ? 64 : 0) | (c.hand ? 128 : 0));
    }
    if (fold) ImplementSim.prototype.toggleFold.call(im);
    if (lower) ImplementSim.prototype.toggleLower.call(im);

    ve.soil = Math.min(1, im.load * this.loadScale) * Math.min(1, im.def.width / 12); // gear in the ground resists being turned
    this.assist.step(c, ve, im, dt);
    ve.step(c, im.load * this.loadScale, dt);
    this.collider.step(ve, im, dt, events);
    im.step(ve, c, dt, events);

    // paint
    let fresh = 0, overlap = 0;
    const strokes = im.strokes();
    if (strokes.length) {
      const segs = im._cutSegs, amin = segs[0].a, bmax = segs[segs.length - 1].b, pe = this.field.passEdges;
      for (let i = 0; i < strokes.length; i++) {
        const st = strokes[i], r = this.field.paint(st);
        fresh += r.fresh; overlap += r.overlap;
        if (st.a === amin) { if (st.s0 === 0) pe.add(st.passId, 0, st.l0.x, st.l0.z, 0, true); pe.add(st.passId, 0, st.l1.x, st.l1.z, st.s1, false); }
        if (st.b === bmax) { if (st.s0 === 0) pe.add(st.passId, 1, st.r0.x, st.r0.z, 0, true); pe.add(st.passId, 1, st.r1.x, st.r1.z, st.s1, false); }
        this.strokes.push(st);
      }
    }
    const ctx = this._ctx; ctx.fresh = fresh; ctx.overlap = overlap;
    if (!this.finished) {
      this.score.step(ctx, dt, events);
      for (let i = events.length - 1; i >= 0 && events[i].type === 'bump' && !events[i]._n; i--) { events[i]._n = 1; this.score.stats.bumps++; }
      // Auto-finish only once the player has stopped turning fresh ground: the last strip of the last pass is theirs
      // to cut, it should not pop in ahead of the bar.
      if (fresh > 0) this._freshT = 0; else this._freshT += dt;
      if (this.field.progress >= 0.995 && (this._freshT > 0.4 || this.field.remaining === 0) && --this._finCheck <= 0) {
        this._finCheck = 24;
        if (this.field.canFinish()) {
          const left = this.field.remainingArea;
          this.score.finalCorners(events); // corners the last pass all but filled, judged before the specks are auto-finished
          const quads = this.field.finishSlivers();
          for (let i = 0; i < quads.length; i++) { quads[i].def = this.implementDef; this.strokes.push(quads[i]); }
          this.score.stats.area += left;
          this.finished = true;
          events.push({ type: 'complete', x: ve.x, z: ve.z, stats: { ...this.score.stats }, slivers: left });
        }
      }
    }
    this.time += dt; this.stepCount++;
  }

  /** A replay re-simulates the recorded inputs. Same shape as a Simulation, plus done / progress / duration. */
  makeReplay() { return new Replay(this); }
}

export class Replay {
  constructor(src) {
    const rec = src.recorder;
    this.rec = rec;
    this.sim = new Simulation({ fieldDef: src.fieldDef, tractorDef: src.tractorDef, implementDef: src.implementDef, record: false });
    this.total = rec.steps; this.dt = rec.dt; this.duration = rec.steps * rec.dt;
    this._i = 0; this._k = 0; this._t = 0; this._acc = 0;
    this._c = { throttle: 0, steer: 0, brake: 0, boost: false, analog: false, pilot: false, hand: false, fold: false, lower: false };
  }
  get vehicle() { return this.sim.vehicle; } get implement() { return this.sim.implement; } get field() { return this.sim.field; }
  get assist() { return this.sim.assist; } get score() { return this.sim.score; } get events() { return this.sim.events; }
  get strokes() { return this.sim.strokes; } get time() { return this.sim.time; } get finished() { return this.sim.finished; }
  get done() { return this._i >= this.total; }
  get progress() { return this.total ? this._i / this.total : 1; }

  /** advance by dt seconds of recorded time (pass dt * 10 for a 10x timelapse) */
  step(dt) {
    this._acc += dt;
    const rec = this.rec, sim = this.sim, c = this._c;
    while (this._acc >= this.dt - 1e-12 && this._i < this.total) {
      this._acc -= this.dt;
      while (this._t < rec.teleports.length && rec.teleports[this._t].step === this._i) {
        const t = rec.teleports[this._t++];
        if (t.kind === 'vehicle') sim.vehicle.reset(t); else sim.implement.reset(sim.vehicle);
      }
      while (this._k + 1 < rec.n && rec.at[this._k + 1] <= this._i) this._k++;
      const k = this._k, fl = rec.flags[k], first = rec.at[k] === this._i;
      c.throttle = rec.thr[k]; c.steer = rec.steer[k]; c.brake = rec.brake[k];
      c.boost = !!(fl & 1); c.fold = !!(fl & 2); c.lower = !!(fl & 4); c.analog = !!(fl & 8); c.pilot = !!(fl & 64); c.hand = !!(fl & 128);
      sim.assist.mode = MODES[(fl >> 4) & 3];
      sim.step(c, this.dt);
      this._i++;
    }
    if (this._i >= this.total) this._acc = 0;
  }
}
