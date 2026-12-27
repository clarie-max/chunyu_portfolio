const {chromium}=require('C:/Users/Clarie/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('fs');
const slugs=['doorcom','a-way-to-you','trick-or-treat','battlefield-3036','shattered-light','self','sharehouse','terranova-walker','luckin-paw','huiju-flower-shop','echo-wood','sleep-pet-manor','ergonomic-mouse','smart-garment-steamer','music-painting-machine','ai-literacy-animation'];
const pages=['chunyu_portfolio.html','projects.html?category=all','about.html',...slugs.map(s=>'project-detail.html?project='+s)];
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome'});
 const page=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'});
 await page.route(/youtube|googlevideo/,r=>r.abort());
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const report={errors,attributes:{},english:{},layout:[]};
 for(const url of pages){
  await page.goto('http://127.0.0.1:4174/'+url,{waitUntil:'domcontentloaded'});
  await page.waitForSelector('#languageToggle');
  if(await page.locator('html').getAttribute('lang')!=='zh-CN')await page.locator('#languageToggle').click();
  report.attributes[url]=await page.evaluate(()=>[...document.querySelectorAll('[aria-label],[title],[alt]')].flatMap(e=>['aria-label','title','alt'].map(a=>e.getAttribute(a)).filter(t=>t&&/[a-zA-Z]/.test(t)&&!/[\u4e00-\u9fff]/.test(t))));
  report.english[url]=await page.evaluate(()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentElement.closest('script,style,svg,time,.language-toggle,[inert]'))continue;const t=n.textContent.replace(/\s+/g,' ').trim();if(/[a-zA-Z]/.test(t)&&!/[\u4e00-\u9fff]/.test(t))out.push(t)}return [...new Set(out)]});
  for(const [width,height]of [[320,568],[390,844],[600,800],[768,1024],[844,390],[1024,768],[1366,768],[1920,1080],[2560,1440]]){
   await page.setViewportSize({width,height});
   const result=await page.evaluate(()=>{
    const bad=[...document.body.querySelectorAll('*')].filter(e=>{if(!e.getClientRects().length||e.closest('svg,[inert],[hidden],.is-hidden'))return false;const s=getComputedStyle(e);if(s.position==='fixed'||s.visibility==='hidden')return false;const r=e.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+2||r.left< -2)}).map(e=>({tag:e.tagName,cls:e.className,text:e.textContent.trim().slice(0,60)}));
    const btn=document.getElementById('languageToggle').getBoundingClientRect();
    return {overflow:document.documentElement.scrollWidth>innerWidth+1,bad:bad.slice(0,8),switchVisible:btn.left>=0&&btn.right<=innerWidth};
   });
   if(result.overflow||result.bad.length||!result.switchVisible)report.layout.push({url,width,height,...result});
  }
  if(url==='chunyu_portfolio.html'){
   await page.setViewportSize({width:1366,height:768});
   await page.screenshot({path:process.env.TEMP+'/portfolio-home-zh.png'});
   await page.setViewportSize({width:390,height:844});
   await page.screenshot({path:process.env.TEMP+'/portfolio-home-zh-mobile.png'});
  }
 }
 fs.writeFileSync('scripts/localization-qa.json',JSON.stringify(report,null,2));
 console.log(JSON.stringify({errors,layout:report.layout,attributes:[...new Set(Object.values(report.attributes).flat())]},null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
