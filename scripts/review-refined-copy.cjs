const {chromium}=require('C:/Users/Clarie/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('fs');
const vm=require('vm');
const slugs=['trust-me-be-happy','doorcom','a-way-to-you','trick-or-treat','battlefield-3036','shattered-light','self','sharehouse','terranova-walker','luckin-paw','huiju-flower-shop','echo-wood','sleep-pet-manor','ergonomic-mouse','smart-garment-steamer','music-painting-machine','ai-literacy-animation'];
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome'});
 const page=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'});
 await page.route(/youtube|googlevideo/,r=>r.abort());
 const rows=[],issues=[];
 for(const slug of ['home','projects','about',...slugs]){
  const url=slug==='home'?'chunyu_portfolio.html':slug==='projects'?'projects.html?category=all':slug==='about'?'about.html':'project-detail.html?project='+slug;
  await page.goto('http://127.0.0.1:4173/'+url,{waitUntil:'domcontentloaded'});
  await page.evaluate(async()=>{const imgs=[...document.images];imgs.forEach(i=>i.loading='eager');await Promise.all(imgs.map(i=>i.decode().catch(()=>{})))});
  const row=await page.evaluate(()=>{
   const main=document.querySelector('main');const text=main.innerText;
   const broken=[...document.querySelectorAll('a[href^="#"]')].filter(a=>a.getAttribute('href').length>1&&!document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)))).map(a=>a.getAttribute('href'));
   const labels=[...document.querySelectorAll('[aria-labelledby]')].filter(e=>e.getAttribute('aria-labelledby').split(' ').some(id=>!document.getElementById(id))).map(e=>e.getAttribute('aria-labelledby'));
   const images=[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.getAttribute('src'));
   const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);const duplicates=ids.filter((id,i)=>ids.indexOf(id)!==i);
   const empty=[...main.querySelectorAll('p,ul,ol,nav')].filter(e=>!e.textContent.trim()&&!e.children.length).map(e=>e.outerHTML);
   return {words:text.trim().split(/\s+/).length,headings:[...main.querySelectorAll('h2')].map(e=>e.textContent),broken,labels,images,duplicates,empty};
  });
  rows.push({slug,...row});
  if(row.broken.length||row.labels.length||row.images.length||row.duplicates.length||row.empty.length)issues.push({slug,...row});
 }
 const shots=[['home','chunyu_portfolio.html',null,1366,768],['about','about.html','everyday',390,844],['list','projects.html?category=hardware',null,1366,768],['doorcom','project-detail.html?project=doorcom','doorcom-loop',1366,768],['paw','project-detail.html?project=luckin-paw','child-experience',390,844],['tabletop','project-detail.html?project=trick-or-treat','reflection',768,1024],['service','project-detail.html?project=huiju-flower-shop','service-system',1366,768],['music','project-detail.html?project=music-painting-machine','iteration',1366,768]];
 for(const[name,url,id,width,height]of shots){
  await page.setViewportSize({width,height});await page.goto('http://127.0.0.1:4173/'+url,{waitUntil:'domcontentloaded'});
  await page.evaluate(async()=>{const imgs=[...document.images];imgs.forEach(i=>i.loading='eager');await Promise.all(imgs.map(i=>i.decode().catch(()=>{})))});
  if(id)await page.locator('#'+id).evaluate(e=>e.scrollIntoView({block:'start'}));
  await page.waitForTimeout(150);
  await page.screenshot({path:process.env.TEMP+'/portfolio-refined-'+name+'.png'});
 }
 // Syntax checks cover the dedicated pages and shared changed scripts.
 for(const name of fs.readdirSync('resources').filter(n=>n.endsWith('-case.js')||['portfolio-refresh.js','project-toolsets.js'].includes(n)))new vm.Script(fs.readFileSync('resources/'+name,'utf8'),{filename:name});
 console.log(JSON.stringify({rows,issues},null,2));
 await browser.close();if(issues.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
