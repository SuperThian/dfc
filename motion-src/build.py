"""Build both self-contained deliverables from the unchanged implementation brief."""
from pathlib import Path
import re, html, json, hashlib

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'motion-src'
brief = (ROOT / 'DFC_History_in_Motion_Implementation_Brief.md').read_text(encoding='utf-8')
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
chapters=[('Roots & Foundations','1829–1896',0,9,'#FBF5E7'),('Ideas & Institutions','1900–1939',9,18,'#F4E6CD'),('Community & Change','1945–1957',18,28,'#E8ECE4'),('A Living Legacy','1963–1994',28,36,'#353831')]
colors={'Church History':'#EC6E56','Du Bois':'#FFA62B','Community':'#4A90A4','Civil Rights':'#7B68C8'}
dimensions={'event-01':(667,921),'event-07':(2500,1667),'event-09':(588,802),'event-14':(1131,1613),'event-30':(588,458)}
logo='https://images.squarespace-cdn.com/content/v1/627ed852513c57015d1be779/11d758e8-49eb-42ba-97f0-4307665b8dfb/CROPPED+Logo_Color.png?format=1500w'
hero=events[6]['photo']
intro='A visual record of key moments in the history of W. E. B. Du Bois, the Clinton A.M.E. Zion Church, and the Black community of Great Barrington.'
nav=''.join(f'<a href="#dfc-chapter-{i+1}" data-chapter-link="{i+1}"><span>0{i+1}</span> {esc(c[0])}</a>' for i,c in enumerate(chapters))
parts=[f'''<div id="dfc-history-motion" lang="en">
<a class="dfc-skip" href="#event-01">Skip to historical events</a>
<header class="dfc-hero" id="dfc-top">
 <div class="dfc-hero-image"><img src="{esc(hero['url'])}" alt="" width="2500" height="1667" fetchpriority="high"></div>
 <div class="dfc-hero-top"><img class="dfc-logo" src="{esc(logo)}" width="1500" height="938" alt="The Du Bois Freedom Center"><span class="dfc-eyebrow">Great Barrington, Massachusetts</span></div>
 <div class="dfc-hero-copy"><p class="dfc-eyebrow">An ongoing story of freedom <span aria-hidden="true">/</span> 1829–1994</p>
 <h1><span>Historical</span><span><em>Chronology</em><span class="dfc-title-dot" aria-hidden="true">.</span></span></h1>
 <div class="dfc-hero-bottom"><p>{intro}</p><a class="dfc-begin" href="#event-01">Begin the journey <span aria-hidden="true">↓</span></a></div></div>
 <p class="dfc-hero-credit">Clinton A.M.E. Zion Church interior, 2015 · Later documentation.<br><a href="{esc(hero['source'])}">The Du Bois Freedom Center · Image source ↗</a></p>
</header>
<div class="dfc-journey" id="dfc-journey">
 <nav class="dfc-nav" aria-label="Historical journey"><div class="dfc-nav-inner"><span class="dfc-active-year" aria-label="Active year">1829</span><div class="dfc-chapter-links">{nav}</div><button type="button" class="dfc-explore dfc-js" aria-haspopup="dialog" aria-controls="dfc-finder" aria-expanded="false">Explore <span aria-hidden="true">↗</span></button><a class="dfc-nojs" href="#dfc-index">Event index ↓</a></div><div class="dfc-progress" role="progressbar" aria-label="Journey progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div></nav>
 <div class="dfc-reading-tools dfc-js"><span>36 moments. One continuing legacy.</span><div><button type="button" class="dfc-view" aria-pressed="false">Archive view</button><button type="button" class="dfc-motion" aria-pressed="false">Reduce motion</button></div></div>
 <div class="dfc-story" role="region" aria-label="Historical chronology">''']
