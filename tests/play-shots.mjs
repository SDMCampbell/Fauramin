// Plays the real game headlessly and takes screenshots. usage: node tests/play-shots.mjs <scenario> [portrait|desktop|mobile] [query]
// scenarios: title | unfold | drive | orbit | full
import { open } from '../tools/shot.mjs';
import { mkdirSync } from 'node:fs';
const [scn = 'drive', vp = 'portrait', q = ''] = process.argv.slice(2);
const VP = { portrait: { width: 606, height: 1080 }, desktop: { width: 1280, height: 800 }, mobile: { width: 390, height: 844, mobile: true } }[vp];
const out = 'dev/out/play'; mkdirSync(out, { recursive: true });
const h = await open(`/?${scn === 'title' ? '' : 'play&'}${q}`, VP), { page } = h;
const shot = (n) => page.screenshot({ path: `${out}/${scn}-${vp}-${n}.png` });
const ev = (f, a) => page.evaluate(f, a);
try {
  await page.waitForFunction(() => window.__game, null, { timeout: 25000 });
  await ev(() => __game.manual(true));
  if (scn === 'title') { await ev(() => __game.run(9)); await page.waitForTimeout(1500); await ev(() => __game.run(0.5)); await shot('0'); }
  if (scn === 'unfold') { await ev(() => { __game.run(2); __game.sim.implement.toggleFold(); }); for (let i = 0; i < 8; i++) { await ev(() => __game.run(0.4)); await shot(i); } }
  if (scn === 'drive' || scn === 'orbit') {
    await ev(() => __game.setPilot(true));
    for (const [i, t] of (scn === 'drive' ? [4, 3, 3, 3, 3] : [8, 3, 3, 3, 3, 3]).entries()) { await ev((t) => __game.run(t), t); await shot(i); }
  }
  if (scn === 'full') {
    await ev(() => __game.setPilot(true)); let n = 0;
    while (n < 20) { const r = await ev(() => { __game.fastForward(60); __game.run(0.1); return { p: __game.sim.field.progress, t: __game.sim.time, f: __game.sim.finished, m: __game.mode }; }); console.log(JSON.stringify(r)); await shot(n++); if (r.f) break; }
    await ev(() => __game.run(2.5)); await page.waitForTimeout(200); await shot('complete');
  }
  const s = await ev(() => { const g = __game, i = g.renderer.info.render; const t0 = performance.now(); for (let k = 0; k < 60; k++) g.frame(1 / 60); g.renderer.getContext().finish(); return { mode: g.mode, progress: g.sim.field.progress, stats: g.sim.score.stats, calls: i.calls, tris: i.triangles, msPerFrame: (performance.now() - t0) / 60 }; });
  console.log(JSON.stringify(s));
} catch (e) { console.log('FAIL', e.message.slice(0, 600)); }
console.log('errors:', [...new Set(h.errors)].slice(0, 12)); await h.close();
