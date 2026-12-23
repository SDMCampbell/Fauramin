// Real game (models, fx, UI included): triangles + draw calls per frame over an autopilot run that includes a full turbine orbit.
// node dev/perf5-game.mjs [high|low] [seconds=60] [--shots] [--size=1920x1080]
import { open } from '../tools/shot.mjs';
const q = process.argv[2] ?? 'high', secs = Number(process.argv[3] ?? 60), shots = process.argv.includes('--shots');
const size = (process.argv.find((a) => a.startsWith('--size=')) ?? '--size=1920x1080').slice(7).split('x').map(Number);
const h = await open(`/index.html?auto&quality=${q}`, { width: size[0], height: size[1] });
try {
  await h.page.waitForFunction(() => window.__game && window.__game.mode === 'play', null, { timeout: 30000 });
  await h.page.evaluate(() => { __game.manual(true); __game.setPilot(true); });
  const S = []; let yawPrev = null, turned = 0, shotN = 0;
  for (let t = 0; t < secs; t += 0.5) {
    const r = await h.page.evaluate(() => { let mx = 0, sum = 0, n = 0, calls = 0; const R = __game.renderer;
      for (let i = 0; i < 30; i++) { __game.frame(1 / 60); const tr = R.info.render.triangles; mx = Math.max(mx, tr); sum += tr; n++; calls = Math.max(calls, R.info.render.calls); }
      return { mx, avg: sum / n, calls, yaw: __game.sim.vehicle.yaw, p: __game.sim.field.progress }; });
    S.push(r); if (yawPrev !== null) turned += Math.abs(r.yaw - yawPrev); yawPrev = r.yaw;
    if (shots && turned > 0.2 && shotN < 40) await h.page.screenshot({ path: `dev/out/orbit-${q}-${String(shotN++).padStart(2, '0')}.png` });
  }
  const mx = Math.max(...S.map((s) => s.mx)), avg = S.reduce((a, s) => a + s.avg, 0) / S.length;
  console.log(`${q} game ${size.join('x')}: ${secs}s autopilot, turned ${(turned * 57.3).toFixed(0)} deg, progress ${(S.at(-1).p * 100).toFixed(1)}% | triangles avg ${Math.round(avg)} max ${mx} | max draw calls ${Math.max(...S.map((s) => s.calls))}`);
  console.log('  per 5 s max:', S.filter((_, i) => i % 10 === 9).map((s) => Math.round(s.mx / 1000) + 'k').join(' '));
  if (h.errors.length) console.log(h.errors.filter((e) => !e.includes('404')).slice(0, 4));
} finally { await h.close(); }
