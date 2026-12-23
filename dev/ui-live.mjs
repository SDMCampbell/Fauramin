// Real game + real sim: what the HUD says over a long autopilot run, and over hand-held keys. Logs every callout and tick.
import { open } from '../tools/shot.mjs';
const h = await open('/?play&field=' + (process.argv[2] ?? 'windrow'), { width: 1280, height: 800 }), p = h.page, ev = (f, a) => p.evaluate(f, a);
await p.waitForFunction(() => window.__game?.mode === 'play');
await ev(() => { window.__said = []; const g = __game, T = () => +g.sim.time.toFixed(0); new MutationObserver(() => { const d = document.querySelector('.say .decal'); if (d) __said.push([T(), d.className.replace('decal', '').trim(), d.querySelector('strong').textContent, d.querySelector('.sub')?.textContent ?? '']); }).observe(document.querySelector('.say'), { childList: true });
  window.__ticks = 0; document.querySelector('.tick').addEventListener('animationstart', () => __ticks++); window.__g = {}; setInterval(() => { const e = document.querySelector('.gauge'), t = e.classList.contains('on') ? document.querySelector('.gauge-read').textContent.replace(/\d+/, (n) => (n < 10 ? 'under 10' : '10 or more')) : 'hidden'; __g[t] = (__g[t] ?? 0) + 1; }, 50); g.setPilot(true); });
const mode = await ev(() => { __game.api.setAssist('off'); return __game.sim.assist.mode; });
for (let i = 0; i < 6; i++) { await p.waitForTimeout(5000); if (i % 2) await p.screenshot({ path: `dev/out/ui-live-${i}.png` }); }
console.log('assist', mode, await ev(() => ({ t: __game.sim.time, streak: __game.sim.score.stats.streak, lines: __game.sim.score.stats.lines, ticks: __ticks, gauge: __g, dev: __game.sim.assist.state })));
console.log((await ev(() => __said)).map((s) => s.join(' | ')).join('\n')); console.log('errors', h.errors); await h.close();
