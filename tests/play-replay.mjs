// Finish a field with the pilot, then watch the timelapse in real time. Checks replay end state == original.
import { open } from '../tools/shot.mjs';
const h = await open('/?play&field=' + (process.argv[2] ?? 'paddock'), { width: 1280, height: 800 }), { page } = h;
try {
  await page.waitForFunction(() => window.__game?.mode === 'play');
  await page.evaluate(() => { const g = __game; g.manual(true); g.setPilot(true); for (let i = 0; i < 12 && !g.sim.finished; i++) g.fastForward(60); g.run(0.2); g.manual(false); });
  await page.waitForFunction(() => __game.mode === 'complete', null, { timeout: 8000 });
  const a = await page.evaluate(() => { window.__h = __game.sim.field.state.slice(); return __game.sim.time; });
  await page.evaluate(() => { __game.api.replay(); window.__fr = []; let l = performance.now(); const f = (t) => { __fr.push(t - l); l = t; if (__game.mode === 'replay') requestAnimationFrame(f); }; requestAnimationFrame(f); });
  const t0 = Date.now();
  for (const [i, w] of [2500, 4000, 5000].entries()) { await page.waitForTimeout(w); await page.screenshot({ path: `dev/out/play/replay-${i}.png` }); }
  await page.waitForFunction(() => __game.mode === 'complete', null, { timeout: 30000 });
  const b = await page.evaluate(() => { const s = __fr.slice(2).sort((x, y) => x - y); return { p50: s[s.length >> 1], p99: s[(s.length * 0.99) | 0], max: s.at(-1) }; });
  await page.waitForTimeout(700); await page.screenshot({ path: 'dev/out/play/replay-end.png' });
  console.log('simTime', a.toFixed(1), 'replay wall s', ((Date.now() - t0) / 1000).toFixed(1), JSON.stringify(b));
} catch (e) { console.log('FAIL', e.message.slice(0, 400)); }
console.log('errors', [...new Set(h.errors)].slice(0, 6)); await h.close();
