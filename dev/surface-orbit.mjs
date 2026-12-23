// Popping proof: swing the camera through 360 deg at a fixed spot; at every step render with culling+LOD draw ranges ON and with everything
// submitted (noCull). Any pixel that differs would be a pop. Also writes the frame strip for eyeballing.  node dev/perf5-orbit.mjs [q] [mark] [rig]
import { open } from '../tools/shot.mjs';
import { PNG } from '../node_modules/playwright-core/lib/utilsBundle.js';
const padsFull = process.argv.includes('--padsfull'), q = process.argv[2] ?? 'high', mark = process.argv[3] ?? 'b', rigName = process.argv[4] ?? 'clip';
const RIGS = { near: { back: 15, up: 8, fov: 68, pitch: 24 }, drone: { back: 6, up: 46, fov: 60, pitch: 82 } };
const field = (process.argv.find((a) => a.startsWith("--field=")) ?? "--field=windrow").slice(8); const h = await open(`/dev/surface.html?hud=0&q=${q}&field=${field}`, { width: 606, height: 1080 });
try {
  await h.page.waitForFunction(() => window.dev);
  await h.page.evaluate(async ([mark, rig, pf]) => { const t = performance.now(); performance.now = () => t; window.__padsFull = pf; if (rig) dev.cam.rig = rig; dev.goto(mark); dev.freeze(true); await dev.frames(6); }, [mark, RIGS[rigName] ?? null, padsFull]);
  let worst = 0, worstAt = 0, tot = 0, n = 0; const tris = [];
  for (let a = 0; a < 360; a += 10) {
    const set = (no) => h.page.evaluate(async ([a, no]) => { dev.cam.yawOff = a * Math.PI / 180; dev.surface.debug.crop.noCull = dev.world.debug.tufts.noCull = no; dev.surface.debug.pads.noCull = no || window.__padsFull; await dev.frames(3); return dev.renderer.info.render.triangles; }, [a, no]);
    const t1 = await set(process.argv.includes("--self")), A = PNG.sync.read(await h.page.screenshot()); const t0 = await set(true), B = PNG.sync.read(await h.page.screenshot());
    if (a % 30 === 0) await h.page.evaluate(() => 0);
    let diff = 0, mx = 0; for (let i = 0; i < A.data.length; i += 4) { const d = Math.abs(A.data[i] - B.data[i]) + Math.abs(A.data[i + 1] - B.data[i + 1]) + Math.abs(A.data[i + 2] - B.data[i + 2]); if (d > 6) diff++; if (d > mx) mx = d; }
    tris.push(Math.round(t1 / 1000)); tot += diff; n++; if (diff > worst) { worst = diff; worstAt = a; }
    if (diff > 20 && a % 90 === 0) { const D = new PNG({ width: A.width, height: A.height }); for (let i = 0; i < A.data.length; i += 4) { const d = Math.abs(A.data[i] - B.data[i]) + Math.abs(A.data[i + 1] - B.data[i + 1]) + Math.abs(A.data[i + 2] - B.data[i + 2]); D.data[i] = D.data[i + 1] = D.data[i + 2] = d > 6 ? 255 : A.data[i] / 4; D.data[i + 3] = 255; } (await import('node:fs')).writeFileSync(`dev/out/orbit-diff-${a}.png`, PNG.sync.write(D)); }
    if (process.argv.includes('--v') && diff > 0) console.log(`  yaw ${a}: ${diff} px differ (max channel-sum ${mx}), culled ${t1} vs all ${t0}`);
  }
  console.log(`${field} ${q} ${rigName} mark ${mark}: 36 headings, pixels differing culled-vs-unculled: total ${tot}, worst ${worst} at yaw ${worstAt}; triangles by heading (k): ${tris.join(' ')}`);
} finally { await h.close(); }
