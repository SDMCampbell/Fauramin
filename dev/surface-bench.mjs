// Frame cost (CPU submit + GPU, synced by readPixels) at 1920x1080, with and without the surface, idle vs painting; plus bulk paint time.
import { open } from '../tools/shot.mjs';
for (const q of ['high', 'low']) {
  const h = await open(`/dev/surface.html?hud=0&q=${q}`, { width: 1920, height: 1080 });
  try {
    await h.page.waitForFunction(() => window.dev);
    console.log(q, JSON.stringify(await h.page.evaluate(async () => {
      dev.goto('c'); await dev.frames(5); const r = {};
      const f = (x) => +x.toFixed(2);
      dev.bench(30); r.all = f(dev.bench(200)); r.painting8 = f(dev.benchPaint(120, 8)); r.painting64 = f(dev.benchPaint(120, 64));
      dev.surface.group.visible = false; r.worldOnly = f(dev.bench(200)); dev.surface.group.visible = true;
      dev.surface.tune({ crop3D: false }); r.noCrop = f(dev.bench(200)); dev.surface.tune({ crop3D: true });
      r.surface = f(r.all - r.worldOnly); r.crop = f(r.all - r.noCrop); r.paintCost = f(r.painting8 - r.all);
      r.bulk = dev.benchBulk(); r.bulk.ms = f(r.bulk.ms); r.stats = dev.surface.stats(); return r;
    })));
  } finally { await h.close(); }
}
