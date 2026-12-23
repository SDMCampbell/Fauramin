import { DT, mk, run, ready } from '../../tests/sim-helpers.mjs';
const sim = mk('verdant', 'talon16', 'paddock', 'off'); ready(sim, 6, 12, 0);
run(sim, 3, null, (s, t) => { if (Math.round(t / DT) % 60 === 0) console.log(t.toFixed(1), s.vehicle.x.toFixed(1), s.vehicle.z.toFixed(1), s.vehicle.v.toFixed(1), s.implement.working, s.implement.lower, s.implement.unfolded); });
