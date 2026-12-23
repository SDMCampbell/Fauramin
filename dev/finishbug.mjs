// finish a field for real, then pause/resume or restart before the card. usage: node dev/finishbug.mjs <base> pause|restart|skip
import { open } from '../tools/shot.mjs';
const [base,what]=process.argv.slice(2); const h=await open(`${base}?play&auto=1&speed=8&field=paddock`,{width:1280,height:800}),{page}=h;
await page.waitForFunction(()=>window.__game?.sim.finished,null,{timeout:45000,polling:50}); await page.waitForTimeout(what==='restart'?300:2500); const t=Date.now();
if(what==='pause'){await page.keyboard.press('Escape');const m=await page.evaluate(()=>__game.mode);await page.waitForTimeout(5000);await page.evaluate(()=>__game.api.resume());await page.waitForTimeout(6000);console.log(base,'pause: mode while paused',m,'-> after resume +6s',await page.evaluate(()=>__game.mode))}
if(what==='restart'){await page.evaluate(()=>__game.api.restart());await page.waitForTimeout(2500);const r=await page.evaluate(()=>__game.rig.revealT);await page.waitForTimeout(5000);console.log(base,'restart: revealT on new field',r,'mode +7.5s',await page.evaluate(()=>[__game.mode,__game.sim.field.progress.toFixed(3),__game.sim.finished]))}
if(what==='skip'){await page.screenshot({path:'dev/out/play/skip-0.png'});const K=process.argv[4]||'Enter';if(K==='click')await page.mouse.click(500,400);else await page.keyboard.press(K);await page.waitForTimeout(900);await page.screenshot({path:'dev/out/play/skip-1.png'});console.log(base,'skip',process.argv[4],': mode',await page.evaluate(()=>__game.mode))}
console.log(h.errors.slice(0,3)); await h.close();
