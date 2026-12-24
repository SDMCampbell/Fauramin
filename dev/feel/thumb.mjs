// A whole field with ONE THUMB: the simulated player only ever steers (late, shaky, lets go when it looks straight) and
// may pull the speed bar down when stuck. Pulling away, slowing, lowering, lifting and pace all have to come from src/sim/easy.js.
// usage: node dev/feel/thumb.mjs <field> <tractor> <implement> [seeds=2] [assist=soft]
import { DT, mk } from '../../tests/sim-helpers.mjs';
import { Easy } from '../../src/sim/easy.js';
import { makeAutopilot } from '../../src/sim/autopilot.js';
const [field = 'paddock', tr = 'verdant', im = 'talon16', seeds = 2, mode = 'soft'] = process.argv.slice(2);
const rng = (seed) => { let a = seed >>> 0; const u = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; u.n = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(6.2831853 * u()); return u; };
for (let seed = 1; seed <= +seeds; seed++) {
  const u = rng(seed * 7919), sim = mk(tr, im, field, mode), easy = new Easy(), pilot = makeAutopilot(sim), delay = 0.15 + 0.1 * u(), F = 1 / 60;
  const q = []; let backT = 0, why = {}; let thumb = 0, wob = 0, real = 0, acc = 0, lifts = 0, orbits = [], corners = [], lines = [], fast = 0, bumps = 0, backs = 0, touches = 0, was = false, touchT = 0;
  while (!sim.finished && real < 1500) {
    real += F; const p = pilot.controls(F * easy.pace); q.push([real, p.steer, p.throttle < 0]);
    while (q.length > 1 && q[1][0] <= real - delay) q.shift();
    let [, want, back] = q[0]; if (easy.stalled) backT = 1.6; if ((backT -= F) > 0) { back = true; want = -want; if (backT <= F && sim.field.progress > 0.97 && pilot.route) pilot.idx = pilot.route.length; } wob += -wob * F / 0.6 + 0.05 * Math.sqrt(2 * F / 0.6) * u.n();
    const pr = pilot.route?.[pilot.idx], mm = pilot._m, rest = Math.abs(want) < 0.09 || (pr?.dir === 0 && mm && Math.abs(mm.eR) < (sim.assist.state.engaged ? 1.6 : 0.3) && Math.abs(mm.sinPsi) < (sim.assist.state.engaged ? 0.08 : 0.04)) || (sim.assist.state.engaged && sim.assist.state.kind !== 'orbit' && Math.abs(want) < 0.3);
    const aim = rest ? 0 : Math.max(-1, Math.min(1, want + wob)), lim = 7 * F; // a thumb crosses its whole travel in about 0.3 s
    thumb += Math.max(-lim, Math.min(lim, aim - thumb)); const held = !rest || Math.abs(thumb) > 0.02 || !easy.started || easy.parked;
    if (held && !was) touches++; was = held; if (held) touchT += F; if (back) backs += F;
    const c = easy.controls({ steer: rest ? 0 : thumb, held, speed: back ? -1 : null }, sim, F * easy.pace); if (easy.pace > 1.5) fast += F;
    if (process.env.TRACE && real > +process.env.TRACE && Math.round(real / F) % 30 === 0 && real < +process.env.TRACE + 25) console.log(real.toFixed(1), 'x', sim.vehicle.x.toFixed(1), 'z', sim.vehicle.z.toFixed(1), 'v', sim.vehicle.v.toFixed(1), 'yaw', sim.vehicle.yaw.toFixed(2), 'want', want.toFixed(2), 'st', c.steer.toFixed(2), 'thr', c.throttle.toFixed(2), 'low', sim.implement.targetLower, 'park', easy.parked, sim.assist.state.kind, sim.assist.state.strength.toFixed(1), pilot.phase, pilot.idx, pr?.dir, (sim.field.progress * 100).toFixed(2), JSON.stringify(sim.field.remainingPatches().slice(0, 2).map((p) => [p.x | 0, p.z | 0, +p.area.toFixed(1)])));
    { const im = sim.implement, k = !im.working ? 'not working' : held ? 'thumb down' : easy._idle < 0.45 ? 'just let go' : Math.abs(sim.vehicle.steer) > 0.05 ? 'wheel turned' : easy.pace > 1.5 ? 'fast' : easy.clear < 20 ? 'near' : 'slow?'; why[k] = (why[k] ?? 0) + F; }
    acc += F * easy.pace; while (acc >= DT) { acc -= DT; sim.step(c); for (const e of sim.events) { if (e.type === 'lift') lifts++; if (e.type === 'bump') bumps++; if (e.type === 'orbit' && (e.turns ?? 1) > 0.97) orbits.push(e.quality); if (e.type === 'corner') corners.push(e.quality); if (e.type === 'line') lines.push(e.quality); } sim.events.length = 0; sim.strokes.length = 0; }
  }
  const m = (a) => a.length ? (a.reduce((x, y) => x + y) / a.length).toFixed(2) : '-', s = sim.score.stats;
  console.log(`${field}/${tr}/${im}/${mode} #${seed}: ${(sim.field.progress * 100).toFixed(1)}%${sim.finished ? ' DONE' : ' not finished'} real ${real.toFixed(0)}s game ${sim.time.toFixed(0)}s | eff ${s.efficiency?.toFixed(2)} lines ${lines.length}@${m(lines)} orbits ${orbits.length}@${m(orbits)} corners ${corners.length}@${m(corners)} | lifts ${lifts} bumps ${bumps} back ${backs.toFixed(1)}s | thumb down ${(100 * touchT / real).toFixed(0)}% in ${touches} touches, fast ${(100 * fast / real).toFixed(0)}%${process.env.WHY ? ' ' + JSON.stringify(why, (k, v) => typeof v === 'number' ? Math.round(v) : v) : ''}`);
}
