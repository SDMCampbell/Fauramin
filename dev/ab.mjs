// same moment in two builds. usage: node dev/ab.mjs <field> <quality> <seconds>
import { open } from '../tools/shot.mjs';
const [f,q,t]=process.argv.slice(2);
await Promise.all([['a','/versions/v4/index.html'],['b','/']].map(async([n,b])=>{const h=await open(`${b}?play&auto=1&field=${f}&quality=${q}`,{width:1280,height:800});await h.page.waitForFunction(()=>window.__game?.mode==='play');await h.page.evaluate(t=>{__game.manual(true);__game.run(.5);__game.fastForward(t);__game.run(1)},+t);await h.page.screenshot({path:`dev/out/play/ab-${f}-${q}-${n}.png`});if(h.errors.length)console.log(n,h.errors.slice(0,2));await h.close()}));
