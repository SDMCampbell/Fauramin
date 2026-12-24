// One-thumb driving (src/sim/easy.js): the player only steers; everything else has to happen by itself.
import test from 'node:test'; import assert from 'node:assert/strict';
import { DT, mk, ready } from './sim-helpers.mjs';
import { Easy, speedMark, WORK } from '../src/sim/easy.js'; import { makeAutopilot } from '../src/sim/autopilot.js';
const F = 1 / 60;
/** run `secs` of real time; touch(t) -> {steer, held, tap, speed} */
function drive(sim, easy, secs, touch, each) { let acc = 0; for (let t = 0; t < secs && !sim.finished; t += F) { const c = easy.controls({ steer: 0, held: false, speed: null, ...touch(t) }, sim, F * easy.pace); acc += F * easy.pace; while (acc >= DT) { acc -= DT; sim.step(c); each?.(sim, t); sim.events.length = 0; sim.strokes.length = 0; } } }

test('waits for a touch; one quick tap unfolds, drops the till and sets off', () => {
  const sim = mk('verdant', 'talon16', 'paddock', 'soft'), e = new Easy(), z = sim.vehicle.z;
  drive(sim, e, 2, () => ({})); assert.equal(sim.vehicle.z, z); assert.equal(sim.implement.targetUnfold, 0);
  let first = true; drive(sim, e, 6, () => { const tap = first; first = false; return { tap }; });
  assert.ok(sim.implement.unfolded && sim.implement.working && sim.vehicle.v > 4, `v ${sim.vehicle.v}`);
});
test('lifts at the headland, and drops again in time for the next pass', () => {
  const sim = mk('verdant', 'talon16', 'paddock', 'soft'), e = new Easy(), log = []; e.started = true; ready(sim, -32, 10);
  // straight out of the top, a U-turn to the right, and back in beside the first pass
  drive(sim, e, 26, () => { const v = sim.vehicle; return v.z < -36 && v.yaw > -2.95 && v.x < -10 ? { steer: 0.62, held: true } : {}; }, (s) => { for (const q of s.events) if (q.type === 'lift' || q.type === 'soil-enter') log.push([q.type, +q.z.toFixed(1)]); });
  if (log[0]?.[0] === 'soil-enter' && log[0][1] > 0) log.shift(); // setting off
  assert.equal(log[0]?.[0], 'lift', JSON.stringify(log)); assert.ok(log[0][1] < -31.5, 'not before the edge'); assert.equal(log[1]?.[0], 'soil-enter'); assert.ok(log[1][1] < -30.5, `back in the ground at the edge: ${JSON.stringify(log)}`);
});
test('clear straights run faster; a thumb on the screen, a pole or the end of the crop bring it back', () => {
  const sim = mk('verdant', 'talon16', 'windrow', 'soft'), e = new Easy(); e.started = true; ready(sim, 20, 120); let top = 1, atEnd = 9;
  drive(sim, e, 30, () => ({}), (s) => { top = Math.max(top, e.pace); if (s.vehicle.z < -112 && s.vehicle.z > -145) atEnd = Math.min(atEnd, e.pace); }); assert.ok(top > 2.8, `top ${top}`); assert.equal(atEnd, 1);
  const b = mk('verdant', 'talon16', 'windrow', 'soft'), f = new Easy(); f.started = true; ready(b, 20, 120); drive(b, f, 5, () => ({ held: true })); assert.equal(f.pace, 1);
});
test('left alone outside the field it stops; a touch sets it off again', () => {
  const sim = mk('verdant', 'talon16', 'paddock', 'soft'), e = new Easy(); e.started = true; ready(sim, 0, 40, Math.PI, false);
  drive(sim, e, 8, () => ({})); assert.ok(e.parked && Math.abs(sim.vehicle.v) < 0.05); drive(sim, e, 2, () => ({ held: true, steer: 1 })); assert.ok(!e.parked && sim.vehicle.v > 1);
});
test('the speed bar: down brakes, then reverses; the middle holds still; letting go hands speed back', () => {
  const sim = mk('goliath', 'talon16', 'paddock', 'soft'), e = new Easy(); e.started = true; ready(sim, 20, 10); drive(sim, e, 2, () => ({})); drive(sim, e, 3.5, () => ({ speed: -1 })); assert.ok(sim.vehicle.v < -1); drive(sim, e, 3, () => ({})); assert.ok(sim.vehicle.v > 1);
  drive(sim, e, 2.5, () => ({ speed: 0 })); const z = sim.vehicle.z; drive(sim, e, 2, () => ({ speed: 0 })); assert.ok(Math.abs(sim.vehicle.z - z) < 0.02 && !e.stalled); drive(sim, e, 3, () => ({})); assert.ok(sim.vehicle.v > 1);
});
test('the speed bar: the tractor settles at the speed the finger points to, slow, working and fast', () => {
  for (const u of [-0.9, 0.2, 0.4, WORK, 0.8, 1]) {
    const sim = mk('verdant', 'talon16', 'windrow', 'soft'), e = new Easy(); e.started = true; ready(sim, 20, 120); drive(sim, e, 4, () => ({ speed: u, held: true })); // holding the wheel straight as well
    const got = speedMark(sim.vehicle.def, sim.vehicle.v, e.pace); assert.ok(Math.abs(got - u) < 0.1, `asked ${u}, got ${got}`);
  }
});
test('flat out, a hard turn that nothing is holding for you brings time back', () => {
  const sim = mk('verdant', 'talon16', 'windrow', 'off'), e = new Easy(); e.started = true; ready(sim, 20, 120); drive(sim, e, 2, () => ({ speed: 1 })); assert.equal(e.pace, 3); drive(sim, e, 0.2, () => ({ speed: 1, steer: 1, held: true })); assert.ok(e.pace <= 1.5);
});
for (const tr of ['verdant', 'bluebell', 'goliath', 'rustler']) for (const rate of [7, 999]) test(`a held thumb closes a circle: ${tr}, ${rate > 99 ? 'flicked' : 'slid'}`, () => {
  for (const ahead of [5, 2, 0]) {
    const sim = mk(tr, 'talon16', 'paddock', 'soft'), e = new Easy(); e.started = true; ready(sim, -10.8, 28); let th = 0, bumps = 0, on = false;
    drive(sim, e, 26, () => { if (sim.vehicle.z < ahead) on = true; if (on) th = Math.min(1, th + rate * F); return { steer: th, held: true }; }, (s) => { for (const q of s.events) if (q.type === 'bump') bumps++; });
    assert.ok(Math.abs(sim.vehicle.yaw) > 6.2, `ahead ${ahead}: turned ${sim.vehicle.yaw}`); assert.equal(bumps, 0, `ahead ${ahead}`);
  }
});
test('a whole field needs nothing but steering, and replays exactly', () => {
  const sim = mk('verdant', 'talon16', 'paddock', 'soft'), e = new Easy(), p = makeAutopilot(sim); // the autopilot lends its steering only
  drive(sim, e, 400, () => { const s = p.controls(F).steer; return { steer: Math.abs(s) < 0.06 ? 0 : s, held: Math.abs(s) >= 0.06 || !e.started }; });
  assert.ok(sim.finished, `progress ${sim.field.progress}`);
  const r = sim.makeReplay(); while (!r.done) { r.step(DT * 50); r.events.length = 0; r.strokes.length = 0; } assert.equal(r.finished, true); assert.equal(r.field.remaining, sim.field.remaining); assert.equal(r.vehicle.x, sim.vehicle.x);
});
test('a slotted lever holds its speed with no finger down, through turns too, yet still parks when it is left to drive away', () => {
  const sim = mk('verdant', 'talon16', 'windrow', 'soft'), e = new Easy(); e.started = true; ready(sim, 20, 120); drive(sim, e, 5, () => ({ speed: 0.4 })); assert.ok(Math.abs(speedMark(sim.vehicle.def, sim.vehicle.v, e.pace) - 0.4) < 0.06);
  drive(sim, e, 1.5, () => ({ speed: 0.4, steer: 0.5, held: true })); assert.ok(Math.abs(speedMark(sim.vehicle.def, sim.vehicle.v, e.pace) - 0.4) < 0.08);
  const b = mk('verdant', 'talon16', 'paddock', 'soft'), f = new Easy(); f.started = true; ready(b, 0, 40, Math.PI, false); drive(b, f, 9, () => ({ speed: 0.8 })); assert.ok(f.parked && Math.abs(b.vehicle.v) < 0.05); drive(b, f, 2, () => ({ speed: 0.8, held: true })); assert.ok(b.vehicle.v > 1);
});
