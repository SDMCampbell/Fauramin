// U-turns on the e-brake with everything simply held for 1.4 x the turn (a slow thumb), both ways. Where does the next pass settle?
import { mk, ready, run, TRACTORS } from '../../tests/sim-helpers.mjs';
const KIT = { verdant: 'talon16', bluebell: 'heritage5', goliath: 'leviathan24', rustler: 'ripsaw10' };
for (const { id } of TRACTORS) for (const im of new Set(['talon16', KIT[id]])) for (const st of [1, -1, 0.7]) {
  const s = mk(id, im, 'windrow', 'soft'), v = s.vehicle, W = s.implement.def.width - 0.1; ready(s, 8, 120, 0, true); run(s, 6, () => {}); const x0 = v.x; let at = null, gain = 0, slow = 99;
  const E = {}; run(s, 14, (c, q, k) => { c.analog = Math.abs(st) < 1; if (at !== null && k - at > 0.45) { c.steer = 0; c.hand = false; return; } c.steer = st; c.hand = true; }, (q, k) => { slow = Math.min(slow, v.v); if (v.loose) gain = s.assist.fit.gain; if (s.assist.state.landed) at ??= k; if (at !== null) for (const w of [1, 2, 4]) if (E[w] === undefined && k - at > w) E[w] = +((v.x - x0) * Math.sign(st) - W).toFixed(2); });
  console.log(id.padEnd(9), im.padEnd(12), 'steer', String(st).padEnd(4), 'round in', at?.toFixed(1), 's  gain', gain.toFixed(2), ' off the ideal line after 1, 2, 4 s:', E[1], E[2], E[4], ' slowest', slow.toFixed(1));
}
