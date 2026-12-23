// Like dev/throttle.mjs but with an unquantised view: share of frames that missed a vsync slot, mean interval, and time to reach play.
// usage: MSYS_NO_PATHCONV=1 node dev/surface-throttle.mjs <base> <quality> <rate> [field]
import { open } from '../tools/shot.mjs';
const [base = '/', q = 'high', rate = '6', field = 'windrow'] = process.argv.slice(2); const t0 = Date.now();
const h = await open(`${base}?play&auto=1&quality=${q}&field=${field}`, { width: 1920, height: 1080 }), { page, ctx } = h;
try { await page.waitForFunction(() => window.__game?.mode === 'play', null, { timeout: 90000 }); const boot = Date.now() - t0;
  const c = await ctx.newCDPSession(page); await page.waitForTimeout(5000); await c.send('Emulation.setCPUThrottlingRate', { rate: +rate }); await page.waitForTimeout(1000);
  const r = await page.evaluate(() => new Promise((ok) => { const f = []; let l = performance.now(); const t = (n) => { f.push(n - l); l = n; if (f.length < 600) requestAnimationFrame(t); else { const s = f.slice(5).sort((a, b) => a - b), g = __game.renderer.info.render, m = s[0] < 12 ? 10 : 16.7;
    ok({ p50: +s[s.length >> 1].toFixed(1), p95: +s[(s.length * .95) | 0].toFixed(1), p99: +s[(s.length * .99) | 0].toFixed(1), mean: +(s.reduce((a, b) => a + b, 0) / s.length).toFixed(2), missedPct: +(100 * s.filter((x) => x > m * 1.5).length / s.length).toFixed(1), calls: g.calls, tris: +(g.triangles / 1e6).toFixed(2) }); } }; requestAnimationFrame(t); }));
  console.log(base.padEnd(24), q, field, 'x' + rate, 'boot ' + boot + 'ms', JSON.stringify(r), h.errors.filter((e) => !e.includes('404')).slice(0, 2).join('|').slice(0, 160));
} finally { await h.close(); }
