(() => {
 'use strict';
 const root = document.currentScript && document.currentScript.closest('#dfc-history-motion');
 if (!root) return;
 if (root.dfcCleanup) root.dfcCleanup();
 const $ = (s, c = root) => c.querySelector(s), $$ = (s, c = root) => [...c.querySelectorAll(s)];
 const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
 const events = $$('.dfc-event'), chapters = $$('.dfc-chapter');
 const hero = $('.dfc-hero'), journey = $('.dfc-journey'), nav = $('.dfc-nav'), bar = $('.dfc-progress'), story = $('.dfc-story');
 const yearText = $('.dfc-active-year'), navOdo = $('.dfc-yearbox .dfc-odo');
 const dialog = $('#dfc-finder'), explore = $('.dfc-explore'), form = $('.dfc-search');
 const results = $('.dfc-results'), view = $('.dfc-view'), motion = $('.dfc-motion');
 const chapterLinks = $$('.dfc-chapter-links a'), tourBtn = $('.dfc-tour');
 const controller = new AbortController(), signal = controller.signal;
 const on = (el, type, fn, options = {}) => el.addEventListener(type, fn, {...options, signal});
 const media = matchMedia('(prefers-reduced-motion: reduce)'), desktop = matchMedia('(min-width: 901px)'), fine = matchMedia('(hover: hover) and (pointer: fine)');
 let manual = false, archive = false, frame = 0, refreshTimer = 0, mm = null, storyTop = 0, storyHeight = 1, introDone = false, cursor = null;
 let active = null, lastChapter = null, resizeObserver = null, disposed = false, returnFocus = null;
 let offsets = [], chapterOffsets = [], journeyTop = 0, journeyHeight = 1, pending = [];
 let gs = null, st = null;
 const reduced = () => manual || media.matches;
 const record = events.map(el => ({el, title:el.querySelector('h3').textContent, year:el.dataset.year,
   date:el.querySelector('.dfc-meta>span:last-child').textContent, category:el.dataset.category,
   search:el.textContent.replace(/\u00a0/g, ' ').toLocaleLowerCase(), compact:el.textContent.replace(/[\s.\u00a0]+/g, '').toLocaleLowerCase()}));
 let hoCache = 0, navH = 0; // cached: reading computed style / offsetHeight inside the scroll tick forces layout
 const readHeaderOffset = () => Math.max(parseFloat(getComputedStyle(root).getPropertyValue('--dfc-header-offset')) || 0,
   parseFloat(getComputedStyle(root).getPropertyValue('--dfc-measured-header')) || 0);

 /* ---------- text splitting (idempotent, accessible) ---------- */
 const split = (el, mode, sr) => {
   if (!el || el.dataset.dfcSplit) return;
   const text = el.textContent.replace(/\s+/g, ' ').trim();
   el.dataset.dfcSplit = mode; el.dataset.dfcOrig = el.innerHTML;
   let n = 0;
   const walk = node => [...node.childNodes].forEach(child => {
     if (child.nodeType === 1) { if (!child.classList.contains('dfc-sr')) walk(child); return; }
     if (child.nodeType !== 3) return;
     const frag = document.createDocumentFragment();
     child.textContent.split(/([ \t\r\n]+)/).forEach(part => {
       if (!part) return;
       if (/^[ \t\r\n]+$/.test(part)) { frag.append(' '); return; }
       const word = document.createElement('span'); word.className = 'dfc-w'; word.setAttribute('aria-hidden', 'true');
       (mode === 'chars' ? [...part] : [part]).forEach(piece => {
         const c = document.createElement('span'); c.className = 'dfc-c'; c.style.setProperty('--i', n++); c.textContent = piece; word.append(c);
       });
       frag.append(word);
     });
     child.replaceWith(frag);
   });
   walk(el);
   if (sr) { const s = document.createElement('span'); s.className = 'dfc-sr'; s.textContent = text; el.append(s); }
   else el.setAttribute('aria-label', text);
   el.classList.add('dfc-sp');
 };
 const unsplit = () => $$('[data-dfc-split]').forEach(el => {
   el.innerHTML = el.dataset.dfcOrig; el.removeAttribute('data-dfc-split'); el.removeAttribute('data-dfc-orig');
   el.removeAttribute('aria-label'); el.classList.remove('dfc-sp');
 });

 /* ---------- odometers ---------- */
 const buildOdo = (host, value) => {
   host.replaceChildren();
   [...value].forEach(() => {
     const col = document.createElement('span'), strip = document.createElement('span');
     col.className = 'dfc-odo-col'; strip.className = 'dfc-odo-strip';
     for (let d = 0; d < 10; d++) { const s = document.createElement('span'); s.textContent = d; strip.append(s); }
     col.append(strip); host.append(col);
   });
 };
 const setOdo = (host, value, stagger = 60) => [...host.children].forEach((col, i) => {
   const strip = col.firstChild; strip.style.transitionDelay = `${i * stagger}ms`; strip.style.setProperty('--d', value[i] || 0);
 });

 /* ---------- measurement & scroll tick ---------- */
 let headerMeasured = false;
 const headerOffset = () => hoCache;
 const measureHeader = () => {
   // The only external read: measure a Squarespace header. Never change it.
   const header = document.querySelector('#header, .header-announcement-bar-wrapper');
   let size = 0;
   if (header && !root.contains(header)) {
     const css = getComputedStyle(header), box = header.getBoundingClientRect();
     if (css.position === 'fixed' || css.position === 'sticky') size = Math.max(0, box.bottom);
   }
   root.style.setProperty('--dfc-measured-header', `${size}px`);
 };
 const measure = () => {
   if (disposed) return;
   if (!headerMeasured) { measureHeader(); headerMeasured = true; }
   hoCache = readHeaderOffset(); navH = nav.offsetHeight;
   offsets = events.map(el => el.closest('.dfc-roots:not([open])') ? Infinity : el.getBoundingClientRect().top + scrollY);
   chapterOffsets = chapters.map(el => el.getBoundingClientRect().top + scrollY);
   const rect = journey.getBoundingClientRect();
   journeyTop = rect.top + scrollY; journeyHeight = rect.height;
   const sr = story.getBoundingClientRect(); storyTop = sr.top + scrollY; storyHeight = sr.height;
   pending.forEach(p => { p.top = p.el.getBoundingClientRect().top + scrollY; });
   railBox = rails.map(r => { const q = r.getBoundingClientRect(); return { top: q.top + scrollY, h: q.height }; });
   requestTick();
 };
 const rails = $$('.dfc-depart,.dfc-rail');
 let railBox = []; // cached geometry (measure()), so the scroll tick performs no layout reads
 const spineFill = $('.dfc-spine-fill', story);
 const progressFill = $('.dfc-progress span'); let lastProgress = -1, lastPv = '', lastSp = '';
 const years = events.map(el => $('.dfc-year', el)), fills = new Array(events.length).fill(-1);
 const tick = () => {
   frame = 0;
   if (disposed || !root.isConnected) return;
   // read phase first (rail rects), then write phase: no forced style/layout between writes and reads
   const railTp = railBox.map(b => clamp((innerHeight - (b.top - scrollY)) / (innerHeight + b.h), 0, 1).toFixed(3));
   const marker = scrollY + headerOffset() + navH + Math.min(150, innerHeight * .18);
   let idx = Math.max(0, offsets.findIndex(o => o < Infinity));
   for (let i = 0; i < offsets.length; i++) if (offsets[i] <= marker) idx = i;
   const event = events[idx];
   if (event !== active) {
     if (active) active.classList.remove('dfc-current');
     active = event; event.classList.add('dfc-current');
     yearText.textContent = event.dataset.year; setOdo(navOdo, event.dataset.year);
   }
   let chapter = 0;
   chapterOffsets.forEach((top, i) => { if (top <= marker) chapter = i; });
   if (chapter !== lastChapter) {
     lastChapter = chapter;
     chapterLinks.forEach((a, i) => i === chapter ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'));
     journey.style.backgroundColor = chapters[chapter].dataset.ground;
   }
   chapterLinks.forEach((a, i) => {
     const top = chapterOffsets[i], next = chapterOffsets[i + 1] ?? (journeyTop + journeyHeight);
     const v = clamp((marker - top) / Math.max(1, next - top), 0, 1).toFixed(3);
     if (a._p !== v) { a._p = v; a.style.setProperty('--p', v); }
   });
   rails.forEach((r, i) => { if (railTp[i] !== r._tp) { r._tp = railTp[i]; r.style.setProperty('--tp', railTp[i]); } });
   if (root.classList.contains('dfc-fx')) for (let i = 0; i < events.length; i++) {
     const top = offsets[i] - scrollY;
     if (top > innerHeight * 1.3 || top < -innerHeight * .6) continue;
     const f = Math.round(clamp((innerHeight * .94 - top - 30) / (innerHeight * .46), 0, 1) * 50) * 2;
     if (f !== fills[i]) { fills[i] = f; years[i].style.setProperty('--fill', f + '%'); }
   }
   const progress = clamp((scrollY + headerOffset() - journeyTop) / Math.max(1, journeyHeight - innerHeight + headerOffset()), 0, 1);
   if (progress !== lastProgress) {
     lastProgress = progress; progressFill.style.transform = `scaleX(${progress})`;
     const pv = String(Math.round(progress * 100)); if (pv !== lastPv) { lastPv = pv; bar.setAttribute('aria-valuenow', pv); }
   }
   // transform on the leaf element: a custom property on .dfc-story would restyle the whole page subtree every frame
   const sp = `scaleY(${clamp((scrollY + innerHeight * .6 - storyTop) / Math.max(1, storyHeight), 0, 1).toFixed(4)})`;
   if (spineFill && sp !== lastSp) { lastSp = sp; spineFill.style.transform = sp; }
   // once-only reveals: robust against jumps, deep links and fast scrolling
   if (pending.length) {
     const edge = scrollY + innerHeight * .9;
     for (let i = pending.length - 1; i >= 0; i--) if (pending[i].top < edge) { const el = pending[i].el; el.classList.add('dfc-in'); el._dfcT = setTimeout(() => el.classList.remove('dfc-pre', 'dfc-in'), 3400); pending.splice(i, 1); }
   }
 };
 function requestTick() { if (!frame && !disposed) frame = requestAnimationFrame(tick); }
 const refresh = () => {
   clearTimeout(refreshTimer);
   refreshTimer = setTimeout(() => { if (disposed) return; measure(); if (st && mm) st.refresh(); }, 120);
 };

 /* ---------- one-time DOM enhancement ---------- */
 $$('.dfc-odo').forEach(h => buildOdo(h, h.dataset.odo));
 setOdo(navOdo, navOdo.dataset.odo, 0);
 split($('h1'), 'chars');
 $$(desktop.matches ? '.dfc-chapter-heading h2, .dfc-depart h2, .dfc-coda h2, h3' : '.dfc-chapter-heading h2, .dfc-depart h2, .dfc-coda h2').forEach(el => split(el, 'words'));
 if (desktop.matches) $$('.dfc-year').forEach(el => split(el, 'chars', true));

 /* ---------- motion: reveal, hero intro, cursor, magnetic ---------- */
 const REVEAL = '.dfc-dp-copy .dfc-eyebrow,.dfc-depart h2,.dfc-dp-sub,.dfc-stops li,.dfc-rail-sign,.dfc-chapter-heading>.dfc-eyebrow,.dfc-chapter-heading h2,.dfc-range,.dfc-year,.dfc-meta,.dfc-event h3,.dfc-narrative>p,.dfc-sources,.dfc-permalink,.dfc-photo-frame,.dfc-photo figcaption,.dfc-stage,.dfc-coda>.dfc-eyebrow,.dfc-coda h2,.dfc-coda>p,.dfc-coda>a';
 const setupReveal = () => {
   const groups = new Map();
   $$(REVEAL).forEach(el => {
     if (el.closest('[hidden]')) return;
     const r = el.getBoundingClientRect();
     if (r.top < innerHeight * .9) return;
     const parent = el.closest('article,section,footer,header') || root;
     const k = groups.get(parent) || 0; groups.set(parent, k + 1);
     el.style.setProperty('--sd', `${Math.min(k * 70, 350)}ms`);
     el.classList.add('dfc-pre'); pending.push({el, top: r.top + scrollY});
   });
 };
 const heroIntro = () => {
   if (introDone) return;
   introDone = true;
   hero.classList.add('dfc-hero-pre');
   const ranges = $$('.dfc-hero-range .dfc-odo');
   ranges.forEach(h => setOdo(h, '0000', 0));
   requestAnimationFrame(() => requestAnimationFrame(() => {
     if (disposed) return;
     hero.classList.add('dfc-hero-go');
     setTimeout(() => ranges.forEach((h, i) => setOdo(h, h.dataset.odo, 90)), 700);
   }));
 };
 const setupCursor = () => {
   if (cursor || !fine.matches) return;
   const el = cursor = document.createElement('div'); el.className = 'dfc-cursor'; el.setAttribute('aria-hidden', 'true'); root.append(el);
   const own = new AbortController(); el.dfcAbort = own;
   const listen = (target, type, fn) => target.addEventListener(type, fn, {signal: AbortSignal.any([signal, own.signal])});
   let x = 0, y = 0, cx = 0, cy = 0, raf = 0, shown = false;
   const loop = () => {
     cx += (x - cx) * .2; cy += (y - cy) * .2;
     el.style.transform = `translate3d(${cx}px,${cy}px,0)`;
     raf = Math.abs(x - cx) + Math.abs(y - cy) > .15 ? requestAnimationFrame(loop) : 0;
   };
   const move = e => {
     if (e.pointerType !== 'mouse') return;
     x = e.clientX; y = e.clientY;
     if (!shown) { shown = true; cx = x; cy = y; el.classList.add('dfc-cursor-on'); }
     if (!raf) raf = requestAnimationFrame(loop);
     const t = e.target.closest ? e.target : null;
     el.classList.toggle('dfc-cursor-link', !!(t && t.closest('a,button,summary,input,select')));
     el.classList.toggle('dfc-cursor-view', !!(t && t.closest('.dfc-photo-frame') && !t.closest('a')));
   };
   el.dfcStop = () => cancelAnimationFrame(raf);
   listen(root, 'pointermove', move);
   listen(root, 'pointerleave', () => { shown = false; el.classList.remove('dfc-cursor-on'); });
 };
 const stopCursor = () => { if (cursor) { cursor.dfcAbort.abort(); cursor.dfcStop(); cursor.remove(); cursor = null; } };
 // mouse parallax on hero cards + magnetic buttons (pure vanilla; transitions smooth them)
 on(hero, 'pointermove', e => {
   if (e.pointerType !== 'mouse' || reduced() || !desktop.matches) return;
   const r = hero.getBoundingClientRect();
   hero.style.setProperty('--mx', (((e.clientX - r.left) / r.width - .5) * 2).toFixed(3));
   hero.style.setProperty('--my', (((e.clientY - r.top) / r.height - .5) * 2).toFixed(3));
 });
 on(hero, 'pointerleave', () => { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });
 [$('.dfc-begin'), explore].forEach(el => {
   on(el, 'pointermove', e => {
     if (e.pointerType !== 'mouse' || reduced()) return;
     const r = el.getBoundingClientRect();
     el.style.setProperty('--tx', `${((e.clientX - r.left - r.width / 2) * .3).toFixed(1)}px`);
     el.style.setProperty('--ty', `${((e.clientY - r.top - r.height / 2) * .3).toFixed(1)}px`);
   });
   on(el, 'pointerleave', () => { el.style.setProperty('--tx', '0px'); el.style.setProperty('--ty', '0px'); });
 });

 /* ---------- GSAP / ScrollTrigger scrubbed layer ---------- */
 const stopScrub = () => {
   if (mm) { mm.revert(); mm = null; }
   root.classList.remove('dfc-fx', 'dfc-gsapbelt');
 };
 const setupScrub = () => {
   stopScrub();
   if (!gs || !st || reduced() || archive) return;
   gs.registerPlugin(st);
   mm = gs.matchMedia();
   {
     mm.add('(min-width: 901px)', () => {
       root.classList.add('dfc-fx', 'dfc-gsapbelt');
       const scrub = (trigger, start, end, amount = .7) => ({trigger, start, end, scrub: amount});
       // HERO: zoom, drift, parallax and a cinematic fade as the page begins
       const img = $('.dfc-hero-image img'), lines = $$('.dfc-hero h1 .dfc-line');
       gs.timeline({scrollTrigger: scrub(hero, 'top top', 'bottom top', .8), defaults: {ease: 'none'}})
         .to(img, {scale: 1.14, yPercent: 8}, 0)
         .to(lines[0], {xPercent: -7, yPercent: -10}, 0)
         .to(lines[1], {xPercent: 6, yPercent: -22}, 0)
         .to('.dfc-hero-sun .dfc-sun', {yPercent: -14, scale: 1.18, rotation: 14}, 0)
         .to('.dfc-hero-copy', {yPercent: -9, opacity: 0}, 0)
         .to('.dfc-hero-top', {yPercent: -80, opacity: 0}, 0)
         .to($$('.dfc-float'), {yPercent: i => [-90, -170, -60, -120][i % 4]}, 0);
       // DEPARTURE FRAME: the night scene drifts slower than the page, the copy lifts away
       gs.fromTo('.dfc-dp-bg img', {yPercent: -7, scale: 1.08}, {yPercent: 7, scale: 1, ease: 'none', scrollTrigger: scrub('.dfc-depart', 'top bottom', 'bottom top', .8)});
       gs.fromTo('.dfc-dp-copy', {yPercent: 14}, {yPercent: -12, ease: 'none', scrollTrigger: scrub('.dfc-depart', 'top bottom', 'bottom top', .7)});
       // INTRO + SPINE are driven by tick(); chapters: curtain expansion, giant numeral, spinning sun
       chapters.forEach((el, i) => {
         const head = $('.dfc-chapter-heading', el);
         if (i) gs.fromTo(el, {clipPath: 'inset(11vh 6vw 0vw 6vw round 54px 54px 0px 0px)'}, {clipPath: 'inset(0vh 0vw 0vw 0vw round 0px 0px 0px 0px)', ease: 'none',
           scrollTrigger: scrub(el, 'top bottom', 'top 26%', true)});
         const tl = gs.timeline({scrollTrigger: scrub(head, 'top bottom', 'bottom top', .6), defaults: {ease: 'none', duration: 1}});
         tl.fromTo($('.dfc-chapter-num', el), {yPercent: 18, xPercent: 6}, {yPercent: -26, xPercent: -6}, 0);
         $$('.dfc-layer', el).forEach(l => tl.fromTo(l, {xPercent: 0}, {xPercent: -(+l.dataset.speed) * 26}, 0));
         $$('.dfc-bld-row', el).forEach(r => tl.fromTo(r, {xPercent: 2.5}, {xPercent: -2.5}, 0));
         tl.fromTo($('.dfc-chapter-sun .dfc-sun', el), {rotation: -40, scale: .86}, {rotation: 80, scale: 1.08}, 0);
       });
       // EVENTS: liquid-fill years, parallax photos
       events.forEach((el, i) => {
         const year = $('.dfc-year', el), photo = $('.dfc-photo', el);
         if (photo && !el.classList.contains('dfc-feature')) gs.fromTo(photo, {y: 22}, {y: -22, ease: 'none', scrollTrigger: scrub(el, 'top bottom', 'bottom top', .6)});
         if (photo && el.classList.contains('dfc-feature')) gs.fromTo(photo, {scale: .84}, {scale: 1, ease: 'none', scrollTrigger: scrub(photo, 'top 98%', 'top 38%', .6)});
       });
       // EVENT STAGES: each illustrated scene has its own choreography (sun/moon arcs, rides, builds, day-to-night)
       $$('.dfc-stage').forEach(stage => {
         const calm = stage.dataset.tone === 'calm', trig = stage.closest('.dfc-photo') || stage;
         const tl = gs.timeline({scrollTrigger: scrub(trig, 'top bottom', 'bottom top', .6), defaults: {ease: 'none'}});
         let n = 0;
         const seg = (el, from, to, a0 = 0, a1 = 1) => { tl.fromTo(el, from, Object.assign({duration: a1 - a0}, to), a0); n++; };
         $$('.dfc-it', stage).forEach(it => {
           const fx = it.dataset.fx;
           if (fx === 'arc') seg(it, {yPercent: 80}, {yPercent: -50});
           else if (fx === 'ride') seg(it, {xPercent: -55}, {xPercent: 45}, .04, .75);
           else if (fx === 'march') seg(it, {xPercent: -12}, {xPercent: 7}, .04, .75);
           else if (fx === 'flame-out') seg(it, {scale: 1, opacity: 1}, {scale: .05, opacity: 0}, .3, .62);
           else if (fx === 'ghost') seg(it, {opacity: .28}, {opacity: 1}, .12, .5);
           else if (fx === 'dig') seg(it, {clipPath: 'inset(0 0 100% 0)'}, {clipPath: 'inset(0 0 0% 0)'}, .18, .52);
           else if (!calm && !it.parentElement.classList.contains('dfc-grp') && !['drift', 'blink', 'smoke', 'flow', 'leaf', 'note', 'eject', 'spin'].includes(fx)) {
             const d = (parseInt(it.style.zIndex, 10) / 10) - 2.5;
             if (d) seg(it, {yPercent: d * 7}, {yPercent: -d * 7});
           }
         });
         $$('.dfc-hl-far', stage).forEach(l => seg(l, {xPercent: 0}, {xPercent: -3}));
         $$('.dfc-hl-mid', stage).forEach(l => seg(l, {xPercent: 0}, {xPercent: -8}));
         if (stage.dataset.shift === 'night') seg($('.dfc-sky', stage), {'--shift': 0}, {'--shift': .72}, .15, .72);
         if (stage.dataset.shift === 'dawn') seg($('.dfc-sky', stage), {'--shift': .72}, {'--shift': 0}, .15, .72);
         if (!n) tl.scrollTrigger.kill();
       });
       // CODA: the sun rises
       gs.fromTo('.dfc-coda-sun', {yPercent: 38, rotation: -40}, {yPercent: -4, rotation: 50, ease: 'none', scrollTrigger: scrub('.dfc-coda', 'top bottom', 'center center', .8)});
       return () => root.classList.remove('dfc-fx', 'dfc-gsapbelt');
     });
   }
   root.dataset.motionEngine = 'gsap';
 };

 let liveIO = null, nearIO = null, chapterIO = null, imgIO = null;
 const stopLive = () => { liveIO?.disconnect(); liveIO = null; $$('.dfc-live').forEach(x => x.classList.remove('dfc-live')); };
 const setupLive = () => {
   stopLive();
   const stages = $$('.dfc-stage,.dfc-depart,.dfc-rail,.dfc-hero');
   if (!('IntersectionObserver' in window)) { stages.forEach(x => x.classList.add('dfc-live')); return; }
   liveIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('dfc-live', e.isIntersecting)), {rootMargin: '60px 0px'});
   stages.forEach(x => liveIO.observe(x));
 };
 const stopReveal = () => {
   pending = [];
   $$('.dfc-pre').forEach(el => { clearTimeout(el._dfcT); el.classList.remove('dfc-pre', 'dfc-in'); el.style.removeProperty('--sd'); });
 };
 const setupMotion = () => {
   stopScrub(); stopReveal(); stopCursor(); stopLive();
   root.classList.toggle('dfc-reduced', reduced());
   motion.setAttribute('aria-pressed', String(reduced()));
   motion.textContent = media.matches ? 'Reduced motion (system)' : 'Reduce motion';
   motion.disabled = media.matches;
   if (reduced() || archive) {
     hero.classList.remove('dfc-hero-pre', 'dfc-hero-go'); introDone = true;
     root.dataset.motionEngine = 'static'; refresh(); return;
   }
   heroIntro(); setupReveal(); setupLive(); setupCursor();
   if (gs && st) setupScrub(); else root.dataset.motionEngine = 'native';
   refresh(); requestTick();
 };

 /* ---------- archive view ---------- */
 const roots = $('.dfc-roots');
 const setArchive = value => {
   archive = value;
   root.classList.toggle('dfc-archive', archive);
   view.setAttribute('aria-pressed', String(archive));
   view.textContent = archive ? 'Journey view' : 'Archive view';
   events.forEach(el => {
     const button = el.querySelector('.dfc-expand');
     button.hidden = !archive;
     button.setAttribute('aria-expanded', 'false');
     button.textContent = 'Read full event +';
     el.querySelector('.dfc-narrative').hidden = archive;
     const photo = el.querySelector('.dfc-photo');
     if (photo) photo.hidden = archive;
   });
   if (roots) roots.open = archive || roots.open;
   setupMotion(); measure();
 };
 events.forEach(el => {
   const narrative = el.querySelector('.dfc-narrative');
   narrative.id = `${el.id}-narrative`;
   const button = document.createElement('button');
   button.type = 'button'; button.className = 'dfc-expand'; button.hidden = true;
   button.textContent = 'Read full event +'; button.setAttribute('aria-expanded', 'false');
   button.setAttribute('aria-controls', narrative.id);
   const photo = el.querySelector('.dfc-photo');
   if (photo) { photo.id = `${el.id}-photo`; button.setAttribute('aria-controls', `${narrative.id} ${photo.id}`); }
   el.querySelector('.dfc-event-head').append(button);
   on(button, 'click', () => {
     const open = button.getAttribute('aria-expanded') !== 'true';
     button.setAttribute('aria-expanded', String(open)); button.textContent = open ? 'Close event −' : 'Read full event +';
     narrative.hidden = !open; if (photo) photo.hidden = !open; measure();
   });
 });

 /* ---------- finder ---------- */
 const renderResults = () => {
   const query = form.elements.query.value.trim().toLocaleLowerCase();
   const category = form.elements.category.value;
   const qc = query.replace(/[\s.]+/g, '');
   const found = record.filter(r => (!category || r.category === category) && (query.split(/\s+/).every(term => r.search.includes(term)) || (qc.length > 2 && r.compact.includes(qc))));
   const fragment = document.createDocumentFragment();
   found.forEach(r => {
     const a = document.createElement('a'); a.href = `#${r.el.id}`;
     const y = document.createElement('span'); y.className = 'dfc-result-year'; y.textContent = r.year;
     const title = document.createElement('span'); title.textContent = r.title;
     const meta = document.createElement('small'); meta.textContent = `${r.date} · ${r.category.replace(/W\.E\.B\. Du Bois/, "W.E.B.\u00a0Du\u00a0Bois")}`; title.append(meta);
     const arrow = document.createElement('span'); arrow.textContent = '↗'; arrow.setAttribute('aria-hidden', 'true');
     a.append(y, title, arrow); fragment.append(a);
   });
   results.replaceChildren(fragment);
   $('.dfc-result-count').textContent = `${found.length} of ${record.length} events`;
   $('.dfc-empty').hidden = found.length !== 0;
 };
 const closeDialog = () => { if (dialog.open) dialog.close(); };
 const navigate = (target, update = true) => {
   if (!target) return;
   const roots = target.closest('.dfc-roots');
   if (roots && !roots.open) roots.open = true;
   const changedMode = archive && target.matches('.dfc-event,.dfc-chapter');
   if (changedMode) setArchive(false);
   closeDialog();
   if (update && location.hash !== `#${target.id}`) {
     try { history.pushState(null, '', `#${target.id}`); } catch (_) { location.hash = target.id; }
   }
   clearTimeout(refreshTimer);
   measure();
   if (st && mm) st.refresh();
   target.focus({preventScroll: true});
   const longJump = Math.abs(target.getBoundingClientRect().top) > innerHeight * 2;
   const instant = reduced() || changedMode || longJump;
   target.scrollIntoView({behavior: instant ? 'instant' : 'smooth', block: 'start'});
   if (instant) tick(); else requestTick();
 };
 on(root, 'click', e => {
   const a = e.target.closest('a[href^="#"]');
   if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
   const target = $(`[id="${CSS.escape(a.hash.slice(1))}"]`);
   if (!target) return;
   e.preventDefault(); navigate(target);
 });
 on(explore, 'click', () => {
   returnFocus = document.activeElement; renderResults(); dialog.showModal();
   explore.setAttribute('aria-expanded', 'true'); form.elements.query.focus();
 });
 on($('.dfc-close'), 'click', closeDialog);
 on(dialog, 'keydown', e => {
   if (e.key !== 'Tab') return;
   const focusable = [...dialog.querySelectorAll('a[href],button:not([disabled]),input,select')].filter(el => !el.hidden && el.getClientRects().length);
   const first = focusable[0], last = focusable[focusable.length - 1];
   if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
   else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
 });
 on(dialog, 'close', () => { explore.setAttribute('aria-expanded', 'false'); if (document.activeElement === document.body || dialog.contains(document.activeElement)) returnFocus?.focus({preventScroll: true}); });
 on(dialog, 'click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDialog(); } });
 on(form, 'submit', e => e.preventDefault());
 on(form, 'input', renderResults);
 on(form, 'reset', () => setTimeout(renderResults, 0));
 on(view, 'click', () => { setArchive(!archive); view.focus({preventScroll: true}); });
 on(motion, 'click', () => { manual = !manual; setupMotion(); });
 if (roots) on(roots, 'toggle', () => { measure(); if (st && mm) st.refresh(); });
 on(media, 'change', setupMotion); on(desktop, 'change', setupMotion);
 on(window, 'scroll', requestTick, {passive: true});
 let lastW = innerWidth;
 on(window, 'resize', () => { if (innerWidth === lastW && !desktop.matches) return; lastW = innerWidth; headerMeasured = false; refresh(); }, {passive: true});
 on(window, 'orientationchange', () => { lastW = innerWidth; headerMeasured = false; refresh(); });
 const followHash = () => {
   const id = location.hash.slice(1); const target = $$('[id]').find(el => el.id === id);
   if (target) navigate(target, false);
 };
 /* ---------- guided auto-scroll tour ---------- */
 let tourOn = false, tourRaf = 0, tourToken = 0;
 /* Tour speed in px per second. Change these numbers to retime the tour. */
 const TOUR_SPEED = {desktop: 90, tablet: 150, phone: 190};
 const tourSpeed = () => innerWidth <= 600 ? TOUR_SPEED.phone : innerWidth <= 900 ? TOUR_SPEED.tablet : TOUR_SPEED.desktop;
 const setTourUi = () => {
   if (!tourBtn) return;
   tourBtn.setAttribute('aria-pressed', String(tourOn));
   tourBtn.innerHTML = `<span class="dfc-tfull">${tourOn ? 'Stop tour' : 'Start tour'}</span><span class="dfc-tshort">${tourOn ? 'Stop' : 'Tour'}</span><span aria-hidden="true">${tourOn ? '\u25A0' : '\u25B6'}</span>`;
 };
 const stopTour = () => {
   if (!tourOn) return;
   tourOn = false; tourToken++; cancelAnimationFrame(tourRaf); setTourUi();
 };
 const runTour = () => {
   const token = ++tourToken;
   let pos = scrollY, last = performance.now();
   const step = now => {
     if (!tourOn || token !== tourToken) return;
     const dt = Math.min(now - last, 100); last = now;
     if (Math.abs(scrollY - pos) > 40) pos = scrollY;
     pos += tourSpeed() * dt / 1000;
     const max = document.documentElement.scrollHeight - innerHeight;
     if (pos >= max - 1) { scrollTo({top: max, left: 0, behavior: 'instant'}); stopTour(); return; }
     scrollTo({top: pos, left: 0, behavior: 'instant'});
     tourRaf = requestAnimationFrame(step);
   };
   tourRaf = requestAnimationFrame(step);
 };
 const startTour = () => {
   if (tourOn) return;
   if (archive) setArchive(false);
   closeDialog();
   if (scrollY >= document.documentElement.scrollHeight - innerHeight - 4) scrollTo({top: 0, left: 0, behavior: 'instant'});
   tourOn = true; setTourUi(); runTour();
 };
 if (tourBtn) {
   on(tourBtn, 'click', () => tourOn ? stopTour() : startTour());
   ['wheel', 'touchstart', 'pointerdown'].forEach(t => on(window, t, e => { if (tourOn && !(e.target.closest && e.target.closest('.dfc-tour'))) stopTour(); }, {passive: true}));
   on(window, 'keydown', e => { if (tourOn && ['Escape', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) stopTour(); });
   on(document, 'visibilitychange', () => { if (document.hidden) stopTour(); });
 }
 on(window, 'hashchange', followHash); on(window, 'popstate', followHash);
 $$('img').forEach(img => {
   const failed = () => {
     const float = img.closest('.dfc-float');
     if (float) { float.hidden = true; return; }
     if (img.closest('.dfc-photo')) img.hidden = true;
     else if (img.closest('.dfc-hero-image')) img.hidden = true;
     const fallback = img.parentElement.querySelector('.dfc-image-fallback');
     if (fallback) fallback.hidden = false;
     refresh();
   };
   on(img, 'error', failed); on(img, 'load', refresh);
   if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) failed();
 });
 if ('ResizeObserver' in window) { resizeObserver = new ResizeObserver(refresh); resizeObserver.observe(journey); }
 root.classList.add('dfc-ready');
 { const rs = $$('.dfc-rail'); if (!('IntersectionObserver' in window)) rs.forEach(r => r.classList.add('dfc-near')); else { nearIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('dfc-near'); nearIO.unobserve(e.target); } }), {rootMargin: '900px 0px'}); rs.forEach(r => nearIO.observe(r)); } }
 { // chapter backgrounds (parallax SVGs) and the images inside scenes: fetch ahead of the reader, never far away
   const chs = $$('.dfc-chapter');
   if (!('IntersectionObserver' in window)) chs.forEach(c => c.classList.add('dfc-near'));
   else { chapterIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('dfc-near'); chapterIO.unobserve(e.target); } }), {rootMargin: '1600px 0px'}); chs.forEach(c => chapterIO.observe(c)); }
   // lazy images: start them 1.5 screens ahead in every browser (Chrome's own threshold is similar, Safari/Firefox are shorter)
   if ('IntersectionObserver' in window) {
     imgIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.loading = 'eager'; imgIO.unobserve(e.target); } }), {rootMargin: '1500px 0px'});
     $$('.dfc-stage img[loading=lazy],.dfc-photo-frame img[loading=lazy]').forEach(i => imgIO.observe(i));
   }
 }
 if (roots && !(location.hash && roots.querySelector(`[id="${CSS.escape(location.hash.slice(1))}"]`))) roots.open = false;
 measure(); setupMotion();
 document.fonts?.ready.then(() => { if (!disposed) { measure(); if (location.hash) followHash(); } });
 if (document.body.classList.contains('sqs-edit-mode')) setArchive(true);
 const load = (url, check) => new Promise((resolve, reject) => {
   if (check()) { resolve(); return; }
   const script = document.createElement('script'); script.src = url; script.async = true;
   const timeout = setTimeout(() => { script.remove(); reject(new Error('CDN timeout')); }, 8000);
   script.onload = () => { clearTimeout(timeout); check() ? resolve() : reject(new Error('Library unavailable')); };
   script.onerror = () => { clearTimeout(timeout); script.remove(); reject(new Error('CDN unavailable')); };
   root.append(script);
 });
 load('https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js', () => !!window.gsap)
   .then(() => load('https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/ScrollTrigger.min.js', () => !!window.ScrollTrigger))
   .then(() => { if (disposed) return; gs = window.gsap; st = window.ScrollTrigger; setupScrub(); refresh(); })
   .catch(() => { if (!disposed) root.dataset.motionEngine = 'native'; });
 const removalObserver = new MutationObserver(() => { if (!root.isConnected) root.dfcCleanup(); });
 removalObserver.observe(document.documentElement, {childList: true, subtree: true});
 root.dfcCleanup = () => {
   nearIO?.disconnect(); chapterIO?.disconnect(); imgIO?.disconnect();
   if (disposed) return;
   disposed = true; stopTour(); controller.abort(); stopScrub(); stopReveal(); stopCursor(); stopLive(); resizeObserver?.disconnect(); removalObserver.disconnect();
   cancelAnimationFrame(frame); clearTimeout(refreshTimer); closeDialog();
   hero.classList.remove('dfc-hero-pre', 'dfc-hero-go');
   unsplit();
   events.forEach(el => { el.querySelector('.dfc-expand')?.remove(); el.querySelector('.dfc-narrative').hidden = false; const p = el.querySelector('.dfc-photo'); if (p) p.hidden = false; el.classList.remove('dfc-current'); });
   root.classList.remove('dfc-ready', 'dfc-archive', 'dfc-reduced');
 };
})();
