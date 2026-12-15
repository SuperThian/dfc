"""Event-to-scene composition for the 36 chronology events.
Coordinates: x = left %, y = bottom % of the stage, w = width % of the stage. z: 1 back .. 4 front.
Assets: '<dir>/<name>' under assets/dfc (library SVGs) or 'extra/<name>' (interim in-house SVGs).
Narrative content is never touched; scenes are decoration only (aria-hidden)."""
AR = {'side-r': 1.25, 'side-l': 1.25, 'collage': 1.2, 'object': 1.1, 'strip': 3.0, 'pano': 3.3, 'scenic': 3.0, 'halo': None, 'plate': 1.3333}

def I(a, x, y, w, z=2, fx='', rot=0, flip=False, op=1, s=1): return dict(a=a, x=x, y=y, w=w, z=z, fx=fx, rot=rot, flip=flip, op=op, s=s)
def G(x, y, w, ar, kids, z=3, fx=''): return dict(group=True, x=x, y=y, w=w, ar=ar, z=z, fx=fx, kids=kids)

CLOUD = lambda x, y, w, n=1, s=1: I(f'motion/cloud_{n}', x, y, w, 1, 'drift', s=s)
STAR = lambda x, y, w=4: I('motion/star', x, y, w, 1, 'blink')

S = {}
def scene(n, layout, sky, ground, items, mood='', hills=None, tint='', shift='', gh=12, primary='', support='', missing='', ar=None):
    S[n] = dict(ar=ar, layout=layout, sky=sky, ground=ground, items=items, mood=mood, hills=hills, tint=tint, shift=shift, gh=gh, primary=primary, support=support, missing=missing)

# ---------------- CHAPTER 1 ----------------
scene(1, 'halo', 'none', 'none', [
    I('extra/document', 66, 92, 20, 1, 'bob', rot=7), I('props/gavel', 84, 2, 26, 3, 'fade', rot=6),
    I('berkshire/tree_winter', -13, 2, 22, 2, 'fade')], mood='calm',
    primary='Photo (original) + gavel + freedom-suit document', support='winter tree',
    missing='Stockbridge/Sheffield landscape; midwife/nurse bag; the Ashley House exterior only with a reference')
scene(2, 'plate', 'none', 'none', [I('master/e1849', 0, 0, 100, 2, 'rise')], mood='calm', gh=0,
    primary='Master plate: Berkshire burying ground (illustrative, no portraits)', support='none; calm tone, fade-only',
    missing='Nothing blocking. Replace with a reference-based burying-ground scene if the Center supplies one')

scene(3, 'collage', 'day', 'grass', [
    CLOUD(6, 70, 24, 1, .6), I('motion/sun_disc', 74, 66, 12, 1, 'arc'), I('berkshire/tree_summer', 70, 14, 26, 2, 'sway'),
    I('extra/fence_picket', 30, 10, 66, 2, 'fade'), I('extra/document', 5, 24, 30, 3, 'fall', rot=-5), I('extra/coins', 38, 10, 24, 4, 'pop'), I('berkshire/shrub', 60, 10, 14, 3, 'sway')],
    hills='ideas', gh=14,
    primary='Deed/receipt document + coins (interim)', support='Empty lot fence, tree, shrub',
    missing='Elm Street lot with “for sale” sign and period town street (#E03)')
scene(4, 'side-r', 'dusk', 'dirt', [
    I('motion/sun_disc', 70, 38, 16, 1, 'arc'), STAR(10, 82), STAR(30, 70, 3), I('berkshire/tree_winter', 78, 12, 22, 2, 'sway'),
    I('extra/church', 10, 14, 44, 2, 'rise'), I('characters/generic_clergy', 62, 6, 12, 4, 'pop'),
    I('extra/lantern', 8, 6, 9, 4, 'glow'), I('props/podium', 78, 6, 14, 4, 'pop')], shift='night', gh=12,
    primary='Church (generic, interim) + clergy figure + lantern', support='Pulpit, winter tree, dusk-to-night sky',
    missing='Pastor arriving by road/carriage with congregation greeting; parsonage door scene (#E04)')
scene(5, 'strip', 'paper', 'wood', [
    I('characters/adult_woman_standing', 6, 8, 9, 3, 'pop'), I('characters/adult_woman_walking', 17, 8, 9, 3, 'pop'),
    I('extra/sewing_kit', 31, 8, 30, 4, 'bob'), I('extra/book_open', 64, 10, 17, 3, 'bob'), I('extra/quill', 82, 10, 5, 4, 'wipe'), I('archive/masking_tape', 62, 62, 14, 4, 'fade', rot=-6)],
    gh=12, primary='Sewing kit + women of the society', support='Minute book, quill (secretary role)',
    missing='Sewing-circle room scene with quilting frame and long table (#E05); a teenage secretary vignette needs reference')
