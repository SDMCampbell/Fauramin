// frame pacing with a slowed CPU (stand-in for a laptop CPU; the GPU is still this PC's). usage: node dev/throttle.mjs <base> <quality> <rate>
import { open } from '../tools/shot.mjs';
const [base='/',q='high',rate='6']=process.argv.slice(2); const h=await open(`${base}?play&auto=1&quality=${q}`,{width:1920,height:1080}),{page,ctx}=h;
await page.waitForFunction(()=>window.__game?.mode==='play'); const c=await ctx.newCDPSession(page); await page.waitForTimeout(5000); await c.send('Emulation.setCPUThrottlingRate',{rate:+rate});
await page.waitForTimeout(1000);
const r=await page.evaluate(()=>new Promise(ok=>{const f=[];let l=performance.now();const t=(n)=>{f.push(n-l);l=n;if(f.length<400)requestAnimationFrame(t);else{const s=f.slice(5).sort((a,b)=>a-b);const g=__game.renderer.info.render;ok({p50:+s[s.length>>1].toFixed(1),p95:+s[(s.length*.95)|0].toFixed(1),p99:+s[(s.length*.99)|0].toFixed(1),calls:g.calls,tris:(g.triangles/1e6).toFixed(2)})}};requestAnimationFrame(t)}));
console.log(base,q,'x'+rate,JSON.stringify(r),h.errors.slice(0,2)); await h.close();
