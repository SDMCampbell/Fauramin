import test from 'node:test';
import assert from 'node:assert/strict';
import { DT, mk, run, ready } from './sim-helpers.mjs';

// monotone-ish convergence: after the error first gets inside `band`, it never leaves it; counts sign flips of the wheel
function follow(sim, secs, ctl) {
  const dev = [], wheel = [];
  run(sim, secs, ctl, (s) => { dev.push(s.assist.state.dev); wheel.push(s.vehicle.steer); });
  let flips = 0, last = 0;
  for (const w of wheel) { const sg = w > 2e-3 ? 1 : w < -2e-3 ? -1 : 0; if (sg && last && sg !== last) flips++; if (sg) last = sg; }
  return { dev, wheel, flips, end: dev[dev.length - 1], max: Math.max(...dev), min: Math.min(...dev) };
}
function firstPass(sim) { // lay a pass north along x = 0, lift, return its implement width
  ready(sim, 0, 140, 0); run(sim, 14); sim.toggleLower(); run(sim, 1.5, (c) => { c.throttle = 0; });
  return sim.implement.def.width;
}

for (const mode of ['soft', 'gps']) {
  test(`${mode}: converges onto the previous pass without oscillating`, () => {
    for (const [off, hd] of [[0.5, 0], [-0.5, 0], [0.3, 4], [-0.4, -5]]) {
      const sim = mk('verdant', 'talon16', 'windrow', mode), W = firstPass(sim);
      ready(sim, W - 0.1 + off, 130, hd * Math.PI / 180);
      assert.equal(sim.assist.state.kind, 'line'); assert.equal(sim.assist.state.side, 'L');
      const r = follow(sim, 8);
      assert.ok(sim.assist.state.engaged, `engaged (${off}, ${hd})`);
      assert.ok(Math.abs(r.end) < 0.02, `settles on the 0.1 m overlap: dev ${r.end.toFixed(3)} (${off}, ${hd})`);
      assert.ok(Math.abs(sim.assist.state.error - 0.1) < 0.02);
      assert.ok(r.flips <= 2, `wheel reversals ${r.flips} (${off}, ${hd})`);
      const late = r.dev.slice(Math.round(5 / DT)); // no ringing once there
      assert.ok(Math.max(...late.map(Math.abs)) < 0.04);
      // overshoot past the target is tiny
      const over = off > 0 ? r.max : -r.min; const sgn = off > 0 ? Math.max(...r.dev.slice(300)) : -Math.min(...r.dev.slice(300));
      assert.ok(sgn < 0.06, `overshoot ${sgn.toFixed(3)} (${off}, ${hd})`);
      assert.equal(sim.field.remainingPatches().some((p) => p.x > 7 && p.x < 9 && p.area < 30), false, 'no sliver left on the seam');
    }
  });
}

test('soft: follows the field boundary and a trailed implement too', () => {
  for (const [tr, im] of [['verdant', 'talon16'], ['rustler', 'leviathan24'], ['verdant', 'ripsaw10'], ['goliath', 'talon16'], ['bluebell', 'featherbed6']]) {
    const sim = mk(tr, im, 'windrow', 'soft'), W = sim.implement.def.width;
    ready(sim, -50 + W / 2 - 0.1 + 0.6, 90, 3 * Math.PI / 180);
    assert.equal(sim.assist.state.kind, 'edge');
    const r = follow(sim, 9, (c, s, t) => { c.throttle = t > 5.5 ? 0.6 : 1; });
    assert.ok(Math.abs(r.end) < 0.03, `${tr}/${im} dev ${r.end.toFixed(3)}`);
    assert.ok(r.flips <= 2, `${tr}/${im} reversals ${r.flips}`);
    assert.ok(sim.field.stateAt(-49.9, 60) === 2, 'edge column tilled');
  }
});

