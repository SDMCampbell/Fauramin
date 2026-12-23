// Map of a held turn round a pole: rows = line taken (m from the pole), columns = where the turn starts (m before it). widest gap to the ring, B = bump, ! = lost
import { DT, mk, ready } from '../../tests/sim-helpers.mjs'; import { Easy } from '../../src/sim/easy.js';
const [tr = 'bluebell', how = 'thumb', im = 'talon16'] = process.argv.slice(2), Z = [6, 4, 2, 0, -1, -2]; let bad = 0; console.log(tr, how, 'start', Z.join('     '));
for (let aim = 9.5; aim <= 12.5; aim += 0.5) { const row = []; for (const z0 of Z) {
  const sim = mk(tr, im, 'paddock', 'soft'), v = sim.vehicle, I = sim.implement, e = new Easy(); e.started = true; ready(sim, -aim, 31, 0); let th = 0, on = false, b = 0, wide = 0, y0 = v.yaw, ok = false, c = { throttle: 1, steer: 0 };
  for (let k = 0; k < 24 / DT && !ok; k++) { if (v.z < z0) on = true; th = Math.min(1, th + (on ? 7 * DT : 0)); if (how === 'key') c = { throttle: 1, steer: on ? 1 : 0, analog: false }; else if (k % 2 === 0) c = { ...e.controls({ steer: th, held: true, back: false }, sim, 2 * DT) }; sim.step(c); for (const q of sim.events) if (q.type === 'bump') b++; sim.events.length = 0; sim.strokes.length = 0;
    const turned = Math.abs(v.yaw - y0), t = Math.hypot(I.x + 8 * Math.cos(I.yaw), I.z - 8 * Math.sin(I.yaw)) - 3.4; if (turned > 0.5) wide = Math.max(wide, t); if (turned > 6.5) ok = true; }
  if (b || !ok || wide > 2) bad++; row.push(((ok ? '' : '!') + (b ? 'B' : '') + wide.toFixed(1)).padEnd(6)); } console.log(aim.toFixed(1).padStart(5), row.join(' ')); } console.log(tr, how, 'bad', bad);
