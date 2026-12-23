// Seam check: count unpainted texels strictly inside painted regions (hairline gaps between consecutive stroke quads would show up here).
import { open } from '../tools/shot.mjs';
const h = await open('/dev/surface.html?hud=0&q=' + (process.argv[2] ?? 'high'), { width: 606, height: 1080 });
try {
  await h.page.waitForFunction(() => window.dev);
  console.log(JSON.stringify(await h.page.evaluate(async () => {
    dev.goto('g'); await dev.frames(3);
    const m = dev.surface.map, w = m.w, hh = m.h, buf = new Uint8Array(w * hh * 4);
    dev.renderer.readRenderTargetPixels(m.rt, 0, 0, w, hh, buf, undefined, 0);
    let painted = 0, holes = 0; const ex = [];
    for (let y = 1; y < hh - 1; y++) for (let x = 1; x < w - 1; x++) { const i = (y * w + x) * 4; if (buf[i] > 127) painted++; else if (buf[i - 4] > 127 && buf[i + 4] > 127 && buf[i - w * 4] > 127 && buf[i + w * 4] > 127) { holes++; if (ex.length < 5) ex.push([x, y]); } }
    return { w, hh, painted, holes, ex };
  })));
} finally { await h.close(); }
