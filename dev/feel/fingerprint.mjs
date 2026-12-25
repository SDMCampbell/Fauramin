// Exact end state of ordinary driving (no e-brake) for every tractor and implement: compare before and after a physics change.
// usage: node dev/feel/fingerprint.mjs > file
import { mk, run, ready, TRACTORS, IMPLEMENTS } from '../../tests/sim-helpers.mjs';
for (const t of TRACTORS) for (const i of IMPLEMENTS) for (const f of ['paddock', 'windrow']) {
  const s = mk(t.id, i.id, f, 'soft'); ready(s, 6, 40);
  run(s, 40, (c, q, k) => { c.throttle = k % 17 < 1.5 ? -1 : 1; c.steer = Math.sin(k * 0.7) > 0.6 ? 1 : Math.sin(k * 0.43) > 0.8 ? -1 : 0; c.analog = k > 20; c.boost = k > 30; });
  const v = s.vehicle, m = s.implement; console.log(t.id, i.id, f, [v.x, v.z, v.yaw, v.v, v.pitch, v.roll, m.x, m.z, m.yaw, s.field.remaining, s.score.stats.points].join(' '));
}
