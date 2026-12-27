const {chromium}=require('C:/Users/Clarie/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('fs');
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome'});
 const page=await browser.newPage();
 await page.route('https://www.youtube-nocookie.com/**',r=>r.abort());
 const slugs=['doorcom','a-way-to-you','trick-or-treat','battlefield-3036','shattered-light','self','sharehouse','terranova-walker','luckin-paw','huiju-flower-shop','echo-wood','sleep-pet-manor','ergonomic-mouse','smart-garment-steamer','music-painting-machine','ai-literacy-animation'];
 const pages={home:'chunyu_portfolio.html',projects:'projects.html?category=all',about:'about.html',...Object.fromEntries(slugs.map(s=>[s,'project-detail.html?project='+s]))};
 const strings=[],seen=new Map(),groups={};
 for(const [key,url]of Object.entries(pages)){
  await page.goto('http://127.0.0.1:4174/'+url,{waitUntil:'domcontentloaded'});
  groups[key]=await page.evaluate(()=>{
   const out=[];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('script,style,svg,time,.discipline-sizing,[inert]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let node;
   while(node=walker.nextNode()){const t=node.textContent.replace(/\s+/g,' ').trim();if(/[a-zA-Z]/.test(t))out.push(t)}
   return [...new Set(out)];
  });
  for(const s of groups[key])if(!seen.has(s)){seen.set(s,strings.length);strings.push(s)}
 }
 // IDs in the reviewed snapshot are referenced by locale-zh.tsv. Never overwrite
 // that snapshot during an audit: compare and reconcile new copy explicitly.
 const output=fs.existsSync('scripts/localization-source.json')?'scripts/localization-source.candidate.json':'scripts/localization-source.json';
 fs.writeFileSync(output,JSON.stringify({strings,groups},null,2));
 console.log(JSON.stringify({strings:strings.length,groups:Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,v.length]))}));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
