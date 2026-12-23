// Yardstick: a human-like KEYBOARD player. Binary keys only, seeded reaction delay (150-250 ms), noisy perception,
// misjudged lines and turn-in timing (+-0.4 s). Scenarios: (a) orbit a pole from a straight pass beside it,
// (b) headland turn onto the pass beside the last one, (c) turn-in onto a field edge and out through the corner.
// usage: node dev/sim/human.mjs [seeds=60] [a|b|c|all]
import { DT, mk, run as runKeys, ready } from '../../tests/sim-helpers.mjs';
import { Easy } from '../../src/sim/easy.js';
import { makeCue, turnInCue, releaseReaches, PREDICT_TUNE } from '../../src/sim/predict.js';
import { VEHICLE_TUNE } from '../../src/sim/vehicle.js';
import { TRACTORS } from '../../src/config/tractors.js';
import { ASSIST_TUNE } from '../../src/sim/assist.js';

const TRN = process.env.TR || 'verdant';
// THUMB=1: the same people on a phone. The thumb slides instead of pressing, wobbles, takes time to cross, and only steers:
// throttle, lowering, lifting and pace come from src/sim/easy.js (the scenario's own throttle and lower presses are ignored).
const THUMB = !!process.env.THUMB;
function run(sim, secs, ctl, each) {
  if (!THUMB) return runKeys(sim, secs, ctl, each);
  const easy = new Easy(), press = sim.toggleLower.bind(sim); let thumb = 0, wob = 0, f = 0, out = null; easy.started = true; const u = rng(secs * 1e3 + sim.vehicle.x * 1e4);
  runKeys(sim, secs, (c, s, t) => {
    sim.toggleLower = () => {}; ctl(c, s, t); delete sim.toggleLower; const want = c.steer;
    wob += -wob * DT / 0.6 + 0.05 * Math.sqrt(2 * DT / 0.6) * u.n();
    const aim = want === 0 ? 0 : Math.max(-1, Math.min(1, want + (Math.abs(want) > 0.98 ? 0 : wob))), lim = 7 * DT; thumb += Math.max(-lim, Math.min(lim, aim - thumb));
    if (f++ % 2 === 0) { const held = Math.abs(thumb) > 0.02; out = { ...easy.controls({ steer: thumb, held, back: false }, s, 2 * DT) }; }
    Object.assign(c, out);
  }, each);
}
for (const k of ['steerRate','steerReturn']) if (process.env[k]) TRACTORS.find((t) => t.id === TRN)[k] = +process.env[k];
if (process.env.SL) VEHICLE_TUNE.soilLock = +process.env.SL;
const N = +(process.argv[2] || 60), WHICH = process.argv[3] || 'all';
const JIT = +(process.env.JIT ?? 0.05), LAG = +(process.env.LAG ?? 0); // guided player: anticipation error (s, sd) and a habitual extra lateness (s)
const rng = (seed) => { let a = seed >>> 0; const u = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; u.n = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(6.2831853 * u()); u.r = (a2, b) => a2 + (b - a2) * u(); return u; };
const pct = (a, p) => { if (!a.length) return NaN; const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const mean = (a) => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : NaN);
const f2 = (x) => (Number.isFinite(x) ? x.toFixed(2) : ' n/a');
const dist = (a) => `mean ${f2(mean(a))} p50 ${f2(pct(a, 0.5))} p90 ${f2(pct(a, 0.9))} max ${f2(Math.max(...a))}`;
const wrap = (a) => { a = (a + Math.PI) % (2 * Math.PI); if (a < 0) a += 2 * Math.PI; return a - Math.PI; };

