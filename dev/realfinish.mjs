// real-time finish with nothing manual: pilot at 8x, then photograph the reveal before and after the card
import { open } from '../tools/shot.mjs';
const h=await open('/versions/v4/index.html?play&auto=1&speed=8&field=paddock',{width:1280,height:800}),{page}=h;
await page.waitForFunction(()=>window.__game?.sim.finished,null,{timeout:40000,polling:50}); const t=Date.now();
await page.waitForTimeout(5400); await page.screenshot({path:'dev/out/play/rf-0.png'}); const m0=await page.evaluate(()=>__game.mode);
await page.waitForFunction(()=>__game.mode==='complete',null,{timeout:8000,polling:50}); console.log('mode at 5.4s',m0,'card at',((Date.now()-t)/1000).toFixed(1),'s',h.errors.slice(0,3)); await h.close();
