// The slide: pull the e-brake with the wheel over and the tail hangs out; let go and she drives off where the nose points.
import test from 'node:test'; import assert from 'node:assert/strict';
import { mk, ready, run, TRACTORS } from './sim-helpers.mjs';
const rolling = (t, down = false, mode = 'soft', im = 'talon16') => { const s = mk(t, im, 'paddock', mode); ready(s, 32, 45, 0, down); run(s, 4, () => {}); return s; };
for (const { id } of TRACTORS) test(`${id}: hangs its tail out, holds the angle, and grips again where the nose points`, () => {
  for (const dir of [1, -1]) {
    const s = rolling(id), v = s.vehicle, y0 = v.yaw; run(s, 1.2, (c) => { c.steer = dir; c.hand = true; });
    assert.ok(v.loose && Math.abs(v.slide) > 0.8 * v.slideMax() && Math.sign(v.slide) === -dir, `slide ${v.slide}`); assert.ok(Math.sign(v.yaw - y0) === -dir);
    const a = v.slide; run(s, 1, (c) => { c.steer = dir; c.hand = true; }); assert.ok(Math.abs(v.slide - a) < 0.12, 'steady'); assert.ok(v.v > 0.6 * v.def.workSpeed, `keeps its speed: ${v.v}`);
    const nose = v.yaw; run(s, 1.1, (c) => { c.steer = 0; c.hand = false; }); assert.equal(v.loose, false); assert.equal(v.slide, 0); assert.ok(Math.abs(v.yaw - nose) < 0.1, `nose moved ${v.yaw - nose}`);
  }
});
test('straight ahead the e-brake is just a brake, and it does nothing sideways at a crawl or in reverse', () => {
  const s = rolling('verdant'), v = s.vehicle, x = v.x; run(s, 1.5, (c) => { c.hand = true; }); assert.ok(v.v < 5.5 && Math.abs(v.x - x) < 0.1 && Math.abs(v.slide) < 0.01);
  const r = mk('verdant', 'talon16', 'paddock', 'soft'); ready(r, 32, 0, 0, false); run(r, 3, (c) => { c.throttle = -1; }); run(r, 2, (c) => { c.throttle = -1; c.hand = true; c.steer = 1; }); assert.equal(r.vehicle.slide, 0); assert.ok(!r.vehicle.loose); assert.ok(Math.abs(r.vehicle.v) < 0.5, 'held by the brake');
});
test('a run full of drifts replays exactly, and the numbers stay sane into poles and off the farm', () => {
  for (const [t, im, x] of [['verdant', 'talon16', 0], ['goliath', 'leviathan24', 8], ['bluebell', 'heritage5', -30], ['rustler', 'ripsaw10', 3]]) {
    const s = mk(t, im, 'paddock', 'soft'); ready(s, x, 45, 0, true); run(s, 45, (c, q, k) => { c.hand = k % 5 > 2.2 && k % 5 < 4; c.steer = Math.sin(k * 0.9) > 0.2 ? 1 : Math.sin(k * 0.5) > 0.4 ? -1 : 0; }, () => { const v = s.vehicle; assert.ok(Number.isFinite(v.x + v.z + v.yaw + v.v + v.slide) && Math.abs(v.slide) <= 1.35 && v.v < 14 && v.v > -6); });
    const r = s.makeReplay(); while (!r.done) { r.step(0.5); r.events.length = 0; r.strokes.length = 0; } assert.equal(r.vehicle.x, s.vehicle.x); assert.equal(r.vehicle.yaw, s.vehicle.yaw); assert.equal(r.field.remaining, s.field.remaining);
  }
});
test('the steering assist keeps its hands off a slide, and takes the line again afterwards', () => {
  const s = rolling('verdant', true), v = s.vehicle; run(s, 1.5, (c) => { c.steer = 1; c.hand = true; }, () => { if (v.loose) assert.ok(s.assist.state.strength < 0.9); }); assert.ok(s.assist.state.strength < 0.01);
});
// ---- landing on the next pass ----
const pass = (t, im, mode = 'soft', x = 8) => { const s = mk(t, im, 'windrow', mode); ready(s, x, 120, 0, true); run(s, 6, () => {}); return s; };
for (const [t, im] of [['verdant', 'talon16'], ['goliath', 'leviathan24'], ['rustler', 'ripsaw10'], ['bluebell', 'heritage5']]) test(`${t} + ${im}: half a turn on the brake lands beside the last pass and stays there`, () => {
  for (const dir of [1, -1]) {
    const s = pass(t, im), v = s.vehicle, x0 = v.x; let at = null; run(s, 11, (c, q, k) => { const on = at === null || k - at < 0.6; c.steer = on ? dir : 0; c.hand = on; }, (q, k) => { if (s.assist.state.landed) at ??= k; });
    assert.ok(at !== null, 'never came round'); assert.ok(Math.abs((v.x - x0) * dir - (s.implement.def.width - 0.1)) < 0.12, `ended ${v.x - x0} across`);
  }
});
test('keep holding past the notch and she slides on; with the assist off nothing is caught', () => {
  const s = pass('verdant', 'talon16'), v = s.vehicle, y = v.yaw; run(s, 8, (c) => { c.steer = 1; c.hand = true; }); assert.ok(Math.abs(v.yaw - y) > 4.5, `turned ${v.yaw - y}`);
  const o = pass('verdant', 'talon16', 'off'); let hit = false; run(o, 6, (c) => { c.steer = 1; c.hand = true; }, () => { hit ||= o.assist.state.landed; }); assert.equal(hit, false);
});
test('letting go before she is round is always obeyed', () => {
  const s = pass('verdant', 'talon16'), v = s.vehicle; run(s, 1.5, (c) => { c.steer = 1; c.hand = true; }); const nose = v.yaw; run(s, 1.2, (c) => { c.steer = 0; c.hand = false; }); assert.ok(Math.abs(v.yaw - nose) < 0.1 && !v.loose);
});