test('soft only helps when you are nearly there, and yields the instant you steer', () => {
  // too far off: no engagement, hands-off stays straight
  let sim = mk('verdant', 'talon16', 'paddock', 'soft');
  ready(sim, -40 + 8 + 1.6, 31, 0);
  run(sim, 3);
  assert.equal(sim.assist.state.engaged, false); assert.equal(sim.vehicle.yaw, 0);
  // too crossed-up: same
  sim = mk('verdant', 'talon16', 'paddock', 'soft');
  ready(sim, -40 + 8 + 0.2, 31, -14 * Math.PI / 180);
  run(sim, 0.6);
  assert.equal(sim.assist.state.engaged, false); assert.equal(sim.vehicle.steer, 0);
  // engaged, then a key press against it
  sim = mk('verdant', 'talon16', 'paddock', 'soft');
  ready(sim, -40 + 8 + 0.3, 31, 0);
  run(sim, 3);
  assert.equal(sim.assist.state.engaged, true);
  const a = mk('verdant', 'talon16', 'paddock', 'off'); ready(a, sim.vehicle.x, sim.vehicle.z, sim.vehicle.yaw); // reference with no assist
  let str = 1;
  run(sim, 0.1, (c) => { c.steer = 1; }, (s) => { str = s.assist.state.strength; });
  assert.ok(str < 0.2, `authority after 0.1 s of opposing input: ${str}`);
  run(sim, 0.5, (c) => { c.steer = 1; });
  assert.equal(sim.assist.state.strength, 0);
  assert.ok(sim.vehicle.steer > 0.3, 'the player is fully in charge of the wheel');
  // release: it comes back (after a beat) only if still in the window - here we turned well away, so it must not
  run(sim, 1.5, (c) => { c.steer = 0; });
  assert.equal(sim.assist.state.engaged, false);
});

test("'off' still measures the line for the HUD gauge but never steers", () => {
  const sim = mk('verdant', 'talon16', 'paddock', 'off');
  ready(sim, -40 + 8 + 0.3, 31, 0);
  run(sim, 3);
  const st = sim.assist.state;
  assert.equal(st.engaged, false); assert.equal(st.kind, 'edge'); assert.equal(st.side, 'L');
  assert.ok(Math.abs(st.error - (-0.3)) < 1e-6, `gauge error ${st.error}`);
  assert.equal(sim.vehicle.yaw, 0); assert.equal(sim.vehicle.x, -31.7);
});

test('orbit: hold the turn near the pole and the inside tip locks onto the keepR ring', () => {
  for (const [tr, im, mode] of [['verdant', 'talon16', 'soft'], ['goliath', 'leviathan24', 'soft'], ['rustler', 'talon16', 'gps'], ['verdant', 'ripsaw10', 'soft'], ['bluebell', 'featherbed6', 'soft']]) {
    for (const off of [0, 0.5, -0.4]) {
      const sim = mk(tr, im, 'paddock', mode), W = sim.implement.def.width, imS = sim.implement;
      ready(sim, -(W / 2 + 3.5) + off, 31, 0); // heading north, pole at the origin on the right
      let on = false, t0 = 0, maxLock = 0; const rr = []; let turned = 0, lastYaw = 0, bumps = 0;
      run(sim, 26, (c, s, t) => { if (!on && s.vehicle.z < 1.5) { on = true; t0 = t; lastYaw = s.vehicle.yaw; } c.steer = on ? 1 : 0; }, (s, t) => {
        for (const e of s.events) if (e.type === 'bump') bumps++;
        if (!on) return;
        turned += Math.abs(s.vehicle.yaw - lastYaw); lastYaw = s.vehicle.yaw;
        if (t - t0 > 7) { rr.push(Math.hypot(imS.x + W / 2 * Math.cos(imS.yaw), imS.z - W / 2 * Math.sin(imS.yaw))); maxLock = Math.max(maxLock, Math.abs(s.vehicle.steer) / s.vehicle.lockAt(s.vehicle.v)); }
      });
      const tag = `${tr}/${im}/${mode} off=${off}`;
      assert.equal(sim.assist.state.kind, 'orbit', tag); assert.equal(sim.assist.state.engaged, true, tag);
      assert.equal(bumps, 0, tag + ' bumped the tower');
      const worst = Math.max(...rr.map((r) => Math.abs(r - 3.4)));
      assert.ok(worst < 0.03, `${tag}: tip strays ${worst.toFixed(3)} m from the ring`);
      assert.ok(maxLock < 0.85, `${tag}: uses ${(maxLock * 100).toFixed(0)}% of lock`);
      assert.ok(turned > 2 * Math.PI, tag + ' full circle');
      assert.ok(sim.score.stats.orbits >= 1, tag + ' orbit scored');
      // release (soft): it lets go and you leave on the tangent; steering away always releases
      run(sim, 1.2, (c) => { c.steer = mode === 'gps' ? -1 : 0; });
      assert.equal(sim.assist.state.engaged && sim.assist.state.kind === 'orbit', false, tag + ' released');
    }
  }
});

