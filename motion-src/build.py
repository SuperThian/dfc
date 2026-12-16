"""Build both self-contained deliverables from the unchanged implementation brief."""
from pathlib import Path
import re, html, json, hashlib

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'motion-src'
brief = (ROOT / 'DFC_History_in_Motion_Implementation_Brief.md').read_text(encoding='utf-8')

import os
ASSETS = os.environ.get('DFC_ASSET_BASE','assets/dfc/').rstrip('/')+'/'
PAL = ['roots','ideas','community','legacy']
# decorative overlays per chapter: (file, left%, width, bottom)
BUILD = [[('barn',64,'clamp(100px,13vw,185px)')],
         [('college',66,'clamp(115px,16vw,225px)')],
         [('market',62,'clamp(105px,14vw,200px)')],
         [('monument',70,'clamp(90px,11vw,160px)')]]
def scene(i):
    pal=PAL[i]; u=lambda f: f"--bg:url({ASSETS}parallax/{pal}/{f}.svg)"
    b=''.join(f'<img class="dfc-bld" src="{ASSETS}buildings/{n}.svg" alt="" width="400" height="310" decoding="async" style="left:{x}%;width:{w}">' for n,x,w in BUILD[i])
    train=''
    return f'<div class="dfc-scene" aria-hidden="true"><div class="dfc-layer" data-speed="0.2" style="{u("02_far_hills")}"></div><div class="dfc-layer" data-speed="0.4" style="{u("03_mid_hills")}"></div><div class="dfc-bld-row">{b}</div>{train}<div class="dfc-layer" data-speed="0.8" style="{u("04_foreground")}"></div></div>'
def esc(s): return html.escape(s, quote=True)
def inline(s):
    out=[]; pos=0
    for m in re.finditer(r'\[([^\]]+)\]\((https?://[^\s)]+)\)',s):
        out.extend([esc(s[pos:m.start()]), '<a href="'+esc(m[2])+'">'+esc(m[1])+'</a>']); pos=m.end()
    return ''.join(out)+esc(s[pos:])
events=[]
for m in re.finditer(r'^## (\d{2})\. ([^\n]+)\n(.*?)(?=^## \d{2}\. |\Z)', brief.split('# Appendix — Historical content (36 events)')[1], re.M|re.S):
    n,title,body=m.groups()
    get=lambda key: re.search(r'\*\*'+key+r':\*\* ([^\n]+)',body)[1].strip()
    narrative=re.split(r'\n\*\*(?:Photo|Explore the archive)\*\*',body.split('**Event ID:**')[1].split('\n',1)[1])[0].strip()
    photo=None
    if '**Photo**' in body:
        def field(key): return re.search(r'^- '+key+r': (.+)$',body,re.M)[1].strip()
        photo={key:field(label) for key,label in [('url','Image URL'),('alt','Alt text'),('caption','Caption'),('credit','Credit'),('source','Original source')]}
        photo['url']=photo['url'].strip('<>'); photo['source']=photo['source'].strip('<>')
    archives=[]
    if '**Explore the archive**' in body:
        archives=[s[2:] for s in body.split('**Explore the archive**')[1].strip().splitlines() if s.startswith('- ')]
    events.append(dict(id=get('Event ID'),num=n,title=title,date=get('Date'),year=get('Year'),category=get('Category'),paragraphs=narrative.split('\n\n'),photo=photo,archives=archives))
assert len(events)==36
assert sum(bool(e['photo']) for e in events)==5
assert sum(len(e['archives']) for e in events)==28
from collections import Counter
cat_counts=Counter(e['category'] for e in events)
assert cat_counts=={'Church History':10,'Du Bois':16,'Community':8,'Civil Rights':2}, cat_counts
import revisions
(SRC/'expected-original.json').write_text(json.dumps(events,ensure_ascii=False,indent=2),encoding='utf-8')
events=revisions.apply(events)
for _e in events:
    if _e['photo'] and _e['photo']['url'].startswith('__ASSETS__'): _e['photo']=dict(_e['photo'],url=ASSETS+_e['photo']['url'][10:])
