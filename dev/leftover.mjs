// A nearly finished field with three scraps left far apart. The driver only follows the on-screen pointer, with keys. usage: node dev/leftover.mjs <base> [d|m] [field]
import { open } from '../tools/shot.mjs';
const [base,vp='d',field='paddock']=process.argv.slice(2); const h=await open(`${base}?play&field=${field}`,vp==='m'?{width:390,height:844}:{width:1280,height:800}),{page}=h;
await page.waitForFunction(()=>window.__game?.mode==='play'); await page.evaluate(()=>{const g=__game;g.manual(true);g.run(.2);if(!g.sim.implement.targetUnfold)g.sim.implement.toggleFold();g.run(4);const f=g.sim.field,B=f.def.polygon,xs=B.map(p=>p[0]),zs=B.map(p=>p[1]);const x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs);
 window.spots=[[.3,.3],[.72,.62],[.25,.75]].map(([a,b])=>[x0+(x1-x0)*a,z0+(z1-z0)*b]); let n=0;const BL=Math.round(f.nx/f.bnx)||16;f.blocks.fill(0);const S=Math.ceil(f.nx/f.bnx);
 const bs=[8,16,32].find(b=>Math.ceil(f.nx/b)===f.bnx&&Math.ceil(f.nz/b)===f.bnz);
 for(let k=0;k<f.state.length;k++){if(f.state[k]!==1)continue;const ix=k%f.nx,iz=(k/f.nx)|0,x=f.minX+(ix+.5)*f.cell,z=f.minZ+(iz+.5)*f.cell;if(spots.some(s=>Math.hypot(x-s[0],z-s[1])<2.5)){n++;f.blocks[((iz/bs)|0)*f.bnx+((ix/bs)|0)]++}else f.state[k]=2}
 f.remaining=n;f.version++;f.dirty=true;g.surface.syncFromSim();g.run(1.5);window.bs=bs});
const snap=async k=>{await page.evaluate(()=>__game.manual(false));await page.waitForTimeout(600);await page.screenshot({path:`dev/out/play/lo-${vp}-${k}.png`});await page.evaluate(()=>__game.manual(true))};
const st=()=>page.evaluate(()=>{const g=__game,F=g.finder;return JSON.stringify({p:+g.sim.field.progress.toFixed(5),left:g.sim.field.remainingPatches().length,on:F?.on,seen:F?.seen,dist:F&&Math.round(F.dist),ang:F&&+F.angle.toFixed(2),t:Math.round(g.sim.time),mode:g.mode})});
console.log(await st()); await snap(0);
let k=1,prev=3;for(let i=0;i<(base==='/'?70:3);i++){const r=await page.evaluate(()=>{const g=__game,F=g.finder;for(let j=0;j<120&&!g.sim.finished;j++){const v=g.sim.vehicle;if(!g.sim.implement.targetLower&&g.sim.field.inside?.(v.x,v.z))g.sim.implement.toggleLower();
  if(!F)break;const a=F.on?Math.atan2(Math.sin(F.angle),Math.cos(F.angle)):0;if(F.dist<26&&Math.abs(a)>.6)window.away=1;if(F.dist>34||Math.abs(a)<.3)window.away=0;const A=window.away?0:a;g.setForced({throttle:Math.abs(A)>.5?.6:1,steer:A>.06?1:A<-.06?-1:0,boost:false});g.frame(1/60)}return{fin:g.sim.finished,left:g.sim.field.remainingPatches().length,on:F?.on,seen:F?.seen}});
 if((i===2||r.left!==prev)&&k<5){await snap(k++);prev=r.left} if(r.fin)break}
console.log(await st(),h.errors.slice(0,3)); await h.close();
