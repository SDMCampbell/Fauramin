import { open } from '../tools/shot.mjs'; const h = await open('/dev/gpu.html'); console.log(await h.page.title(), h.errors); await h.close();