assert len(events)==38
cat_counts=Counter(e['category'] for e in events)
assert cat_counts=={'Black History':10,'W.E.B. Du Bois':16,'Clinton A.M.E. Zion Church':12}, cat_counts  # 'Others' is offered in Explore but empty
EV={e['id']:e for e in events}
START=revisions.START_YEAR_1868
FIRST=EV['event-37'] if START else EV['event-01']
FIRST_YEAR=FIRST['year']; LAST_YEAR='2002'; SPAN=int(LAST_YEAR)-int(FIRST_YEAR)
chapters=[('Roots & Foundations',FIRST_YEAR+'–1896',0,9,'#FBF5E7'),('Ideas & Institutions','1900–1939',9,18,'#F4E6CD'),('Community & Change','1945–1957',18,28,'#E8ECE4'),('A Living Legacy','1963–2002',28,36,'#353831')]
colors=revisions.COLORS
CH_RANGES=[(1,9),(10,18),(19,28),(29,36)]  # original event numbers per chapter; 37/38 join chapter 1
def chapter_of(e):
    n=int(e['num'])
    if n>=37: return 0
    return next(i for i,(a,b) in enumerate(CH_RANGES) if a<=n<=b)
dimensions={'event-01':(667,921),'event-07':(2500,1667),'event-09':(588,802),'event-14':(1131,1613),'event-30':(588,458),'event-37':(165,240),'event-38':(1506,1026)}
NATIVE={'event-37':165}
logo='https://images.squarespace-cdn.com/content/v1/627ed852513c57015d1be779/11d758e8-49eb-42ba-97f0-4307665b8dfb/CROPPED+Logo_Color.png?format=1500w'
hero=EV['event-07']['photo']
intro='A visual record of key moments in the history of W.E.B. Du Bois, the Clinton A.M.E. Zion Church, and the Black community of Great Barrington.'
FONTS='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300;1,9..144,400&amp;family=Instrument+Sans:wght@400;500;600;700&amp;display=swap">'
# DFC-inspired "sun": segmented ring + disc + shaded half. Flat fills only (no ids) so copies never collide.
SUN='<svg class="dfc-sun" viewBox="0 0 600 600" aria-hidden="true" focusable="false"><circle class="s-ring" cx="300" cy="300" r="262" fill="none" stroke-width="40" stroke-dasharray="29.4 16.3"/><circle class="s-disc" cx="300" cy="300" r="206"/><path class="s-half" d="M300 94A206 206 0 0 1 300 506Z"/></svg>'

def scope(css, root='#dfc-history-motion'):
    css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
    def split_top(s,sep=','):
        parts=[];depth=0;cur=''
        for ch in s:
            if ch in '([': depth+=1
            elif ch in ')]': depth-=1
            if ch==sep and depth==0: parts.append(cur);cur=''
            else: cur+=ch
        parts.append(cur);return parts
    def blocks(s):
        i=0;n=len(s)
        while i<n:
            j=s.find('{',i)
            if j<0: break
            prelude=s[i:j].strip();depth=1;k=j+1;quote=None
            while k<n and depth:
                c=s[k]
                if quote:
                    if c==quote: quote=None
                elif c in '"\'': quote=c
                elif c=='{': depth+=1
                elif c=='}': depth-=1
                k+=1
            yield prelude,s[j+1:k-1];i=k
    def go(s):
        out=[]
        for prelude,body in blocks(s):
            if prelude.startswith('@media') or prelude.startswith('@supports'):
                out.append(prelude+'{'+go(body)+'}')
            elif prelude.startswith('@'):
                out.append(prelude+'{'+re.sub(r'\s*\n\s*','',body)+'}')
            else:
                sels=[]
                for sel in split_top(prelude):
                    sel=sel.strip()
                    sels.append(root+sel[1:] if sel.startswith('&') else root+' '+sel)
                out.append(','.join(sels)+'{'+re.sub(r'\s*\n\s*','',body.strip())+'}')
        return '\n'.join(out)
    return go(css)


import sys
sys.path.insert(0, str(Path(__file__).resolve().parent))
from scenes import S as SCENES, AR as STAGE_AR
import extra_assets
extra_assets.main()
ASSET_DIR = ROOT/'assets'/'dfc'
_dims = {}
def adim(a):
    if a.startswith('master/'): return (1100.0, 825.0)
    if a not in _dims:
        m = re.search(r'viewBox="[\d.\-]+ [\d.\-]+ ([\d.]+) ([\d.]+)"', (ASSET_DIR/(a+'.svg')).read_text(encoding='utf-8'))
        _dims[a] = (float(m[1]), float(m[2]))
    return _dims[a]
