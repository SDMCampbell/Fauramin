// real-game stills: turn dust, perfect orbit burst, completion, at both sizes
import { open } from '../tools/shot.mjs';
const [tag='x']=process.argv.slice(2);
await Promise.all([['d',{width:1280,height:800}],['m',{width:390,height:844,mobile:true}]].map(async([n,vp])=>{const h=await open('/?play&field=paddock',vp),{page}=h;
try{await page.waitForFunction(()=>window.__game?.mode==='play');
await page.evaluate(()=>{const g=__game;g.manual(true);g.setPilot(true);window.__o=0;const s=g.sim,st=s.step.bind(s);s.step=(c,d)=>{const k=s.events.length;st(c,d);for(let i=k;i<s.events.length;i++)if(s.events[i].type==='orbit'&&s.events[i].turns>0.9)__o=s.time}});
await page.evaluate(()=>{for(let i=0;i<6000&&!__o;i++)__game.frame(1/60);window.__or=__o});await page.evaluate(()=>__game.run(0.5));await page.screenshot({path:`dev/out/play/mo-${tag}-${n}-orbit.png`});
await page.evaluate(()=>{for(let i=0;i<9000&&!__game.sim.finished;i++)__game.frame(1/60);__game.run(1.1)});await page.screenshot({path:`dev/out/play/mo-${tag}-${n}-done.png`});console.log(n,'orbit at',await page.evaluate(()=>[__or,__game.sim.finished,__game.mode]),[...new Set(h.errors)].slice(0,3))}catch(e){console.log(n,'FAIL',e.message.slice(0,300))}await h.close()}));
