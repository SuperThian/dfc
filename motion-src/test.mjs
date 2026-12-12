import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const dir=process.cwd(), name='DFC_Timeline_Design2_History_in_Motion';
const expected=JSON.parse(fs.readFileSync('motion-src/expected-events.json','utf8'));
fs.mkdirSync('screenshots',{recursive:true});
const report={date:'2026-12-11',checks:[],viewports:[],assets:[],errors:[]};
const check=(name,result=true)=>{assert.ok(result,name);report.checks.push(name);console.log('PASS',name)};
const server=http.createServer((req,res)=>{
 const file=path.join(dir,decodeURIComponent(req.url.split('?')[0]));
 if(!file.startsWith(dir)){res.writeHead(403).end();return;}
 try{res.setHeader('Content-Type',file.endsWith('.html')?'text/html; charset=utf-8':file.endsWith('.svg')?'image/svg+xml':'text/plain');res.end(fs.readFileSync(file));}catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url=`http://127.0.0.1:${server.address().port}/${name}.html`;
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const errors=[];
const mainContext=await browser.newContext({viewport:{width:1440,height:900}});
const page=await mainContext.newPage();
page.on('pageerror',e=>errors.push(e.message+" @"+(e.stack||"").split("\n")[1]));
const wait=ms=>page.waitForTimeout(ms);
const root='#dfc-history-motion';
try{
 await page.goto(url,{waitUntil:'networkidle'});
 await wait(1100);
 check('36 semantic events',await page.locator('.dfc-event').count()===36);
 check('5 event photos',await page.locator('.dfc-photo-frame img').count()===5);
 check('28 archive links',await page.locator('.dfc-sources a').count()===28);
 check('GSAP 3.14.2 and ScrollTrigger 3.14.2 loaded',await page.evaluate(()=>window.gsap?.version==='3.14.2'&&window.ScrollTrigger?.version==='3.14.2'));
 const toText=s=>s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'$1');
 for(const e of expected){
  const el=page.locator('#'+e.id);
  assert.equal(await el.locator('h3').innerText(),e.title);
  assert.equal(await el.getAttribute('data-category'),e.category);
  assert.equal(await el.getAttribute('data-year'),e.year);
  assert.equal(await el.locator('.dfc-meta>span:last-child').innerText(),e.date);
  assert.deepEqual(await el.locator('.dfc-narrative>p').allTextContents(),e.paragraphs.map(toText));
  const sourceLinks=[...e.paragraphs,...e.archives,e.photo?.credit||''].flatMap(s=>[...s.matchAll(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g)].map(m=>m[2]));
  assert.deepEqual(await el.locator('a:not(.dfc-permalink)').evaluateAll(els=>els.map(a=>a.getAttribute('href'))),sourceLinks);
  if(e.photo){assert.equal(await el.locator('.dfc-photo-frame img').getAttribute('alt'),e.photo.alt);assert.equal(await el.locator('.dfc-photo-frame img').getAttribute('src'),e.photo.url);assert.ok((await el.locator('figcaption').textContent()).startsWith(e.photo.caption));}
 }
 check('All 36 titles, dates, categories, paragraphs, inline/archive/source URLs and 5 captions/alts match appendix');
 check('Unique IDs',await page.evaluate(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.length===new Set(ids).size}));
 const hashExpected={'DFC_Timeline_Web_Friendly.html':'9FAE0AE3D853AEA3708F8F836A80DA5823AB0B2BDBD3CE0D2FDD6C53EE3CB2B5','DFC_Timeline_Design2_Editorial.html':'EA11CFD7EA022A8E2CEE2DBE865E6BD2B2879F05C83D4A8C186D775B5EBF08E8','DFC_Timeline_Design2_Journey_Explorer.html':'150F629B260E0B90D0E22CD15E7FA54D1427177A54F7E7A4F3E5F3C262196DB4'};
 for(const [f,h] of Object.entries(hashExpected))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').toUpperCase(),h);
 check('Original three designs unchanged (SHA-256)');
 const snippet=fs.readFileSync(name+'.txt','utf8');
 check('TXT is identical root snippet without document wrapper',!/<\/?(?:html|body|head)\b|<!doctype/i.test(snippet)&&fs.readFileSync(name+'.html','utf8').includes(snippet));
 for(const [width,height] of (process.argv.includes('--interactions') ? [] : [[320,568],[390,844],[768,1024],[1024,768],[1280,720],[1440,900],[1920,1080]])){
  await page.setViewportSize({width,height});await page.evaluate(()=>scrollTo(0,0));await wait(400);
  const issues=[];
  for(const id of ['dfc-top',...expected.map(e=>e.id),'dfc-chapter-2','dfc-chapter-3','dfc-chapter-4']){
   await page.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'instant'}));await wait(25);
   const problem=await page.evaluate(id=>{
    const el=document.getElementById(id),r=el.getBoundingClientRect();
    const overflow=document.documentElement.scrollWidth>innerWidth;
    const clipped=[...el.querySelectorAll('.dfc-narrative, h3, figcaption')].some(e=>e.scrollWidth>e.clientWidth+1);
    return overflow||clipped?{id,overflow,clipped}:null;
   },id);
   if(problem)issues.push(problem);
  }
  assert.deepEqual(issues,[]);
  await page.locator('.dfc-view').click();await wait(100);
  const archiveIssues=await page.locator('.dfc-event-head').evaluateAll(els=>els.filter(el=>el.scrollWidth>el.clientWidth+1||el.querySelector('.dfc-year').getBoundingClientRect().height>50).map(el=>el.closest('article').id));
  assert.deepEqual(archiveIssues,[]);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.locator('.dfc-view').click();await wait(100);
  report.viewports.push({width,height,events:36,overflow:false,clippedText:false,archiveOverflow:false,wrappedArchiveYears:false});
  console.log('PASS viewport',width,height);
  if(width===390||width===1440){
   const prefix=width===390?'mobile':'desktop';
   for(const [label,id] of [['hero','dfc-top'],['photo','event-01'],['typography','event-02'],['chapter','dfc-chapter-2'],['feature','event-30']]){
    await page.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'instant'}));await wait(850);
    await page.screenshot({path:`screenshots/${prefix}-${label}.png`});
    if(label==='photo')await page.locator('#event-01').screenshot({path:`screenshots/${prefix}-photo-complete.png`});
   }
   await page.locator('.dfc-view').click();await wait(300);
   await page.locator('#event-01').evaluate(el=>el.scrollIntoView({behavior:'instant'}));await wait(200);
   await page.screenshot({path:`screenshots/${prefix}-archive.png`});
   await page.locator('#event-01 .dfc-expand').click();
   check(`${prefix} archive expansion exposes full narrative and photo`,await page.locator('#event-01 .dfc-narrative').isVisible()&&await page.locator('#event-01 .dfc-photo').isVisible());
   await page.locator('.dfc-view').click();
  }
 }
 if(!process.argv.includes('--interactions'))check('Seven viewports: every event and chapter checked for horizontal overflow and clipped text');
 /* ---- illustrated event scenes (visual-direction update) ---- */
 if(!process.argv.includes('--interactions')){
  await page.setViewportSize({width:1440,height:900});
  const total=await page.evaluate(()=>document.documentElement.scrollHeight);
  for(let y=0;y<total;y+=450){await page.evaluate(y=>scrollTo(0,y),y);await wait(70);}
  await wait(1500);
  const info=await page.evaluate(()=>[...document.querySelectorAll('.dfc-event')].map(a=>{const st=a.querySelector('.dfc-stage');const imgs=st?[...st.querySelectorAll('img')]:[];return {id:a.id,stage:!!st,n:imgs.length,broken:imgs.filter(i=>!(i.complete&&i.naturalWidth>0)).length,raster:imgs.filter(i=>!/\.svg(\?|$)/.test(i.src)&&!/\/master\/[^/]+\.webp(\?|$)/.test(i.src)).length,up:imgs.filter(i=>/\/master\//.test(i.src)&&i.getBoundingClientRect().width>i.naturalWidth+1).length,plate:st?st.dataset.layout==='plate':false,h:a.getBoundingClientRect().height};}));
  check('Every one of the 36 events has its own illustrated scene (3+ assets)',info.length===36&&info.every(i=>i.stage&&(i.n>=3||(i.plate&&i.n>=1))));
  check('No broken illustration images',info.every(i=>i.broken===0));
  check('Scene art is SVG or the supplied master WebP plates only',info.every(i=>i.raster===0));
  check('Master raster plates are never displayed above their native pixel width (no upscaling)',info.every(i=>i.up===0));
  const tall=info.filter(i=>!['event-09','event-31'].includes(i.id)&&i.h>1530).map(i=>i.id);
  check('Event heights follow content (no oversized sections at 1440x900)',tall.length===0);
  const sceneKeys=await page.evaluate(()=>[...document.querySelectorAll('.dfc-event')].map(a=>[...a.querySelectorAll('.dfc-stage img')].map(i=>i.getAttribute('src').split('/').slice(-2).join('/')).sort().join('|')));
  check('No two events share an identical asset set',new Set(sceneKeys).size===36);
  const layouts=await page.evaluate(()=>[...new Set([...document.querySelectorAll('.dfc-stage')].map(s=>s.dataset.layout))]);
  check('Layout variety: at least 7 distinct scene layouts',layouts.length>=7);
  check('Calm treatment on 8 solemn events (death, fire, violence)',await page.locator('.dfc-stage[data-tone=calm]').count()===8);
  check('Old split intro / four-chapter list is gone',await page.locator('.dfc-intro,.dfc-toc,.dfc-legend,.dfc-ribbons').count()===0);
  check('Departure frame with 4 chapter stops replaces it',await page.locator('.dfc-depart .dfc-stops a').count()===4&&await page.locator('.dfc-depart h2').count()===1);
  check('Train kept: 1 in the departure frame + 3 chapter rail transitions',await page.locator('.dfc-train').count()===4&&await page.locator('.dfc-rail').count()===3);
  const fwd=await page.evaluate(async()=>{const res=[];for(const r of document.querySelectorAll('.dfc-rail')){const t=r.querySelector('.dfc-train');const mirror=getComputedStyle(t.querySelector('.dfc-train-in')).transform;const xs=[];const top=r.getBoundingClientRect().top+scrollY;for(const k of [.2,.45,.7]){scrollTo(0,top-innerHeight+(innerHeight+r.offsetHeight)*k);await new Promise(a=>setTimeout(a,260));xs.push(t.getBoundingClientRect().left-r.getBoundingClientRect().left);}res.push({mirror,inc:xs[0]<xs[1]&&xs[1]<xs[2]});}return res;});
  check('Train always travels forward (left to right as you scroll down) and faces right',fwd.every(f=>f.inc&&f.mirror.startsWith('matrix(-1')));
  const overlap=await page.evaluate(()=>[...document.querySelectorAll('.dfc-event')].filter(a=>{const st=a.querySelector(':scope>.dfc-stage');if(!st)return false;const s=st.getBoundingClientRect();return [...a.querySelectorAll('.dfc-event-head,.dfc-narrative')].some(t=>{const r=t.getBoundingClientRect();return !(r.right<=s.left+1||r.left>=s.right-1||r.bottom<=s.top+1||r.top>=s.bottom-1);});}).map(a=>a.id));
  check('Scenes never cover event text (desktop)',overlap.length===0);
  const haloOver=await page.evaluate(()=>[...document.querySelectorAll('.dfc-photo')].filter(f=>{const cap=f.querySelector('figcaption').getBoundingClientRect();return [...f.querySelectorAll('.dfc-stage .dfc-it')].some(i=>{const r=i.getBoundingClientRect();return !(r.right<=cap.left||r.left>=cap.right||r.bottom<=cap.top||r.top>=cap.bottom)&&r.width>0;});}).map(f=>f.closest('article').id));
  check('Illustrations around original photos never cover captions or attribution',haloOver.length===0);
  for(const width of [1440,768,390,320]){
   await page.setViewportSize({width,height:width>700?900:800});await wait(500);
   const bad=await page.evaluate(()=>[...document.querySelectorAll('.dfc-year')].filter(y=>{const cs=getComputedStyle(y),fs=parseFloat(cs.fontSize),ls=parseFloat(cs.letterSpacing)||0;return y.getBoundingClientRect().height>fs*1.4||ls<-0.03*fs||y.scrollWidth>y.clientWidth+1;}).map(y=>y.closest('article').id));
   assert.deepEqual(bad,[]);
   if(width===1440){const fs=await page.evaluate(()=>parseFloat(getComputedStyle(document.querySelector('.dfc-year')).fontSize));assert.ok(fs>=80&&fs<=112,'year size '+fs);}
  }
  check('Years: one line, normal letter-spacing, 80–112px on desktop (checked at 1440/768/390/320)');
  await page.setViewportSize({width:1440,height:900});await wait(400);
  await page.evaluate(()=>document.querySelector('#event-03').scrollIntoView({behavior:'instant'}));await wait(1000);
  const t1=await page.evaluate(()=>getComputedStyle(document.querySelector('#event-03 .dfc-stage [data-fx=arc]')).transform);
  await page.evaluate(()=>scrollBy(0,240));await wait(1400);
  const t2=await page.evaluate(()=>getComputedStyle(document.querySelector('#event-03 .dfc-stage [data-fx=arc]')).transform);
  check('Scene motion is scroll-driven (sun arc transform changes while scrolling)',t1!==t2);
  const live=await page.evaluate(()=>({near:document.querySelector('#event-03 .dfc-stage').classList.contains('dfc-live'),far:document.querySelector('#event-30 .dfc-stage').classList.contains('dfc-live')}));
  check('Ambient loops run only for on-screen scenes',live.near&&!live.far);
 }
 report.assets=await page.locator('img').evaluateAll(els=>els.map(e=>({src:e.src,loaded:e.naturalWidth>0,width:e.naturalWidth,height:e.naturalHeight})));
 if(!process.argv.includes('--interactions'))check('All five original photographs, hero and logo loaded',report.assets.every(a=>a.loaded));
 await page.setViewportSize({width:1440,height:900});
 await page.locator('.dfc-explore').click();
 check('Dialog opens with input focused',await page.locator('input[name=query]').evaluate(e=>e===document.activeElement));
 await page.locator('input[name=query]').fill('1963');
 check('Duplicate years have separate date/title results',await page.locator('.dfc-results .dfc-result-year').evaluateAll(els=>els.filter(e=>e.textContent==='1963').length)===3);
 await page.locator('select[name=category]').selectOption('Civil Rights');
 check('Combined category + search',await page.locator('.dfc-results a').count()===1);
 await page.locator('input[name=query]').fill('not-an-event-xyz');
 check('Empty state',await page.locator('.dfc-empty').isVisible());
 await page.locator('button[type=reset]').click();await wait(30);
 check('Reset restores 36',await page.locator('.dfc-results a').count()===36);
 for(let i=0;i<43;i++){await page.keyboard.press('Tab');assert.ok(await page.locator('dialog').evaluate(e=>e.contains(document.activeElement)));}
 check('Modal traps keyboard focus');
 await page.keyboard.press('Escape');
 check('Escape closes dialog and returns focus',!(await page.locator('dialog').isVisible())&&await page.locator('.dfc-explore').evaluate(e=>e===document.activeElement));
 await page.locator('.dfc-view').click();
 await page.locator('.dfc-explore').click();
 await page.locator('input[name=query]').fill('October 5, 1994');
 await page.locator('.dfc-results a').click();await wait(1500);
 check('Filtered result exits archive and focuses deep-linked event',await page.locator(root).evaluate(e=>!e.classList.contains('dfc-archive'))&&await page.locator('#event-36').evaluate(e=>e===document.activeElement)&&new URL(page.url()).hash==='#event-36');
 check('Active year follows target',await page.locator('.dfc-active-year').innerText()==='1994');
 await page.goto(url+'#event-31');await wait(700);
 check('Direct deep link is visible below navigator',await page.locator('#event-31').evaluate(e=>{const y=e.getBoundingClientRect().top;return y>=75&&y<300}));
 await page.locator('.dfc-motion').click();
 check('Manual reduced motion removes scoped triggers',await page.evaluate(()=>ScrollTrigger.getAll().length===0));
 await page.emulateMedia({reducedMotion:'reduce'});await wait(200);
 check('System reduced motion respected',await page.locator(root).evaluate(e=>e.classList.contains('dfc-reduced')));
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.locator('.dfc-motion').click();await wait(250);
 const triggers=await page.evaluate(()=>ScrollTrigger.getAll().length);
 for(const width of [390,1440,1024,768,1440]){await page.setViewportSize({width,height:900});await wait(200);}
 check('Resize does not duplicate triggers',await page.evaluate(()=>ScrollTrigger.getAll().length)===triggers);
 // Audit the full journey, the modal, archive, and dark chapter.
 await wait(3800); // let reveal transitions finish: axe must not sample half-transparent frames
 for(const mode of ['journey','finder','archive']){
  if(mode==='finder')await page.locator('.dfc-explore').click();
  if(mode==='archive'){await page.locator('.dfc-close').click();await page.locator('.dfc-view').click();}
  const axe=await new AxeBuilder({page}).include(root).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  report.checks.push({axe:mode,violations:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))});
  assert.deepEqual(axe.violations.map(v=>v.id),[],`axe ${mode}`);
 }
 check('Axe WCAG 2.1 AA: journey, dialog, archive zero violations');
 // Every stable anchor synchronizes the active year, independent of motion.
 await page.locator('.dfc-view').click();
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const e of expected){await page.evaluate(id=>{location.hash=id},e.id);await wait(50);assert.equal(await page.locator('.dfc-active-year').innerText(),e.year);}
 check('All 36 deep links synchronize active year');
 await page.goBack();await wait(100);check('Browser Back restores previous event',await page.locator('.dfc-active-year').innerText()==='1982');
 await page.goForward();await wait(100);check('Browser Forward restores next event',await page.locator('.dfc-active-year').innerText()==='1994');
 await page.locator('.dfc-coda').evaluate(e=>e.scrollIntoView({behavior:'instant'}));await wait(100);
 check('Journey progress reaches 100 at its end',await page.locator('.dfc-progress').getAttribute('aria-valuenow')==='100');
 await page.emulateMedia({reducedMotion:'no-preference'});
 // Simulated Squarespace header and full host-wrapper isolation.
 await page.goto(url);await wait(600);
 await page.evaluate(()=>{const h=document.createElement('header');h.id='header';h.textContent='Squarespace simulated fixed header';h.style='position:fixed;top:0;left:0;right:0;height:96px;background:white;z-index:1000';document.body.prepend(h);dispatchEvent(new Event('resize'));});await wait(300);
 await page.locator('.dfc-explore').click();await page.locator('input[name=query]').fill('Edna Wilks');await page.locator('.dfc-results a').click();await wait(1200);
 check('96px simulated Squarespace fixed header measured and target clear',await page.locator('#event-35').evaluate(e=>e.getBoundingClientRect().top>=190));
 const before=await page.evaluate(()=>({body:document.body.getAttribute('style'),header:document.getElementById('header').getAttribute('style')}));
 await page.locator('.dfc-view').click();
 check('Host body/header inline styles unchanged',JSON.stringify(before)===JSON.stringify(await page.evaluate(()=>({body:document.body.getAttribute('style'),header:document.getElementById('header').getAttribute('style')}))));
 await page.locator('.dfc-view').click();await wait(200);
 const beforeReinit=await page.evaluate(()=>ScrollTrigger.getAll().length);
 await page.locator(root).evaluate((el,source)=>{const script=document.createElement('script');script.textContent=source;el.append(script);},fs.readFileSync('motion-src/motion.js','utf8'));await wait(300);
 check('Repeated initialization keeps 36 controls and no duplicate triggers',await page.locator('.dfc-expand').count()===36&&await page.evaluate(()=>ScrollTrigger.getAll().length)===beforeReinit);
 await page.evaluate(()=>{window.foreignTrigger=ScrollTrigger.create({trigger:document.getElementById('header'),start:'top top'});});
 await page.evaluate(()=>{document.querySelector('#dfc-history-motion').remove()});await wait(150);
 check('Removal cleans own triggers and preserves unrelated trigger',await page.evaluate(()=>ScrollTrigger.getAll().length===1&&ScrollTrigger.getAll()[0]===window.foreignTrigger));
 for(const scenario of ['no-js','cdn-blocked','images-blocked','reduced-motion','wrapped-host']){
  const context=await browser.newContext({javaScriptEnabled:scenario!=='no-js',viewport:{width:390,height:844},reducedMotion:scenario==='reduced-motion'?'reduce':'no-preference'});
  if(scenario==='cdn-blocked')await context.route('**/gsap@*/**',route=>route.abort());
  if(scenario==='images-blocked')await context.route('**/*',route=>route.request().resourceType()==='image'?route.abort():route.continue());
  const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message+" @"+(e.stack||"").split("\n")[1]));await p.goto(url,{waitUntil:'networkidle'});
  if(scenario==='wrapped-host')await p.evaluate(()=>{const el=document.querySelector('#dfc-history-motion'),wrap=document.createElement('div');wrap.style='overflow:hidden;transform:translateZ(0)';el.before(wrap);wrap.append(el);});
  for(const e of expected){const article=p.locator('#'+e.id);await article.scrollIntoViewIfNeeded();assert.ok(await article.locator('.dfc-narrative').isVisible());}
  if(scenario==='no-js'){await p.locator('#dfc-index summary').click();assert.equal(await p.locator('#dfc-index a:visible').count(),36);}
  if(scenario==='cdn-blocked')assert.equal(await p.locator(root).getAttribute('data-motion-engine'),'native');
  if(scenario==='images-blocked')for(const id of ['event-01','event-07','event-09','event-14','event-30']){await p.locator('#'+id).scrollIntoViewIfNeeded();await p.waitForTimeout(700);}
  if(scenario==='images-blocked')assert.equal(await p.locator('.dfc-image-fallback:visible').count(),5);
  if(scenario==='reduced-motion')assert.equal(await p.evaluate(()=>window.ScrollTrigger?.getAll().length||0),0);
  check(`${scenario}: all 36 narratives remain readable`);await context.close();
 }
 const touch=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const tp=await touch.newPage();await tp.goto(url);await tp.locator('.dfc-explore').tap();await tp.locator('input[name=query]').fill('Shirley');await tp.locator('.dfc-results a').tap();await tp.waitForTimeout(1200);check('Mobile touch: open, search, jump',new URL(tp.url()).hash==='#event-09');await touch.close();
 check('No implementation JavaScript errors',errors.length===0);
 report.errors=errors;
 console.log('ALL TESTS PASSED');
}catch(error){report.failure=error.stack;console.error(error);process.exitCode=1;}
finally{fs.writeFileSync('motion-src/test-results.json',JSON.stringify(report,null,2));await browser.close();server.close();}