WARN = []
LAYOUT_K = {'side-r': 1.32, 'side-l': 1.32, 'collage': 1.28, 'object': 1.15, 'strip': 1.55, 'pano': 1.4, 'scenic': 1.1, 'halo': 1.0, 'plate': 1.0}
NOSCALE = ('motion/', 'extra/bunting', 'extra/fence_picket', 'berkshire/river_strip')
def scaled(it, k, kids=False):
    if kids: return it
    kk = k * (1.65 if it.get('a', '').startswith('characters/') else 1.0)
    if kk == 1: return it
    it = dict(it); w = it['w'] * kk
    x = it['x'] - (w - it['w']) / 2
    x = max(-1.5, min(x, 101.5 - w)) if w < 100 else it['x']
    it['x'], it['w'] = round(x, 2), round(w, 2)
    return it
def sqs(url, widths=(500, 750, 1000, 1500, 2500)):
    if 'images.squarespace-cdn.com' in url: return ', '.join(f'{url}?format={w}w {w}w' for w in widths)
    m = re.match(r'(https://upload\.wikimedia\.org/wikipedia/commons)/(\w/\w\w)/(Motto_web_dubois_original\.jpg)$', url)
    if m: return ', '.join(f'{m[1]}/thumb/{m[2]}/{m[3]}/{w}px-{m[3]} {w}w' for w in (500, 960))
    return ''
def render_items(items, ar, label, idx, k=1.0, lazy=False):
    out = []
    for n, it in enumerate(items):
        if k != 1.0 and (it.get('group') or not it['a'].startswith(NOSCALE)): it = scaled(it, k)
        if it.get('group'):
            inner = render_items(it['kids'], it['ar'], label, idx, 1.0, lazy)
            out.append(f'<span class="dfc-it dfc-grp" data-fx="{it["fx"]}" style="left:{it["x"]}%;bottom:{it["y"]}%;width:{it["w"]}%;aspect-ratio:{it["ar"]};z-index:{it["z"]*10}">{inner}</span>')
            continue
        w0, h0 = adim(it['a'])
        if ar:
            top = it['y'] + it['w'] * (h0 / w0) * ar
            if top > 106 and it['fx'] not in ('drift',): WARN.append(f'{label}: {it["a"]} top {top:.0f}%')
        st = f'left:{it["x"]}%;bottom:{it["y"]}%;width:{it["w"]}%;z-index:{it["z"]*10};--i:{idx[0]};--s:{it["s"]}'
        idx[0] += 1
        ist = ''
        if it['rot'] or it['flip']:
            ist = f' style="{"rotate:%sdeg;" % it["rot"] if it["rot"] else ""}{"scale:-1 1;" if it["flip"] else ""}"'
        lz = ' loading="lazy"' if lazy else ''
        ss = f' srcset="{ASSETS}{it["a"]}_s.webp 640w, {ASSETS}{it["a"]}_m.webp 860w, {ASSETS}{it["a"]}.webp 1100w" sizes="(max-width:900px) 70vw, 620px"' if it['a'].startswith('master/') else ''
        out.append(f'<span class="dfc-it" data-fx="{it["fx"]}" style="{st}"><img src="{ASSETS}{it["a"]}.{'webp' if it["a"].startswith('master/') else 'svg'}"{ss} alt="" width="{int(w0)}" height="{int(h0)}"{lz} decoding="async"{ist}></span>')
    return ''.join(out)
def render_stage(n):
    sc = SCENES[n]; lay = sc['layout']; ar = sc.get('ar') or STAGE_AR[lay]
    hills = ''
    if sc['hills']:
        u = lambda f: f'--bg:url({ASSETS}parallax/{sc["hills"]}/{f}.svg)'
        hills = f'<i class="dfc-hl dfc-hl-far" style="{u("02_far_hills")}"></i><i class="dfc-hl dfc-hl-mid" style="{u("03_mid_hills")}"></i>'
    items = render_items(sc['items'], ar, f'#{n}', [0], LAYOUT_K[lay], lay == 'halo')
    gr = '' if sc['ground'] == 'none' or not sc['gh'] else f'<i class="dfc-gr" style="height:{sc["gh"]}%"></i>'
    style = f'--ar:{ar};--gh:{sc["gh"]}%' if ar else f'--gh:{sc["gh"]}%'
    return (f'<div class="dfc-stage" aria-hidden="true" data-layout="{lay}" data-sky="{sc["sky"]}" data-ground="{sc["ground"]}" data-tone="{sc["mood"]}" '
            f'data-shift="{sc["shift"]}" data-tint="{sc["tint"]}" style="{style}"><i class="dfc-sky"></i>{hills}{items}{gr}</div>')

