// node dev/world.mjs [set] [quality]  -> dev/out/world-*.png
import { open } from '../tools/shot.mjs';
const set = process.argv[2] ?? 'clip', q = process.argv[3] ?? 'high';
const SETS = {
  ref: [['f0', 'windrow', -42, 144.2, 0, 1], ['f36', 'windrow', -42, 97, 0, 1], ['f90', 'windrow', -42, 62, 0, 1], ['f57', 'windrow', -30.5, 74.5, -90, 1], ['f84', 'windrow', -30.5, 9.5, 80, 1], ['f264', 'windrow', -19, -20, 160, 1]], // name, field, x, z, yaw, [w,h], opts
  clip: [['start', 'windrow', -42, 144.2, 0, 1], ['row', 'windrow', -42, 78, 0, 1], ['orbitE', 'windrow', -30, 70, -90, 1], ['orbitS', 'windrow', -18, -20, 160, 1], ['orbitW', 'windrow', -30, 31, 70, 1], ['north', 'windrow', -42, -92, 0, 1]],
  close: [['foot', 'windrow', -40, 14, -40, 1], ['track', 'windrow', -44, 30, 60, 1], ['wclose', 'windrow', -42, 20, 30, 0], ['headland', 'windrow', -20, 128, 175, 0], ['drone', 'windrow', -42, 20, 30, 0, { back: 6, up: 46, fov: 60, pitch: 82 }], ['near', 'dogleg', -62, 40, -50, 0, { back: 15, up: 8, fov: 68, pitch: 24 }], ['edge', 'dogleg', -40, -40, -120, 1]],
  wide: [['w0', 'windrow', -42, 78, 0, 0], ['w90', 'windrow', -20, 0, 90, 0], ['w180', 'windrow', -20, 0, 180, 0], ['w270', 'windrow', 0, 0, 270, 0], ['wne', 'windrow', 20, -100, -40, 0], ['wsw', 'windrow', -10, 100, 140, 0]],
  paddock: [['start', 'paddock', -32, 31.2, 0, 1], ['p0', 'paddock', 0, 12, 0, 0], ['p90', 'paddock', 0, 0, 90, 0], ['p180', 'paddock', 12, 0, 180, 0], ['p270', 'paddock', 0, 0, 270, 0]],
  dogleg: [['start', 'dogleg', -62, 59.2, 0, 1], ['d0', 'dogleg', 10, 40, 0, 0], ['d90', 'dogleg', 40, 20, 90, 0], ['d180', 'dogleg', 0, -20, 180, 0], ['d270', 'dogleg', 0, 20, 270, 0], ['oak', 'dogleg', 30, 8, 10, 0]],
};
const h = await open(`/dev/world.html?q=${q}&field=${SETS[set][0][1]}`); await h.page.waitForFunction('window.ready', null, { timeout: 30000 }).catch(() => {});
let cur = SETS[set][0][1], port = null;
for (const [n, f, x, z, yaw, tall, o] of SETS[set]) { const s = tall ? [606, 1080] : [1280, 800]; if (port !== tall) { await h.page.setViewportSize({ width: s[0], height: s[1] }); await h.page.evaluate(([w, hh]) => W.resize(w, hh), s); port = tall; }
  if (f !== cur) { await h.page.evaluate((f) => W.load(f), f); cur = f; } await h.page.evaluate(([x, z, y, o]) => { W.pose(x, z, y, o ?? {}); W.pose(x, z, y, o ?? {}); }, [x, z, yaw, o]);
  const url = await h.page.evaluate(([x, z, y, o]) => { W.pose(x, z, y, o ?? {}); return document.getElementById('c').toDataURL('image/png'); }, [x, z, yaw, o]);
  (await import('node:fs')).writeFileSync(`dev/out/world-${set}-${n}${q === 'low' ? '-low' : ''}.png`, Buffer.from(url.split(',')[1], 'base64')); }
if (set === 'ref') for (const [x, z, y, nm] of [[-42, 60, 65, 'orange'], [-20, 190, 0, 'ripe'], [90, 0, -90, 'wheat']]) console.log(nm, JSON.stringify(await h.page.evaluate(([x, z, y]) => { const r = []; for (const on of [true, false]) { W.tufts(on); W.pose(x, z, y); r.push(W.mean(.35, .3, .65, .45)); } W.tufts(true); return r; }, [x, z, y])));
await h.page.evaluate(() => { W.resize(1920, 1080); });
console.log(await h.page.evaluate(() => W.info()), 'ms/frame 1080p', await h.page.evaluate(() => W.bench(60)), 'reload ms', await h.page.evaluate((f) => W.load(f), cur)); console.log('leak check', JSON.stringify(await h.page.evaluate(() => { const o = []; for (const f of ['windrow', 'paddock', 'dogleg', 'windrow', 'paddock', 'dogleg']) { W.load(f); W.pose(0, 0, 0); const i = W.info(); o.push([f, i.geos, i.texs]); } return o; })), await h.page.evaluate(() => { const g = document.getElementById('c').getContext('webgl2'), e = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(e.UNMASKED_RENDERER_WEBGL); }));
console.log([...new Set(h.errors)].slice(0, 6).join('\n').slice(0, 3000)); await h.close();
