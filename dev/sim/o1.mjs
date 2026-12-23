import { DT, mk, run, ready } from '../../tests/sim-helpers.mjs';
for (const [x, pa] of [[-10.41, 9], [-10.41, 3], [-11.5, 0.5]]) {
const sim = mk('verdant', 'talon16', 'paddock', 'soft'); ready(sim, x, 31, 0);
let on = false, turned = 0, last = 0, stop = false; const W = 16, imp = sim.implement;
run(sim, 24, (c, s, t) => { if (!on && s.vehicle.z < pa) { on = true; last = s.vehicle.yaw; } if (on) { turned += Math.abs(s.vehicle.yaw - last); last = s.vehicle.yaw; if (turned > 2 * Math.PI + 0.8) stop = true; } c.steer = on && !stop ? 1 : 0; },
  (s, t) => { for (const e of s.events) if (e.type === 'orbit') console.log(x, pa, 'q', e.quality.toFixed(3), e.label, 'rms', e.rms.toFixed(3), 'ring', e.ring.toFixed(4), 'turns', e.turns.toFixed(2)); if (on && turned < 1.2 && Math.round(t / DT) % 20 === 0) console.log('   z', s.vehicle.z.toFixed(1), 'tipR', Math.hypot(imp.x + 8 * Math.cos(imp.yaw), imp.z - 8 * Math.sin(imp.yaw)).toFixed(2), s.assist.state.kind, s.assist.state.strength.toFixed(2), 'wh', s.vehicle.steer.toFixed(2), 'x', s.vehicle.x.toFixed(2), 'yaw', (s.vehicle.yaw*57.3).toFixed(1), 'joined', s.assist._orbJoined, 'ahead', s.assist.sense.R.orbit.ahead.toFixed(1), 'dT', s.assist.sense.R.orbit.dT.toFixed(1), 'eR', s.assist.sense.R.orbit.eR.toFixed(2), 'sinT', s.assist.sense.R.orbit.sinT.toFixed(3)); });
}
