// Screenshots of the models inside the real game: node dev/models-game.mjs "tractor=verdant&implement=talon16" [out-suffix] [W] [H]
import { open } from '../tools/shot.mjs';
const [q = 'tractor=verdant&implement=talon16', tag = 'a', w = '1280', h0 = '720'] = process.argv.slice(2);
const h = await open(`/?play&field=windrow&${q}`, { width: +w, height: +h0 }); try {
  await h.page.waitForFunction('window.__game?.sim', null, { timeout: 30000 }); await h.page.evaluate(() => window.__game.manual(true));
  await h.page.evaluate(() => { window.__game.run(3); const im = window.__game.sim.implement; im.toggleFold(); im.toggleLower(); window.__game.setForced({ throttle: 0 }); });
  let i = 0; for (const [s, f] of [[1.1, {}], [3.4, {}], [0.05, { throttle: 1 }], [3.2, { throttle: 1 }], [4, { throttle: 1, steer: 0.8 }]]) { await h.page.evaluate(([s, f]) => { window.__game.setForced(f); window.__game.run(s); }, [s, f]); await h.page.screenshot({ path: `dev/out/models-game-${tag}${i++}.png` }); }
  console.log(await h.page.evaluate(() => { const r = window.__game.renderer; return JSON.stringify({ calls: r.info.render.calls, tris: r.info.render.triangles, programs: r.info.programs.length }); }));
} catch (e) { console.log(String(e).slice(0, 800)); } finally { console.log(h.errors.slice(0, 5).map((e) => e.slice(0, 500))); await h.close(); }