scene(6, 'plate', 'none', 'none', [I('master/e1886', 0, 0, 100, 2, 'rise')], gh=0,
    primary='Master plate: church cornerstone ceremony (illustrative)', support='none',
    missing='Specific congregation/building details only with archival reference')

scene(7, 'halo', 'none', 'none', [
    I('props/newspaper', 78, 88, 22, 1, 'bob', rot=8), I('berkshire/tree_winter', -13, 2, 22, 2, 'fade'), I('extra/brick_pile', 86, 0, 18, 3, 'pop')],
    primary='Photo (original) + Berkshire Courier newspaper', support='Winter tree, brick pile',
    missing='Church under finishing carpentry, scaffold (#E07)')
# ---------------- CHAPTER 2 ----------------
scene(8, 'side-l', 'dusk', 'pavement', [
    STAR(12, 80, 3), I('motion/moon', 78, 62, 10, 1, 'arc'), I('extra/storefront', 22, 14, 50, 2, 'rise'),
    I('extra/smoke', 48, 52, 32, 3, 'smoke'), I('extra/flame', 56, 14, 11, 3, 'flame'), I('props/shopping_basket', 4, 10, 15, 4, 'fade'), I('extra/lantern', 82, 12, 8, 4, 'fade')],
    mood='calm', hills=None, shift='', gh=12,
    primary='Storefront restaurant (generic, interim) + flame/smoke', support='Basket, lantern',
    missing='Catering restaurant interior/exterior with tables and awning, aftermath scene (#E08)')
scene(9, 'halo', 'none', 'none', [
    I('extra/music', -10, 86, 44, 1, 'bob', rot=-5), I('extra/note', 84, 76, 8, 1, 'note'), I('extra/note', 92, 56, 6, 1, 'note'), I('extra/note', 88, 40, 5, 1, 'note'),
    I('extra/book_stack', 82, 0, 26, 3, 'pop'), I('extra/quill', -6, 2, 9, 4, 'wipe'), I('props/microphone', 94, 24, 7, 4, 'fade')],
    primary='Photo (original) + score + books', support='Notes, quill, microphone',
    missing='Opera stage / composer’s desk scene (Tom-Tom 1932) and Oberlin/Sorbonne vignette (#E09)')
scene(10, 'strip', 'paper', 'wood', [
    I('extra/ledger', 6, 8, 25, 3, 'fall'), I('extra/coins', 36, 8, 18, 4, 'pop'), I('extra/document', 62, 10, 12, 3, 'fall', rot=6), I('extra/envelope_air', 78, 12, 14, 4, 'fade')],
    gh=12, primary='Mortgage ledger + coins (interim)', support='Document with seal',
    missing='Savings-bank counter and mortgage certificate with “paid” stamp (#E10)')
scene(11, 'side-r', 'night', 'pavement', [
    STAR(10, 84), STAR(28, 74, 3), STAR(52, 88, 3), I('motion/moon', 72, 62, 13, 1, 'arc'),
    I('extra/storefront', 4, 14, 36, 2, 'fade'), I('buildings/meeting_hall', 44, 14, 38, 2, 'fade'),
    I('props/newspaper', 30, 44, 22, 3, 'bob', rot=-6), I('extra/document', 60, 6, 14, 4, 'fade', rot=4), I('extra/lantern', 84, 8, 8, 4, 'glow')],
    mood='calm', tint='night', gh=12, primary='Quiet night street (storefront + hall) with newspaper', support='Manuscript page + lantern (“A Litany at Atlanta”)',
    missing='Respectful 1906 Atlanta streetscape at dusk, a litany manuscript page; no depiction of violence (#E11)')
scene(12, 'object', 'none', 'none', [
    I('extra/document', 6, 24, 26, 2, 'fall', rot=-8), I('extra/book_closed', 30, 6, 28, 3, 'rise'), I('extra/quill', 62, 14, 12, 4, 'wipe'),
    I('extra/lantern', 74, 6, 12, 3, 'glow')], primary='Closed biography book + manuscript', support='Quill, lantern',
    missing='Period book cover mock-up for John Brown and 1859 anniversary motif (#E12)')
