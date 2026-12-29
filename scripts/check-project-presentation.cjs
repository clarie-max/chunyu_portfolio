const {chromium}=require('C:/Users/Clarie/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('assert/strict'),fs=require('fs');
const slugs=JSON.parse(fs.readFileSync(__dirname+'/check-project-pages.cjs','utf8').match(/const slugs=(\[[^;]+\])/)[1].replaceAll("'",'"')).filter(s=>s!=='trust-me-be-happy');
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome'});
 const page=await browser.newPage({reducedMotion:'reduce'});
 await page.route(/youtube|googlevideo/,r=>r.abort());
 for(const slug of slugs){
  await page.goto('http://127.0.0.1:4173/project-detail.html?project='+slug,{waitUntil:'domcontentloaded'});
  assert.equal(await page.locator('header .project-role-line').count(),1,slug+': individual role in introduction');
  assert.equal(await page.locator('header .project-intro-actions a').count(),slug==='doorcom'?1:0,slug+': primary button only for an external destination');
  if(slug!=='doorcom') assert.equal(await page.locator('.project-intro-actions').count(),0,slug+': no empty button container');
  assert.equal(await page.locator('.project-body .project-toolset').count(),1,slug+': tools alongside project work');
  if(slug==='ai-literacy-animation') assert.equal(await page.locator('header img').count(),0,'Animation remains without a cover');
  else if(slug!=='battlefield-3036') assert.equal(await page.locator('header img').count(),1,slug+': representative visual');
  for(const [width,height]of [[390,844],[768,1024],[1366,768]]){
   await page.setViewportSize({width,height});
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,slug+': no overflow');
   if(slug!=='doorcom') continue;
   const action=page.locator('.project-intro-actions a');
   assert.ok((await action.boundingBox()).height>=44,slug+': touch target');
   await action.focus();
   assert.ok(await action.evaluate(e=>getComputedStyle(e).outlineStyle!=='none'),slug+': keyboard focus');
   assert.ok((await action.getAttribute('href')).startsWith('https://clarieji.itch.io/'));
  }
 }
 if(process.env.REVIEW_SCREENSHOTS){
  for(const slug of ['doorcom','a-way-to-you','self','sharehouse','ergonomic-mouse','ai-literacy-animation']){
   await page.setViewportSize({width:1366,height:900});
   await page.goto('http://127.0.0.1:4173/project-detail.html?project='+slug,{waitUntil:'domcontentloaded'});
   await page.evaluate(async()=>{await Promise.all([...document.querySelectorAll('header img')].map(i=>i.decode().catch(()=>{})))});
   await page.waitForTimeout(1100);
   await page.screenshot({path:process.env.REVIEW_SCREENSHOTS+'/presentation-'+slug+'.png'});
  }
 }
 await browser.close();console.log('Passed: 16 project introductions, external-only primary actions, contribution placement, responsive layout, and itch button keyboard focus.');
})().catch(e=>{console.error(e);process.exit(1)});
