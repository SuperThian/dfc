"""Interim, in-house SVG props drawn in the library's flat style (navy outline, flat fills).
They are generic objects only (no real person or specific building). Replace with commissioned art later;
file names are the contract (see DFC_EVENT_SPECIFIC_ASSET_REQUIREMENTS.md)."""
from pathlib import Path
OUT = Path(__file__).resolve().parent.parent / 'assets' / 'dfc' / 'extra'
N = '#1b2340'  # navy outline
S = f'stroke="{N}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"'
import re
def _dedupe(m):
    tag = m.group(1); attrs = {}
    for k, v in re.findall(r'([\w:-]+)="([^"]*)"', m.group(2)): attrs[k] = v
    return '<' + tag + ''.join(f' {k}="{v}"' for k, v in attrs.items()) + m.group(3) + '>'
def svg(w, h, body):
    body = re.sub(r'<([a-zA-Z]+)((?:\s+[\w:-]+="[^"]*")*)\s*(/?)>', _dedupe, body)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{body}</svg>'
def dots(x, y, w, h, c='#1b2340', o=.28, step=10):
    return ''.join(f'<circle cx="{x+i}" cy="{y+j}" r="1.8" fill="{c}" opacity="{o}"/>' for i in range(step//2, w, step) for j in range(step//2, h, step))

A = {}
# --- church (generic gable + steeple, no specific building) ---
def church(wall, roof, door, win, style):
    base = f'''<rect x="70" y="288" width="260" height="14" fill="#c2a878" {S}/>'''
    if style == 'tower':   # square bell tower with gable body
        return f'''<rect x="92" y="150" width="216" height="140" fill="{wall}" {S}/>{dots(100,160,200,60)}
<polygon points="80,150 200,76 320,150" fill="{roof}" {S}/>
<rect x="168" y="22" width="64" height="96" fill="{wall}" {S}/><polygon points="160,26 200,-8 240,26" fill="{roof}" {S}/>
<path d="M200 -8 v-20 M190 -20 h20" {S} fill="none"/><path d="M184 62 a16 22 0 0 1 32 0 v26 h-32z" fill="#7cc4e0" {S}/>
<path d="M178 290 v-70 a22 28 0 0 1 44 0 v70z" fill="{door}" {S}/>
<rect x="110" y="172" width="34" height="52" rx="17" fill="{win}" {S}/><rect x="256" y="172" width="34" height="52" rx="17" fill="{win}" {S}/>{base}'''
    if style == 'brick':   # wide brick meeting-house with small cupola and round window
        return f'''<rect x="56" y="140" width="288" height="150" fill="{wall}" {S}/>{dots(62,148,276,70,N,.22,12)}
<path d="M56 290 H344 M56 250 H344 M56 210 H344 M56 170 H344" stroke="{N}" stroke-width="2" opacity=".25"/>
<polygon points="44,140 200,66 356,140" fill="{roof}" {S}/>
<rect x="172" y="30" width="56" height="42" fill="#f3e6c8" {S}/><polygon points="164,32 200,2 236,32" fill="{roof}" {S}/><path d="M200 2 v-24 M190 -14 h20" {S} fill="none"/>
<circle cx="200" cy="110" r="20" fill="{win}" {S}/><path d="M200 90 v40 M180 110 h40" {S} stroke-width="3"/>
<path d="M176 290 v-60 a24 26 0 0 1 48 0 v60z" fill="{door}" {S}/>
<rect x="86" y="190" width="30" height="48" rx="15" fill="{win}" {S}/><rect x="284" y="190" width="30" height="48" rx="15" fill="{win}" {S}/><rect x="126" y="190" width="30" height="48" rx="15" fill="{win}" {S}/><rect x="244" y="190" width="30" height="48" rx="15" fill="{win}" {S}/>{base}'''
    # 'spire': narrow stone chapel with tall pointed spire
    return f'''<rect x="110" y="170" width="180" height="120" fill="{wall}" {S}/>{dots(116,178,168,60,N,.25,11)}
<polygon points="98,170 200,110 302,170" fill="{roof}" {S}/>
<rect x="176" y="70" width="48" height="60" fill="{wall}" {S}/><polygon points="170,72 200,-30 230,72" fill="{roof}" {S}/>
<path d="M200 -30 v-18 M191 -40 h18" {S} fill="none"/><path d="M188 118 a12 16 0 0 1 24 0 v14 h-24z" fill="{win}" {S}/>
<path d="M180 290 v-62 a20 24 0 0 1 40 0 v62z" fill="{door}" {S}/>
<path d="M126 196 l18 -22 18 22 v40 h-36z" fill="{win}" {S} stroke-width="4"/><path d="M238 196 l18 -22 18 22 v40 h-36z" fill="{win}" {S} stroke-width="4"/>{base}'''
A['church'] = (400, 310, church('#f3e6c8', '#b8472f', '#c8402b', '#ffd45e', 'tower'))
A['church_brick'] = (400, 310, church('#c8553a', '#4a3a5c', '#7b4a33', '#ffd45e', 'brick'))
A['church_stone'] = (400, 310, church('#d9d2c0', '#3a5ca8', '#8a3a2c', '#9fd7ea', 'spire'))
A['gravestone_a'] = (160, 200, f'''
<path d="M30 190 V80 a50 50 0 0 1 100 0 V190z" fill="#d9d2c0" {S}/>{dots(36,60,88,120,N,.2)}
<path d="M62 100 h36 M62 122 h36 M70 144 h20" {S} fill="none" opacity=".5"/>
<rect x="14" y="184" width="132" height="14" fill="#a89f88" {S}/>''')
A['gravestone_b'] = (160, 220, f'''
<rect x="38" y="60" width="84" height="130" rx="6" fill="#cfc7b2" {S}/>{dots(44,70,72,110,N,.2)}
<path d="M80 18 v62 M58 40 h44" {S} stroke-width="9" fill="none"/>
<path d="M60 120 h40 M60 142 h40" {S} fill="none" opacity=".5"/>
<rect x="18" y="186" width="124" height="16" fill="#a89f88" {S}/>''')
A['flame'] = (120, 160, f'''
<path d="M60 150 C16 150 8 108 34 78 C36 96 46 100 50 98 C44 60 62 30 70 8 C84 42 112 70 106 108 C104 134 88 150 60 150z" fill="#e8532b" {S}/>
<path d="M60 148 C38 148 36 124 52 106 C56 118 64 116 66 112 C76 124 84 148 60 148z" fill="#ffc83d" {S}/>''')
A['smoke'] = (200, 120, f'''<g fill="#e6e1d6" {S} stroke-width="4"><ellipse cx="60" cy="86" rx="44" ry="26"/><ellipse cx="108" cy="60" rx="52" ry="30"/><ellipse cx="146" cy="32" rx="44" ry="24"/></g>''')
A['document'] = (240, 300, f'''
<path d="M24 20 h192 v250 l-20 14 -20 -14 -20 14 -20 -14 -20 14 -20 -14 -20 14 -20 -14 -12 8z" fill="#fff1cf" {S}/>{dots(34,30,172,230,'#b8472f',.12)}
<path d="M54 66 h132 M54 98 h132 M54 130 h132 M54 162 h96" {S} stroke-width="4" fill="none" opacity=".55"/>
<circle cx="170" cy="222" r="20" fill="#c8402b" {S}/><path d="M160 222 h20 M170 212 v20" stroke="#fff1cf" stroke-width="4"/>''')
A['ledger'] = (300, 240, f'''
<rect x="20" y="30" width="260" height="190" rx="8" fill="#6b4a33" {S}/>
<rect x="34" y="42" width="232" height="168" fill="#fff1cf" {S}/><path d="M150 42 v168" {S} stroke-width="4"/>
<path d="M50 74 h84 M50 100 h84 M50 126 h84 M50 152 h60 M166 74 h84 M166 100 h84 M166 126 h84 M166 152 h60" {S} stroke-width="4" opacity=".5" fill="none"/>
<path d="M50 182 h84 M166 182 h84" {S} stroke-width="6" fill="none"/>''')
A['coins'] = (240, 200, f'''
<g {S}><ellipse cx="70" cy="150" rx="50" ry="16" fill="#f5b02e"/><path d="M20 150 v-22 a50 16 0 0 0 100 0 v22" fill="#f5b02e"/><ellipse cx="70" cy="128" rx="50" ry="16" fill="#ffd45e"/><path d="M20 128 v-22 a50 16 0 0 0 100 0 v22" fill="#f5b02e"/><ellipse cx="70" cy="106" rx="50" ry="16" fill="#ffd45e"/>
<ellipse cx="170" cy="168" rx="46" ry="14" fill="#f5b02e"/><path d="M124 168 v-20 a46 14 0 0 0 92 0 v20" fill="#f5b02e"/><ellipse cx="170" cy="148" rx="46" ry="14" fill="#ffd45e"/></g>''')
A['lantern'] = (120, 220, f'''
<path d="M40 40 a20 22 0 0 1 40 0" {S} fill="none"/><rect x="34" y="38" width="52" height="16" rx="4" fill="#3a3f66" {S}/>
<path d="M40 54 h40 l8 110 h-56z" fill="#ffd45e" {S}/><rect x="30" y="164" width="60" height="18" rx="4" fill="#3a3f66" {S}/>
<path d="M60 70 v84 M46 112 h28" {S} stroke-width="3" opacity=".45" fill="none"/>
<ellipse cx="60" cy="116" rx="11" ry="20" fill="#e8532b" opacity=".85"/>''')
A['book_open'] = (300, 200, f'''
<path d="M150 50 C110 28 60 28 20 40 v130 C60 158 110 158 150 178z" fill="#fff1cf" {S}/>
<path d="M150 50 C190 28 240 28 280 40 v130 C240 158 190 158 150 178z" fill="#fff8e1" {S}/>
<path d="M44 66 q40 -8 84 10 M44 92 q40 -8 84 10 M44 118 q40 -8 84 10 M172 76 q44 -18 84 -10 M172 102 q44 -18 84 -10 M172 128 q44 -18 84 -10" {S} stroke-width="3.5" opacity=".5" fill="none"/>
<path d="M20 170 q130 34 260 0" {S} fill="none"/>''')
A['book_stack'] = (280, 220, f'''
<rect x="26" y="140" width="220" height="48" rx="6" fill="#3a5ca8" {S}/><rect x="48" y="150" width="150" height="8" fill="#ffd45e"/>
<rect x="44" y="92" width="196" height="46" rx="6" fill="#c8402b" {S}/><rect x="66" y="104" width="120" height="8" fill="#ffd45e"/>
<rect x="64" y="46" width="170" height="44" rx="6" fill="#2f8f7a" {S}/><rect x="86" y="58" width="90" height="8" fill="#ffd45e"/>''')
A['book_closed'] = (220, 280, f'''
<rect x="30" y="24" width="160" height="232" rx="8" fill="#7b2d26" {S}/><rect x="30" y="24" width="24" height="232" fill="#5a1f1b" {S}/>
<rect x="72" y="70" width="100" height="56" fill="#f5d98a" {S}/><path d="M84 90 h76 M84 108 h56" {S} stroke-width="4" fill="none"/>
<path d="M80 176 h84" stroke="#f5d98a" stroke-width="5"/>''')
A['quill'] = (140, 240, f'''
<path d="M104 14 C72 36 46 92 40 168 l16 -2 C70 134 92 96 118 60 C122 46 116 28 104 14z" fill="#fff1cf" {S}/>
<path d="M40 168 L24 222" {S} stroke-width="5" fill="none"/><path d="M54 62 q24 -2 40 12" {S} stroke-width="3" fill="none" opacity=".5"/>''')
A['storefront'] = (400, 310, f'''
<rect x="50" y="60" width="300" height="236" fill="#b6503a" {S}/>{dots(56,66,288,64,'#1b2340',.22,12)}
<rect x="40" y="46" width="320" height="26" fill="#6b3a2c" {S}/>
<path d="M54 112 h292 l-14 38 h-264z" fill="#2f8f7a" {S}/><path d="M92 112 l-8 38 M130 112 l-4 38 M168 112 l-2 38 M206 112 v38 M244 112 l2 38 M282 112 l4 38 M320 112 l8 38" stroke="#fff1cf" stroke-width="10" opacity=".9"/>
<rect x="78" y="168" width="130" height="100" fill="#ffd9a0" {S}/><path d="M143 168 v100" {S} stroke-width="3"/>
<rect x="238" y="168" width="84" height="128" fill="#7b4a33" {S}/><circle cx="308" cy="236" r="4" fill="#ffd45e"/>
<rect x="60" y="14" width="0" height="0"/>''')
A['sewing_kit'] = (320, 200, f'''
<path d="M20 170 h280 l-14 -64 h-252z" fill="#c8402b" {S}/>{dots(40,112,240,54,'#fff1cf',.35,12)}
<g {S}><rect x="40" y="70" width="40" height="52" rx="6" fill="#ffd45e"/><rect x="40" y="62" width="40" height="12" fill="#f3e6c8"/><rect x="96" y="82" width="36" height="42" rx="6" fill="#3a5ca8"/><rect x="96" y="74" width="36" height="10" fill="#f3e6c8"/></g>
<path d="M60 70 c30 -40 90 -30 120 -20" {S} stroke-width="3" fill="none"/>
<g {S} fill="#d9d2c0"><path d="M214 40 l50 70 M268 40 l-50 70"/><circle cx="206" cy="30" r="14" fill="none"/><circle cx="276" cy="30" r="14" fill="none"/></g>''')
A['cornerstone'] = (300, 220, f'''
<rect x="30" y="110" width="240" height="92" fill="#c9c2ae" {S}/>{dots(36,116,228,80,N,.22)}
<rect x="60" y="50" width="180" height="62" fill="#ded8c6" {S}/><path d="M80 82 h140" {S} stroke-width="4" opacity=".5"/>
<path d="M30 156 h240 M150 110 v46" {S} stroke-width="3.5"/>''')
A['brick_pile'] = (260, 160, f'''
<g {S} fill="#c8553a"><rect x="20" y="100" width="70" height="34"/><rect x="92" y="100" width="70" height="34"/><rect x="164" y="100" width="70" height="34"/><rect x="56" y="64" width="70" height="34"/><rect x="128" y="64" width="70" height="34"/><rect x="92" y="28" width="70" height="34"/></g>''')
A['globe'] = (240, 280, f'''
<circle cx="120" cy="118" r="88" fill="#4aa3c8" {S}/>
<path d="M60 70 q30 -16 40 6 q-6 24 -26 20 q-24 -4 -14 -26z M118 104 q36 -22 56 8 q-6 34 -28 40 q-20 -4 -14 -30z M96 160 q18 4 16 24 q-16 6 -22 -8z" fill="#7cc46a" {S} stroke-width="4"/>
<ellipse cx="120" cy="118" rx="38" ry="88" fill="none" {S} stroke-width="3" opacity=".4"/>
<path d="M60 220 h120 M120 206 v20" {S} fill="none"/><path d="M40 118 a88 88 0 0 0 160 0" fill="none" opacity="0"/>
<rect x="76" y="226" width="88" height="22" rx="6" fill="#6b4a33" {S}/>''')
A['bus_50s'] = (440, 190, f'''
<path d="M20 170 v-84 q0 -30 30 -30 h290 q40 0 56 34 l14 34 v46z" fill="#2f8f7a" {S}/>
<path d="M20 126 h390" stroke="#f3e6c8" stroke-width="12"/>
<g fill="#bfe8f2" {S} stroke-width="4"><rect x="40" y="72" width="54" height="42" rx="6"/><rect x="108" y="72" width="54" height="42" rx="6"/><rect x="176" y="72" width="54" height="42" rx="6"/><rect x="244" y="72" width="54" height="42" rx="6"/><path d="M314 72 h26 q16 0 26 26 l6 16 h-58z"/></g>
<rect x="408" y="140" width="8" height="26" fill="#ffd45e" {S} stroke-width="3"/>
<path d="M20 170 h398" {S}/>''')
A['bus_wheel'] = (100, 100, f'''<circle cx="50" cy="50" r="42" fill="#1b2340"/><circle cx="50" cy="50" r="22" fill="#e6dfce" {S} stroke-width="4"/><path d="M50 28 v44 M28 50 h44" {S} stroke-width="4"/><circle cx="50" cy="50" r="6" fill="#c8402b"/>''')
A['palm'] = (200, 320, f'''
<path d="M96 300 C92 220 104 150 112 100 l20 2 C128 160 122 230 128 300z" fill="#8a5a3a" {S}/><path d="M104 150 h24 M100 200 h26 M98 250 h28" {S} stroke-width="3" opacity=".5"/>
<g fill="#3fa05a" {S}><path d="M120 100 C80 70 40 80 14 110 C50 96 90 100 120 100z"/><path d="M120 100 C160 70 190 84 198 116 C170 98 150 98 120 100z"/><path d="M118 98 C90 50 60 40 34 50 C70 56 96 72 118 98z"/><path d="M122 98 C140 50 170 36 190 48 C160 56 142 72 122 98z"/><path d="M120 96 C116 60 120 30 128 14 C136 42 130 70 120 96z"/></g>''')
A['flag_ghana'] = (260, 200, f'''
<path d="M20 20 q50 -16 100 0 t100 0 v50 q-50 16 -100 0 t-100 0z" fill="#c8402b" {S}/>
<path d="M20 70 q50 -16 100 0 t100 0 v50 q-50 16 -100 0 t-100 0z" fill="#ffd45e" {S}/>
<path d="M20 120 q50 -16 100 0 t100 0 v50 q-50 16 -100 0 t-100 0z" fill="#2f8f5a" {S}/>
<path d="M120 76 l7 22 h24 l-19 14 7 22 -19 -14 -19 14 7 -22 -19 -14 h24z" fill="#1b2340"/>
<path d="M20 14 V200" {S} stroke-width="7" fill="none"/>''')
A['flag_us'] = (260, 200, f'''
<g {S} stroke-width="4"><path d="M20 20 q50 -14 100 0 t100 0 v138 q-50 14 -100 0 t-100 0z" fill="#fff8e8"/></g>
<g fill="#c8402b"><path d="M20 20 q50 -14 100 0 t100 0 v14 q-50 14 -100 0 t-100 0z"/><path d="M20 48 q50 -14 100 0 t100 0 v14 q-50 14 -100 0 t-100 0z"/><path d="M20 76 q50 -14 100 0 t100 0 v14 q-50 14 -100 0 t-100 0z"/><path d="M20 104 q50 -14 100 0 t100 0 v14 q-50 14 -100 0 t-100 0z"/><path d="M20 132 q50 -14 100 0 t100 0 v14 q-50 14 -100 0 t-100 0z"/></g>
<path d="M20 20 q30 -8 56 -4 v68 q-26 -4 -56 4z" fill="#3a5ca8" {S} stroke-width="4"/>{dots(26,24,46,56,'#fff8e8',.9,12)}
<path d="M20 14 V200" {S} stroke-width="7" fill="none"/>''')
A['letter'] = (280, 200, f'''
<rect x="20" y="30" width="240" height="150" rx="6" fill="#fff1cf" {S}/><path d="M20 36 l120 80 120 -80" {S} fill="none"/>
<circle cx="140" cy="116" r="16" fill="#c8402b" {S}/>''')
A['magazine'] = (240, 300, f'''
<rect x="26" y="20" width="188" height="262" rx="6" fill="#f3e6c8" {S}/><rect x="26" y="20" width="188" height="64" fill="#3a5ca8" {S}/>
<path d="M50 52 h140" stroke="#fff1cf" stroke-width="10"/><rect x="50" y="108" width="140" height="84" fill="#e8b24a" {S}/>{dots(52,110,136,80,N,.25)}
<path d="M50 214 h140 M50 234 h140 M50 254 h90" {S} stroke-width="4" opacity=".5" fill="none"/>''')
A['bouquet'] = (200, 260, f'''
<path d="M100 252 L66 128 M100 252 L134 128 M100 252 V110" stroke="#2f7a46" stroke-width="7" fill="none" stroke-linecap="round"/>
<g {S}><circle cx="64" cy="112" r="24" fill="#f08aa4"/><circle cx="136" cy="112" r="24" fill="#ffd45e"/><circle cx="100" cy="76" r="26" fill="#fff1cf"/></g>
<path d="M76 220 h48 l-6 30 h-36z" fill="#c8402b" {S}/>''')
A['rings'] = (180, 120, f'''<circle cx="62" cy="62" r="40" fill="none" stroke="{N}" stroke-width="16"/><circle cx="62" cy="62" r="40" fill="none" stroke="#ffd45e" stroke-width="7"/><circle cx="118" cy="62" r="40" fill="none" stroke="{N}" stroke-width="16"/><circle cx="118" cy="62" r="40" fill="none" stroke="#ffd45e" stroke-width="7"/>''')
A['rosette'] = (180, 260, f'''
<path d="M60 150 l-20 100 30 -18 20 22 14 -98z M120 150 l20 100 -30 -18 -20 22 -14 -98z" fill="#3a5ca8" {S}/>
<circle cx="90" cy="100" r="62" fill="#c8402b" {S}/><circle cx="90" cy="100" r="40" fill="#ffd45e" {S}/><path d="M90 78 l8 16 18 3 -13 12 3 18 -16 -9 -16 9 3 -18 -13 -12 18 -3z" fill="#c8402b"/>''')
A['bunting'] = (400, 100, f'''<path d="M10 14 Q200 80 390 14" {S} stroke-width="4" fill="none"/>
<g {S} stroke-width="4"><path d="M44 28 l22 52 22 -44z" fill="#c8402b"/><path d="M104 44 l22 52 22 -44z" fill="#ffd45e"/><path d="M164 56 l22 50 22 -44z" fill="#3a5ca8"/><path d="M226 56 l22 50 22 -44z" fill="#2f8f7a"/><path d="M286 46 l22 52 22 -44z" fill="#c8402b"/><path d="M340 30 l20 46 20 -40z" fill="#ffd45e"/></g>''')
A['music'] = (320, 180, f'''
<path d="M20 50 h280 M20 74 h280 M20 98 h280 M20 122 h280 M20 146 h280" stroke="{N}" stroke-width="3" opacity=".55"/>
<g fill="{N}"><ellipse cx="80" cy="130" rx="15" ry="11" transform="rotate(-20 80 130)"/><ellipse cx="150" cy="106" rx="15" ry="11" transform="rotate(-20 150 106)"/><ellipse cx="222" cy="80" rx="15" ry="11" transform="rotate(-20 222 80)"/></g>
<path d="M92 126 V50 M162 102 V28 M234 76 V8 M92 50 h142 v-10" {S} stroke-width="4" fill="none"/>''')
A['note'] = (100, 140, f'''<ellipse cx="34" cy="108" rx="22" ry="16" transform="rotate(-20 34 108)" fill="{N}"/><path d="M52 102 V20 q10 26 36 30" {S} stroke-width="6" fill="none"/>''')
A['clock'] = (220, 240, f'''
<circle cx="110" cy="116" r="88" fill="#fff1cf" {S}/><circle cx="110" cy="116" r="72" fill="none" {S} stroke-width="3" opacity=".5"/>
<path d="M110 116 V60 M110 116 V56" {S} stroke-width="7" fill="none"/><circle cx="110" cy="116" r="7" fill="#c8402b"/>
<path d="M110 36 v10 M110 186 v10 M30 116 h10 M180 116 h10" {S} stroke-width="5"/>
<path d="M60 214 l-14 20 M160 214 l14 20" {S}/>''')
A['archive_box'] = (240, 200, f'''
<path d="M20 70 h200 v120 h-200z" fill="#b8956a" {S}/>{dots(26,76,188,108,N,.2)}
<rect x="12" y="40" width="216" height="36" fill="#cfa877" {S}/><rect x="78" y="100" width="84" height="40" fill="#fff1cf" {S}/><path d="M90 114 h60 M90 128 h40" {S} stroke-width="3.5"/>''')
A['envelope_air'] = (260, 170, f'''
<rect x="16" y="20" width="228" height="130" fill="#fff8e8" {S}/><path d="M16 26 l114 70 114 -70" {S} fill="none"/>
<path d="M16 8 h38 M16 142 h38" stroke="#c8402b" stroke-width="12"/><g stroke="#3a5ca8" stroke-width="12"><path d="M54 8 h38 M54 142 h38"/></g>''')
A['signature'] = (320, 80, f'''<path id="sig" d="M10 52 C40 8 60 8 60 40 S40 70 80 40 S110 10 120 42 S150 60 176 28 S210 24 214 50 S250 58 310 24" fill="none" stroke="{N}" stroke-width="5" stroke-linecap="round"/>''')
A['cellar'] = (320, 150, f'''
<rect x="8" y="10" width="304" height="132" fill="#b08556" {S}/>{dots(14,16,292,120,N,.2)}
<rect x="40" y="26" width="240" height="108" fill="#2a2440" {S}/>
<path d="M90 26 v108 M160 26 v108 M230 26 v108" stroke="#8a5a3a" stroke-width="10"/><path d="M40 134 h240" stroke="#8a5a3a" stroke-width="8"/>
<path d="M120 26 v22" {S} stroke-width="3"/><ellipse cx="120" cy="56" rx="12" ry="10" fill="#ffd45e" {S} stroke-width="3"/>''')
A['pavement'] = (400, 40, f'''<rect x="0" y="0" width="400" height="40" fill="#cdbfa6"/><path d="M0 0 h400" stroke="{N}" stroke-width="5"/><path d="M60 8 v32 M180 8 v32 M300 8 v32" stroke="{N}" stroke-width="3" opacity=".25"/>''')
A['star_blink'] = (60, 60, f'''<path d="M30 4 l7 21 21 5 -21 5 -7 21 -7 -21 -21 -5 21 -5z" fill="#ffd45e" stroke="{N}" stroke-width="3" stroke-linejoin="round"/>''')
A['fence_picket'] = (400, 90, f'''<g fill="#fff8e8" {S} stroke-width="4">''' + ''.join(f'<path d="M{18+i*36} 20 l12 -10 12 10 v66 h-24z"/>' for i in range(10)) + f'''</g><path d="M6 44 h388 M6 70 h388" {S} stroke-width="4"/>''')

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for k, (w, h, b) in A.items(): (OUT / f'{k}.svg').write_text(svg(w, h, b), encoding='utf-8')
    return {k: (w, h) for k, (w, h, b) in A.items()}
if __name__ == '__main__':
    print(len(main()), 'extra svgs ->', OUT)
