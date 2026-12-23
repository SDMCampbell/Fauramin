import { mk, ready, run, DT } from '../../tests/sim-helpers.mjs';
for (const [t, i] of [['goliath', 'leviathan24'], ['verdant', 'talon16']]) { const s = mk(t, i, 'windrow'); ready(s, 0, 0); run(s, 6); const y0 = s.vehicle.yaw; let o = []; let min = 0, tm = 0;
  run(s, 0.8, (c) => { c.steer = -1; }, (q, tt) => { const d = (q.vehicle.yaw - y0) * 57.3; if (d < min) { min = d; tm = tt; } if (Math.round(tt / DT) % 6 === 0) o.push(d.toFixed(2)); });
  console.log(t, 'left key: heading every 50 ms, + = left:', o.join(' '), '| worst wrong way', min.toFixed(2), 'deg at', tm.toFixed(2)); }
