// Draw calls + triangles per scene branch in the real game.  node dev/surface-calls.mjs [quality] [warm seconds] [base]
import { open } from '../tools/shot.mjs';
const q = process.argv[2] ?? 'high', warm = Number(process.argv[3] ?? 6), base = process.argv[4] ?? '/index.html';
const h = await open(`${base}?auto&quality=${q}`, { width: 1920, height: 1080 });
try { await h.page.waitForFunction(() => window.__game && window.__game.mode === 'play', null, { timeout: 60000 });
  const r = await h.page.evaluate((warm) => { __game.manual(true); __game.setPilot(true); __game.run(warm);
    const R = __game.renderer, m = () => { __game.frame(0); return [R.info.render.calls, R.info.render.triangles]; }, tot = m(), out = [['TOTAL', ...tot]];
    const scene = __game.surface.group.parent, sun = scene.getObjectByName('sun'); sun.castShadow = false; const ns = m(); sun.castShadow = true; out.push(['shadow pass', tot[0] - ns[0], tot[1] - ns[1]]);
    const walk = (o, depth, label) => { for (const c of o.children) { if (c.isLight || !c.visible) continue; c.visible = false; const d = m(); c.visible = true; const name = label + (c.name || c.type); if (tot[0] - d[0] > 0) { out.push([name, tot[0] - d[0], tot[1] - d[1]]); if (depth < 1) walk(c, depth + 1, name + ' > '); } } };
    walk(scene, 0, ''); return out; }, warm);
  console.log(q, base); for (const x of r) console.log('  ', String(x[0]).padEnd(44), String(x[1]).padStart(4), 'calls', String(x[2]).padStart(9), 'tris');
} finally { await h.close(); }
