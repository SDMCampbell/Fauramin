import { mk, run, ready, DT } from '../../tests/sim-helpers.mjs';
for (const mode of ['soft', 'gps']) {
  const sim = mk('verdant', 'talon16', 'windrow', mode);
  // lap 1 round the pole at (-30.5, 21): build with a locked orbit
  ready(sim, -30.5 - 10.41, 21 + 30, 0);
  let on = false; run(sim, 14, (c, s) => { if (s.vehicle.z < 21 + 2.5) on = true; c.steer = on ? 1 : 0; });
  sim.toggleLower(); run(sim, 1, (c) => { c.throttle = 0; });
  // lap 2: inner tip should ride the outer edge of lap 1 (radius 19.4 - overlap), hands off after a nudge onto it
  const Ra2 = 8 + Math.sqrt(18.47 * 18.47 - 2.4 * 2.4);
  ready(sim, -30.5 - Ra2 - 0.4, 21, 0);
  const out = [];
  run(sim, 16, null, (s, t) => { if (Math.round(t / DT) % 240 === 0) out.push(`${t.toFixed(0)}s ${s.assist.state.kind}/${s.assist.state.side} eng=${s.assist.state.engaged ? 1 : 0} dev=${s.assist.state.dev.toFixed(3)} r=${Math.hypot(s.vehicle.x + 30.5, s.vehicle.z - 21).toFixed(2)}`); });
  console.log(mode, 'target axle r', Ra2.toFixed(2), '\n ' + out.join('\n '));
}
