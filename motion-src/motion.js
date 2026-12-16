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
 const media = matchMedia('(prefers-reduced-motion: reduce)'), desktop = matchMedia('(min-width: 901px)');
 let manual = false, archive = false, frame = 0, refreshTimer = 0, mm = null, storyTop = 0, storyHeight = 1;
 let active = null, lastChapter = null, resizeObserver = null, disposed = false, returnFocus = null;
 let offsets = [], chapterOffsets = [], journeyTop = 0, journeyHeight = 1;
 let gs = null, st = null;
 const reduced = () => manual || media.matches;
 const record = events.map(el => ({el, title:el.querySelector('h3').textContent, year:el.dataset.year,
   date:el.querySelector('.dfc-meta>span:last-child').textContent, category:el.dataset.category,
   search:el.textContent.replace(/\u00a0/g, ' ').toLocaleLowerCase(), compact:el.textContent.replace(/[\s.\u00a0]+/g, '').toLocaleLowerCase()}));
 let hoCache = 0, navH = 0; // cached: reading computed style / offsetHeight inside the scroll tick forces layout
 const readHeaderOffset = () => Math.max(parseFloat(getComputedStyle(root).getPropertyValue('--dfc-header-offset')) || 0,
   parseFloat(getComputedStyle(root).getPropertyValue('--dfc-measured-header')) || 0);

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
   railBox = rails.map(r => { const q = r.getBoundingClientRect(); return { top: q.top + scrollY, h: q.height }; });
   requestTick();
 };
 const rails = $$('.dfc-depart,.dfc-rail');
 let railBox = []; // cached geometry (measure()), so the scroll tick performs no layout reads
 const spineFill = $('.dfc-spine-fill', story);
 const progressFill = $('.dfc-progress span'); let lastProgress = -1, lastPv = '', lastSp = '';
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
   const progress = clamp((scrollY + headerOffset() - journeyTop) / Math.max(1, journeyHeight - innerHeight + headerOffset()), 0, 1);
   if (progress !== lastProgress) {
     lastProgress = progress; progressFill.style.transform = `scaleX(${progress})`;
     const pv = String(Math.round(progress * 100)); if (pv !== lastPv) { lastPv = pv; bar.setAttribute('aria-valuenow', pv); }
   }
   // transform on the leaf element: a custom property on .dfc-story would restyle the whole page subtree every frame
   const sp = `scaleY(${clamp((scrollY + innerHeight * .6 - storyTop) / Math.max(1, storyHeight), 0, 1).toFixed(4)})`;
   if (spineFill && sp !== lastSp) { lastSp = sp; spineFill.style.transform = sp; }
 };
 function requestTick() { if (!frame && !disposed) frame = requestAnimationFrame(tick); }
 const refresh = () => {
   clearTimeout(refreshTimer);
   refreshTimer = setTimeout(() => { if (disposed) return; measure(); if (st && mm) st.refresh(); }, 120);
 };

 /* ---------- one-time DOM enhancement ---------- */
 // every odometer is built at its final value: no count-up from 0000, the years are readable at first paint
 $$('.dfc-odo').forEach(h => { buildOdo(h, h.dataset.odo); setOdo(h, h.dataset.odo, 0); });
 /* ---------- GSAP / ScrollTrigger scrubbed layer ---------- */
 const stopScrub = () => {
   if (mm) { mm.revert(); mm = null; }
   root.classList.remove('dfc-gsapbelt');
 };
 const setupScrub = () => {
   stopScrub();
   if (!gs || !st || reduced() || archive) return;
   gs.registerPlugin(st);
   mm = gs.matchMedia();
   mm.add('(min-width: 901px)', () => {
     root.classList.add('dfc-gsapbelt');
     const scrub = (trigger, start, end, amount = .7) => ({trigger, start, end, scrub: amount});
     // HERO: slow zoom and lift as the page begins (the content itself is visible from first paint)
     gs.timeline({scrollTrigger: scrub(hero, 'top top', 'bottom top', .8), defaults: {ease: 'none'}})
       .to($('.dfc-hero-image img'), {scale: 1.1, yPercent: 6}, 0)
       .to('.dfc-hero-sun .dfc-sun', {yPercent: -12, scale: 1.12}, 0)
       .to('.dfc-hero-copy', {yPercent: -9, opacity: 0}, 0)
       .to('.dfc-hero-top', {yPercent: -80, opacity: 0}, 0)
       .to($$('.dfc-float'), {yPercent: i => [-90, -170, -60, -120][i % 4]}, 0);
     // DEPARTURE FRAME: the night scene drifts slower than the page
     gs.fromTo('.dfc-dp-bg img', {yPercent: -6}, {yPercent: 6, ease: 'none', scrollTrigger: scrub('.dfc-depart', 'top bottom', 'bottom top', .8)});
     // CHAPTER SCENERY: three hill layers and the landmark drift at different speeds, the sun turns
     chapters.forEach(el => {
       const head = $('.dfc-chapter-heading', el);
       const tl = gs.timeline({scrollTrigger: scrub(head, 'top bottom', 'bottom top', .6), defaults: {ease: 'none', duration: 1}});
       $$('.dfc-layer', el).forEach(l => tl.fromTo(l, {xPercent: 0}, {xPercent: -(+l.dataset.speed) * 26}, 0));
       $$('.dfc-bld-row', el).forEach(r => tl.fromTo(r, {xPercent: 2.5}, {xPercent: -2.5}, 0));
       tl.fromTo($('.dfc-chapter-sun .dfc-sun', el), {rotation: -40}, {rotation: 80}, 0);
     });
     // STORY MOMENTS ONLY: sun/moon arcs, the march, the fire going out, dusk turning to night or dawn
     $$('.dfc-stage').forEach(stage => {
       const trig = stage.closest('.dfc-photo') || stage;
       const tl = gs.timeline({scrollTrigger: scrub(trig, 'top bottom', 'bottom top', .6), defaults: {ease: 'none'}});
       let n = 0;
       const seg = (el, from, to, a0 = 0, a1 = 1) => { tl.fromTo(el, from, Object.assign({duration: a1 - a0}, to), a0); n++; };
       $$('.dfc-it', stage).forEach(it => {
         const fx = it.dataset.fx;
         if (fx === 'arc') seg(it, {yPercent: 80}, {yPercent: -50});
         else if (fx === 'march') seg(it, {xPercent: -12}, {xPercent: 7}, .04, .75);
         else if (fx === 'flame-out') seg(it, {scale: 1, opacity: 1}, {scale: .05, opacity: 0}, .3, .62);
       });
       if (stage.dataset.shift === 'night') seg($('.dfc-sky', stage), {'--shift': 0}, {'--shift': .72}, .15, .72);
       if (stage.dataset.shift === 'dawn') seg($('.dfc-sky', stage), {'--shift': .72}, {'--shift': 0}, .15, .72);
       if (!n) tl.scrollTrigger.kill();
     });
     // CODA: the sun rises
     gs.fromTo('.dfc-coda-sun', {yPercent: 30}, {yPercent: -4, ease: 'none', scrollTrigger: scrub('.dfc-coda', 'top bottom', 'center center', .8)});
     return () => root.classList.remove('dfc-gsapbelt');
   });
   root.dataset.motionEngine = 'gsap';
 };

 let liveIO = null;
 const stopLive = () => { liveIO?.disconnect(); liveIO = null; $$('.dfc-live').forEach(x => x.classList.remove('dfc-live')); };
 const setupLive = () => {
   stopLive();
   const stages = $$('.dfc-stage,.dfc-depart,.dfc-rail,.dfc-hero');
   if (!('IntersectionObserver' in window)) { stages.forEach(x => x.classList.add('dfc-live')); return; }
   liveIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('dfc-live', e.isIntersecting)), {rootMargin: '60px 0px'});
   stages.forEach(x => liveIO.observe(x));
 };
 const setupMotion = () => {
   stopScrub(); stopLive();
   root.classList.toggle('dfc-reduced', reduced());
   motion.setAttribute('aria-pressed', String(reduced()));
   motion.textContent = media.matches ? 'Reduced motion (system)' : 'Reduce motion';
   motion.disabled = media.matches;
   if (reduced() || archive) { root.dataset.motionEngine = 'static'; refresh(); return; }
   setupLive();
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
     const meta = document.createElement('small'); meta.textContent = `${r.date} · ${r.category}`; title.append(meta);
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
   on(img, 'error', failed);
   if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) failed();
 });
 if ('ResizeObserver' in window) { resizeObserver = new ResizeObserver(refresh); resizeObserver.observe(journey); }
 root.classList.add('dfc-ready');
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
   if (disposed) return;
   disposed = true; stopTour(); controller.abort(); stopScrub(); stopLive(); resizeObserver?.disconnect(); removalObserver.disconnect();
   cancelAnimationFrame(frame); clearTimeout(refreshTimer); closeDialog();
   events.forEach(el => { el.querySelector('.dfc-expand')?.remove(); el.querySelector('.dfc-narrative').hidden = false; const p = el.querySelector('.dfc-photo'); if (p) p.hidden = false; el.classList.remove('dfc-current'); });
   root.classList.remove('dfc-ready', 'dfc-archive', 'dfc-reduced');
 };
})();
