// What the slide does, in numbers. usage: node dev/feel/drift.mjs [trace]
import { DT, mk, ready, run, TRACTORS } from '../../tests/sim-helpers.mjs';
const deg = (r) => (r * 57.2958).toFixed(0), P = (o) => console.log(Object.entries(o).map(([k, v]) => `${k} ${v}`).join('  '));
for (const t of TRACTORS) for (const down of [false, true]) {
  const s = mk(t.id, 'talon16', 'paddock', 'soft'), v = s.vehicle; ready(s, 32, 45, 0, down); run(s, 5, () => {}); const y0 = v.yaw, x0 = v.x, v0 = v.v;
  let tb = 0, max = 0, t180 = 0, side = 0, vmin = 99, n = 0; const tr = [];
  run(s, 6, (c) => { c.steer = 1; c.hand = true; }, (q, k) => { if (Math.abs(v.slide) > 0.6 * v.slideMax() && !tb) tb = k; max = Math.max(max, Math.abs(v.slide)); if (!t180 && Math.abs(v.course - y0) >= Math.PI) { t180 = k; side = v.x - x0; } if (n++ % 60 === 0) tr.push(`${v.v.toFixed(1)}@${deg(v.slide)}`); });
  let rel = 0; const yr = v.yaw; run(s, 2, (c) => { c.steer = 0; c.hand = false; }, (q, k) => { if (!v.loose && !rel) rel = k; });
  P({ [`${t.id}${down ? ' in soil' : ''}`.padEnd(17)]: '', from: v0.toFixed(1), 'sideways in': `${tb.toFixed(2)}s`, max: deg(max) + 'deg', '180 in': `${t180.toFixed(1)}s`, across: side.toFixed(1) + 'm', 'grip back': `${rel.toFixed(2)}s`, 'nose moved after': deg(v.yaw - yr) + 'deg', then: v.v.toFixed(1) }); if (process.argv[2]) console.log('   ', tr.join(' '));
}
// a flick: a short pull with the wheel over; then a weave, left and right without letting go
for (const t of TRACTORS) {
  const s = mk(t.id, 'talon16', 'paddock', 'soft'), v = s.vehicle; ready(s, 32, 45, 0, false); run(s, 5, () => {}); const y0 = v.yaw; run(s, 0.35, (c) => { c.steer = 1; c.hand = true; }); run(s, 1.5, (c) => { c.steer = 0; c.hand = false; }); const flick = v.yaw - y0;
  let L = 0, R = 0, m = 99; run(s, 6, (c, q, k) => { c.steer = k % 2.4 < 1.2 ? 1 : -1; c.hand = true; }, () => { L = Math.max(L, v.slide); R = Math.min(R, v.slide); m = Math.min(m, v.v); }); P({ [t.id]: '', 'flick turns': deg(flick) + 'deg', 'weave': `${deg(R)}..${deg(L)}`, slowest: m.toFixed(1) });
}