scene(13, 'side-l', 'paper', 'wood', [
    I('props/podium', 34, 8, 26, 3, 'pop'), I('extra/document', 38, 42, 12, 4, 'fall', rot=-4), I('props/bookshelf', 4, 8, 18, 2, 'rise'),
    I('characters/adult_man_standing', 64, 8, 11, 3, 'pop'), I('characters/adult_woman_walking', 74, 8, 11, 3, 'pop'), I('characters/adult_man_walking', 84, 8, 11, 3, 'pop'),
    I('archive/paper_clip', 8, 60, 6, 4, 'fade')], gh=11, primary='Lectern + paper', support='Audience figures, book stack',
    missing='Conference hall with seated audience and AHA banner-less stage; no portrait of the speaker (#E13)')
scene(14, 'halo', 'none', 'none', [
    I('extra/magazine', -12, 70, 22, 1, 'bob', rot=-7), I('props/study_desk', 84, 0, 24, 3, 'pop'), I('extra/quill', 92, 34, 6, 4, 'wipe')],
    primary='Photo (original) + magazine', support='Editor’s desk, quill', missing='Editorial office with proofs and typewriter (#E14)')
scene(15, 'pano', 'paper', 'wood', [
    I('props/bookshelf', 1, 10, 9, 1, 'fade'), I('extra/magazine', 12, 10, 8, 3, 'pop'), I('extra/magazine', 17, 11, 8, 3, 'pop', rot=4),
    I('props/printing_press', 30, 9, 26, 3, 'press'),
    I('props/newspaper', 58, 30, 8, 4, 'eject', s=0), I('props/pamphlet', 58, 30, 8, 4, 'eject', s=1), I('props/newspaper', 58, 30, 8, 4, 'eject', s=2),
    I('props/pamphlet', 72, 10, 8, 3, 'pop'), I('props/newspaper', 80, 9, 9, 3, 'pop', rot=-4), I('extra/book_stack', 90, 9, 9, 4, 'pop')],
    gh=12, primary='Printing press + ejecting pages', support='Magazines, pamphlets, newspapers',
    missing='Print shop interior with compositors and type cases (#E15). The master "1910 print room" plate was NOT used: it draws a seated editor and portrait prints (invented likeness of a real person)')

scene(16, 'pano', 'day', 'grass', [
    CLOUD(6, 66, 12, 2, .5), CLOUD(62, 74, 12, 3, .8), I('motion/sun_disc', 86, 64, 6, 1, 'arc'),
    I('berkshire/tree_summer', 2, 12, 8, 2, 'sway'), I('extra/church_brick', 12, 12, 17, 3, 'rise'), I('buildings/school', 36, 12, 17, 3, 'rise'),
    I('buildings/house', 60, 12, 17, 3, 'rise'), I('extra/document', 82, 24, 8, 4, 'fall'), I('berkshire/shrub', 55, 10, 6, 4, 'sway'), I('characters/family_group', 52, 6, 9, 4, 'pop')],
    hills='ideas', gh=14, primary='Church + Dewey School + parsonage group', support='Deed document, family',
    missing='Period street map with the former Dewey School and new sanctuary site (#E16)')
scene(17, 'strip', 'paper', 'wood', [
    I('props/study_desk', 34, 8, 26, 2, 'rise'), I('extra/letter', 8, 30, 20, 3, 'fall', rot=-8), I('extra/quill', 52, 22, 6, 4, 'wipe'), I('extra/magazine', 70, 10, 10, 3, 'pop')],
    gh=12, primary='Desk + resignation letter', support='Quill, magazine', missing='—')
scene(18, 'object', 'none', 'snow', [
    I('buildings/house', 24, 14, 44, 2, 'rise'), I('berkshire/tree_winter', 70, 16, 24, 2, 'sway'), I('extra/ledger', 4, 6, 28, 4, 'pop'), I('extra/coins', 66, 6, 22, 4, 'pop')],
    gh=12, primary='Parsonage house (generic) + accounts ledger', support='Coins, winter tree',
    missing='Parsonage with porch/steps and final cost receipt (#E18)')
scene(19, 'collage', 'dusk', 'wood', [
    I('buildings/meeting_hall', 56, 18, 38, 1, 'fade'), I('scenes/community_meeting', 4, 10, 64, 3, 'pop'), I('props/pamphlet', 74, 8, 16, 4, 'fall', rot=6)],
    gh=12, primary='Community meeting scene', support='Hall, pamphlet',
    missing='Postwar meeting room with seated residents discussing, handout table (#E19)')
