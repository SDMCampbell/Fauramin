import test from 'node:test';
import assert from 'node:assert/strict';
import { makeAutopilot } from '../src/sim/autopilot.js';
import { DT, mk, run } from './sim-helpers.mjs';

const hashStrokes = (h, strokes) => { for (const s of strokes) for (const p of [s.l0, s.r0, s.l1, s.r1]) { h.n++; h.sx += p.x * (1 + (h.n % 7)); h.sz += p.z * (1 + (h.n % 5)); } h.sx += strokes.length; };

test('replay reproduces the run exactly (strokes, pose, score) and fast-forwards cheaply', () => {
  const sim = mk('verdant', 'talon16', 'paddock', 'soft'), ap = makeAutopilot(sim);
  const h = { n: 0, sx: 0, sz: 0 }; const events = [];
  let step = 0;
  while (!ap.done && sim.time < 200) {
    const c = ap.controls(DT);
    // a human touch as well: direct part calls, an assist change and a teleport mid-run all have to be captured
    if (step === 700) sim.assist.mode = 'gps';
    if (step === 1500) sim.implement.toggleLower();
    if (step === 1560) sim.implement.toggleLower();
    if (step === 9000) { sim.vehicle.reset(sim.fieldDef.start); sim.implement.reset(sim.vehicle); }
    sim.step(c); step++;
    hashStrokes(h, sim.strokes); for (const e of sim.events) events.push(e.type);
    sim.events.length = 0; sim.strokes.length = 0;
  }
  assert.ok(sim.recorder.steps === step && step > 5000);
  assert.ok(sim.recorder.bytes < step * 20, 'log is compact');
  for (const speed of [1, 16]) {
    const rp = sim.makeReplay(), h2 = { n: 0, sx: 0, sz: 0 }, ev2 = [];
    assert.ok(rp.vehicle && rp.implement && rp.field && rp.score && rp.assist && Array.isArray(rp.events) && Array.isArray(rp.strokes));
    assert.ok(Math.abs(rp.duration - sim.time) < 1e-6);
    let calls = 0; const t0 = performance.now();
    while (!rp.done) { rp.step(DT * speed); calls++; hashStrokes(h2, rp.strokes); for (const e of rp.events) ev2.push(e.type); rp.events.length = 0; rp.strokes.length = 0; }
    const ms = performance.now() - t0;
    assert.equal(h2.n, h.n); assert.equal(h2.sx, h.sx); assert.equal(h2.sz, h.sz);
    assert.deepEqual(ev2, events);
    assert.equal(rp.vehicle.x, sim.vehicle.x); assert.equal(rp.vehicle.z, sim.vehicle.z); assert.equal(rp.vehicle.yaw, sim.vehicle.yaw);
    assert.equal(rp.field.progress, sim.field.progress); assert.equal(rp.finished, sim.finished); assert.equal(rp.progress, 1);
    assert.deepEqual({ ...rp.score.stats }, { ...sim.score.stats });
    if (speed === 16) { assert.ok(calls < step / 15); assert.ok(ms / calls < 4, `a 16x frame costs ${(ms / calls).toFixed(2)} ms`); }
  }
});

test('simulation.reset starts a clean run and a clean recording', () => {
  const sim = mk('verdant', 'talon16', 'paddock', 'soft');
  sim.toggleFold(); sim.toggleLower(); run(sim, 8);
  assert.ok(sim.field.progress > 0);
  sim.reset();
  assert.equal(sim.field.progress, 0); assert.equal(sim.time, 0); assert.equal(sim.recorder.steps, 0); assert.equal(sim.implement.folded, true);
  assert.equal(sim.vehicle.x, sim.fieldDef.start.x); assert.equal(sim.score.stats.points, 0); assert.equal(sim.finished, false);
});

test('step cost: well under 50 us average including painting, edge sensing, assist and score', () => {
  const sim = mk('verdant', 'talon16', 'windrow', 'soft'), ap = makeAutopilot(sim);
  for (let i = 0; i < 3000; i++) { sim.step(ap.controls(DT)); sim.events.length = 0; sim.strokes.length = 0; } // warm up
  let n = 0, working = 0; const t0 = performance.now();
  while (n < 20000) { sim.step(ap.controls(DT)); n++; if (sim.implement.working) working++; sim.events.length = 0; sim.strokes.length = 0; }
  const us = (performance.now() - t0) * 1000 / n;
  console.log(`sim step (incl. autopilot): ${us.toFixed(1)} us average over ${n} steps, ${(working / n * 100).toFixed(0)}% of them cutting`);
  assert.ok(working > n * 0.6);
  assert.ok(us < 50, `${us.toFixed(1)} us per step`);
});