def train(cls=''):
    w = ''.join(f'<img class="dfc-tw" src="{ASSETS}motion/train_wheel.svg" alt="" width="100" height="100" style="left:{x}%" decoding="async">' for x in (14.5, 36, 59))
    return (f'<div class="dfc-train {cls}" aria-hidden="true"><span class="dfc-train-in"><img class="dfc-tsmoke" src="{ASSETS}motion/train_smoke.svg" alt="" width="220" height="100" decoding="async">'
            f'<img class="dfc-tbody" src="{ASSETS}motion/train_body_no_wheels.svg" alt="" width="410" height="195" decoding="async">{w}</span></div>')
RAIL = {1: ('1900', 'Ideas & Institutions', 'master/main_street'), 2: ('1945', 'Community & Change', 'master/hillside'), 3: ('1963', 'A Living Legacy', 'master/town_street')}
def rail(i):
    yr, name, bg = RAIL[i]
    return (f'<div class="dfc-rail" aria-hidden="true" data-bg="{bg.split("/")[1]}"><div class="dfc-rail-scene" style="--bg:url({ASSETS}{bg}.webp);--bgm:url({ASSETS}{bg}_m.webp)"></div>'
            f'<div class="dfc-rail-line"></div>{train()}<div class="dfc-rail-sign"><b>Next stop</b><span>{yr}</span><em>{esc(name)}</em></div></div>')
nav=''.join(f'<a href="#dfc-chapter-{i+1}" data-chapter-link="{i+1}"><span>0{i+1}</span> {esc(c[0])}</a>' for i,c in enumerate(chapters))
ribbon_words=[FIRST_YEAR,'Historical Timeline','Great Barrington',LAST_YEAR,'W.E.B. Du Bois','Clinton A.M.E. Zion','Freedom','Reflect. Remember.']
def ribbon(shift):
    ws=ribbon_words[shift:]+ribbon_words[:shift]
    one=''.join(f'<span>{esc(w)}</span><i></i>' for w in ws)
    return '<div class="dfc-ribbon-track">'+one+one+'</div>'
def small_src(url, w=500):
    m = re.match(r'(https://upload\.wikimedia\.org/wikipedia/commons)/(\w/\w\w)/([^/]+\.jpe?g)$', url)
    return f'{m[1]}/thumb/{m[2]}/{m[3]}/{w}px-{m[3]}' if m else url
def float_card(ev,x,y,w,r,depth,k):
    p=ev['photo']
    return f'<div class="dfc-float" style="--x:{x};--y:{y};--w:{w};--r:{r}deg;--depth:{depth};--k:{k}"><div class="dfc-float-m"><span class="dfc-float-in"><img src="{esc(small_src(p["url"]))}"{(' srcset="'+esc(sqs(p["url"],(500,))) +'" sizes="250px"') if 'squarespace' in p["url"] else ''} alt="" loading="lazy" decoding="async"><b>{ev["year"]}</b></span></div></div>'
floats=''.join([
 float_card(EV['event-14'],'53%','14%','clamp(120px,13.5vw,215px)',4,-26,0),
 float_card(EV['event-01'],'71%','21%','clamp(110px,11.5vw,185px)',-5,38,1),
 float_card(EV['event-30'],'80%','46%','clamp(140px,15vw,250px)',3,-52,2),
 float_card(EV['event-09'],'62%','50%','clamp(100px,10.4vw,168px)',-3,24,3)])
