import test from 'node:test';
import assert from 'node:assert/strict';
import { DT, mk, run, ready } from './sim-helpers.mjs';
import { makePath, predictPath, makeCue, turnInCue, makeEdge, findEdgeAhead, makeRingCue, ringCue, PREDICT_TUNE } from '../src/sim/predict.js';

const tips = (imp) => { const s = imp.flatSegments(), a = s[0].a, b = s[s.length - 1].b, c = Math.cos(imp.yaw), sn = -Math.sin(imp.yaw); return [imp.x + a * c, imp.z + a * sn, imp.x + b * c, imp.z + b * sn]; };

test('predicted bar-end tracks match what the sim then does (mounted, trailed, articulated, tracked)', () => {
  for (const [tr, im] of [['verdant', 'talon16'], ['verdant', 'ripsaw10'], ['goliath', 'leviathan24'], ['rustler', 'talon16'], ['bluebell', 'featherbed6']]) {
    for (const [steer, hold] of [[1, 0.9], [-1, 1.3], [0, 0]]) {
      const sim = mk(tr, im, 'windrow', 'off'), v = sim.vehicle, imp = sim.implement;
      ready(sim, 0, 100, 0); run(sim, 5);
      const P = makePath(80); predictPath(P, v, imp, steer, { hold, length: 24 });
      assert.ok(P.n > 40 && P.n <= 80);
      let worst = 0, k = 1, s = 0, px = v.x, pz = v.z;
      run(sim, 4, (c, _, t) => { c.steer = t < hold ? steer : 0; }, () => {
        s += Math.hypot(v.x - px, v.z - pz); px = v.x; pz = v.z;
        while (k < P.n && s >= P.s[k]) { const [lx, lz, rx, rz] = tips(imp); worst = Math.max(worst, Math.hypot(lx - P.lx[k], lz - P.lz[k]), Math.hypot(rx - P.rx[k], rz - P.rz[k])); k++; }
      });
      assert.ok(k > 40, 'compared along the track');
      assert.ok(worst < (steer ? 0.45 : 0.1), `${tr}+${im} steer ${steer}: worst end error ${worst.toFixed(3)} m over ${P.s[k - 1].toFixed(0)} m`);
    }
  }
});

test('prediction leaves the sim untouched and is repeatable', () => {
  const sim = mk('verdant', 'talon16', 'paddock', 'soft'), v = sim.vehicle;
  ready(sim, 10, 20, 0); run(sim, 3);
  const before = JSON.stringify([v.x, v.z, v.yaw, v.steer, v.kappa, v._hold, sim.implement.x, sim.implement.yaw]);
  const A = makePath(), B = makePath(), cue = makeCue();
  predictPath(A, v, sim.implement, 1, { hold: 1 }); turnInCue(cue, sim.field, v, sim.implement, 1); predictPath(B, v, sim.implement, 1, { hold: 1 });
  assert.equal(JSON.stringify([v.x, v.z, v.yaw, v.steer, v.kappa, v._hold, sim.implement.x, sim.implement.yaw]), before);
  assert.deepEqual(Array.from(A.lx.subarray(0, A.n)), Array.from(B.lx.subarray(0, B.n)));
});

test('edge ahead: the boundary, or sooner an earlier pass lying across the way', () => {
  const sim = mk('verdant', 'talon16', 'paddock', 'off'), e = makeEdge();
  ready(sim, 10, 0, 0);
  assert.ok(findEdgeAhead(e, sim.field, sim.vehicle, sim.implement));
  assert.equal(e.kind, 'edge'); assert.ok(Math.abs(e.nz + 1) < 1e-9); assert.ok(Math.abs(e.dist - (sim.implement.z + 32)) < 1e-6);
  // lay a headland pass along the north edge, then come at it from the south
  ready(sim, -30, -24, -Math.PI / 2); run(sim, 7.5);
  ready(sim, 10, 10, 0, false);
  assert.ok(findEdgeAhead(e, sim.field, sim.vehicle, sim.implement));
  assert.equal(e.kind, 'line'); assert.ok(e.nz < -0.99); assert.ok(Math.abs(e.qz + 16) < 0.3, `pass edge at z ${e.qz.toFixed(2)}`);
});

