const {chromium}=require('C:/Users/Clarie/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const page=await browser.newPage({reducedMotion:'reduce'});
 await page.goto('http://127.0.0.1:4173/project-detail.html?project=trust-me-be-happy');
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 assert.equal(await page.locator('#my-work .project-toolset').count(),1,'Skills belong with personal contribution');
 assert.equal(await page.locator('.tm-role').innerText(),'Producer · Game Designer · Playtest Researcher');
 assert.equal(await page.locator('.tm-nav').count(),1,'Project outline restored');
 for(const theme of ['light','dark']){
  await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
  for(const[width,height]of [[320,568],[390,844],[600,800],[768,1024],[844,390],[1024,768],[1366,768],[1920,1080],[2560,1440]]){
   await page.setViewportSize({width,height});
   await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
   await page.waitForTimeout(70);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,`${theme} ${width}: overflow`);
   for(const link of await page.locator('.tm-nav a,.tm-play,.tm-footer .back,.theme-toggle').all()){
    const box=await link.boundingBox();assert.ok(box.height>=43.5,`${width}: action too short`);
   }
   for(const id of ['gameplay','my-work','playtesting','iteration']){
    await page.locator('.tm-nav a[href="#'+id+'"]').click();
    await page.waitForFunction(id=>document.querySelector('.tm-nav a[aria-current="location"]')?.getAttribute('href')==='#'+id,id,{timeout:2000});
    const geometry=await page.locator('#'+id).evaluate(e=>{const n=document.querySelector('.tm-nav'),s=getComputedStyle(n);return {heading:e.querySelector('h2').getBoundingClientRect().top,topbar:document.querySelector('.topbar').getBoundingClientRect().bottom,left:e.getBoundingClientRect().left,width:e.getBoundingClientRect().width,main:document.getElementById('caseStudy').getBoundingClientRect().width,side:s.flexDirection==='column',navBottom:s.position==='sticky'&&s.flexDirection!=='column'?n.getBoundingClientRect().bottom:0,navRight:n.getBoundingClientRect().right,navWidth:n.getBoundingClientRect().width}});
    assert.ok(geometry.heading>=Math.max(geometry.topbar,geometry.navBottom)-1,`${width}: heading hidden under navigation`);
    assert.equal(geometry.side,width>=1200&&height>=560);
    if(geometry.side){assert.ok(geometry.navWidth<=145,'Narrower sidebar');assert.ok(geometry.left>=geometry.navRight+20,'No overlap');}
    else assert.ok(Math.abs(geometry.width-geometry.main)<1,'Full width on smaller screens');
   }
  }
 }
 await page.setViewportSize({width:390,height:844});
 await page.locator('.tm-skip').focus();
 await page.keyboard.press('Enter');
 await page.waitForTimeout(100);
 assert.equal(await page.evaluate(()=>location.hash),'#gameplay');
 await page.evaluate(async()=>{await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))});
 const dir='C:/Users/Clarie/.codex/visualizations/2026/11/05/01a1ab1e-b902-7582-9c66-b1df994aebd0/';
 for(const[name,width,height,theme,section]of [['hero',1366,900,'light',null],['mobile',390,844,'light',null],['contribution',1366,900,'light','my-work'],['dark',768,1024,'dark','playtesting']]){
  await page.setViewportSize({width,height});await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
  if(section)await page.locator('#'+section).evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));
  else await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
  await page.waitForTimeout(300);await page.screenshot({path:dir+'trust-refined-'+name+'.png'});
 }
 assert.deepEqual(errors,[]);
 console.log('Passed: narrower 144px sidebar, responsive top navigation, nine sizes, two themes, active sections, heading clearance, 44px actions, keyboard skip link, and images.');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
