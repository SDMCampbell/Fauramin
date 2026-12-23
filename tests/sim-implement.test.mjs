import test from 'node:test';
import assert from 'node:assert/strict';
import { DT, mk, run, ready } from './sim-helpers.mjs';

test('unfold: staggered wings, momentum over the top, overshoot and settle, then the frame drops', () => {
  const sim = mk('verdant', 'talon16');
  const im = sim.implement, ev = [];
  assert.equal(im.wings.R.angle, 2.79); assert.equal(im.folded, true);
  sim.toggleFold(); sim.toggleLower(); // lower is queued until the wings are out
  const log = { R: [], L: [] }; let lowerStart = -1, down = -1;
  run(sim, 6, (c) => { c.throttle = 0; }, (s, t) => {
    log.R.push(im.wings.R.angle); log.L.push(im.wings.L.angle);
    for (const e of s.events) ev.push([e.type, e.section, +t.toFixed(2)]);
    if (lowerStart < 0 && im.lower > 0) lowerStart = t;
    if (down < 0 && im.lower >= 1) down = t;
  });
  const types = ev.map((e) => e[0] + (e[1] || ''));
    assert.deepEqual(types, ['unfold-start', 'wing-downR', 'wing-downL', 'unfold-done', 'lower']);
  const tR = ev[1][2], tL = ev[2][2];
  assert.ok(tR > 1.3 && tR < 1.8 && tL > 2.2 && tL < 2.8, `landings ${tR} ${tL}`);
  assert.ok(lowerStart >= tL - 0.02, 'frame waits for the wings');
  assert.ok(down - lowerStart > 0.4 && down - lowerStart < 1.2);
  // slow break-away: after 25% of its time the wing has moved < 12% of its arc; fastest in the second half
  const n = Math.round(1.35 / DT);
  assert.ok((2.79 - log.R[(n * 0.25) | 0]) / 2.79 < 0.12);
  let vmaxAt = 0, vmax = 0; for (let i = 1; i < n; i++) { const w = log.R[i - 1] - log.R[i]; if (w > vmax) { vmax = w; vmaxAt = i / n; } }
  assert.ok(vmaxAt > 0.5, `peak speed at ${vmaxAt.toFixed(2)}`);
  // overshoot below flat and ring down
  const after = log.R.slice(Math.round(tR / DT));
  const min = Math.min(...after), end = after[after.length - 1];
  assert.ok(min < -0.02 && min > -0.2, `overshoot ${min.toFixed(3)}`);
  assert.ok(Math.abs(end) < 0.004, 'settled');
  assert.ok(after.some((a, i) => i > 5 && a > 0.004), 'flexes back the other way');
  assert.equal(im.unfolded, true); assert.equal(im.segments().length, 1); assert.equal(im.segments()[0].a, -8);
});

test('fold can be reversed mid-motion with momentum; folding while down lifts first', () => {
  const sim = mk('verdant', 'talon16'), im = sim.implement;
  sim.toggleFold();
  run(sim, 1.0, (c) => { c.throttle = 0; });
  const a1 = im.wings.R.angle; assert.ok(a1 < 2.6 && a1 > 0.5);
  sim.toggleFold();
  let minA = a1, lastV = im.clockV, maxDv = 0;
  run(sim, 4, (c) => { c.throttle = 0; }, () => { minA = Math.min(minA, im.wings.R.angle); if (im.clock > 0) maxDv = Math.max(maxDv, Math.abs(im.clockV - lastV)); lastV = im.clockV; });
  assert.ok(minA < a1 - 0.02, 'carries on a little before coming back');
  assert.ok(maxDv < 0.08, 'no velocity jump');
  assert.equal(im.folded, true); assert.ok(Math.abs(im.wings.R.angle - 2.79) < 0.02);
  // unfold + lower, then ask to fold: frame must lift before the wings move
  sim.toggleFold(); sim.toggleLower(); run(sim, 6, (c) => { c.throttle = 0; });
  assert.equal(im.lower, 1);
  sim.toggleFold();
  let movedWhileDown = false;
  run(sim, 6, (c) => { c.throttle = 0; }, () => { if (im.lower > 0.05 && im.clockV !== 0) movedWhileDown = true; });
  assert.equal(movedWhileDown, false); assert.equal(im.folded, true);
  run(sim, 2, (c) => { c.throttle = 0; });
  assert.equal(im.lower, 1, 'lowers what is available again (centre only)');
});

