// drive with real control inputs only: unfold, lower, go
import { open } from '../tools/shot.mjs';
const [vp='desktop']=process.argv.slice(2);
const h=await open('/?play',vp==='desktop'?{width:1280,height:800}:{width:606,height:1080});const {page}=h;
await page.waitForFunction(()=>window.__game);
await page.evaluate(()=>{const g=__game;g.manual(true);g.setForced({});g.sim.implement.toggleFold();g.run(4.5);g.sim.implement.toggleLower();g.run(1);g.setForced({throttle:1});g.run(4)});
await page.screenshot({path:`dev/out/play/md-${vp}.png`});
const tel=await page.evaluate(()=>{const g=__game,v=g.sim.vehicle;return {v:v.v,x:v.x,z:v.z,yaw:v.yaw,p:g.sim.field.progress}});console.log(JSON.stringify(tel),h.errors);await h.close();