test('orbit, ideal entry: come in on the axle-tangent line and the tip stays on the ring from the first degree', () => {
  for (const [tr, im, lead] of [['verdant', 'talon16', 2.5], ['goliath', 'leviathan24', +(process.env.LEAD || 3)]]) { // (press a steering-lag early)
    const sim = mk(tr, im, 'paddock', 'soft'), W = sim.implement.def.width, imS = sim.implement;
    const D = sim.vehicle.def.rearAxleToHitch + imS.def.hitchToWork, Ra = W / 2 + Math.sqrt(3.4 * 3.4 - D * D);
    ready(sim, -Ra, 31, 0);
    let on = false, worst = 0, bumps = 0;
    run(sim, 14, (c, s) => { if (s.vehicle.z < lead) on = true; c.steer = on ? 1 : 0; }, (s) => {
      for (const e of s.events) if (e.type === 'bump') bumps++;
      if (on && (imS.z < 0 || imS.x > 0)) worst = Math.max(worst, Math.abs(Math.hypot(imS.x + W / 2 * Math.cos(imS.yaw), imS.z - W / 2 * Math.sin(imS.yaw)) - 3.4));
    });
    assert.equal(sim.assist.state.kind, 'orbit'); assert.equal(bumps, 0, `${tr} bumped`);
    assert.ok(worst < 0.35, `${tr}/${im}: worst tip deviation ${worst.toFixed(2)} m`);
  }
});

test('follows a curved earlier pass (second lap outside an orbit) hands-off', () => {
  for (const mode of ['soft', 'gps']) {
    const sim = mk('verdant', 'talon16', 'windrow', mode);
    ready(sim, -30.5 - 10.41, 21 + 30, 0);
    let on = false; run(sim, 14, (c, s) => { if (s.vehicle.z < 21 + 2.5) on = true; c.steer = on ? 1 : 0; });
    sim.toggleLower(); run(sim, 1, (c) => { c.throttle = 0; });
    const rOuter = Math.hypot(10.41 + 8, 2.4), Ra2 = 8 + Math.sqrt((rOuter - 0.1) ** 2 - 2.4 * 2.4);
    ready(sim, -30.5 - Ra2 - 0.4, 21, 0);
    const dev = [];
    run(sim, 14, null, (s, t) => { if (t > 6) dev.push(Math.abs(s.assist.state.dev)); });
    assert.equal(sim.assist.state.kind, 'line'); assert.equal(sim.assist.state.engaged, true);
    assert.ok(Math.max(...dev) < 0.08, `${mode}: worst ${Math.max(...dev).toFixed(3)} m off the seam on the arc`);
    assert.ok(Math.abs(Math.hypot(sim.vehicle.x + 30.5, sim.vehicle.z - 21) - Ra2) < 0.05, 'driving the concentric circle');
  }
});

test('orbit is earned: a tap toward the pole, or holding from the wrong place, does not grab', () => {
  let sim = mk('verdant', 'talon16', 'paddock', 'soft');
  ready(sim, -11.5, 31, 0);
  let grabbed = false;
  run(sim, 6, (c, s) => { c.steer = s.vehicle.z < 1.5 && s.vehicle.z > 0.6 ? 1 : 0; }, (s) => { if (s.assist.state.kind === 'orbit' && s.assist.state.strength > 0.2) grabbed = true; });
  assert.equal(grabbed, false, 'tap');
  sim = mk('verdant', 'talon16', 'paddock', 'soft');
  ready(sim, -15.5, 31, 0); // 4 m too wide
  run(sim, 6, (c, s) => { c.steer = s.vehicle.z < 1.5 ? 1 : 0; }, (s) => { if (s.assist.state.kind === 'orbit' && s.assist.state.strength > 0.2) grabbed = true; });
  assert.equal(grabbed, false, 'too wide');
  // hands off past a pole: nothing happens at all
  sim = mk('verdant', 'talon16', 'paddock', 'soft');
  ready(sim, -11.5, 31, 0); run(sim, 8);
  assert.equal(sim.vehicle.yaw, 0);
});

