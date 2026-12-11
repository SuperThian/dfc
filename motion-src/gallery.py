from pathlib import Path
from html import escape
root=Path(__file__).resolve().parent.parent
shots=root/'screenshots'
cards=[]
for device in ['desktop','mobile']:
    for view in ['hero','photo','photo-complete','typography','chapter','feature','archive']:
        filename=f'{device}-{view}.png'
        if (shots/filename).exists():
            label=escape(f'{device.title()} — {view.replace("-"," ")}')
            cards.append(f'<figure><a href="{filename}"><img src="{filename}" alt="{label}" loading="lazy"></a><figcaption>{label}</figcaption></figure>')
(shots/'index.html').write_text('''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DFC — Screenshot gallery</title><style>body{margin:0;padding:clamp(20px,5vw,70px);background:#fff9ea;color:#221e1c;font:16px/1.6 Arial,sans-serif}h1{font:48px Georgia,serif}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:30px}figure{margin:0}img{display:block;width:100%;height:340px;object-fit:contain;object-position:top;background:#ede5d6}a{color:inherit}a:focus-visible{outline:3px solid #b03f26}figcaption{padding:10px 0}p{max-width:70ch}</style><h1>History in Motion</h1><p>Local Chrome screenshots. Desktop: 1440 × 900. Mobile: 390 × 844. Complete event images extend beyond the viewport. Select an image to inspect at full resolution.</p><p><a href="../DFC_Timeline_Design2_History_in_Motion.html">Open interactive preview →</a></p><main>'''+''.join(cards)+'</main></html>',encoding='utf-8')
print(f'Gallery: {len(cards)} screenshots')