parts=[f'''{FONTS}<div id="dfc-history-motion" lang="en">
<a class="dfc-skip" href="#{FIRST['id']}">Skip to historical events</a>
<header class="dfc-hero" id="dfc-top">
 <div class="dfc-hero-image"><img src="{esc(hero['url'])}"{(' srcset="'+esc(sqs(hero['url']))+'" sizes="100vw"') if sqs(hero['url']) else ''} alt="" width="2500" height="1667" fetchpriority="high"></div>
 <div class="dfc-hero-sun" aria-hidden="true">{SUN}</div>
 <div class="dfc-floats" aria-hidden="true">{floats}</div>
 <div class="dfc-hero-top"><img class="dfc-logo" src="{esc(logo)}" width="1500" height="938" alt="The Du Bois Freedom Center"><span class="dfc-eyebrow">Great Barrington, Massachusetts</span></div>
 <div class="dfc-hero-copy"><p class="dfc-eyebrow">An ongoing story of freedom</p>
 <h1><span class="dfc-line">Historical</span><span class="dfc-line"><em>Timeline</em><span class="dfc-title-dot" aria-hidden="true">.</span></span></h1>
 <div class="dfc-hero-bottom"><div class="dfc-hero-bottom-l"><p class="dfc-hero-range"><span class="dfc-range-text">{FIRST_YEAR}–{LAST_YEAR}</span><span class="dfc-odo" data-odo="{FIRST_YEAR}" aria-hidden="true"></span><i aria-hidden="true"></i><span class="dfc-odo" data-odo="{LAST_YEAR}" aria-hidden="true"></span></p><p>{intro}</p></div>
 <a class="dfc-begin" href="#{FIRST['id']}"><svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><path id="dfc-ring-path" d="M60,60m-46,0a46,46 0 1,1 92,0a46,46 0 1,1 -92,0" fill="none"/><text><textPath href="#dfc-ring-path" textLength="283" lengthAdjust="spacing">Begin the journey • Begin the journey • </textPath></text></svg><span class="dfc-sr">Begin the journey</span><span class="dfc-arrow" aria-hidden="true">↓</span></a></div></div>
 <p class="dfc-hero-credit">Clinton A.M.E. Zion Church interior, 2015 · Later documentation.<br><a href="{esc(hero['source'])}">The Du Bois Freedom Center · Image source ↗</a></p>
</header>
<section class="dfc-depart" aria-labelledby="dfc-depart-title"><div class="dfc-dp-bg" aria-hidden="true"><img src="{ASSETS}master/moonlit.webp" srcset="{ASSETS}master/moonlit_m.webp 900w, {ASSETS}master/moonlit.webp 1672w" sizes="(max-width:900px) 300px, 100vw" alt="" width="1672" height="941" decoding="async"></div><i class="dfc-dp-fade" aria-hidden="true"></i><i class="dfc-dp-stars" aria-hidden="true"></i>
<div class="dfc-dp-copy"><p class="dfc-eyebrow">All aboard / {FIRST_YEAR} → {LAST_YEAR}</p><h2 id="dfc-depart-title">Travel forward<br>through <em>{SPAN} years</em>.</h2><p class="dfc-dp-sub">Four chapters, thirty-eight moments. Ride from the beginning, or step off at any stop.</p></div>
<div class="dfc-dp-rail" aria-hidden="true"><div class="dfc-rail-line"></div>{train('dfc-train-lead')}</div>
<ol class="dfc-stops">'''+''.join(f'<li><a href="#dfc-chapter-{i+1}"><span class="n">0{i+1}</span><span class="t">{esc(c[0])}</span><span class="y">{c[1]}</span></a></li>' for i,c in enumerate(chapters))+f'''</ol></section>
<div class="dfc-journey" id="dfc-journey">
 <nav class="dfc-nav" aria-label="Historical journey"><div class="dfc-nav-inner"><div class="dfc-yearbox"><span class="dfc-active-year" aria-label="Active year">{FIRST_YEAR}</span><span class="dfc-odo" data-odo="{FIRST_YEAR}" aria-hidden="true"></span></div><div class="dfc-chapter-links">{nav}</div><button type="button" class="dfc-tour dfc-js" aria-pressed="false"><span class="dfc-tfull">Start tour</span><span class="dfc-tshort">Tour</span><span aria-hidden="true">▶</span></button><button type="button" class="dfc-explore dfc-js" aria-haspopup="dialog" aria-controls="dfc-finder" aria-expanded="false">Explore <span aria-hidden="true">↗</span></button><a class="dfc-nojs" href="#dfc-index">Event index ↓</a></div><div class="dfc-progress" role="progressbar" aria-label="Journey progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div></nav>
 <div class="dfc-reading-tools dfc-js"><span>Choose how to read</span><div><button type="button" class="dfc-view" aria-pressed="false">Archive view</button><button type="button" class="dfc-motion" aria-pressed="false">Reduce motion</button></div></div>
 <div class="dfc-story" role="region" aria-label="Historical timeline"><div class="dfc-spine" aria-hidden="true"><span class="dfc-spine-fill"></span></div>''']