/** the fingers: turns a wanted wheel position into key presses, late and coarse */
class Hands {
  constructor(u) { this.u = u; this.delay = u.r(0.15, 0.25); this.q = []; this.key = 0; this.hold = 0; this.nE = 0; this.nP = 0; }
  /** noisy, slowly wandering perception of lateral error (m) and heading (sine) */
  perceive(e, sinPsi, dt) {
    const k = dt / 1.2, s = Math.sqrt(2 * k);
    this.nE += -this.nE * k + 0.1 * s * this.u.n(); this.nP += -this.nP * k + 0.012 * s * this.u.n();
    return [e + this.nE, sinPsi + this.nP];
  }
  /** wanted wheel fraction (-1..1) -> key (-1/0/1), applied after the reaction delay */
  keyFor(want, wheelFrac, t) {
    this.q.push([t, want]);
    if (THUMB) { while (this.q.length > 1 && this.q[1][0] <= t - this.delay) this.q.shift(); const w = this.q[0][0] <= t - this.delay ? this.q[0][1] : 0; return Math.abs(w) < 0.05 ? 0 : w; }
    const TS = process.env.TS; if (this.key) this.near = 0.35 * 2 / DT; else this.near = Math.max(0, (this.near ?? 0) - 1);
    const k = !TS ? 1 : TS.startsWith('ease') ? (this.near > 0 ? +TS.slice(4) : 4) : +TS, late = this.delay * k; // timelapse: the same hands, late by k times as much game time
    while (this.q.length > 1 && this.q[1][0] <= t - late) this.q.shift();
    const w = this.q[0][0] <= t - late ? this.q[0][1] : 0;
    this.hold -= DT;
    if (this.hold > 0) return this.key;
    let key = this.key;
    const db = 0.07;
    if (w > wheelFrac + db) key = wheelFrac < -0.03 ? 0 : 1;
    else if (w < wheelFrac - db) key = wheelFrac > 0.03 ? 0 : -1;
    else if (Math.abs(w - wheelFrac) < 0.03) key = Math.abs(w) < 0.03 ? 0 : key;
    if (key !== this.key) { this.key = key; this.hold = this.u.r(0.05, 0.09) * k; }
    return this.key;
  }
}
// hands off when it looks right; a player who can see the assist has the line leaves it to work
const calm = (s, e, p) => (Math.abs(e) < 0.12 && Math.abs(p) < 0.02) || (s.assist.state.engaged && Math.abs(e) < 0.6 && Math.abs(p) < 0.1) || (s.assist.state.ready && s.assist.state.kind !== 'orbit' && Math.abs(e) < 1.5 && Math.abs(p) < 0.35);
const wheelFrac = (v) => v.steer / v.lockAt(v.v);
const wantFor = (v, kff, eR, sinPsi, Ld = 5) => Math.max(-1, Math.min(1, v.steerFor(kff - Math.max(-3, Math.min(3, eR)) / (Ld * Ld) - (2 * sinPsi) / Ld) / v.lockAt(v.v)));
const lineErr = (v, x0, z0, yaw) => { const rx = Math.cos(yaw), rz = -Math.sin(yaw); return [(v.x - x0) * rx + (v.z - z0) * rz, -Math.sin(v.yaw) * rx - Math.cos(v.yaw) * rz]; };
const arcErr = (v, cx, cz, r, dir) => { const dx = v.x - cx, dz = v.z - cz, rr = Math.hypot(dx, dz); return [-dir * (rr - r), -dir * (-Math.sin(v.yaw) * dx - Math.cos(v.yaw) * dz) / rr]; };
const untilled = (f, x0, x1, z0, z1, test) => { let n = 0; for (let iz = 0; iz < f.nz; iz++) for (let ix = 0; ix < f.nx; ix++) { const x = f.minX + (ix + 0.5) * f.cell, z = f.minZ + (iz + 0.5) * f.cell; if (x > x0 && x < x1 && z > z0 && z < z1 && f.state[iz * f.nx + ix] === 1 && (!test || test(x, z))) n++; } return n * f.cell * f.cell; };

