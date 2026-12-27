// English-only portfolio checks while localization is paused.
const {chromium}=require('C:/Users/Clarie/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('assert/strict');
const base=process.env.PORTFOLIO_URL||'http://127.0.0.1:4173/';
const slugs=['trust-me-be-happy','doorcom','a-way-to-you','trick-or-treat','battlefield-3036','shattered-light','self','sharehouse','terranova-walker','luckin-paw','huiju-flower-shop','echo-wood','sleep-pet-manor','ergonomic-mouse','smart-garment-steamer','music-painting-machine','ai-literacy-animation'];
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome'});
 const page=await browser.newPage({reducedMotion:'reduce'});
 await page.route(/youtube|googlevideo/,r=>r.abort());
 await page.addInitScript(()=>{try{localStorage.setItem('portfolio-language','zh-CN')}catch(_){}});
 const errors=[],issues=[];page.on('pageerror',e=>errors.push(e.message));
 const pages=['chunyu_portfolio.html','projects.html?category=all','about.html',...slugs.map(s=>'project-detail.html?project='+s)];
 for(const url of pages){
  await page.goto(base+url,{waitUntil:'domcontentloaded'});
  assert.equal(await page.locator('html').getAttribute('lang'),'en');
  assert.equal(await page.locator('#languageToggle').count(),0);
  assert.equal(await page.locator('p').evaluateAll(es=>es.filter(e=>!e.textContent.trim()&&e.getClientRects().length).length),0,'No empty paragraphs on '+url);
  const copy=await page.locator('body').innerText();
  for(const obsolete of ['No simulated installation footage','not yet been supplied','The supplied materials','The supplied presentation','The available source does not specify'])if(copy.includes(obsolete))issues.push({url,obsolete});
  for(const theme of ['light','dark']){
   await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   for(const[width,height]of [[320,568],[390,844],[600,800],[768,1024],[844,390],[1024,768],[1366,768],[1920,1080],[2560,1440]]){
    await page.setViewportSize({width,height});
    if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))issues.push({url,theme,width,height,overflow:true});
   }
  }
 }
 // Check representative evidence sections with images decoded for visual review.
 for(const[slug,hash,width,height]of [['luckin-paw','evaluation',1366,768],['sleep-pet-manor','reflection',390,844],['self','audience',768,1024],['terranova-walker','next-steps',1366,768]]){
  await page.setViewportSize({width,height});
  await page.goto(base+'project-detail.html?project='+slug,{waitUntil:'domcontentloaded'});
  await page.evaluate(async()=>{const imgs=[...document.images];imgs.forEach(i=>i.loading='eager');await Promise.all(imgs.map(i=>i.decode().catch(()=>{})))});
  await page.locator('#'+hash).scrollIntoViewIfNeeded();
  await page.screenshot({path:process.env.TEMP+'/copy-review-'+slug+'.png'});
 }
 console.log(JSON.stringify({pages:pages.length,languages:'English only',themes:2,viewports:9,errors,issues},null,2));
 await browser.close();assert.deepEqual(errors,[]);assert.deepEqual(issues,[]);
})().catch(e=>{console.error(e);process.exit(1)});
