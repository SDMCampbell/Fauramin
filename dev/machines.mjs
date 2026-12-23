// each pairing in the shipped game: mid-pass and mid-turn. usage: node dev/machines.mjs <base> <tractor> <implement> [field]
import { open } from '../tools/shot.mjs';
const [base,t,i,f='paddock']=process.argv.slice(2); const h=await open(`${base}?play&auto=1&field=${f}&tractor=${t}&implement=${i}`,{width:1280,height:800}),{page}=h;
try{await page.waitForFunction(()=>window.__game?.mode==='play');await page.evaluate(()=>{__game.manual(true);__game.run(12)});await page.screenshot({path:`dev/out/play/mc-${t}-${i}-0.png`});
await page.evaluate(()=>{const g=__game;let k=0;while(k++<2400&&!(Math.abs(g.sim.vehicle.yawRate)>0.25&&g.sim.implement.working))g.frame(1/60);g.run(1.2);g.rig.mode=1;g.run(1.2)});await page.screenshot({path:`dev/out/play/mc-${t}-${i}-1.png`});console.log(t,i,h.errors.slice(0,2))}catch(e){console.log('FAIL',t,i,e.message.slice(0,200))}await h.close();