scene(20, 'plate', 'none', 'none', [I('master/e1947', 0, 0, 100, 2, 'rise')], gh=0,
    primary='Master plate: church basement renovation (illustrative)', support='none',
    missing='True cross-section only with reference')

scene(21, 'object', 'none', 'none', [
    I('extra/document', 4, 18, 28, 2, 'fall', rot=-6), I('extra/globe', 30, 6, 34, 3, 'bob'), I('props/microphone', 70, 8, 11, 4, 'pop'), I('extra/envelope_air', 66, 56, 22, 2, 'drift')],
    primary='Globe + petition document (interim)', support='Microphone, airmail envelope',
    missing='Petition bundle and a general international assembly hall (no specific emblem) (#E21)')
scene(22, 'strip', 'paper', 'none', [
    I('extra/globe', 58, 6, 15, 3, 'bob'), I('extra/envelope_air', 14, 24, 22, 3, 'fall', rot=-6), I('motion/bird', 40, 66, 7, 1, 'drift'), I('motion/bird', 48, 50, 5, 1, 'drift', s=1), I('extra/palm', 78, 8, 8, 2, 'sway')],
    gh=12, primary='Airmail letter + world globe', support='Birds, palm (Pan-African horizon)',
    missing='Map of Africa and the diaspora with route lines (#E22)')
scene(23, 'side-r', 'day', 'wood', [
    I('extra/bunting', 2, 72, 96, 1, 'sway'), I('characters/adult_woman_standing', 10, 8, 15, 3, 'pop'), I('characters/adult_woman_walking', 26, 8, 15, 3, 'pop'),
    I('characters/child_girl', 42, 8, 11, 3, 'pop'), I('props/park_bench', 56, 8, 30, 3, 'fade'), I('extra/bouquet', 66, 24, 11, 4, 'bob'), I('props/shopping_basket', 84, 8, 13, 4, 'pop')],
    gh=12, primary='Women’s club gathering', support='Bunting, bench, bouquet',
    missing='Club-room tea/fellowship scene with banner and seated members (#E23)')
scene(24, 'collage', 'paper', 'none', [
    I('archive/photo_frame', 8, 16, 38, 2, 'rise', rot=-3), I('props/newspaper', 38, 12, 34, 3, 'fall', rot=5), I('extra/bouquet', 72, 4, 18, 4, 'bob'),
    I('extra/rings', 52, 4, 15, 4, 'pop'), I('archive/paper_clip', 14, 62, 7, 4, 'fade'), I('archive/masking_tape', 54, 66, 18, 4, 'fade', rot=8)],
    primary='Newspaper + empty photo frame + wedding rings/bouquet', support='Paper clip, tape',
    missing='1940s wedding party (no real portraits), church steps, vintage press camera (#E24)')
# ---------------- CHAPTER 3 ----------------
scene(25, 'side-l', 'dusk', 'dirt', [
    I('motion/sun_disc', 74, 20, 14, 1, 'arc'), I('extra/church', 10, 16, 52, 2, 'rise'), I('extra/smoke', 34, 54, 24, 3, 'smoke'), I('extra/flame', 46, 12, 9, 3, 'flame-out'),
    I('extra/brick_pile', 66, 8, 20, 3, 'pop'), I('props/work_tools', 82, 10, 14, 4, 'pop')], mood='calm', shift='dawn', gh=12,
    primary='Church with fading flame → rebuilding tools (scroll-driven)', support='Smoke, bricks, rising sun',
    missing='Church kitchen/basement interior damaged then repaired, volunteers rebuilding (#E25)')
scene(26, 'side-r', 'night', 'snow', [
    STAR(8, 84), STAR(24, 74, 3), STAR(46, 88, 3), STAR(88, 80, 3), I('motion/moon', 76, 64, 10, 1, 'arc'),
    I('extra/church_brick', 4, 14, 40, 2, 'fade'), I('buildings/house', 52, 14, 34, 2, 'fade'), I('extra/clock', 40, 50, 16, 4, 'bob'),
    I('extra/smoke', 70, 52, 22, 3, 'smoke'), I('berkshire/tree_winter', 86, 14, 13, 2, 'sway')],
    mood='calm', tint='night', gh=12, primary='Watch Night clock at midnight + church and parsonage', support='Stars, smoke, snow',
    missing='Watch Night service interior with candles and congregation (#E26)')