// ---------------- (a) orbit ----------------
function orbit(seed, mode, style, tr = 'verdant', im = 'talon16') {
  const u = rng(seed), sim = mk(tr, im, 'paddock', mode), v = sim.vehicle, imp = sim.implement, hands = new Hands(u);
  const W = imp.def.width, D = v.def.rearAxleToHitch + imp.def.hitchToWork, Ra = W / 2 + Math.sqrt(3.4 * 3.4 - D * D);
  // where a player thinks the line is: anywhere from "axle tangent" to "tip brushing the pad", then misjudged a bit
  const aim = u.r(Ra, W / 2 + 3.5) + 0.35 * u.n();
  ready(sim, -aim, 31, 0.012 * u.n());
  const zTrig = 2.5 + u.r(-0.4, 0.4) * v.def.workSpeed;
  let on = false, turned = 0, lastYaw = v.yaw, done = false, tDone = 0, bumps = 0, ev = null;
  const errAll = [], errClosed = []; let maxOut = 0, maxIn = 0;
  run(sim, 34, (c, s, t) => {
    if (!on && v.z < zTrig) on = true;
    if (!on || done) { c.steer = 0; return; }
    if (style === 'hold') { c.steer = 1; return; }
    const [e, p] = arcErr(v, 0, 0, Ra, 1), [pe, pp] = hands.perceive(e, p, DT);
    c.steer = hands.keyFor(wantFor(v, 1 / Ra, pe, pp), wheelFrac(v), t);
  }, (s, t) => {
    for (const e of s.events) { if (e.type === 'bump') bumps++; if (e.type === 'orbit' && !ev) ev = e; }
    if (globalThis.DBG && on && Math.round(t / DT) % 12 === 0 && turned < 2) { const o = s.assist.sense.R.orbit, a = s.assist; console.log(t.toFixed(2), 'z', v.z.toFixed(2), 'x', v.x.toFixed(2), 'yaw', (v.yaw * 57.3).toFixed(1), a.state.kind, 'str', a.state.strength.toFixed(2), 'joined', a._orbJoined, 'valid', o.valid, 'ahead', o.ahead.toFixed(1), 'dT', o.dT.toFixed(1), 'sinT', o.sinT.toFixed(3), 'eR', o.eR.toFixed(2), 'wheel', v.steer.toFixed(3), 'tipR', Math.hypot(imp.x + (W / 2) * Math.cos(imp.yaw), imp.z - (W / 2) * Math.sin(imp.yaw)).toFixed(2)); }
    if (on && !done) {
      turned += Math.abs(v.yaw - lastYaw);
      const tipR = Math.hypot(imp.x + (W / 2) * Math.cos(imp.yaw), imp.z - (W / 2) * Math.sin(imp.yaw)), e = tipR - 3.4;
      if (imp.z < 0 || turned > 0.3) { errAll.push(Math.abs(e)); if (turned > Math.PI / 2) errClosed.push(Math.abs(e)); maxOut = Math.max(maxOut, e); maxIn = Math.max(maxIn, -e); }
      if (turned > 2 * Math.PI + 0.7) { done = true; tDone = t; }
    }
    lastYaw = v.yaw;
  });
  const ring = untilled(sim.field, -7, 7, -7, 7, (x, z) => Math.hypot(x, z) < 6);
  return { aimRel: aim - Ra, zTrig, rmsAll: Math.sqrt(mean(errAll.map((e) => e * e))), rmsClosed: Math.sqrt(mean(errClosed.map((e) => e * e))), maxOut, maxIn, ring, bumps, q: ev ? ev.quality : 0, label: ev ? ev.label : done ? 'none' : 'lost', done };
}