photo_index=0
for i,(title,years,start,end,color) in enumerate(chapters):
    parts.append(f'<section class="dfc-chapter dfc-chapter-{i+1}" id="dfc-chapter-{i+1}" data-chapter="{i+1}" data-ground="{color}" aria-labelledby="dfc-chapter-title-{i+1}"><header class="dfc-chapter-heading"><p class="dfc-eyebrow">Chapter 0{i+1} <span> / {years}</span></p><h2 id="dfc-chapter-title-{i+1}">{esc(title)}</h2><span class="dfc-chapter-number" aria-hidden="true"></span></header>')
    for e in events[start:end]:
        cls='dfc-event'
        if e['photo']:
            cls+=' dfc-with-photo'
            if photo_index%2: cls+=' dfc-photo-left'
            photo_index+=1
        if e['id']=='event-30': cls+=' dfc-feature'
        parts.append(f'<article id="{e["id"]}" class="{cls}" data-year="{e["year"]}" data-category="{esc(e["category"])}" tabindex="-1" aria-labelledby="{e["id"]}-title" style="--category:{colors[e["category"]]}"><div class="dfc-event-head"><span class="dfc-year">{e["year"]}</span><div class="dfc-meta"><span class="dfc-category">{esc(e["category"])}</span><span>{esc(e["date"])}</span></div><h3 id="{e["id"]}-title">{esc(e["title"])}</h3></div><div class="dfc-narrative">')
        parts.extend('<p>'+inline(p)+'</p>' for p in e['paragraphs'])
        if e['archives']:
            parts.append('<aside class="dfc-sources" aria-label="Explore the archive"><p class="dfc-eyebrow">Explore the archive ↗</p><ul>'+''.join('<li>'+inline(a)+'</li>' for a in e['archives'])+'</ul></aside>')
        parts.append(f'<a class="dfc-permalink" href="#{e["id"]}" aria-label="Permanent link: {esc(e["title"])}">No. {e["num"]} <span aria-hidden="true">/ ↗</span></a></div>')
        if e['photo']:
            p=e['photo']
            w,h=dimensions[e['id']]
            parts.append(f'<figure class="dfc-photo"><div class="dfc-photo-frame"><img src="{esc(p["url"])}" alt="{esc(p["alt"])}" width="{w}" height="{h}" loading="lazy" decoding="async"><span class="dfc-image-fallback" hidden>Photograph unavailable. View the original source below.</span></div><figcaption>{esc(p["caption"])}<br><span>{inline(p["credit"])}</span></figcaption></figure>')
        parts.append('</article>')
    parts.append('</section>')
parts.append('''</div></div><footer class="dfc-coda"><p class="dfc-eyebrow">1829–1994 / The story continues</p><h2>Reflect.<br>Remember.<br><em>Continue the Legacy.</em></h2><p>These moments remind us that Du Bois’s story—and that of Great Barrington’s Black community—is not just history. It is a living legacy of courage, faith, and imagination that continues to shape our shared pursuit of freedom and equality.</p><a href="#dfc-top">Return to the beginning ↑</a><span class="dfc-coda-mark" aria-hidden="true"></span></footer>''')
parts.append('<details id="dfc-index" class="dfc-index"><summary>Browse all 36 events</summary><nav aria-label="All historical events">'+''.join(f'<a href="#{e["id"]}">{esc(e["date"])} — {esc(e["title"])}</a>' for e in events)+'</nav></details>')
parts.append('''<dialog id="dfc-finder" aria-labelledby="dfc-finder-title"><div class="dfc-dialog-top"><p class="dfc-eyebrow">The historical archive</p><button type="button" class="dfc-close" aria-label="Close event finder">Close ×</button></div><h2 id="dfc-finder-title">Find a moment.</h2><p>Search the complete chronology, or jump directly to an event.</p><form class="dfc-search" role="search"><label>Search by name, year or place<input type="search" name="query" placeholder="Try Du Bois, 1963, Great Barrington…" autocomplete="off"></label><label>Category<select name="category"><option value="">All categories</option><option>Church History</option><option>Du Bois</option><option>Community</option><option>Civil Rights</option></select></label><button type="reset">Reset</button></form><p class="dfc-result-count" role="status" aria-live="polite"></p><div class="dfc-results"></div><p class="dfc-empty" hidden>No events found. Try another search or reset the filters.</p></dialog>
<style>'''+(SRC/'motion.css').read_text(encoding='utf-8')+'</style><script>'+(SRC/'motion.js').read_text(encoding='utf-8')+'</script></div>')
snippet='\n'.join(parts)
name='DFC_Timeline_Design2_History_in_Motion'
(ROOT/(name+'.txt')).write_text(snippet,encoding='utf-8')
(ROOT/(name+'.html')).write_text('<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="'+intro+'"><meta name="theme-color" content="#221E1C"><title>Historical Chronology — The Du Bois Freedom Center</title></head><body style="margin:0;font-family:Arial,sans-serif">\n'+snippet+'\n</body></html>\n',encoding='utf-8')
(SRC/'expected-events.json').write_text(json.dumps(events,ensure_ascii=False,indent=2),encoding='utf-8')
print(f'Built: {len(events)} events, {photo_index} photographs, 28 archive links.')