test('Leviathan: outer wings hang off their parents; folding runs the sequence backwards', () => {
  const sim = mk('goliath', 'leviathan24'), im = sim.implement;
  sim.toggleFold();
  const order = [];
  run(sim, 5, (c) => { c.throttle = 0; }, (s) => { for (const e of s.events) if (e.type === 'wing-down') order.push(e.section); });
  assert.deepEqual(order, ['R', 'L', 'R2', 'L2']);
  assert.equal(im.flatSegments()[0].a, -12); assert.equal(im.flatSegments()[0].b, 12);
  sim.toggleFold();
  let l2First = false;
  run(sim, 0.6, (c) => { c.throttle = 0; });
  l2First = im.wings.L2.t < 1 && im.wings.L.t === 1 && im.wings.R.t === 1;
  assert.ok(l2First, 'outermost, last-out section starts folding first');
  assert.equal(im.flatSegments()[0].a, -8, 'L2 no longer flat');
  run(sim, 5, (c) => { c.throttle = 0; });
  assert.equal(im.folded, true);
});

test('partial sections: with the wings folded only the centre cuts; a wing joins the moment it lands', () => {
  const sim = mk('verdant', 'talon16', 'windrow'), im = sim.implement;
  sim.vehicle.reset({ x: 0, z: 100, yaw: 0 }); im.reset(sim.vehicle);
  sim.toggleLower();
  const widths = new Set(); let area = 0;
  run(sim, 4, null, (s) => { for (const st of s.strokes) { widths.add(st.b - st.a); } area = s.score.stats.area; });
  assert.deepEqual([...widths], [7.2]);
  const dist = 102.4 - im.z; // approx distance cut
  assert.ok(area > 7.2 * (dist - 8) && area < 7.45 * dist, `area ${area} over ${dist}`);
  // unfold on the move: lifts, unfolds, lowers again; widths seen are 7.2 then 16
  sim.toggleFold();
  const w2 = [];
  run(sim, 8, null, (s) => { for (const st of s.strokes) if (w2[w2.length - 1] !== st.b - st.a) w2.push(st.b - st.a); });
  assert.deepEqual(w2, [7.2, 16]);
});

test('strokes: fine, gap-free and continuous through a pass (straight and on an arc)', () => {
  const sim = mk('verdant', 'talon16', 'windrow');
  ready(sim, 0, 100, 0.4);
  const all = [];
  run(sim, 7, (c, s, t) => { c.steer = t > 2 ? 0.5 : 0; c.analog = true; }, (s) => { for (const st of s.strokes) all.push(st); });
  assert.ok(all.length > 200);
  const pass = all[0].passId;
  for (let i = 0; i < all.length; i++) {
    const a = all[i];
    assert.equal(a.passId, pass); assert.equal(a.a, -8); assert.equal(a.b, 8); assert.equal(a.def.id, 'talon16');
    if (i) {
      const p = all[i - 1];
      assert.equal(a.s0, p.s1); assert.equal(a.l0.x, p.l1.x); assert.equal(a.l0.z, p.l1.z); assert.equal(a.r0.x, p.r1.x); assert.equal(a.r0.z, p.r1.z);
    } else assert.equal(a.s0, 0);
    const len = a.s1 - a.s0, turn = Math.abs(Math.sin(Math.atan2(a.r1.z - a.l1.z, a.r1.x - a.l1.x) - Math.atan2(a.r0.z - a.l0.z, a.r0.x - a.l0.x)));
    assert.ok(len < 0.32 && turn < 0.03, `stroke too coarse: ${len} m ${turn} rad`);
    assert.ok(Math.abs(Math.hypot(a.r1.x - a.l1.x, a.r1.z - a.l1.z) - 16) < 1e-9);
  }
});

