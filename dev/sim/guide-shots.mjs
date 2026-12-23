// Screenshots of the guide in the real game. usage: node dev/sim/guide-shots.mjs [corner|open|ring|seam|all] [portrait|desktop] [query]
import { open } from '../../tools/shot.mjs';
import { mkdirSync } from 'node:fs';
const [scn = 'corner', vp = 'portrait', q = 'field=paddock'] = process.argv.slice(2);
const VP = { portrait: { width: 606, height: 1080 }, desktop: { width: 1280, height: 800 } }[vp];
const out = 'dev/out/guide'; mkdirSync(out, { recursive: true });
const h = await open(`/?play&${q}`, VP), { page } = h;
const shot = (n) => page.screenshot({ path: `${out}/${scn}-${vp}-${n}.png` });
const ev = (f, a) => page.evaluate(f, a);
const dbg = async (n) => console.log(n, JSON.stringify(await ev(() => { const g = __game, d = g.guide.debug, s = g.sim; const r = {}; for (const k in d) r[k] = typeof d[k] === 'number' ? +d[k].toFixed(2) : d[k]; r.ti = s.assist.state.turnIn; r.v = +s.vehicle.v.toFixed(1); r.x = +s.vehicle.x.toFixed(1); r.z = +s.vehicle.z.toFixed(1); r.dev = +s.assist.state.dev.toFixed(2); return r; })));
// place the tractor, bar out and down, rolling
const place = (x, z, yaw, secs = 2.2, lower = true) => ev(([x, z, yaw, secs, lower]) => { const g = __game, s = g.sim; g.setForced({ throttle: 0, steer: 0 }); s.vehicle.reset({ x, z, yaw }); s.implement.reset(s.vehicle); s.implement.setFold(true); g.run(4.5); if (lower) { s.implement.setLower(true); g.run(1.5); } g.rig.cine = 0; g.rig.snap({ x, z, yaw }); g.setForced({ throttle: 1, steer: 0 }); g.run(secs); }, [x, z, yaw, secs, lower]);
const until = (src, max = 12, steer = 0) => ev(([src, max, steer]) => { const g = __game, f = new Function('g', 's', 'd', 'return ' + src); g.setForced({ throttle: 1, steer }); for (let t = 0; t < max; t += 1 / 60) { g.frame(1 / 60); if (f(g, g.sim, g.guide.debug)) return true; } return false; }, [src, max, steer]);
try {
  await page.waitForFunction(() => window.__game, null, { timeout: 25000 });
  await ev(() => { __game.manual(true); __game.api.setAssist('soft'); });
  if (scn === 'corner' || scn === 'all') { // first lap: up the west edge, right turn onto the north edge
    await place(-32.1, 20, 0, 1.2); await dbg('following'); await shot('0-follow');
    await until('d.okR && d.earlyR < 1.6'); await dbg('cue far'); await shot('1-cue');
    await until('d.okR && d.earlyR < 0.75'); await dbg('cue near'); await shot('2-near');
    console.log('guide.update cost with the cue live, us:', await ev(() => { const g = __game, s = g.sim, t0 = performance.now(); for (let i = 0; i < 400; i++) g.guide.update({ dt: 1 / 60, sim: s, visible: true }); return Math.round((performance.now() - t0) / 400 * 1000); }));
    await until('d.okR && d.earlyR < 0.18'); await dbg('gold'); await shot('3-gold');
    await until('s.assist.state.turnIn === 1 && Math.abs(s.vehicle.yaw) > 0.5', 4, 1); await dbg('turning'); await shot('4-turn');
    await until('s.assist.state.turnIn === 2', 4, 1); await dbg('rollout'); await shot('5-rollout');
    await until('false', 0.25, 1); await until('false', 1.6, 0); await dbg('landed'); await shot('6-landed');
  }
  if (scn === 'open' || scn === 'all') { // mid-field toward the north edge: either way is possible
    await place(16, 14, 0, 1.0); await dbg('open'); await shot('0-open');
    await until('d.okR && d.earlyR < 0.9'); await dbg('marks'); await shot('1-marks');
    await until('d.okR && d.earlyR < 0.15'); await dbg('gold'); await shot('2-gold');
  }
  if (scn === 'ring' || scn === 'all') { // the pole of the paddock, passed on the left at orbit distance
    await place(-11.6, 31, 0, 1.0); await dbg('far'); await shot('0-far');
    await until('d.ringA > 0.8'); await dbg('ring'); await shot('1-ring');
    await until('d.ringGold > 0.8'); await dbg('ring gold'); await shot('2-gold');
    await until('false', 2.2, 1); await dbg('orbit'); await shot('3-orbit');
  }
  if (scn === 'seam' || scn === 'all') { // a first pass, then back down beside it, coming in 0.7 m wide
    await ev(() => { const g = __game, s = g.sim; g.setForced({ throttle: 1, steer: 0 }); s.vehicle.reset({ x: -32.1, z: 31, yaw: 0 }); s.implement.reset(s.vehicle); s.implement.setFold(true); g.run(4.5); s.implement.setLower(true); g.run(1.5); g.fastForward(7.4); s.implement.setLower(false); g.run(0.5); });
    await ev(() => { const g = __game, s = g.sim; g.setForced({ throttle: 0, steer: 0 }); s.vehicle.reset({ x: -15.5, z: -53, yaw: Math.PI }); s.implement.reset(s.vehicle); s.implement.setFold(true); g.rig.snap({ x: -15.5, z: -53, yaw: Math.PI }); g.run(4.5); g.setForced({ throttle: 1, steer: 0 }); g.run(1.4); s.implement.setLower(true); g.run(0.75); });
    await dbg('seam ahead'); await shot('0-ahead');
    await until('false', 0.7); await dbg('seam'); await shot('1-beside'); await until('false', 1.6); await dbg('seam'); await shot('2-on');
  }
} catch (e) { console.log('FAIL', e.message.slice(0, 600)); }
console.log('errors:', [...new Set(h.errors)].slice(0, 12)); await h.close();
