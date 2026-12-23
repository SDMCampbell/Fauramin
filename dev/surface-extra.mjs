// Feature checks: leftover highlight, syncFromSim fill, live knock-down band while driving, reset.
import { open } from '../tools/shot.mjs';
const h = await open('/dev/surface.html?hud=0', { width: 606, height: 1080 });
try {
  await h.page.waitForFunction(() => window.dev);
  await h.page.evaluate(async () => { dev.goto('c'); const p = dev.tractor.position; dev.surface.setHighlight([{ x: p.x + 12, z: p.z - 6, area: 6 }, { x: p.x - 3, z: p.z + 9, area: 1 }]); await dev.frames(20); });
  await h.page.screenshot({ path: 'dev/out/surface-highlight.png' });
  await h.page.evaluate(async () => { dev.surface.setHighlight(null); dev.goto('a', 0); dev.play(true); await dev.frames(50); });
  await h.page.screenshot({ path: 'dev/out/surface-live.png' });
  // fake FieldSim: a tilled rectangle the strokes never touched + overlap with painted soil (must keep the real furrows)
  const r = await h.page.evaluate(async () => { dev.play(false); const s = dev.surface, m = s.map, cell = 0.25, nx = 400, nz = 1160, st = new Uint8Array(nx * nz).fill(1);
    const p = dev.tractor.position; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = -50 + i * cell, z = -145 + j * cell; if (Math.abs(x - (p.x + 9)) < 4 && Math.abs(z - (p.z + 8)) < 5) st[j * nx + i] = 2; }
    m.fillFromGrid(st, nx, nz, -50, -145, cell, 0); await dev.frames(4); return s.stats(); });
  await h.page.screenshot({ path: 'dev/out/surface-sync.png' });
  await h.page.evaluate(async () => { dev.surface.reset(); await dev.frames(4); });
  await h.page.screenshot({ path: 'dev/out/surface-reset.png' });
  console.log(JSON.stringify(r), h.errors.filter((e) => !e.includes('404')));
} finally { await h.close(); }