test('cuts only moving forward; reversing suspends the cut and a new pass starts after', () => {
  const sim = mk('verdant', 'talon16', 'windrow'), im = sim.implement;
  ready(sim, 0, 100, 0);
  let n = 0; run(sim, 3, null, (s) => { n += s.strokes.length; });
  assert.ok(n > 50 && im.working);
  const p0 = im.passId; let back = 0, minLower = 1;
  run(sim, 4, (c) => { c.throttle = -1; }, (s) => { if (s.vehicle.v < 0) { back += s.strokes.length; minLower = Math.min(minLower, im.lower); } });
  assert.equal(back, 0); assert.equal(im.working, false); assert.ok(minLower < 0.7, 'frame eases up while backing');
  assert.equal(im.targetLower, 1);
  let m = 0; run(sim, 4, null, (s) => { m += s.strokes.length; });
  assert.ok(m > 20 && im.passId === p0 + 1 && im.lower === 1);
});

test('reversible plough turns over on every lift after cutting, alternating sides', () => {
  const sim = mk('verdant', 'heritage5', 'windrow'), im = sim.implement;
  assert.equal(im.unfolded, true, 'nothing to unfold');
  sim.vehicle.reset({ x: 0, z: 100, yaw: 0 }); im.reset(sim.vehicle);
  const sides = [];
  for (let k = 0; k < 3; k++) {
    sim.toggleLower(); let side = 0, flips = 0;
    run(sim, 3, null, (s) => { for (const st of s.strokes) side = st.side; });
    sides.push(side);
    sim.toggleLower();
    let cutWhileFlipping = false;
    run(sim, 2.5, null, (s) => { for (const e of s.events) if (e.type === 'flip') flips++; if (im.flip < 1 && s.strokes.length) cutWhileFlipping = true; });
    assert.equal(flips, 1); assert.equal(cutWhileFlipping, false); assert.equal(im.flip, 1);
  }
  assert.deepEqual(sides, [1, -1, 1]);
});

test('trailed implement follows as a tractrix: exact when straight, cuts inside on a steady turn', () => {
  const sim = mk('verdant', 'ripsaw10', 'windrow'), im = sim.implement, v = sim.vehicle;
  ready(sim, 0, 100, 0);
  run(sim, 4);
  assert.ok(Math.abs(im.x) < 1e-9 && im.yaw === 0);
  assert.ok(Math.abs(v.z + 1.25 + 4.2 - im.z) < 1e-9);
  const u = v.steerFor(1 / 12) / v.lockAt(9);
  run(sim, 14, (c) => { c.steer = u; c.analog = true; });
  const Ra = 1 / v.kappa, cx = v.x + Ra * Math.cos(v.yaw), cz = v.z - Ra * Math.sin(v.yaw);
  const Rw = Math.hypot(im.x - cx, im.z - cz), expect = Math.sqrt(Ra * Ra + 1.25 * 1.25 - 4.2 * 4.2);
  assert.ok(Math.abs(Rw - expect) < 0.02, `working line radius ${Rw} vs ${expect}`);
  assert.ok(Rw < Ra - 0.5);
});

test('teleport (R key) mid-run keeps progress and never paints a stroke across the field', () => {
  const sim = mk('verdant', 'talon16', 'windrow'), im = sim.implement;
  ready(sim, 0, 100, 0);
  run(sim, 4);
  const prog = sim.field.progress, pass = im.passId; assert.ok(prog > 0.005);
  sim.vehicle.reset(sim.fieldDef.start); sim.implement.reset(sim.vehicle);
  let maxLen = 0; const ids = new Set();
  sim.toggleFold(); sim.toggleLower();
  run(sim, 10, null, (s) => { for (const st of s.strokes) { ids.add(st.passId); maxLen = Math.max(maxLen, Math.hypot(st.l1.x - st.l0.x, st.l1.z - st.l0.z)); } });
  assert.ok(maxLen < 0.4 && maxLen > 0); assert.ok(sim.field.progress > prog); assert.ok(!ids.has(pass));
  assert.equal(sim.assist.state.engaged, false);
});