test('a landed drift is a moment worth points; sliding about for fun is neither rewarded nor punished', () => {
  for (const [t, im] of [['verdant', 'talon16'], ['goliath', 'leviathan24'], ['rustler', 'ripsaw10'], ['bluebell', 'heritage5']]) {
    const s = pass(t, im), got = []; let at = null; run(s, 13, (c, q, k) => { const on = at === null || k - at < 0.5; c.steer = on ? 1 : 0; c.hand = on; }, (q, k) => { if (s.assist.state.landed) at ??= k; got.push(...s.events.filter((e) => e.type === 'drift')); });
    assert.equal(got.length, 1, t); assert.ok(got[0].quality > (t === 'bluebell' ? 0.6 : 0.85) && got[0].turn > 2.5, `${t} ${JSON.stringify(got[0])}`); assert.equal(s.score.stats.drifts, 1);
  }
  const s = pass('verdant', 'talon16'), p = []; run(s, 12, (c, q, k) => { c.steer = k % 3 < 1.5 ? 1 : -1; c.hand = true; }, () => p.push(...s.events.filter((e) => e.type === 'drift'))); assert.equal(p.length, 0); assert.equal(s.score.stats.drifts, 0);
});
test('a landed drift replays to the same place, notch and all', () => {
  for (const mode of ['soft', 'gps']) {
    const s = pass('verdant', 'talon16', mode), v = s.vehicle; let at = null; run(s, 11, (c, q, k) => { const on = at === null || k - at < 0.6; c.steer = on ? -1 : 0; c.hand = on; }, (q, k) => { if (s.assist.state.landed) at ??= k; }); assert.ok(at !== null);
    const r = s.makeReplay(); while (!r.done) { r.step(0.5); r.events.length = 0; r.strokes.length = 0; } assert.equal(r.vehicle.x, v.x); assert.equal(r.vehicle.yaw, v.yaw); assert.equal(r.field.remaining, s.field.remaining);
  }
});
