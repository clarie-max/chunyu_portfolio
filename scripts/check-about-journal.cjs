const {chromium}=require('C:/Users/Clarie/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome'});
 const page=await browser.newPage({reducedMotion:'reduce'});
 await page.goto('http://127.0.0.1:4173/about.html',{waitUntil:'domcontentloaded'});
 await page.evaluate(async()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');await Promise.all([...document.images].map(i=>i.decode()))});
 assert.equal(await page.locator('.journal-entry').count(),6);
 assert.equal(await page.locator('.journal-caption').count(),0);
 assert.equal((await page.locator('body').innerText()).includes('xxxxx'),false);
 for(const name of ['kpop','badminton','go']){
  assert.equal(await page.locator('.journal-'+name+' img').count(),0);
  assert.equal(await page.locator('.journal-'+name+' .journal-blank').count(),1);
 }
 assert.equal(await page.locator('.journal-dance img').count(),3);
 assert.equal(await page.locator('.journal-crafts img').count(),3);
 assert.equal(await page.locator('.journal-debate img').count(),2);
 assert.equal(await page.locator('.journal-entry').first().getAttribute('aria-labelledby'),'debateTitle');
 const issues=[];
 for(const theme of ['light','dark']){
  await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
  for(const[width,height]of [[320,568],[390,844],[600,800],[680,700],[768,1024],[844,390],[900,700],[1024,768],[1250,800],[1366,768],[1920,1080]]){
   await page.setViewportSize({width,height});
   const invalid=await page.evaluate(()=>{
    const notes=[...document.querySelectorAll('.journal-entry')];
    const errors=[];
    for(const e of notes){
     const r=e.getBoundingClientRect();const h=e.querySelector('h3').getBoundingClientRect();
     for(const p of e.querySelectorAll('.journal-print')){
      const pr=p.getBoundingClientRect();
      if(pr.left<0||pr.right>innerWidth)errors.push('photo outside viewport');
      if(pr.bottom>h.top+1)errors.push('photo overlaps heading');
     }
     for(const other of notes){if(e===other)continue;const b=other.getBoundingClientRect();if(Math.min(r.right,b.right)-Math.max(r.left,b.left)>1&&Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top)>1)errors.push('entry overlap')}
    }
    if(document.documentElement.scrollWidth>innerWidth+1)errors.push('page overflow');
    return [...new Set(errors)];
   });
   if(invalid.length)issues.push({theme,width,height,invalid});
  }
 }
 await page.evaluate(()=>document.documentElement.dataset.theme='light');
 for(const[name,width,height]of [['desktop',1440,1000],['mobile',390,844]]){
  await page.setViewportSize({width,height});await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(120);
  await page.screenshot({path:process.env.TEMP+'/about-journal-'+name+'.png',fullPage:true});
 }
 await page.evaluate(()=>document.documentElement.dataset.theme='dark');
 await page.setViewportSize({width:1440,height:1000});await page.waitForTimeout(120);
 await page.screenshot({path:process.env.TEMP+'/about-journal-dark.png',fullPage:true});
 console.log(JSON.stringify({entries:6,photos:'Debate 2 first, Dance 3, Crafts 3; K-pop, Badminton and Go empty',captions:'placeholders commented out',viewports:11,themes:2,issues},null,2));
 await browser.close();assert.deepEqual(issues,[]);
})().catch(e=>{console.error(e);process.exit(1)});