// ---------------- (b) headland turn onto the next pass ----------------
function passes(seed, mode, guide = false, raised = false) {
  const u = rng(seed), sim = mk(TRN, 'talon16', 'paddock', mode), v = sim.vehicle, imp = sim.implement, hands = new Hands(u);
  ready(sim, -32 + 0.25 * u.n(), 31.2, 0.012 * u.n());
  const sense = sim.assist.sense;
  const laneX = -32.1 + 15.9 + 0.5 * u.n(), R = 15.9 / 2;   // where the player THINKS the next pass is
  const zTurn = -32 - 2.4 - 1.5 + u.r(-0.4, 0.4) * 9 * 0.5, tLower = u.r(-0.3, 0.3);
  let phase = 0, dev = [], devSettle = [], lineQ = [], bumps = 0, tPhase = 0, x1 = 0, n1 = 0;
  const seeErr = 0.12 * rng(seed ^ 0x5bd1e995).n(); // (own stream: the unguided player is unchanged) how well the track can be read against a seam still 10-20 m ahead
  run(sim, 40, (c, s, t) => {
    let want = 0, e, p;
    if (phase === 0) { // pass 1 north along the west boundary (left tip on the edge)
      const o = sense.L.line; if (o.valid) { [e, p] = hands.perceive(o.eR, o.sinPsi, DT); want = calm(s, e, p) ? 0 : wantFor(v, 0, e, p); }
      if (v.z < 0) { x1 += v.x; n1++; }
      if (v.z < zTurn) { phase = 1; s.toggleLower(); }
    } else if (phase === 1) { // U-turn right, by eye
      [e, p] = arcErr(v, v0x + R, zTurn, R, 1); [e, p] = hands.perceive(e, p, DT); want = wantFor(v, 1 / R, e, p);
      c.throttle = 0.7;
      if (Math.abs(wrap(v.yaw - Math.PI)) < 0.25) { phase = 2; tPhase = t; }
    } else { // pass 2 south: first onto the judged line, then on the real seam once it is beside the tip
      const o = sense.R.line; c.throttle = 1;
      if (o.valid && o.kind === 'line' && Math.abs(o.eR) < 2) { [e, p] = hands.perceive(o.eR, o.sinPsi, DT); want = calm(s, e, p) ? 0 : wantFor(v, 0, e, p); }
      // with the guide: the bar-end track runs on ahead into the field, so its offset from the seam can be read at once
      // (only while the guide is drawn: bar going down, or ghosted while raised)
      else if (guide && mode !== 'off' && (imp.targetLower || raised)) { [e, p] = lineErr(v, x1 / n1 + 15.9 + seeErr, 0, Math.PI); [e, p] = hands.perceive(e, p, DT); want = calm(s, e, p) ? 0 : wantFor(v, 0, e, p); }
      else { [e, p] = lineErr(v, laneX, 0, Math.PI); [e, p] = hands.perceive(e, p, DT); want = wantFor(v, 0, e, p); }
      if (!imp.targetLower && imp.z > -32 - 9 * (0.9 + tLower)) s.toggleLower();
    }
    c.steer = hands.keyFor(want, wheelFrac(v), t);
  }, (s) => {
    for (const ev of s.events) { if (ev.type === 'bump') bumps++; if (ev.type === 'line' && phase === 2) lineQ.push(ev.quality); }
    if (phase === 2 && imp.working && imp.z > -31 && imp.z < 30) { const o = sense.R.line; if (o.valid && o.kind === 'line') { dev.push(Math.abs(o.dev)); if (imp.z > -12) devSettle.push(Math.abs(o.dev)); } else dev.push(1.5); }
  });
  return { dev: mean(dev), devSettle: mean(devSettle), p90: pct(dev, 0.9), sliver: untilled(sim.field, -27, -21, -31.5, 29), startGap: untilled(sim.field, -24, -8, -32, -26), lineQ: mean(lineQ), reached: imp.z > 25 };
}
let v0x = -32.1;

