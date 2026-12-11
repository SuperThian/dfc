(() => {
 'use strict';
 const root = document.currentScript.closest('#dfc-history-motion');
 if (!root) return;
 if (root.dfcCleanup) root.dfcCleanup();
 const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
 const events = $$('.dfc-event'), chapters = $$('.dfc-chapter');
 const journey = $('.dfc-journey'), bar = $('.dfc-progress'), year = $('.dfc-active-year');
 const dialog = $('#dfc-finder'), explore = $('.dfc-explore'), form = $('.dfc-search');
 const results = $('.dfc-results'), view = $('.dfc-view'), motion = $('.dfc-motion');
 const controller = new AbortController(), signal = controller.signal;
 const media = matchMedia('(prefers-reduced-motion: reduce)'), desktop = matchMedia('(min-width: 901px)');
 let manual = false, archive = false, frame = 0, refreshTimer = 0, context = null, gsapMedia = null;
 let active = null, lastChapter = null, revealObserver = null, resizeObserver = null, disposed = false;
 let offsets = [], chapterOffsets = [], journeyTop = 0, journeyHeight = 1, returnFocus = null;
 let gs = null, st = null;
 const seen = new WeakSet();
 const on = (el, type, fn, options = {}) => el.addEventListener(type, fn, {...options, signal});
 const reduced = () => manual || media.matches;
 const record = events.map(el => ({el, title:el.querySelector('h3').textContent, year:el.dataset.year,
   date:el.querySelector('.dfc-meta>span:last-child').textContent, category:el.dataset.category,
   search:el.textContent.toLocaleLowerCase()}));
 const headerOffset = () => Math.max(parseFloat(getComputedStyle(root).getPropertyValue('--dfc-header-offset')) || 0,
   parseFloat(getComputedStyle(root).getPropertyValue('--dfc-measured-header')) || 0);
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
   measureHeader();
   offsets = events.map(el => el.getBoundingClientRect().top + scrollY);
   chapterOffsets = chapters.map(el => el.getBoundingClientRect().top + scrollY);
   const rect = journey.getBoundingClientRect();
   journeyTop = rect.top + scrollY; journeyHeight = rect.height;
   requestTick();
 };
 const tick = () => {
   frame = 0;
   if (disposed || !root.isConnected) return;
   const marker = scrollY + headerOffset() + $('.dfc-nav').offsetHeight + Math.min(150, innerHeight * .18);
   let idx = 0;
   for (let i = 0; i < offsets.length; i++) if (offsets[i] <= marker) idx = i;
   const event = events[idx];
   if (event !== active) {
     active = event; year.textContent = event.dataset.year;
     if (!reduced() && desktop.matches && year.animate) year.animate([{opacity:.4,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:250});
   }
   let chapter = 0;
   chapterOffsets.forEach((top, i) => { if (top <= marker) chapter = i; });
   if (chapter !== lastChapter) {
     lastChapter = chapter;
     $$('.dfc-chapter-links a').forEach((a,i) => i === chapter ? a.setAttribute('aria-current','step') : a.removeAttribute('aria-current'));
     journey.style.backgroundColor = chapters[chapter].dataset.ground;
   }
   const progress = Math.min(1,Math.max(0,(scrollY + headerOffset() - journeyTop) / Math.max(1, journeyHeight - innerHeight + headerOffset())));
   $('.dfc-progress span').style.transform = `scaleX(${progress})`;
   bar.setAttribute('aria-valuenow',String(Math.round(progress * 100)));
 };
 function requestTick() { if (!frame && !disposed) frame = requestAnimationFrame(tick); }
 const refresh = () => {
   clearTimeout(refreshTimer);
   refreshTimer = setTimeout(() => { if (disposed) return; measure(); if (st && context) st.refresh(); },120);
 };
 const stopMotion = () => {
   if (gsapMedia) { gsapMedia.revert(); gsapMedia = null; }
   if (context) { context.revert(); context = null; }
   if (revealObserver) { revealObserver.disconnect(); revealObserver = null; }
   $$('.dfc-photo-frame,.dfc-narrative>p,.dfc-event h3,.dfc-hero h1>span,.dfc-active-year').forEach(el => el.getAnimations().forEach(a => a.cancel()));
 };
 const setupMotion = () => {
   stopMotion();
   root.classList.toggle('dfc-reduced',reduced());
   motion.setAttribute('aria-pressed',String(reduced()));
   motion.textContent = media.matches ? 'Reduced motion (system)' : 'Reduce motion';
   motion.disabled = media.matches;
   if (reduced() || archive) { refresh(); return; }
   // Once-only reveals: underlying HTML is always visible, even without animations.
   if ('IntersectionObserver' in window) {
     revealObserver = new IntersectionObserver(entries => {
       entries.forEach(entry => {
         if (!entry.isIntersecting || seen.has(entry.target)) return;
         seen.add(entry.target); revealObserver.unobserve(entry.target);
         if (!entry.target.animate) return;
         const photo = entry.target.classList.contains('dfc-photo-frame');
         entry.target.animate(photo && desktop.matches ?
           [{clipPath:'inset(0 0 12% 0)',opacity:.65},{clipPath:'inset(0)',opacity:1}] :
           [{opacity:.55,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],
           {duration:desktop.matches ? 650 : 300,delay:photo?0:70,easing:'cubic-bezier(.2,.7,.3,1)'});
       });
     },{threshold:.08});
     $$('.dfc-photo-frame,.dfc-narrative>p,.dfc-event h3').forEach(el => { if (!seen.has(el)) revealObserver.observe(el); });
   }
   if (gs && st) {
     gs.registerPlugin(st);
     context = gs.context(() => {
       gsapMedia = gs.matchMedia();
       gsapMedia.add('(min-width: 901px)', () => {
         gs.to($('.dfc-hero-image img'),{scale:1.08,ease:'none',scrollTrigger:{trigger:$('.dfc-hero'),start:'top top',end:'bottom top',scrub:.5}});
         $$('.dfc-photo-frame').forEach(el => gs.fromTo(el,{y:12},{y:-12,ease:'none',scrollTrigger:{trigger:el.closest('article'),start:'top bottom',end:'bottom top',scrub:.6}}));
         chapters.slice(1).forEach((el,i) => {
           // Short tonal interpolation, with a contrast-safe final dark chapter.
           const prior = i === 2 ? '#41443c' : chapters[i].dataset.ground;
           gs.fromTo(el,{backgroundColor:prior},{backgroundColor:el.dataset.ground,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'top 30%',scrub:true}});
         });
       });
     },root);
     root.dataset.motionEngine = 'gsap';
   } else root.dataset.motionEngine = 'native';
   refresh();
 };
 const setArchive = value => {
   archive = value;
   root.classList.toggle('dfc-archive',archive);
   view.setAttribute('aria-pressed',String(archive));
   view.textContent = archive ? 'Journey view' : 'Archive view';
   events.forEach(el => {
     const button = el.querySelector('.dfc-expand');
     button.hidden = !archive;
     button.setAttribute('aria-expanded','false');
     button.textContent = 'Read full event +';
     el.querySelector('.dfc-narrative').hidden = archive;
     const photo = el.querySelector('.dfc-photo');
     if (photo) photo.hidden = archive;
   });
   setupMotion(); measure();
 };
 events.forEach(el => {
   const narrative = el.querySelector('.dfc-narrative');
   narrative.id = `${el.id}-narrative`;
   const button = document.createElement('button');
   button.type = 'button'; button.className = 'dfc-expand'; button.hidden = true;
   button.textContent = 'Read full event +'; button.setAttribute('aria-expanded','false');
   button.setAttribute('aria-controls',narrative.id);
   const photo = el.querySelector('.dfc-photo');
   if (photo) { photo.id = `${el.id}-photo`; button.setAttribute('aria-controls',`${narrative.id} ${photo.id}`); }
   el.querySelector('.dfc-event-head').append(button);
   on(button,'click',() => {
     const open = button.getAttribute('aria-expanded') !== 'true';
     button.setAttribute('aria-expanded',String(open)); button.textContent = open ? 'Close event −' : 'Read full event +';
     narrative.hidden = !open; if (photo) photo.hidden = !open; measure();
   });
 });
 const renderResults = () => {
   const query = form.elements.query.value.trim().toLocaleLowerCase();
   const category = form.elements.category.value;
   const found = record.filter(r => (!category || r.category === category) && query.split(/\s+/).every(term => r.search.includes(term)));
   const fragment = document.createDocumentFragment();
   found.forEach(r => {
     const a = document.createElement('a'); a.href = `#${r.el.id}`;
     const y = document.createElement('span'); y.className = 'dfc-result-year'; y.textContent = r.year;
     const title = document.createElement('span'); title.textContent = r.title;
     const meta = document.createElement('small'); meta.textContent = `${r.date} · ${r.category}`; title.append(meta);
     const arrow = document.createElement('span'); arrow.textContent = '↗'; arrow.setAttribute('aria-hidden','true');
     a.append(y,title,arrow); fragment.append(a);
   });
   results.replaceChildren(fragment);
   $('.dfc-result-count').textContent = `${found.length} of 36 events`;
   $('.dfc-empty').hidden = found.length !== 0;
 };
 const closeDialog = () => {
   if (dialog.open) dialog.close();
 };
 const navigate = (target, update = true) => {
   if (!target) return;
   const changedMode = archive && target.matches('.dfc-event,.dfc-chapter');
   if (changedMode) setArchive(false);
   closeDialog();
   if (update && location.hash !== `#${target.id}`) {
     try { history.pushState(null,'',`#${target.id}`); } catch (_) { location.hash = target.id; }
   }
   clearTimeout(refreshTimer);
   measure();
   if (st && context) st.refresh();
   target.focus({preventScroll:true});
   const longJump = Math.abs(target.getBoundingClientRect().top) > innerHeight * 2;
   target.scrollIntoView({behavior:reduced() || changedMode || longJump ? 'instant' : 'smooth',block:'start'});
   requestTick();
 };
 on(root,'click',e => {
   const a = e.target.closest('a[href^="#"]');
   if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
   const target = $(`[id="${CSS.escape(a.hash.slice(1))}"]`);
   if (!target) return;
   e.preventDefault(); navigate(target);
 });
 on(explore,'click',() => {
   returnFocus = document.activeElement; renderResults(); dialog.showModal();
   explore.setAttribute('aria-expanded','true'); form.elements.query.focus();
 });
 on($('.dfc-close'),'click',closeDialog);
 on(dialog,'keydown',e => {
   if (e.key !== 'Tab') return;
   const focusable = [...dialog.querySelectorAll('a[href],button:not([disabled]),input,select')].filter(el => !el.hidden && el.getClientRects().length);
   const first = focusable[0], last = focusable[focusable.length - 1];
   if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
   else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
 });
 on(dialog,'close',() => { explore.setAttribute('aria-expanded','false'); if (document.activeElement === document.body || dialog.contains(document.activeElement)) returnFocus?.focus({preventScroll:true}); });
 on(dialog,'click',e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDialog(); } });
 on(form,'submit',e => e.preventDefault());
 on(form,'input',renderResults);
 on(form,'reset',() => setTimeout(renderResults,0));
 on(view,'click',() => { setArchive(!archive); view.focus({preventScroll:true}); });
 on(motion,'click',() => { manual = !manual; setupMotion(); });
 on(media,'change',setupMotion); on(desktop,'change',setupMotion);
 on(window,'scroll',requestTick,{passive:true});
 on(window,'resize',refresh,{passive:true}); on(window,'orientationchange',refresh);
 const followHash = () => {
   const id = location.hash.slice(1); const target = $$('[id]').find(el => el.id === id);
   if (target) navigate(target,false);
 };
 on(window,'hashchange',followHash); on(window,'popstate',followHash);
 $$('img').forEach(img => {
   const failed = () => {
     img.hidden = true;
     const fallback = img.parentElement.querySelector('.dfc-image-fallback');
     if (fallback) fallback.hidden = false;
     refresh();
   };
   on(img,'error',failed); on(img,'load',refresh);
   if (img.complete && img.naturalWidth === 0) failed();
 });
 if ('ResizeObserver' in window) { resizeObserver = new ResizeObserver(refresh); resizeObserver.observe(journey); }
 root.classList.add('dfc-ready');
 measure(); setupMotion();
 if (!reduced() && $('.dfc-hero h1').animate) {
   $$('.dfc-hero h1>span').forEach((el,i) => el.animate([{opacity:.35,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:850,delay:i*90,easing:'ease-out'}));
 }
 document.fonts?.ready.then(() => { if (!disposed) { measure(); if(location.hash) followHash(); } });
 if (document.body.classList.contains('sqs-edit-mode')) setArchive(true);
 const load = (url, check) => new Promise((resolve,reject) => {
   if (check()) { resolve(); return; }
   const script = document.createElement('script'); script.src = url; script.async = true;
   const timeout = setTimeout(() => { script.remove(); reject(new Error('CDN timeout')); },8000);
   script.onload = () => { clearTimeout(timeout); check() ? resolve() : reject(new Error('Library unavailable')); };
   script.onerror = () => { clearTimeout(timeout); script.remove(); reject(new Error('CDN unavailable')); };
   root.append(script);
 });
 load('https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js',() => !!window.gsap)
   .then(() => load('https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/ScrollTrigger.min.js',() => !!window.ScrollTrigger))
   .then(() => { if (disposed) return; gs = window.gsap; st = window.ScrollTrigger; setupMotion(); })
   .catch(() => { if (!disposed) root.dataset.motionEngine = 'native'; });
 const removalObserver = new MutationObserver(() => { if (!root.isConnected) root.dfcCleanup(); });
 removalObserver.observe(document.documentElement,{childList:true,subtree:true});
 root.dfcCleanup = () => {
   if (disposed) return;
   disposed = true; controller.abort(); stopMotion(); resizeObserver?.disconnect(); removalObserver.disconnect();
   cancelAnimationFrame(frame); clearTimeout(refreshTimer); closeDialog();
   events.forEach(el => { el.querySelector('.dfc-expand')?.remove(); el.querySelector('.dfc-narrative').hidden = false; const p = el.querySelector('.dfc-photo'); if(p) p.hidden = false; });
   root.classList.remove('dfc-ready','dfc-archive','dfc-reduced');
 };
})();
