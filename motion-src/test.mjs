import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const dir=process.cwd(), name='DFC_Timeline_Design2_History_in_Motion';
const expected=JSON.parse(fs.readFileSync('motion-src/expected-events.json','utf8'));
const original=JSON.parse(fs.readFileSync('motion-src/expected-original.json','utf8'));
const NAMERE=/W\. ?E\. ?B\. Du Bois(?! (?:Library|Papers|Centre|Center|Homesite|River Garden|Freedom))/g;
const BARE=/(?<!B\. )(?<!Graham )(?<!Burghardt )\bDu Bois\b(?! (?:Freedom|Library|River|Homesite|Boyhood|Papers|Centre|Center))/g;
const lenient=t=>t.replace(/\u00a0/g,' ').replace(/W\.\s?E\.\s?B\.?\s+Du\s+Bois/g,'W.E.B. Du Bois').replace(BARE,'W.E.B. Du Bois');
const norm=t=>t.replace(NAMERE,'W.E.B.\u00a0Du\u00a0Bois');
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
 check('38 semantic events (36 original + 2 new)',await page.locator('.dfc-event').count()===38);
 check('7 event photos (5 original + 2 archival)',await page.locator('.dfc-photo-frame img').count()===7);
 check('34 archive links (28 original + 5 on the two new events + 1 River Walk reference)',await page.locator('.dfc-sources a').count()===34);
 check('GSAP 3.14.2 and ScrollTrigger 3.14.2 loaded',await page.evaluate(()=>window.gsap?.version==='3.14.2'&&window.ScrollTrigger?.version==='3.14.2'));
 const toText=s=>s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'$1');
 await page.evaluate(()=>{document.querySelector('.dfc-roots').open=true});
 for(const e of expected){
  const el=page.locator('#'+e.id);
  assert.equal(lenient(await el.locator('h3').innerText()),lenient(e.title));
  assert.equal(lenient(await el.getAttribute('data-category')),lenient(e.category));
  assert.equal(await el.getAttribute('data-year'),e.year);
  assert.equal(await el.locator('.dfc-meta>span:last-child').innerText(),e.date);
  assert.deepEqual((await el.locator('.dfc-narrative>p').allTextContents()).map(lenient),e.paragraphs.map(toText).map(lenient));
  const sourceLinks=[...e.paragraphs,...e.archives,e.photo?.credit||'',e.photo?.rights||''].flatMap(s=>[...s.matchAll(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g)].map(m=>m[2]));
  assert.deepEqual(await el.locator('a:not(.dfc-permalink)').evaluateAll(els=>els.map(a=>a.getAttribute('href'))),sourceLinks);
  if(e.photo){assert.equal(await el.locator('.dfc-photo-frame img').getAttribute('alt'),e.photo.alt);assert.equal(await el.locator('.dfc-photo-frame img').getAttribute('src'),e.photo.url);assert.ok((await el.locator('figcaption').textContent()).startsWith(e.photo.caption));}
 }
 await page.evaluate(()=>{document.querySelector('.dfc-roots').open=false});
 check('All 38 titles, dates, categories, paragraphs, inline/archive/source URLs and 5 captions/alts match the revised data');
 /* ---- content revision ---- */
 for(const o of original){const e=expected.find(x=>x.id===o.id);assert.ok(e,'stable id kept '+o.id);
  if(o.num!=='34')assert.deepEqual(e.archives,o.archives,'archive links untouched '+o.id);if(o.num!=='34'){assert.equal(e.date,o.date);assert.equal(e.year,o.year);}
  if(o.num!=='29'&&o.num!=='34'){assert.equal(e.title,norm(o.title));assert.deepEqual(e.paragraphs,o.paragraphs.map(norm));}
  if(o.photo){const {rights,...ph}=e.photo;assert.deepEqual({...ph,caption:o.photo.caption,alt:o.photo.alt},o.photo,'photo record untouched '+o.id);}}
 check('All 36 original events keep id, date, year, archive links and narrative (only name format changed; event 29 revised)');
 const e29=expected.find(e=>e.id==='event-29');
 check('Death event is "W.E.B. Du Bois Passes Away", August 27, 1963, and is not duplicated',e29.title.replace(/\u00a0/g,' ')==='W.E.B. Du Bois Passes Away'&&e29.date==='August 27, 1963'&&expected.filter(e=>/passes away|anniversary of the passing/i.test(e.title)).length===1);
 check('New events: "W.E.B. Du Bois Is Born" (February 23, 1868) and "Early Life in Great Barrington" (1868–1885)',expected.some(e=>e.id==='event-37'&&e.date==='February 23, 1868'&&/Is Born/.test(e.title))&&expected.some(e=>e.id==='event-38'&&e.date==='1868–1885'));
 const early=(await page.locator('#event-38 .dfc-narrative').textContent());
 check('1884 graduation and 1885 Fisk are in Early Life (no extra event), with no class-rank claim',/1884 he graduated from Great Barrington High School/.test(early)&&/1885 he left Great Barrington for Fisk University/.test(early)&&!/valedictorian|first (African American|Black)|top of (his|the) class/i.test(early)&&await page.locator('.dfc-event').count()===38&&await page.locator('#event-39,#event-40').count()===0);
 const cats=await page.locator('.dfc-event').evaluateAll(els=>els.map(e=>e.dataset.category)).then(a=>a.map(lenient));
 const want={'Black History':10,'W.E.B. Du Bois':16,'Clinton A.M.E. Zion Church':12,'Others':0};
 check('Four new categories only; audited counts 10/16/12/0 (Others stays selectable, empty)',JSON.stringify(Object.fromEntries(Object.keys(want).map(k=>[k,cats.filter(c=>c===k).length])))===JSON.stringify(want)&&cats.every(c=>c in want));
 check('Elizabeth Freeman and Louisa M. Burghardt are Black History',await page.locator('#event-01').getAttribute('data-category')==='Black History'&&await page.locator('#event-02').getAttribute('data-category')==='Black History');
 const optionTexts=await page.locator('select[name=category] option').allTextContents();
 check('Explore category filter lists the new categories',JSON.stringify(optionTexts.map(lenient))===JSON.stringify(['All categories','Black History','W.E.B. Du Bois','Clinton A.M.E. Zion Church','Others']));
 const pageText=await page.locator(root).innerText();
 check('No "Chronology" left in visible text, labels or title',!/chronology/i.test(pageText)&&!/chronology/i.test(await page.locator(root).evaluate(e=>[...e.querySelectorAll('[aria-label],[alt],title')].map(x=>x.getAttribute('aria-label')||x.getAttribute('alt')||x.textContent).join(' ')))&&/Historical Timeline/.test(await page.title())&&/Timeline/.test(await page.locator('h1').innerText()));
 const names=await page.locator(root).evaluate(e=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);const bad=[],good=[];let n;while(n=w.nextNode()){if(n.parentElement.closest('style,script,option'))continue;const t=n.textContent;for(const m of t.matchAll(/W\.\s?E\.\s?B\.\s?Du\s?Bois/g)){const after=t.slice(m.index+m[0].length,m.index+m[0].length+16);(m[0].includes('\u00a0')?good:bad).push({t:m[0],after,link:!!n.parentElement.closest('.dfc-sources a')});}}return {bad,good:good.length};});
 check('W.E.B. Du Bois is written with non-breaking spaces everywhere the person is meant (institution names, source-link titles and quotes keep their official spelling)',names.good>=20&&names.bad.every(b=>b.link||/^ (Library|Papers|Centre|Homesite|River Garden)/.test(b.after)));
 check('Starting point 1868: hero range, odometer, journey length, chapter 1 range',/1868–2002/.test(await page.locator('.dfc-hero-range .dfc-range-text').innerText())&&await page.locator('.dfc-hero-range .dfc-odo').first().getAttribute('data-odo')==='1868'&&/134 years/.test(await page.locator('.dfc-depart h2').innerText())&&/1868–1896/.test(await page.locator('#dfc-chapter-1 .dfc-chapter-heading>.dfc-eyebrow').innerText())&&await page.locator('.dfc-active-year').innerText()==='1868');
 check('1829 and 1849 are kept as collapsed historical roots in the page',await page.evaluate(()=>{const d=document.querySelector('.dfc-roots');return d&&!d.open&&d.contains(document.querySelector('#event-01'))&&d.contains(document.querySelector('#event-02'));}));
 check('Unique IDs',await page.evaluate(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.length===new Set(ids).size}));
 const hashExpected={'DFC_Timeline_Web_Friendly.html':'9FAE0AE3D853AEA3708F8F836A80DA5823AB0B2BDBD3CE0D2FDD6C53EE3CB2B5','DFC_Timeline_Design2_Editorial.html':'EA11CFD7EA022A8E2CEE2DBE865E6BD2B2879F05C83D4A8C186D775B5EBF08E8','DFC_Timeline_Design2_Journey_Explorer.html':'150F629B260E0B90D0E22CD15E7FA54D1427177A54F7E7A4F3E5F3C262196DB4'};
 for(const [f,h] of Object.entries(hashExpected))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').toUpperCase(),h);
 check('Original three designs unchanged (SHA-256)');
 const snippet=fs.readFileSync(name+'.txt','utf8');
 check('TXT is identical root snippet without document wrapper',!/<\/?(?:html|body|head)\b|<!doctype/i.test(snippet)&&fs.readFileSync(name+'.html','utf8').includes(snippet));
 for(const [width,height] of (process.argv.includes('--interactions') ? [] : [[320,568],[390,844],[768,1024],[1024,768],[1280,720],[1440,900],[1920,1080]])){
  await page.setViewportSize({width,height});await page.evaluate(()=>scrollTo(0,0));await wait(400);
  const issues=[];
  await page.evaluate(()=>{document.querySelector('.dfc-roots').open=true});await wait(60);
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
  report.viewports.push({width,height,events:38,overflow:false,clippedText:false,archiveOverflow:false,wrappedArchiveYears:false});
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
  check('Every one of the 38 events has its own illustrated scene (3+ assets)',info.length===38&&info.every(i=>i.stage&&(i.n>=3||(i.plate&&i.n>=1))));
  check('No broken illustration images',info.every(i=>i.broken===0));
  check('Scene art is SVG or the supplied master WebP plates only',info.every(i=>i.raster===0));
  check('Master raster plates are never displayed above their native pixel width (no upscaling)',info.every(i=>i.up===0));
  const tall=info.filter(i=>!['event-09','event-31'].includes(i.id)&&i.h>1530).map(i=>i.id);
  check('Event heights follow content (no oversized sections at 1440x900)',tall.length===0);
  const sceneKeys=await page.evaluate(()=>[...document.querySelectorAll('.dfc-event')].map(a=>[...a.querySelectorAll('.dfc-stage img')].map(i=>i.getAttribute('src').split('/').slice(-2).join('/')).sort().join('|')));
  check('No two events share an identical asset set',new Set(sceneKeys).size===38);
  const layouts=await page.evaluate(()=>[...new Set([...document.querySelectorAll('.dfc-stage')].map(s=>s.dataset.layout))]);
  check('Layout variety: at least 7 distinct scene layouts',layouts.length>=7);
  check('Calm treatment on 8 solemn events (death, fire, violence)',await page.locator('.dfc-stage[data-tone=calm]').count()===8);
  const perf=await page.evaluate(()=>({st:ScrollTrigger.getAll().length,navBlur:getComputedStyle(document.querySelector('.dfc-nav')).backdropFilter,items:document.querySelectorAll('.dfc-it').length,pre:document.querySelectorAll('.dfc-pre').length,grain:document.querySelectorAll('.dfc-grain,.dfc-cursor').length,plateSrcset:[...document.querySelectorAll('.dfc-stage[data-layout=plate] img[src$=".webp"]')].every(i=>/640w/.test(i.srcset)),heroSrcset:/format=/.test(document.querySelector('.dfc-hero-image img').srcset),railBg:[...document.querySelectorAll('.dfc-rail')].map(r=>getComputedStyle(r.querySelector('.dfc-rail-scene')).backgroundImage!=='none')}));
  report.performance=perf;
  check('Performance: ScrollTrigger count <=80, no nav backdrop blur, <=130 stage items (was 221), no reveal classes, grain or custom cursor',perf.st<=80&&perf.navBlur==='none'&&perf.items<=130&&perf.pre===0&&perf.grain===0);
  check('Performance: responsive WebP/srcset on plates and hero; rail panoramas are visible without deferred loading',perf.plateSrcset&&perf.heroSrcset&&perf.railBg.every(Boolean));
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
 await page.locator('select[name=category]').selectOption('Black History');
 check('Combined category + search (1963 + Black History = March on Washington and Shirley Graham Du Bois, whose text cites 1963)',await page.locator('.dfc-results a').count()===2&&/March on Washington/.test(await page.locator('.dfc-results').innerText()));
 await page.locator('input[name=query]').fill('not-an-event-xyz');
 check('Empty state',await page.locator('.dfc-empty').isVisible());
 await page.locator('button[type=reset]').click();await wait(30);
 check('Reset restores 38',await page.locator('.dfc-results a').count()===38);
 await page.locator('input[name=query]').fill('Freeman');await wait(30);
 await page.locator('.dfc-results a').first().click();await wait(1500);
 check('Explore opens the collapsed 1829 root event, focuses it and syncs the year',await page.evaluate(()=>document.querySelector('.dfc-roots').open&&document.activeElement.id==='event-01')&&await page.locator('.dfc-active-year').innerText()==='1829');
 await page.locator('.dfc-explore').click();await page.locator('input[name=query]').fill('W. E. B.');await wait(30);
 check('Search finds the person whether typed as W. E. B. or W.E.B.',await page.locator('.dfc-results a').count()>=11);
 await page.locator('button[type=reset]').click();await page.keyboard.press('Escape');await wait(50);
 await page.locator('.dfc-explore').click();
 for(let i=0;i<45;i++){await page.keyboard.press('Tab');assert.ok(await page.locator('dialog').evaluate(e=>e.contains(document.activeElement)));}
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
 await wait(800); // content is visible immediately; short settle for the odometer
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
 check('All 38 deep links synchronize active year');
 await page.goBack();await wait(100);check('Browser Back restores previous event',await page.locator('.dfc-active-year').innerText()==='1994');
 await page.goForward();await wait(100);check('Browser Forward restores next event',await page.locator('.dfc-active-year').innerText()==='2002');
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
 check('Repeated initialization keeps 38 controls and no duplicate triggers',await page.locator('.dfc-expand').count()===38&&await page.evaluate(()=>ScrollTrigger.getAll().length)===beforeReinit);
 await page.evaluate(()=>{window.foreignTrigger=ScrollTrigger.create({trigger:document.getElementById('header'),start:'top top'});});
 await page.evaluate(()=>{document.querySelector('#dfc-history-motion').remove()});await wait(150);
 check('Removal cleans own triggers and preserves unrelated trigger',await page.evaluate(()=>ScrollTrigger.getAll().length===1&&ScrollTrigger.getAll()[0]===window.foreignTrigger));
 for(const scenario of ['no-js','cdn-blocked','images-blocked','reduced-motion','wrapped-host']){
  const context=await browser.newContext({javaScriptEnabled:scenario!=='no-js',viewport:{width:390,height:844},reducedMotion:scenario==='reduced-motion'?'reduce':'no-preference'});
  if(scenario==='cdn-blocked')await context.route('**/gsap@*/**',route=>route.abort());
  if(scenario==='images-blocked')await context.route('**/*',route=>route.request().resourceType()==='image'?route.abort():route.continue());
  const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message+" @"+(e.stack||"").split("\n")[1]));await p.goto(url,{waitUntil:'networkidle'});
  if(scenario==='wrapped-host')await p.evaluate(()=>{const el=document.querySelector('#dfc-history-motion'),wrap=document.createElement('div');wrap.style='overflow:hidden;transform:translateZ(0)';el.before(wrap);wrap.append(el);});
  await p.evaluate(()=>{const d=document.querySelector('.dfc-roots');if(d)d.open=true;});
  for(const e of expected){const article=p.locator('#'+e.id);await article.scrollIntoViewIfNeeded();assert.ok(await article.locator('.dfc-narrative').isVisible());}
  if(scenario==='no-js'){await p.locator('#dfc-index summary').click();assert.equal(await p.locator('#dfc-index a:visible').count(),38);}
  if(scenario==='cdn-blocked')assert.equal(await p.locator(root).getAttribute('data-motion-engine'),'native');
  if(scenario==='images-blocked')for(const id of ['event-01','event-07','event-09','event-14','event-30']){await p.locator('#'+id).scrollIntoViewIfNeeded();await p.waitForTimeout(700);}
  if(scenario==='images-blocked')assert.ok(await p.locator('.dfc-image-fallback:visible').count()>=5);
  if(scenario==='reduced-motion')assert.equal(await p.evaluate(()=>window.ScrollTrigger?.getAll().length||0),0);
  check(`${scenario}: all 38 narratives remain readable`);await context.close();
 }
 const touch=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const tp=await touch.newPage();await tp.goto(url);await tp.locator('.dfc-explore').tap();await tp.locator('input[name=query]').fill('Shirley');await tp.locator('.dfc-results a').tap();await tp.waitForTimeout(1200);check('Mobile touch: open, search, jump',new URL(tp.url()).hash==='#event-09');await touch.close();
 check('No implementation JavaScript errors',errors.length===0);
 report.errors=errors;
 console.log('ALL TESTS PASSED');
}catch(error){report.failure=error.stack;console.error(error);process.exitCode=1;}
finally{fs.writeFileSync('motion-src/test-results.json',JSON.stringify(report,null,2));await browser.close();server.close();}