// ---------------- (c) turn-in onto an edge, out through the corner ----------------
function corner(seed, mode, guide = false) {
  const u = rng(seed), sim = mk(TRN, 'talon16', 'paddock', mode), v = sim.vehicle, imp = sim.implement, hands = new Hands(u);
  const x0 = 13 + u.r(-1.5, 1.5);
  ready(sim, x0, 12, 0.012 * u.n());
  const sense = sim.assist.sense, R = 9,  zLine = -32 + 8 - 0.1;
  const zStart = zLine + R + 0.5 * u.n() + u.r(-0.4, 0.4) * 6;   // misjudged + mistimed turn-in
  let phase = 0, dev = [], cq = null, settleX = null, zc = 0;
  // the player who uses the guide: sees the cue light (cueLead before the unassisted moment), presses after his usual
  // reaction delay plus an anticipation error, holds, and lets go the same way when the roll-out shows
  const cue = makeCue(), see = guide && mode !== 'off'; let tPress = null, tRel = null, pressErr = NaN, yawT = 0; const jit = () => hands.delay + JIT * u.n() + LAG;
  const over = [];
  run(sim, 18, (c, s, t) => {
    let want = 0, e, p;
    if (see && phase < 2) {
      c.steer = 0;
      if (phase === 0) {
        if (tPress === null && v.z < 2 && Math.round(t / DT) % 4 === 0 && turnInCue(cue, s.field, v, imp, 1)) {
          if (cue.early < 1.3) c.throttle = 0.6;
          if (cue.early <= PREDICT_TUNE.cueLead) { tPress = t + jit(); yawT = cue.yawT; }
        }
        if (tPress !== null && t >= tPress) { phase = 1; if (turnInCue(cue, s.field, v, imp, 1)) pressErr = cue.early; }
      }
      if (phase === 1) {
        c.throttle = 0.6; c.steer = 1;
        if (tRel === null && (s.assist.state.turnIn === 2 || (s.assist.state.turnIn === 0 && releaseReaches(v, imp, yawT, 1, PREDICT_TUNE.react, 1, 1)))) tRel = t + jit() - (s.assist.state.turnIn === 2 ? 0 : PREDICT_TUNE.react);
        if (tRel !== null && t >= tRel) { phase = 2; hands.key = 0; hands.q.length = 0; }
      }
      if (phase < 2) return;
    }
    if (phase === 0) { if (v.z < zStart + 6) c.throttle = 0.6; if (v.z < zStart) { phase = 1; zc = v.z; } }
    else if (phase === 1) {
      c.throttle = 0.6; // a player eases off for the turn; the arc is the one they actually started, late or early
      [e, p] = arcErr(v, v.x * 0 + x0 + R, zc, R, 1); [e, p] = hands.perceive(e, p, DT); want = wantFor(v, 1 / R, e, p);
      if (Math.abs(wrap(v.yaw + Math.PI / 2)) < 0.3) phase = 2;
    } else {
      const o = sense.L.line; c.throttle = 1;
      if (o.valid && o.kind === 'edge' && Math.abs(o.eR) < 2.5) { [e, p] = hands.perceive(o.eR, o.sinPsi, DT); want = calm(s, e, p) ? 0 : wantFor(v, 0, e, p); }
      else { [e, p] = lineErr(v, 0, zLine, -Math.PI / 2); [e, p] = hands.perceive(e, p, DT); want = wantFor(v, 0, e, p); }
    }
    c.steer = hands.keyFor(want, wheelFrac(v), t);
    if (globalThis.DBG && Math.round(t / DT) % 24 === 0 && phase > 0 && t < 10) console.log(t.toFixed(1), 'ph', phase, 'x', v.x.toFixed(1), 'z', v.z.toFixed(2), 'yaw', (v.yaw * 57.3).toFixed(0), 'e', e === undefined ? '-' : e.toFixed(2), 'want', want.toFixed(2), 'key', c.steer, 'edge', sense.L.line.valid ? sense.L.line.kind + sense.L.line.eR.toFixed(2) + '/' + sense.L.line.sinPsi.toFixed(2) : 'x', 'as', s.assist.state.strength.toFixed(2), s.assist.state.ready ? 'RDY' : '', 'ti', s.assist._ti, s.assist._tiLam.toFixed(2), 'tipE', (-32 - (imp.z + 8 * Math.sin(imp.yaw))).toFixed(2), 'wh', v.steer.toFixed(2));
  }, (s) => {
    for (const ev of s.events) if (ev.type === 'corner' && ev.x === 40 && ev.z === -32) cq = ev.quality;
    if (phase === 2 && imp.working && imp.x < 40) { const sd = (-32 - (imp.z + 8 * Math.sin(imp.yaw))) - 0.1, d = Math.abs(sd); dev.push(d); over.push(sd); if (settleX === null && d < 0.2) settleX = imp.x; }
  });
  const from = (settleX === null ? 40 : settleX) + 0;
  return { pressErr, short: mean(over.map((x) => Math.max(0, -x))), dev: mean(dev), settle: settleX === null ? 99 : settleX - (x0 + R), edgeGap: untilled(sim.field, x0 + R + 8, 40, -32, -30), cornerGap: untilled(sim.field, 37, 40, -32, -29), cq: cq === null ? 0 : cq, credited: cq !== null };
}