test('orbit, early hold: lined up and holding the key from well back, the assist times the turn-in onto the ring', () => {
  const tipR = (s) => Math.hypot(s.implement.x + 8 * Math.cos(s.implement.yaw), s.implement.z - 8 * Math.sin(s.implement.yaw));
  const go = (x, pressZ) => {
    const sim = mk('verdant', 'talon16', 'paddock', 'soft'); ready(sim, x, 31, 0);
    let on = false, out = 0, inn = 0, bumps = 0, grabbed = false;
    run(sim, 14, (c, s) => { if (s.vehicle.z < pressZ) on = true; c.steer = on ? 1 : 0; }, (s) => {
      for (const e of s.events) if (e.type === 'bump') bumps++;
      if (s.assist.state.kind === 'orbit' && s.assist.state.strength > 0.5) grabbed = true;
      if (on && (s.implement.z < 0 || s.implement.x > 0)) { out = Math.max(out, tipR(s) - 3.4); inn = Math.max(inn, 3.4 - tipR(s)); }
    });
    return { sim, out, inn, bumps, grabbed };
  };
  // tip-tangent lane (1.1 m wide of the ideal line): late press swings wide, an early hold is shaped onto the ring
  const late = go(-11.5, 0.5), early = go(-11.5, 11);
  assert.ok(late.grabbed && early.grabbed && late.bumps + early.bumps === 0);
  assert.ok(late.out > 1.2, `late press swings ${late.out.toFixed(2)} m wide`);
  assert.ok(early.out < 0.45 && early.inn < 0.45, `early hold: ${early.out.toFixed(2)} out / ${early.inn.toFixed(2)} in`);
  // a lane 0.4 m too close is still caught, and the tip stays clear of the tower (much closer than that is the player's risk)
  const close = go(-10.0, 8);
  assert.ok(close.grabbed && close.bumps === 0 && close.inn < 1.3, `close lane dips ${close.inn.toFixed(2)} m inside the ring`);
  // too far back, or a hard turn already wound on (a headland turn near a pole): never hijacked
  const far = go(-10.41, 22);
  assert.equal(far.grabbed, false, 'pressing 22 m early is just a turn');
});

test('soft landing: steer in toward an edge, let go while closing, and it rolls out onto the line; crossing hands-off never grabs', () => {
  // 1.8 m inside the west boundary line, player steers left toward it then releases
  let sim = mk('verdant', 'talon16', 'paddock', 'soft');
  ready(sim, -32.1 + 1.8, 31, 0);
  let engagedAt = -1;
  run(sim, 7, (c, s, t) => { c.steer = t > 1 && t < 1.45 ? -1 : 0; }, (s, t) => { if (engagedAt < 0 && t > 1.45 && s.assist.state.engaged) engagedAt = t; });
  assert.ok(engagedAt > 0 && engagedAt < 2.6, `landing engaged at ${engagedAt.toFixed(2)} s`);
  assert.ok(Math.abs(sim.assist.state.dev) < 0.05 && Math.abs(sim.vehicle.yaw) < 0.01, `landed: dev ${sim.assist.state.dev.toFixed(3)}`);
  // same geometry reached with no steering input at all (set off at 12 degrees toward the edge): not captured while crossing
  sim = mk('verdant', 'talon16', 'paddock', 'soft');
  ready(sim, -32.1 + 2.2, 31, 12 * Math.PI / 180);
  let early = false;
  run(sim, 1.0, null, (s) => { if (s.assist.state.strength > 0.05) early = true; });
  assert.equal(early, false, 'no landing without the player having steered in');
  // and gps does not use the landing rule at all (it has its own wide window)
  assert.equal(sim.assist.state.ready, false);
});
