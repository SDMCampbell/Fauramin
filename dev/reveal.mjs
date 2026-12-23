import { open } from '../tools/shot.mjs';
const [field='windrow',vp='d']=process.argv.slice(2);
const h=await open('/?play&field='+field,vp==='d'?{width:1280,height:800}:{width:390,height:844,mobile:true}),{page}=h;
try{ await page.waitForFunction(()=>window.__game?.mode==='play');
await page.evaluate(()=>{const g=__game;g.manual(true);g.setPilot(true);for(let i=0;i<12&&!g.sim.finished;i++)g.fastForward(60);g.run(0.2);g.manual(false)});
await page.waitForTimeout(5300);await page.screenshot({path:`dev/out/play/rev-${field}-${vp}-0.png`});await page.waitForTimeout(3600);await page.screenshot({path:`dev/out/play/rev-${field}-${vp}-1.png`});console.log(field,vp,await page.evaluate(()=>__game.mode),h.errors.slice(0,4));}catch(e){console.log('FAIL',e.message.slice(0,300))}await h.close();
