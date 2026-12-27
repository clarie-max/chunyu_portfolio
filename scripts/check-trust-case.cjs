const {chromium}=require('C:/Users/Clarie/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const page=await browser.newPage({viewport:{width:1366,height:900},reducedMotion:'reduce'});
 await page.goto('http://127.0.0.1:4173/projects.html');
 assert.equal(await page.locator('[data-filter=game] .filter-count').innerText(),'7');
 for(const width of [390,768,1366]){
  await page.setViewportSize({width,height:900});
  for(const filter of ['all','game']){
   await page.locator('[data-filter='+filter+']').click();
   const first=await page.locator('.project-card:visible').evaluateAll(cards=>cards.map(e=>({slug:e.dataset.project,top:e.getBoundingClientRect().top,left:e.getBoundingClientRect().left})).sort((a,b)=>Math.abs(a.top-b.top)>1?a.top-b.top:a.left-b.left)[0].slug);
   assert.equal(first,'trust-me-be-happy','Visual first card at '+width+'px in '+filter);
  }
 }
 await page.locator('[data-project=trust-me-be-happy] a').click();
 await page.waitForURL('**/project-detail.html?**');
 assert.match(await page.locator('h1').innerText(),/Trust Me/);
 assert.equal(await page.locator('.tm-play').first().getAttribute('href'),'https://abirdnamedboris.itch.io/trust-me-be-happy');
 await page.locator('summary').focus();await page.keyboard.press('Enter');
 assert.equal(await page.locator('details').getAttribute('open'),'');
 await page.locator('summary').press('Enter');
 await page.evaluate(async()=>{await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))});
 const dir='C:/Users/Clarie/.codex/visualizations/2026/11/05/01a1ab1e-b902-7582-9c66-b1df994aebd0/';
 await page.evaluate(()=>scrollTo(0,0));
 await page.screenshot({path:dir+'trust-desktop.png'});
 await page.setViewportSize({width:390,height:844});
 await page.screenshot({path:dir+'trust-mobile.png',fullPage:true});
 await page.evaluate(()=>document.documentElement.dataset.theme='dark');
 await page.screenshot({path:dir+'trust-dark.png'});
 await page.locator('.topbar .back').click();await page.waitForURL('**/projects.html*');
 assert.equal(await page.locator('[data-filter=game]').getAttribute('aria-pressed'),'true');
 console.log('Passed: game count, card entry, itch link, keyboard spoiler, images, and return navigation.');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