const t0 = performance.now();
const seeds = Array.from({ length: N }, (_, i) => 1000 + i * 7919);
if (WHICH === 'all' || WHICH === 'a') {
  console.log(`(a) ORBIT, ${N} seeds each. tip-to-ring error in m (closed = after the first quarter turn); ring = untilled m^2 left within 6 m of the pole`);
  for (const [mode, style, tr, im] of process.env.BRIEF ? [['off', 'feather', TRN, 'talon16'], ['soft', 'hold', TRN, 'talon16']] : [['off', 'feather', 'verdant', 'talon16'], ['soft', 'feather', 'verdant', 'talon16'], ['soft', 'hold', 'verdant', 'talon16'], ['soft', 'hold', 'goliath', 'leviathan24'], ['soft', 'hold', 'bluebell', 'featherbed6'], ['gps', 'hold', 'verdant', 'talon16']]) {
    const r = seeds.map((s) => orbit(s, mode, style, tr, im));
    const labels = {}; for (const x of r) labels[x.label] = (labels[x.label] || 0) + 1;
    console.log(` ${mode}/${style} ${tr}+${im}\n   rms closed: ${dist(r.map((x) => x.rmsClosed))}\n   rms whole : ${dist(r.map((x) => x.rmsAll))}\n   widest out: ${dist(r.map((x) => x.maxOut))}   deepest in: ${dist(r.map((x) => x.maxIn))}\n   ring left : ${dist(r.map((x) => x.ring))}   bumps ${r.filter((x) => x.bumps).length}/${N}\n   score     : q ${dist(r.map((x) => x.q))}  ${JSON.stringify(labels)}`);
  }
}
// player x build: the player ignoring the guide / using it, with turn-in shaping off (round 1 assist) / on
const VARIANTS = process.env.BRIEF ? [['ignores guide', false, true], ['uses guide   ', true, true]] : [['ignores guide, shaping off', false, false], ['ignores guide, shaping on ', false, true], ['uses guide,    shaping off', true, false], ['uses guide,    shaping on ', true, true]];
if (WHICH === 'all' || WHICH === 'b') {
  console.log(`(b) HEADLAND TURN + ADJACENT PASS, ${N} seeds. |seam error| m over pass 2; first10 = over its first 10 m; sliver = untilled m^2 left on the seam; startGap = missed at the turn-in end`);
  for (const mode of ['off', 'soft', 'gps']) for (const [name, g, raised] of mode === 'off' ? [['(no guide in off)', false, false]] : [['ignores guide', false, false], ['uses guide (drawn once the bar is going down)', true, false], ['uses guide (ghosted while raised too)', true, true]]) {
    const r = seeds.map((s) => passes(s, mode, g, raised));
    console.log(` ${mode} ${name}: seam err ${dist(r.map((x) => x.dev))} | settled part ${dist(r.map((x) => x.devSettle))}\n   sliver ${dist(r.map((x) => x.sliver))} | startGap ${dist(r.map((x) => x.startGap))} | line quality ${dist(r.map((x) => x.lineQ).filter(Number.isFinite))} | finished ${r.filter((x) => x.reached).length}/${N}`);
  }
}
if (WHICH === 'all' || WHICH === 'c') {
  console.log(`(c) TURN-IN TO AN EDGE, OUT THROUGH THE CORNER, ${N} seeds. edge err = mean |tip - edge| m along the edge; short = mean m the tip ran INSIDE the edge (the part that leaves crop); settle = m after the turn until within 0.2; gaps in m^2`);
  for (const mode of ['off', 'soft', 'gps']) for (const [name, g, shp] of mode === 'off' ? [['(no guide, no shaping in off)', false, false]] : VARIANTS) {
    ASSIST_TUNE.turnIn = shp;
    const r = seeds.map((s) => corner(s, mode, g));
    ASSIST_TUNE.turnIn = true;
    console.log(` ${mode} ${name}: edge err ${dist(r.map((x) => x.dev))} | short ${dist(r.map((x) => x.short))} | settle ${dist(r.map((x) => x.settle))}${g ? ' | pressed early(+)/late(-) s ' + dist(r.map((x) => x.pressErr)) : ''}\n   edge gap ${dist(r.map((x) => x.edgeGap))} | corner gap ${dist(r.map((x) => x.cornerGap))} | corner credited ${r.filter((x) => x.credited).length}/${N} quality ${dist(r.map((x) => x.cq))}`);
  }
}
console.log(`[${((performance.now() - t0) / 1000).toFixed(1)} s]`);

if (process.env.SUM) {
  const m = (a) => mean(a).toFixed(2), O = seeds.map((x) => orbit(x, 'soft', 'hold', TRN, 'talon16')), P0 = seeds.map((x) => passes(x, 'off')), P = seeds.map((x) => passes(x, 'soft', true)), C = seeds.map((x) => corner(x, 'soft', false));
  console.log(TRN.padEnd(9), process.env.TAG || '', 'orbit q', m(O.map((x) => x.q)), 'wide', m(O.map((x) => x.maxOut)), 'bumps', O.filter((x) => x.bumps).length, '| seam off', m(P0.map((x) => x.dev)), 'soft', m(P.map((x) => x.dev)), 'startGap', m(P.map((x) => x.startGap)), '| edge', m(C.map((x) => x.dev)), 'q', m(C.map((x) => x.cq)));
}