// drive north at the north edge, press and hold RIGHT `early` seconds before the cue moment, let go shortly after the roll-out
function turnIn(mode, early, { tr = 'verdant', im = 'talon16', x = 12, release = 0.25, keep = false } = {}) {
  const sim = mk(tr, im, 'paddock', mode), v = sim.vehicle, imp = sim.implement, cue = makeCue(), half = imp.def.width / 2;
  ready(sim, x, 20, 0);
  let pressed = null, rel = null, seen = 0; const past = [];
  run(sim, 10, (c, s, t) => {
    c.steer = 0;
    if (pressed === null && turnInCue(cue, s.field, v, imp, 1) && cue.early <= early) pressed = t;
    if (pressed !== null && (keep || rel === null || t < rel)) c.steer = 1;
    if (pressed !== null && rel === null && (s.assist.state.turnIn === 2 || Math.abs(v.yaw + Math.PI / 2) < 0.12)) rel = t + release;
  }, (s) => { seen = Math.max(seen, s.assist.state.turnIn); if (rel !== null && Math.abs(v.yaw + Math.PI / 2) < 0.03 && imp.x < 36) past.push(-32 - (imp.z + half * Math.sin(imp.yaw))); });
  return { sim, past, seen, min: Math.min(...past), max: Math.max(...past), yaw: v.yaw };
}

test('turn-in cue + shaping: a held turn started a little early lands the outer end flush on the edge', () => {
  for (const mode of ['soft', 'gps']) for (const early of [0.02, 0.1, 0.2, 0.3]) {
    const r = turnIn(mode, early);
    assert.equal(r.seen, 2, `${mode} early ${early}: shaped and rolled out`);
    assert.ok(r.past.length > 100);
    assert.ok(r.min > -0.12 && r.max < 0.3, `${mode} early ${early}: end ran ${r.min.toFixed(2)}..${r.max.toFixed(2)} m past the edge (0.1 is ideal)`);
  }
  for (const [tr, im, x] of [['bluebell', 'featherbed6', 20], ['rustler', 'talon16', 12], ['goliath', 'leviathan24', 22]]) {
    const r = turnIn('soft', 0.15, { tr, im, x });
    assert.equal(r.seen, 2);
    assert.ok(r.min > -0.2 && r.max < 0.45, `${tr}+${im}: ${r.min.toFixed(2)}..${r.max.toFixed(2)}`);
  }
});

test('without shaping the same early turn falls short, and off never shapes', () => {
  const r = turnIn('off', 0.2);
  assert.equal(r.seen, 0);
  assert.ok(r.max < -0.8, `off: fell ${(-r.max).toFixed(2)} m short`);
});

