import { mk, ready, run } from '../../tests/sim-helpers.mjs';
for (const x of [-15.5, -15, -16, -16.5, -14.5]) { const s = mk('verdant', 'talon16', 'paddock', 'soft'); ready(s, x, 31, 0); let g = null, t0 = 0;
  run(s, 9, (c, q, t) => { const on = q.vehicle.z < 1.5; if (on && !t0) t0 = t; c.steer = on ? 1 : 0; }, (q, t) => { if (!g && q.assist.state.kind === 'orbit' && q.assist.state.strength > 0.2) { const o = q.assist.sense.R.orbit; g = `${(t - t0).toFixed(2)} s into the turn, heading turned ${(-q.vehicle.yaw * 57.3).toFixed(0)} deg, off ring ${o.eR.toFixed(2)} dev ${o.dev.toFixed(2)} sinPsi ${o.sinPsi.toFixed(2)} ahead ${o.ahead.toFixed(1)}`; } });
  console.log('lane', x, g ? 'grabbed ' + g : 'not grabbed'); }