photo_index=0
for i,(title,years,start,end,color) in enumerate(chapters):
    y0,y1=years.split('–')
    if i in RAIL: parts.append(rail(i))
    parts.append(f'<section class="dfc-chapter dfc-chapter-{i+1}" id="dfc-chapter-{i+1}" data-chapter="{i+1}" data-ground="{color}" tabindex="-1" aria-labelledby="dfc-chapter-title-{i+1}"><header class="dfc-chapter-heading"><div class="dfc-chapter-bg" aria-hidden="true"><span class="dfc-chapter-num">0{i+1}</span><div class="dfc-chapter-sun">{SUN}</div></div>{scene(i)}<p class="dfc-eyebrow">Chapter 0{i+1} <span> / {years}</span></p><h2 id="dfc-chapter-title-{i+1}">{esc(title)}</h2><div class="dfc-range" aria-hidden="true"><span>{y0}</span><i></i><span>{y1}</span></div></header>')
    chev=[e for e in events if chapter_of(e)==i]
    pre=[e for e in chev if START and e['id'] in revisions.PRELUDE_IDS]
    main=[e for e in chev if e not in pre]
    if pre:
        parts.append(f'<details class="dfc-roots" id="dfc-roots" open><summary><span class="dfc-roots-k">Historical roots</span><span class="dfc-roots-t">Before {FIRST_YEAR}: '+' · '.join(f'{esc(e["title"])} ({e["year"]})' for e in pre)+'</span><span class="dfc-roots-b" aria-hidden="true"></span></summary>')
    for e in pre+main:
        if pre and e is main[0]: parts.append('</details>')
        cls='dfc-event'
        if int(e['num'])%2==0: cls+=' dfc-alt'
        if e['photo']:
            cls+=' dfc-with-photo'
            if photo_index%2: cls+=' dfc-photo-left'
            photo_index+=1
        if e['id']=='event-30': cls+=' dfc-feature'
        n=int(e['num']); sc=SCENES[n]; lay=sc['layout']
        cls+=f' dfc-l-{lay}'
        if e['photo']: cls=cls  # photo events keep the photo grid; stage becomes a halo around the photo
        stage=render_stage(n)
        parts.append(f'<article id="{e["id"]}" class="{cls}" data-year="{e["year"]}" data-category="{esc(e["category"])}" tabindex="-1" aria-labelledby="{e["id"]}-title" style="--category:{colors[e["category"]]}"><span class="dfc-node" aria-hidden="true"></span><div class="dfc-event-head"><span class="dfc-year">{e["year"]}</span><div class="dfc-meta"><span class="dfc-category">{esc(revisions.name(e["category"]))}</span><span>{esc(e["date"])}</span></div><h3 id="{e["id"]}-title">{esc(e["title"])}</h3></div><div class="dfc-narrative">')
        parts.extend('<p>'+inline(p)+'</p>' for p in e['paragraphs'])
        if e['archives']:
            parts.append('<aside class="dfc-sources" aria-label="Explore the archive"><p class="dfc-eyebrow">Explore the archive</p><ul>'+''.join('<li>'+inline(a)+'</li>' for a in e['archives'])+'</ul></aside>')
        parts.append(f'<a class="dfc-permalink" href="#{e["id"]}" aria-label="Permanent link: {esc(e["title"])}">No. {e["pos"]:02d} <span aria-hidden="true">/ ↗</span></a></div>')
        if e['photo']:
            p=e['photo']
            w,h=dimensions[e['id']]
            parts.append(f'<figure class="dfc-photo"{(' style="--nat:'+str(NATIVE[e["id"]])+'px"') if e["id"] in NATIVE else ''}>{stage}<div class="dfc-photo-frame"><img src="{esc(p["url"])}"{(' srcset="'+esc(sqs(p["url"]))+'" sizes="(max-width:900px) 92vw, 46vw"') if sqs(p["url"]) else ''} alt="{esc(p["alt"])}" width="{w}" height="{h}" decoding="async"><span class="dfc-image-fallback" hidden>Photograph unavailable. View the original source below.</span></div><figcaption>{esc(p["caption"])}<br><span>{inline(p["credit"])}</span>{('<span class="dfc-rights">'+inline(p["rights"])+'</span>') if p.get("rights") else ''}</figcaption></figure>')
        else:
            parts.append(stage)
        parts.append('</article>')
        parts.append(f'<div class="dfc-seam" data-k="{int(e["num"])%3}" aria-hidden="true"></div>')
    parts.append('</section>')
