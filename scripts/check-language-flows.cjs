const {chromium}=require('C:/Users/Clarie/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('fs');
const assert=require('assert/strict');
const slugs=['doorcom','a-way-to-you','trick-or-treat','battlefield-3036','shattered-light','self','sharehouse','terranova-walker','luckin-paw','huiju-flower-shop','echo-wood','sleep-pet-manor','ergonomic-mouse','smart-garment-steamer','music-painting-machine','ai-literacy-animation'];
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome'});
 const context=await browser.newContext({reducedMotion:'reduce'});
 await context.route(/youtube|googlevideo/,r=>r.abort());
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const go=url=>page.goto('http://127.0.0.1:4174/'+url,{waitUntil:'domcontentloaded'});
 await go('chunyu_portfolio.html?lang=en');
 const original=await page.locator('#pageContent').innerText();
 await page.locator('#languageToggle').focus();
 await page.keyboard.press('Enter');
 await page.waitForFunction(()=>document.documentElement.lang==='zh-CN');
 assert.match(await page.locator('.hero h1').innerText(),/季/);
 await page.reload({waitUntil:'domcontentloaded'});
 assert.equal(await page.locator('html').getAttribute('lang'),'zh-CN');
 await page.locator('#languageToggle').click();
 await page.waitForFunction(()=>document.documentElement.lang==='en');
 assert.equal(await page.locator('#pageContent').innerText(),original);
 await go('projects.html?category=all&lang=zh');
 for(const key of ['game','interactive','hardware','service','all']){
  await page.locator(`[data-filter="${key}"]`).click();
  await page.waitForFunction(()=>document.getElementById('projectFilterStatus').textContent.includes('正在展示'));
  assert.match(await page.locator('#disciplineTitle').innerText(),/[\u4e00-\u9fff]/);
  await page.locator('#languageToggle').click();
  assert.match(await page.locator('#projectFilterStatus').innerText(),/^Showing/);
  assert.doesNotMatch(await page.locator('#projectFilterStatus').innerText(),/[\u4e00-\u9fff]/);
  await page.locator('#languageToggle').click();
 }
 await page.locator('[data-filter="hardware"]').click();
 const card=page.locator('[data-project="ergonomic-mouse"] .project-open-label');
 await card.scrollIntoViewIfNeeded();
 const savedY=await page.evaluate(()=>scrollY);
 await card.click();
 await page.waitForURL(/project=ergonomic-mouse/);
 assert.equal(await page.locator('html').getAttribute('lang'),'zh-CN');
 assert.match(await page.locator('.back').first().innerText(),/返回项目/);
 await page.locator('.back').first().click();
 await page.waitForURL(/projects.html/);
 await page.waitForTimeout(100);
 assert.equal(new URL(page.url()).searchParams.get('category'),'hardware');
 assert.ok(Math.abs(await page.evaluate(()=>scrollY)-savedY)<15,'return restores scroll');
 await go('about.html');
 await page.evaluate(()=>{navigator.clipboard.writeText=async()=>{}});
 await page.locator('[data-copy-email]').first().click();
 await page.waitForFunction(()=>document.querySelector('.copy-feedback').textContent==='已复制！');
 await page.locator('#themeToggle').click();
 await page.waitForFunction(()=>/切换/.test(document.getElementById('themeToggle').ariaLabel));
 const layout=[],restoration=[];
 const urls=['chunyu_portfolio.html','projects.html?category=all','about.html',...slugs.map(s=>'project-detail.html?project='+s)];
 for(const url of urls){
  await go(url+(url.includes('?')?'&':'?')+'lang=en');
  const before=await page.locator('body').innerText();
  await page.locator('#languageToggle').click();
  await page.locator('#languageToggle').click();
  const after=await page.locator('body').innerText();
  if(before!==after)restoration.push(url);
  for(const language of ['en','zh-CN']){
   if(await page.locator('html').getAttribute('lang')!==language)await page.locator('#languageToggle').click();
   for(const theme of ['light','dark']){
    if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('#themeToggle').click();
    for(const [width,height]of [[320,568],[390,844],[600,800],[768,1024],[844,390],[1024,768],[1366,768],[1920,1080],[2560,1440]]){
     await page.setViewportSize({width,height});
     const result=await page.evaluate(()=>{
      const switchRect=document.getElementById('languageToggle').getBoundingClientRect();
      const nav=document.querySelector('nav#nav,.topbar').getBoundingClientRect();
      const links=[...document.querySelectorAll('nav#nav a,nav#nav button,.topbar a,.topbar button')].filter(e=>e.getClientRects().length).map(e=>e.getBoundingClientRect());
      let collision=false;
      links.forEach((a,i)=>links.slice(i+1).forEach(b=>{if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2)collision=true}));
      return {overflow:document.documentElement.scrollWidth>innerWidth+1,switchVisible:switchRect.left>=0&&switchRect.right<=innerWidth,collision,navWidth:nav.width};
     });
     if(result.overflow||!result.switchVisible||result.collision)layout.push({url,language,theme,width,height,...result});
    }
   }
  }
 }
 // Representative loaded-image views for visual review.
 for(const [key,url,width,height]of [['projects','projects.html?category=all',1366,768],['doorcom','project-detail.html?project=doorcom',390,844],['about','about.html',768,1024],['tabletop','project-detail.html?project=trick-or-treat#components',1366,768]]){
  await page.setViewportSize({width,height});await go(url);await page.evaluate(()=>{document.querySelectorAll('img').forEach(e=>e.loading='eager')});
  await page.waitForTimeout(400);await page.screenshot({path:process.env.TEMP+`/portfolio-${key}-zh-review.png`});
 }
 const report={pages:urls.length,viewports:9,languages:2,themes:2,layout,restoration,errors};
 fs.writeFileSync('scripts/localization-flow-qa.json',JSON.stringify(report,null,2));
 console.log(JSON.stringify(report,null,2));
 await browser.close();
 assert.deepEqual(errors,[]);assert.deepEqual(layout,[]);assert.deepEqual(restoration,[]);
})().catch(e=>{console.error(e);process.exit(1)});