scene(27, 'plate', 'none', 'none', [I('master/e1955', 0, 0, 100, 2, 'pop')], gh=0,
    primary='Master plate: bus stop solidarity walkers (illustrative, no real persons)', support='none',
    missing='Nothing blocking; no real persons depicted')

scene(28, 'object', 'none', 'wood', [
    I('extra/flag_us', 4, 30, 22, 2, 'sway'), I('props/study_desk', 26, 6, 46, 2, 'rise'), I('extra/document', 36, 34, 22, 3, 'fall'),
    I('extra/signature', 36, 31, 18, 4, 'wipe'), I('extra/quill', 62, 32, 7, 4, 'fade'), I('props/ballot_box', 76, 8, 20, 3, 'pop')],
    gh=12, primary='Signing desk + act document + signature wipe', support='US flag, ballot box (voting rights)',
    missing='Bill-signing ceremony with pens, desk and flags (no portraits) (#E28)')
scene(29, 'side-r', 'dusk', 'grass', [
    I('motion/sun_disc', 56, 24, 20, 1, 'arc'), STAR(10, 84), I('extra/palm', 6, 12, 18, 2, 'sway'), I('extra/palm', 24, 12, 14, 2, 'sway', flip=True),
    I('extra/book_stack', 52, 8, 30, 3, 'fade'), I('extra/quill', 84, 10, 8, 4, 'fade'), I('motion/moon', 78, 66, 9, 1, 'arc')],
    mood='calm', shift='night', hills=None, gh=12, primary='Palms + Encyclopedia books at dusk', support='Moon, quill',
    missing='Accra skyline/residence study with Encyclopedia Africana files (#E29) — only with verified references')
scene(30, 'scenic', 'day', 'pavement', [
    CLOUD(6, 70, 10, 1, .6), CLOUD(50, 78, 10, 3, .9), I('motion/bird', 28, 70, 4, 1, 'drift'), I('motion/sun_disc', 88, 66, 5, 1, 'arc'),
    G(0, 8, 100, 6.6, [
        I('characters/adult_man_walking', 2, 0, 8, 3, 'pop'), I('characters/adult_woman_walking', 11, 0, 8, 3, 'pop'), I('characters/family_group', 20, 0, 15, 3, 'pop'),
        I('characters/adult_man_standing', 37, 0, 8, 3, 'pop'), I('characters/child_boy', 46, 0, 6, 3, 'pop'), I('characters/adult_woman_standing', 53, 0, 8, 3, 'pop'),
        I('characters/child_girl', 62, 0, 6, 3, 'pop'), I('characters/generic_clergy', 69, 0, 8, 3, 'pop'), I('characters/adult_man_walking', 78, 0, 8, 3, 'pop', flip=True), I('characters/adult_woman_walking', 87, 0, 8, 3, 'pop')], 3, 'march'),
    I('props/microphone', 40, 6, 3, 4, 'fade')], hills='community', gh=12, ar=4.4,
    primary='Marching crowd (generic figures, staged arrival)', support='Hills, clouds',
    missing='Large-crowd landscape with reflecting pool and banners; handmade signs (#E30)')
scene(31, 'side-l', 'dusk', 'grass', [
    I('motion/sun_disc', 50, 22, 22, 1, 'arc'), I('extra/palm', 2, 12, 16, 2, 'sway'), I('extra/palm', 84, 12, 14, 2, 'sway', flip=True),
    I('extra/flag_ghana', 20, 42, 20, 2, 'sway'), I('props/podium', 40, 8, 17, 3, 'fade'), I('props/microphone', 56, 8, 6, 4, 'fade'),
    I('characters/adult_man_standing', 62, 8, 8, 3, 'fade'), I('characters/adult_woman_standing', 70, 8, 8, 3, 'fade'), I('characters/generic_clergy', 78, 8, 8, 3, 'fade')],
    mood='calm', hills=None, gh=12, primary='Ghana flag, podium and mourners at dusk', support='Palms, microphone',
    missing='State funeral procession/square with flags and wreaths (#E31) — only with verified references')
scene(32, 'side-l', 'day', 'grass', [
    CLOUD(4, 70, 22, 2, .5), I('berkshire/tree_summer', 2, 14, 30, 2, 'sway'), I('buildings/historical_marker', 40, 10, 20, 3, 'rise'),
    I('berkshire/tree_autumn', 72, 14, 26, 2, 'sway'), I('props/podium', 22, 8, 14, 4, 'pop'), I('berkshire/stone_wall', 0, 6, 36, 4, 'fade'),
    I('characters/adult_woman_standing', 62, 8, 9, 3, 'pop'), I('characters/child_boy', 70, 8, 7, 3, 'pop'), I('extra/bunting', 0, 78, 60, 1, 'sway')],
    hills='roots', gh=12, primary='Historical marker + trees on the open homesite', support='Podium, onlookers, bunting',
    missing='Dedication ceremony crowd on the homesite lawn (#E32) — homesite landscape from reference')