parts.append(f'''</div></div><footer class="dfc-coda"><div class="dfc-coda-sun" aria-hidden="true">{SUN}</div><p class="dfc-eyebrow">{FIRST_YEAR}–{LAST_YEAR} / The story continues</p><h2>Reflect.<br>Remember.<br><em>Continue the Legacy.</em></h2><p>These moments remind us that Du Bois’s story—and that of Great Barrington’s Black community—is not just history. It is a living legacy of courage, faith, and imagination that continues to shape our shared pursuit of freedom and equality.</p><a href="#dfc-top">Return to the beginning <span aria-hidden="true">↑</span></a></footer>''')
parts.append(f'<details id="dfc-index" class="dfc-index"><summary>Browse all {len(events)} events</summary><nav aria-label="All historical events">'+''.join(f'<a href="#{e["id"]}">{esc(e["date"])} — {esc(e["title"])}</a>' for e in events)+'</nav></details>')
parts.append('''<dialog id="dfc-finder" aria-labelledby="dfc-finder-title"><div class="dfc-dialog-top"><p class="dfc-eyebrow">The historical archive</p><button type="button" class="dfc-close" aria-label="Close event finder">Close ×</button></div><h2 id="dfc-finder-title">Find a moment.</h2><p>Search the complete timeline, or jump directly to an event.</p><form class="dfc-search" role="search"><label>Search by name, year or place<input type="search" name="query" placeholder="Try Du Bois, 1963, Great Barrington…" autocomplete="off"></label><label>Category<select name="category"><option value="">All categories</option>__CATOPTS__</select></label><button type="reset">Reset</button></form><p class="dfc-result-count" role="status" aria-live="polite"></p><div class="dfc-results"></div><div class="dfc-empty" hidden><img src="__ASSETS__ui/empty_search.svg" alt="" width="360" height="260"><p>No events found. Try another search or reset the filters.</p></div></dialog>
<style>'''+scope((SRC/'motion.css').read_text(encoding='utf-8'))+'</style><script>'+(SRC/'motion.js').read_text(encoding='utf-8')+'</script></div>')
snippet='\n'.join(parts).replace('__ASSETS__',ASSETS).replace('__CATOPTS__',''.join(f'<option>{esc(c)}</option>' for c in revisions.CATEGORIES))
name='DFC_Timeline_Design2_History_in_Motion'
# Name consistency (client revision): always "W.E.B. Du Bois", never bare "Du Bois" for the person,
# and glued with no-break spaces so the name never splits across lines.
import re as _re
_NB=' '
snippet=_re.sub(r'W\.\s?E\.\s?B\.?\s+Du\s+Bois','W.E.B. Du Bois',snippet)
snippet=_re.sub(r'(?<!B\. )(?<!Graham )(?<!Burghardt )\bDu Bois\b(?! (?:Freedom|Library|River|Homesite|Boyhood|Papers|Centre|Center))','W.E.B. Du Bois',snippet)
snippet=snippet.replace('W.E.B. Du Bois','W.E.B.'+_NB+'Du'+_NB+'Bois')
(ROOT/(name+'.txt')).write_text(snippet,encoding='utf-8')
(ROOT/(name+'.html')).write_text('<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="'+intro+'"><meta name="theme-color" content="#221E1C"><title>Historical Timeline — The Du Bois Freedom Center</title></head><body style="margin:0;font-family:Arial,sans-serif">\n'+snippet+'\n</body></html>\n',encoding='utf-8')
(SRC/'expected-events.json').write_text(json.dumps(events,ensure_ascii=False,indent=2),encoding='utf-8')
import mapdoc
mapdoc.write(ROOT/'DFC_EVENT_ASSET_MAPPING.md', events, SCENES)
print('\n'.join(WARN))
print(f'Built: {len(events)} events, {photo_index} photographs, {sum(len(e['archives']) for e in events)} archive links, {len(snippet)//1024} KB snippet.')
