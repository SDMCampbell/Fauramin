// CPU cost of the per-frame culling/update code and of a whole frame's JS (unthrottled; multiply by the throttle rate to compare with dev/throttle.mjs).
import { open } from '../tools/shot.mjs';
const q = process.argv[2] ?? 'high';
const base = process.argv[3] ?? "/index.html"; const h = await open(`${base}?auto&quality=${q}`, { width: 1920, height: 1080 });
try { await h.page.waitForFunction(() => window.__game && window.__game.mode === 'play', null, { timeout: 60000 });
  const rate = Number(process.argv[4] ?? 1); if (rate > 1) { const c = await h.ctx.newCDPSession(h.page); await c.send('Emulation.setCPUThrottlingRate', { rate }); }
  console.log(q, base, 'x' + rate, JSON.stringify(await h.page.evaluate(() => { __game.manual(true); __game.setPilot(true); __game.run(6); const gl0 = __game.renderer.getContext(), px0 = new Uint8Array(4), fin = () => gl0.readPixels(0, 0, 1, 1, gl0.RGBA, gl0.UNSIGNED_BYTE, px0);
    const R = __game.renderer, cam = __game.rig.camera, s = __game.surface, f = (x) => +x.toFixed(3), out = {};
    const time = (fn, n = 400) => { let tot = 0; for (let i = 0; i < n; i++) { if (i % 4 === 0) fin(); const t0 = performance.now(); fn(); tot += performance.now() - t0; } return f(tot / n); };
    out.surfaceUpdate = time(() => s.update({ dt: 0, time: __game.sim.time, camera: cam, focus: { x: __game.sim.vehicle.x, z: __game.sim.vehicle.z } }));
    out.frame = time(() => __game.frame(1 / 60), 300); out.frameDt0 = time(() => __game.frame(0), 300);
    const sc = s.group.parent; out.renderOnly = time(() => R.render(sc, cam), 300); out.calls = R.info.render.calls; out.tris = R.info.render.triangles; out.programs = R.info.programs.length;
    return out; })));
} finally { await h.close(); }