scene(33, 'collage', 'paper', 'wood', [
    I('props/bookshelf', 2, 10, 26, 1, 'rise'), I('extra/archive_box', 30, 8, 26, 3, 'pop'), I('archive/archive_folder', 58, 8, 26, 3, 'pop'),
    I('archive/aged_paper', 52, 44, 24, 2, 'fall', rot=6), I('archive/archive_stamp', 74, 56, 18, 4, 'stamp'), I('archive/paper_clip', 30, 52, 6, 4, 'fade')],
    primary='Archive boxes + folder + stamp', support='Bookshelf, aged paper',
    missing='Special-collections reading room with microfilm reader and white gloves (#E33)')
scene(34, 'plate', 'none', 'none', [I('master/e1980', 0, 0, 100, 2, 'rise'), I('motion/bird', 70, 84, 7, 1, 'drift')], gh=0,
    primary='Master plate: river garden dedication (illustrative)', support='bird',
    missing='Specific garden layout only with reference')

scene(35, 'strip', 'paper', 'snow', [
    I('characters/adult_woman_standing', 12, 8, 9, 3, 'pop'), I('extra/rosette', 30, 12, 12, 4, 'bob'), I('extra/bouquet', 46, 8, 10, 4, 'bob'),
    I('berkshire/tree_winter', 74, 12, 11, 2, 'sway'), I('extra/lantern', 62, 10, 6, 3, 'glow')],
    gh=12, primary='Honour rosette + bouquet', support='Winter tree, lantern',
    missing='December church celebration with banner “Edna Wilks Day” and calendar motif (#E35)')
scene(36, 'side-r', 'day', 'grass', [
    CLOUD(4, 74, 20, 1, .6), I('motion/sun_disc', 78, 70, 12, 1, 'arc'), I('motion/bird', 40, 78, 7, 1, 'drift'),
    I('buildings/library', 16, 14, 56, 2, 'rise'), I('berkshire/tree_autumn', 76, 14, 22, 2, 'sway'), I('extra/book_stack', 4, 8, 20, 4, 'pop'),
    I('props/study_desk', 64, 8, 20, 4, 'bob')], hills='community', gh=12,
    primary='Library building (generic columns) + books', support='Autumn tree, sky',
    missing='Campus plaza and library exterior only with reference photograph (#E36). The master "1994 library" plate was NOT used: it paints a portrait of a real person in the window')


# ---------------- ADDED IN THE CONTENT REVISION (events 37-38; ids event-37, event-38) ----------------
scene(37, 'side-r', 'dawn', 'grass', [
    CLOUD(6, 70, 22, 2, .5), I('motion/sun_disc', 66, 42, 15, 1, 'arc'), I('motion/bird', 28, 74, 6, 1, 'drift'),
    I('buildings/house', 12, 14, 46, 2, 'rise'), I('berkshire/tree_summer', 64, 14, 30, 2, 'sway'),
    I('berkshire/shrub', 4, 12, 14, 3, 'sway'), I('berkshire/stone_wall', 50, 10, 44, 1, 'fade')], hills='roots', gh=14,
    primary='Generic New England house, summer tree, dawn sky (no portrait, no real building)', support='Stone wall, shrub, bird',
    missing='The actual birth-house or homesite only with reference photographs (#E37); never a baby or portrait likeness')
scene(38, 'collage', 'day', 'grass', [
    CLOUD(60, 72, 20, 3, .7), I('motion/sun_disc', 80, 62, 11, 1, 'arc'),
    I('buildings/school', 6, 16, 44, 2, 'rise'), I('characters/child_boy', 52, 8, 11, 4, 'pop'),
    I('extra/book_stack', 66, 8, 16, 4, 'pop'), I('berkshire/tree_autumn', 78, 16, 20, 2, 'sway'), I('extra/lantern', 2, 8, 8, 4, 'glow')], hills='ideas', gh=14,
    primary='Generic school building, schoolchild silhouette-style figure, books', support='Autumn tree, lantern',
    missing='Great Barrington schoolhouse and the A.M.E. Zion society meeting room only with archival reference (#E38)')
