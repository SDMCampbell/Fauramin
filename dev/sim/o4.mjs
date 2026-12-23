globalThis.ADBG = 1;
import { DT, mk, run, ready } from '../../tests/sim-helpers.mjs';
const sim = mk('verdant', 'talon16', 'paddock', 'soft'); ready(sim, -9.7, 31, 0);
let on = false, n = 0;
run(sim, 6, (c, s) => { if (s.vehicle.z < 8) on = true; c.steer = on ? 1 : 0; }, (s, t) => { const o = s.assist.sense.R.orbit, a = s.assist; if (on && n++ % 10 === 0 && n < 260) console.log(t.toFixed(2), 'z', s.vehicle.z.toFixed(1), 'valid', o.valid, 'ahead', o.ahead.toFixed(1), 'r', o.r.toFixed(1), 'dT', o.dT.toFixed(1), 'sinT', o.sinT.toFixed(2), 'hold', a._orbHold.toFixed(2), 'wh', s.vehicle.steer.toFixed(2), a.state.kind, a.state.strength.toFixed(2), 'joined', a._orbJoined, 'yaw', (s.vehicle.yaw * 57.3).toFixed(1), 'eR', o.eR.toFixed(2), 'x', s.vehicle.x.toFixed(2)); });
