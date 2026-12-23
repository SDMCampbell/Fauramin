import test from 'node:test';
import assert from 'node:assert/strict';
import { DT, mk, run, ready } from './sim-helpers.mjs';

// nearest distance from the pole centre (origin, paddock) to the unfolded bar and to the tractor body centreline
function clearances(sim) {
  const v = sim.vehicle, im = sim.implement, segs = im.flatSegments(), a = segs[0].a, b = segs[segs.length - 1].b;
  const rx = Math.cos(im.yaw), rz = -Math.sin(im.yaw);
  const t = Math.max(a, Math.min(b, -im.x * rx - im.z * rz));
  const bar = Math.hypot(im.x + rx * t, im.z + rz * t);
  const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw), d = v.def;
  const u = Math.max(-0.2, Math.min(d.wheelbase + d.frontOverhang - d.width / 2, -v.x * fx - v.z * fz));
  return { bar, body: Math.hypot(v.x + fx * u, v.z + fz * u) - d.width / 2 };
}

test('tractor slides round a tower instead of stopping dead or passing through', () => {
  for (const t of ['verdant', 'goliath', 'rustler', 'bluebell']) {
    const sim = mk(t, 'heritage5', 'paddock');
    sim.vehicle.reset({ x: 0.9, z: 25, yaw: 0 }); sim.implement.reset(sim.vehicle);
    let bumps = 0, minBody = 9, minV = 99, hitAt = -1;
    run(sim, 9, null, (s, tt) => { for (const e of s.events) if (e.type === 'bump') { bumps++; hitAt = tt; assert.ok(e.speed > 1); } const c = clearances(s); minBody = Math.min(minBody, c.body); if (hitAt >= 0 && tt > hitAt + 0.5) minV = Math.min(minV, s.vehicle.v); });
    assert.ok(bumps >= 1 && bumps <= 2, `${t} bump events: ${bumps} (body, then possibly the plough behind it)`);
    assert.ok(minBody > 1.5 - 0.02, `${t} body kept out of the tower (${minBody.toFixed(2)})`);
    assert.ok(sim.vehicle.z < -8, `${t} slid past (z=${sim.vehicle.z.toFixed(1)})`);
    assert.ok(minV > 0.5, `${t} kept moving (${minV.toFixed(2)} m/s)`);
  }
});

test('an unfolded wing (16 m and the 24 m Leviathan) cannot pass through a tower; folded it clears', () => {
  for (const [t, im, x] of [['verdant', 'talon16', -6], ['goliath', 'leviathan24', -10.5], ['rustler', 'leviathan24', 7]]) {
    const sim = mk(t, im, 'paddock');
    ready(sim, x, 28, 0, false);
    let minBar = 99, bumps = 0;
    run(sim, 10, null, (s) => { for (const e of s.events) if (e.type === 'bump') bumps++; minBar = Math.min(minBar, clearances(s).bar); });
    assert.ok(bumps >= 1, `${t}/${im} bump`);
    assert.ok(minBar > 1.5 + 0.3 - 0.03, `${t}/${im} bar stayed outside the tower: ${minBar.toFixed(2)}`);
    assert.ok(Math.abs(sim.vehicle.yaw) > 0.15, 'hooked wing swings the tractor round');
    // folded: transport width passes cleanly on the same line
    const b = mk(t, im, 'paddock'); b.vehicle.reset({ x, z: 28, yaw: 0 }); b.implement.reset(b.vehicle);
    let bb = 0; run(b, 8, null, (s) => { for (const e of s.events) if (e.type === 'bump') bb++; });
    assert.equal(bb, 0); assert.equal(b.vehicle.x, x);
  }
});

test('the farm has soft outer bounds about 25 m beyond the field', () => {
  const sim = mk('verdant', 'talon16', 'paddock');
  sim.vehicle.reset({ x: 0, z: -40, yaw: 0 }); sim.implement.reset(sim.vehicle);
  let maxDec = 0, last = 0;
  run(sim, 20, (c) => { c.boost = true; }, (s) => { maxDec = Math.max(maxDec, (last - s.vehicle.v) / DT); last = s.vehicle.v; });
  assert.ok(sim.vehicle.z > -32 - 25 - 4 && sim.vehicle.z < -32 - 24, `held near the bound: z=${sim.vehicle.z.toFixed(1)}`);
  assert.ok(maxDec < 40, 'no hard wall');
  run(sim, 6, (c) => { c.steer = 1; c.throttle = 0.6; }); run(sim, 5, (c) => { c.throttle = 1; c.steer = 0; });
  assert.ok(sim.vehicle.z > -50 || Math.abs(sim.vehicle.x) > 10, 'can turn round and drive away');
});