test('shaping yields: never without a key, never against one, not while lifted, and a key kept down gets the wheel back', () => {
  // hands off straight at the edge: the wheel is never touched
  const a = mk('verdant', 'talon16', 'paddock', 'soft'); ready(a, 12, 20, 0);
  let wheel = 0; run(a, 4.5, null, (s) => { wheel = Math.max(wheel, Math.abs(s.vehicle.steer)); assert.equal(s.assist.state.turnIn, 0); });
  assert.equal(wheel, 0);
  // the other key ends it at once and gets full, key-shaped lock
  const b = mk('verdant', 'talon16', 'paddock', 'soft'), cue = makeCue(); ready(b, 12, 20, 0);
  let t0 = null, flipped = null;
  run(b, 9, (c, s, t) => { c.steer = 0; if (t0 === null && turnInCue(cue, s.field, s.vehicle, s.implement, 1) && cue.early < 0.2) t0 = t; if (t0 !== null) c.steer = t < t0 + 0.6 ? 1 : -1; },
    (s, t, c) => { if (t0 !== null && t > t0 + 0.6 + 2 * DT) { assert.equal(s.assist.state.turnIn, 0); assert.equal(c.steer, -1); assert.ok(!(c.cap < 1)); if (flipped === null) flipped = t; } });
  assert.ok(flipped !== null && b.vehicle.steer < -0.4);
  // implement lifted (a headland turn): nothing is shaped, the turn is the player's
  const c2 = mk('verdant', 'talon16', 'paddock', 'soft'); ready(c2, 12, 20, 0, false);
  let seen = 0; run(c2, 6, (c, s, t) => { c.steer = t > 2.2 ? 1 : 0; }, (s) => { seen = Math.max(seen, s.assist.state.turnIn); });
  assert.equal(seen, 0); assert.ok(Math.abs(c2.vehicle.steer) > 0.5, 'full lock was available');
  // key never released: after the short roll-out the wheel winds on again (the turn carries on round)
  const k = turnIn('soft', 0.15, { keep: true });
  assert.equal(k.seen, 2); assert.ok(k.yaw < -Math.PI * 0.75, `kept turning: yaw ${(k.yaw * 57.3).toFixed(0)}`);
  // never more lock than the key asks for, and a tap is still a tap
  const d = mk('verdant', 'talon16', 'paddock', 'soft'), e = mk('verdant', 'talon16', 'paddock', 'off');
  for (const s of [d, e]) { ready(s, 12, 20, 0); run(s, 3.05); run(s, 0.1, (c) => { c.steer = 1; }); run(s, 0.6, (c) => { c.steer = 0; }); }
  assert.ok(Math.abs(d.vehicle.yaw - e.vehicle.yaw) < 1e-9, 'a 0.1 s tap near the turn-in point is untouched');
});

test('pole cue: lined up on the orbit circle, counts down to the turn', () => {
  const sim = mk('verdant', 'talon16', 'paddock', 'soft'), R = makeRingCue();
  ready(sim, -10.4, 31, 0); run(sim, 2.5);
  assert.ok(ringCue(R, sim.field, sim.vehicle, sim.implement));
  assert.equal(R.side, 1); assert.ok(Math.abs(R.off) < 0.3, `off ${R.off.toFixed(2)}`); assert.ok(R.early > 0.7);
  const e0 = R.early; run(sim, 0.5); ringCue(R, sim.field, sim.vehicle, sim.implement);
  assert.ok(e0 - R.early > 0.4 && e0 - R.early < 0.8, `${e0} -> ${R.early}`);
});

test('replay reproduces a shaped turn-in exactly', () => {
  const r = turnIn('soft', 0.15), sim = r.sim, rp = sim.makeReplay();
  while (!rp.done) rp.step(1);
  assert.equal(rp.vehicle.x, sim.vehicle.x); assert.equal(rp.vehicle.yaw, sim.vehicle.yaw); assert.equal(rp.field.progress, sim.field.progress);
});

test('insisting: letting go and pressing the same way again gives the player full lock', () => {
  const sim = mk('verdant', 'talon16', 'paddock', 'soft'), cue = makeCue(); ready(sim, 12, 20, 0);
  let t0 = null, shaped = 0, again = 0, lock = 0;
  run(sim, 9, (c, s, t) => { c.steer = 0; if (t0 === null && turnInCue(cue, s.field, s.vehicle, s.implement, 1) && cue.early < 0.2) t0 = t; if (t0 !== null) c.steer = t < t0 + 0.5 || t > t0 + 0.65 ? 1 : 0; },
    (s, t) => { if (t0 === null) return; if (t < t0 + 0.5) shaped = Math.max(shaped, s.assist.state.turnIn); else if (t > t0 + 0.66 && t < t0 + 1.9) { again = Math.max(again, s.assist.state.turnIn); lock = Math.max(lock, s.vehicle.steer / s.vehicle.lockAt(s.vehicle.v)); } });
  assert.ok(shaped > 0, 'first press was shaped'); assert.equal(again, 0); assert.ok(lock > 0.97, `lock ${lock}`);
});
