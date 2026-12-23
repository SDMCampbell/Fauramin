// Distance shimmer check: nudge the camera by sub-pixel steps and write consecutive frames; analyse with any image tool.
import { open } from '../tools/shot.mjs';
const h = await open('/dev/surface.html?hud=0', { width: 606, height: 1080 });
try {
  await h.page.waitForFunction(() => window.dev); await h.page.evaluate(async () => { dev.goto('e'); dev.freeze(true); await dev.frames(4); });
  for (let i = 0; i < 6; i++) { await h.page.evaluate(async (i) => { dev.step(3); dev.cam.yawOff = i * 0.0009; await dev.frames(2); }, i); await h.page.screenshot({ path: `dev/out/shim-${i}.png` }); }
} finally { await h.close(); }
