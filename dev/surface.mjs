// node dev/surface.mjs [marks=a,b,c] [--land] [--q=low] [--field=paddock] [--impl=..] [--tag=x] [--rig=near|drone] [--eval="js run before each shot"]
import { open } from '../tools/shot.mjs';
import { mkdir } from 'node:fs/promises';
const args = process.argv.slice(2), flag = (k, d) => { const a = args.find((x) => x.startsWith('--' + k)); return a ? (a.includes('=') ? a.slice(a.indexOf('=') + 1) : true) : d; };
const shots = (args.find((a) => !a.startsWith('--')) ?? 'a,b,c').split(','), land = flag('land', false), q = flag('q', 'high'), field = flag('field', 'windrow'), impl = flag('impl', 'talon16'), tag = flag('tag', ''), rig = flag('rig', ''), ev = flag('eval', '');
await mkdir(new URL('./out/', import.meta.url), { recursive: true });
const size = land ? { width: 1280, height: 800 } : { width: 606, height: 1080 };
const RIGS = { near: { back: 15, up: 8, fov: 68, pitch: 24 }, drone: { back: 6, up: 46, fov: 60, pitch: 82 } };
const h = await open(`/dev/surface.html?world=${flag("world", "1")}&q=${q}&field=${field}&impl=${impl}&hud=0`, size);
try {
  await h.page.waitForFunction(() => window.dev, null, { timeout: 30000 });
  if (rig) await h.page.evaluate((r) => { dev.cam.rig = r; }, RIGS[rig]);
  for (const s of shots) {
    await h.page.evaluate(async ([s, ev]) => { dev.goto(isNaN(+s) ? s : +s); if (ev) (0, eval)(ev); await dev.frames(4); }, [s, ev]);
    const f = `dev/out/surface-${s}${land ? '-land' : ''}${q === 'low' ? '-low' : ''}${field !== 'windrow' ? '-' + field : ''}${impl !== 'talon16' ? '-' + impl : ''}${rig ? '-' + rig : ''}${tag ? '-' + tag : ''}.png`;
    await h.page.screenshot({ path: f }); console.log(f);
  }
  console.log(JSON.stringify(await h.page.evaluate(() => dev.surface.stats())));
  if (h.errors.length) console.log('ERRORS', h.errors.slice(0, 8));
} finally { await h.close(); }
