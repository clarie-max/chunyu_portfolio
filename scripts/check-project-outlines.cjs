const {chromium}=require('C:/Users/Clarie/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('fs'),assert=require('assert/strict');
const source=fs.readFileSync(__dirname+'/check-project-pages.cjs','utf8');
const slugs=JSON.parse(source.match(/const slugs=(\[[^;]+\])/)[1].replaceAll("'",'"'));
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const page=await browser.newPage({reducedMotion:'reduce'});
 await page.route(/youtube|googlevideo/,r=>r.abort());
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 let checked=0;
 for(const slug of slugs){
  await page.goto('http://127.0.0.1:4173/project-detail.html?project='+slug);
  assert.equal(await page.locator('.project-reader>.project-outline').count(),1,slug+': shared outline');
  const ids=await page.locator('.project-outline a').evaluateAll(es=>es.map(e=>e.hash.slice(1)));
  for(const theme of ['light','dark']){
   await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   for(const[width,height]of [[390,844],[844,390],[1366,768]]){
    await page.setViewportSize({width,height});
    await page.waitForTimeout(60);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,slug+': overflow');
    const side=width>=1200&&height>=560;
    const position=await page.locator('.project-outline').evaluate(e=>({column:getComputedStyle(e).flexDirection==='column',width:e.getBoundingClientRect().width,right:e.getBoundingClientRect().right,body:document.querySelector('.project-body').getBoundingClientRect().left}));
    assert.equal(position.column,side,slug+': responsive placement');
    if(side){assert.ok(position.width<=145,slug+': narrow rail');assert.ok(position.body>=position.right+20,slug+': reader clearance')}
    for(const id of ids){
     const link=page.locator('.project-outline a[href="#'+id+'"]');
     await link.click();
     const box=await link.boundingBox();assert.ok(box.height>=43.5,slug+': touch target');
     await page.waitForFunction(id=>document.querySelector('.project-outline a[aria-current="location"]')?.hash==='#'+id,id,{timeout:2500});
     const geometry=await page.locator('#'+id).evaluate(e=>{const n=document.querySelector('.project-outline'),s=getComputedStyle(n);return {top:e.getBoundingClientRect().top,bar:document.querySelector('.topbar').getBoundingClientRect().bottom,nav:s.position==='sticky'&&s.flexDirection!=='column'?n.getBoundingClientRect().bottom:0}});
     assert.ok(geometry.top>=Math.max(geometry.bar,geometry.nav)-2,`${slug} ${id} ${width}: target hidden`);
     checked++;
    }
   }
  }
  console.log('Checked '+slug);
 }
 for(const slug of ['trick-or-treat','battlefield-3036']){
  await page.goto('http://127.0.0.1:4173/project-detail.html?project='+slug);
  const card=page.locator('.tc-fan-card').first();
  await card.focus();await page.keyboard.press('Enter');assert.equal(await card.getAttribute('aria-pressed'),'true');
  await page.keyboard.press('Escape');assert.equal(await card.getAttribute('aria-pressed'),'false');
 }
 const dir='C:/Users/Clarie/.codex/visualizations/2026/11/05/01a1ab1e-b902-7582-9c66-b1df994aebd0/';
 for(const[slug,id,width,height]of [['doorcom','doorcom-stages',1366,900],['trick-or-treat','components',1366,900],['battlefield-3036','components',1366,900],['luckin-paw','family-app',390,844],['ai-literacy-animation','core-idea',1366,900]]){
  await page.setViewportSize({width,height});await page.goto('http://127.0.0.1:4173/project-detail.html?project='+slug);
  await page.evaluate(async()=>{await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>{})}))});
  await page.locator('.project-outline a[href="#'+id+'"]').click();await page.waitForTimeout(600);
  await page.screenshot({path:dir+'outline-'+slug+'.png'});
 }
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({projects:slugs.length,themes:2,viewports:3,anchorChecks:checked,componentInteraction:'passed',errors}));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
