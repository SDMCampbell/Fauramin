import { DT, mk, run, ready } from '../../tests/sim-helpers.mjs';
const sim = mk('verdant', 'talon16', 'paddock', 'off'); ready(sim, -10.41, 31, 0);
let on = false;
run(sim, 16, (c, s, t) => { if (s.vehicle.z < 2.5) on = true; c.steer = on && Math.hypot(s.vehicle.x, s.vehicle.z) > 10.41 ? 1 : 0; },
 (s, t) => { for (const e of s.events) if (['orbit', 'orbit-start', 'bump'].includes(e.type)) console.log(t.toFixed(1), e.type, e.quality, e.label, e.turns); if (on && Math.round(t / DT) % 60 === 0) console.log(t.toFixed(1), 'tipR', Math.hypot(s.implement.x + 8 * Math.cos(s.implement.yaw), s.implement.z - 8 * Math.sin(s.implement.yaw)).toFixed(2), 'work', s.implement.working, 'valid', s.assist.sense.R.orbit.valid, s.assist.sense.R.orbit.dev.toFixed(2)); });
