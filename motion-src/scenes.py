"""Event-to-scene composition for the 38 timeline events.
Simplified for scroll performance: ~2-4 meaningful elements per ordinary scene, one focal story object, minimal scenery.
Archival-photograph events keep the photograph as the focal point with at most two supporting props.
Coordinates: x = left %, y = bottom % of the stage, w = width % of the stage. z: 1 back .. 4 front.
Assets: '<dir>/<name>' under assets/dfc (library SVGs) or 'extra/<name>' (interim in-house SVGs).
Narrative content is never touched; scenes are decoration only (aria-hidden)."""
AR = {'side-r': 1.25, 'side-l': 1.25, 'collage': 1.2, 'object': 1.1, 'strip': 3.0, 'pano': 3.3, 'scenic': 3.0, 'halo': None, 'plate': 1.3333}

def I(a, x, y, w, z=2, fx='', rot=0, flip=False, op=1, s=1): return dict(a=a, x=x, y=y, w=w, z=z, fx=fx, rot=rot, flip=flip, op=op, s=s)
def G(x, y, w, ar, kids, z=3, fx=''): return dict(group=True, x=x, y=y, w=w, ar=ar, z=z, fx=fx, kids=kids)

S = {}
def scene(n, layout, sky, ground, items, mood='', hills=None, tint='', shift='', gh=12, primary='', support='', missing='', ar=None):
    S[n] = dict(ar=ar, layout=layout, sky=sky, ground=ground, items=items, mood=mood, hills=hills, tint=tint, shift=shift, gh=gh, primary=primary, support=support, missing=missing)

# ---------------- CHAPTER 1 ----------------
scene(1, 'halo', 'none', 'none', [
    I('props/gavel', 84, 2, 26, 3, 'fade', rot=6), I('extra/document', 66, 92, 20, 1, 'fade', rot=7)], mood='calm',
    primary='Photo (original) + gavel + freedom-suit document', support='none',
    missing='Stockbridge/Sheffield landscape; midwife/nurse bag; the Ashley House exterior only with a reference')
scene(2, 'plate', 'none', 'none', [I('master/e1849', 0, 0, 100, 2, 'rise')], mood='calm', gh=0,
    primary='Master plate: Berkshire burying ground (illustrative, no portraits)', support='none; calm tone',
    missing='Nothing blocking. Replace with a reference-based burying-ground scene if the Center supplies one')

scene(3, 'collage', 'day', 'grass', [
    I('berkshire/tree_summer', 70, 14, 26, 2, 'fade'), I('extra/fence_picket', 30, 10, 66, 2, 'fade'),
    I('extra/document', 5, 24, 30, 3, 'fade', rot=-5), I('extra/coins', 38, 10, 24, 4, 'fade')],
    hills='ideas', gh=14,
    primary='Deed/receipt document + coins (interim)', support='Empty lot fence and tree',
    missing='Elm Street lot with “for sale” sign and period town street (#E03)')
scene(4, 'side-r', 'dusk', 'dirt', [
    I('motion/sun_disc', 70, 38, 16, 1, 'arc'), I('extra/church', 10, 14, 44, 2, 'fade'), I('characters/generic_clergy', 62, 6, 12, 4, 'fade')],
    shift='night', gh=12,
    primary='Church (generic, interim) + clergy figure', support='Dusk-to-night sky with setting sun',
    missing='Pastor arriving by road/carriage with congregation greeting; parsonage door scene (#E04)')
scene(5, 'strip', 'paper', 'wood', [
    I('characters/adult_woman_standing', 12, 8, 10, 3, 'fade'), I('extra/sewing_kit', 33, 8, 32, 4, 'fade'), I('extra/book_open', 68, 10, 17, 3, 'fade')],
    gh=12, primary='Sewing kit + woman of the society', support='Minute book (secretary role)',
    missing='Sewing-circle room scene with quilting frame and long table (#E05); a teenage secretary vignette needs reference')
scene(6, 'plate', 'none', 'none', [I('master/e1886', 0, 0, 100, 2, 'rise')], gh=0,
    primary='Master plate: church cornerstone ceremony (illustrative)', support='none',
    missing='Specific congregation/building details only with archival reference')

scene(7, 'halo', 'none', 'none', [
    I('props/newspaper', 78, 88, 22, 1, 'fade', rot=8), I('extra/brick_pile', 86, 0, 18, 3, 'fade')],
    primary='Photo (original) + Berkshire Courier newspaper', support='Brick pile',
    missing='Church under finishing carpentry, scaffold (#E07)')
# ---------------- CHAPTER 2 ----------------
scene(8, 'side-l', 'dusk', 'pavement', [
    I('extra/storefront', 22, 14, 50, 2, 'fade'), I('extra/smoke', 48, 52, 32, 3, 'smoke'), I('extra/flame', 56, 14, 11, 3, 'flame')],
    mood='calm', gh=12,
    primary='Storefront restaurant (generic, interim) + flame/smoke', support='none',
    missing='Catering restaurant interior/exterior with tables and awning, aftermath scene (#E08)')
scene(9, 'halo', 'none', 'none', [
    I('extra/music', -10, 86, 44, 1, 'fade', rot=-5), I('extra/book_stack', 82, 0, 26, 3, 'fade')],
    primary='Photo (original) + score + books', support='none',
    missing='Opera stage / composer’s desk scene (Tom-Tom 1932) and Oberlin/Sorbonne vignette (#E09)')
scene(10, 'strip', 'paper', 'wood', [
    I('extra/ledger', 12, 8, 18, 3, 'fade'), I('extra/coins', 42, 8, 20, 4, 'fade'), I('extra/document', 68, 10, 14, 3, 'fade', rot=6)],
    gh=12, primary='Mortgage ledger + coins (interim)', support='Document with seal',
    missing='Savings-bank counter and mortgage certificate with “paid” stamp (#E10)')
scene(11, 'side-r', 'night', 'pavement', [
    I('motion/moon', 72, 62, 13, 1, 'arc'), I('extra/storefront', 4, 14, 36, 2, 'fade'), I('buildings/meeting_hall', 44, 14, 38, 2, 'fade'),
    I('props/newspaper', 30, 44, 22, 3, 'fade', rot=-6)],
    mood='calm', tint='night', gh=12, primary='Quiet night street (storefront + hall) with newspaper', support='Moon',
    missing='Respectful 1906 Atlanta streetscape at dusk, a litany manuscript page; no depiction of violence (#E11)')
scene(12, 'object', 'none', 'none', [
    I('extra/document', 4, 24, 28, 2, 'fade', rot=-8), I('extra/book_closed', 30, 6, 34, 3, 'fade'), I('extra/quill', 68, 14, 13, 4, 'fade')],
    primary='Closed biography book + manuscript', support='Quill',
    missing='Period book cover mock-up for John Brown and 1859 anniversary motif (#E12)')
scene(13, 'side-l', 'paper', 'wood', [
    I('props/podium', 34, 8, 26, 3, 'fade'), I('extra/document', 38, 42, 12, 4, 'fade', rot=-4),
    I('characters/adult_man_standing', 66, 8, 11, 3, 'fade'), I('characters/adult_woman_walking', 78, 8, 11, 3, 'fade')], gh=11,
    primary='Lectern + paper', support='Audience figures',
    missing='Conference hall with seated audience and AHA banner-less stage; no portrait of the speaker (#E13)')
scene(14, 'halo', 'none', 'none', [
    I('extra/magazine', -12, 70, 22, 1, 'fade', rot=-7), I('props/study_desk', 84, 0, 24, 3, 'fade')],
    primary='Photo (original) + magazine', support='Editor’s desk', missing='Editorial office with proofs and typewriter (#E14)')
scene(15, 'pano', 'paper', 'wood', [
    I('extra/magazine', 12, 10, 10, 3, 'fade'), I('props/printing_press', 27, 9, 30, 3, 'press'),
    I('props/newspaper', 60, 30, 9, 4, 'eject', s=0), I('props/pamphlet', 60, 30, 9, 4, 'eject', s=1.5), I('extra/book_stack', 84, 9, 10, 4, 'fade')],
    gh=12, primary='Printing press + ejecting pages', support='Magazine, book stack',
    missing='Print shop interior with compositors and type cases (#E15). The master "1910 print room" plate was NOT used: it draws a seated editor and portrait prints (invented likeness of a real person)')

scene(16, 'pano', 'day', 'grass', [
    I('extra/church_brick', 12, 12, 17, 3, 'fade'), I('buildings/school', 36, 12, 17, 3, 'fade'),
    I('buildings/house', 60, 12, 17, 3, 'fade'), I('characters/family_group', 82, 6, 9, 4, 'fade')],
    hills='ideas', gh=14, primary='Church + Dewey School + parsonage group', support='Family',
    missing='Period street map with the former Dewey School and new sanctuary site (#E16)')
scene(17, 'strip', 'paper', 'wood', [
    I('extra/letter', 10, 30, 22, 3, 'fade', rot=-8), I('props/study_desk', 36, 8, 28, 2, 'fade'), I('extra/quill', 62, 22, 7, 4, 'fade')],
    gh=12, primary='Desk + resignation letter', support='Quill', missing='—')
scene(18, 'object', 'none', 'snow', [
    I('buildings/house', 24, 14, 48, 2, 'fade'), I('extra/ledger', 4, 6, 28, 4, 'fade'), I('extra/coins', 68, 6, 22, 4, 'fade')],
    gh=12, primary='Parsonage house (generic) + accounts ledger', support='Coins',
    missing='Parsonage with porch/steps and final cost receipt (#E18)')
scene(19, 'collage', 'dusk', 'wood', [
    I('buildings/meeting_hall', 56, 18, 38, 1, 'fade'), I('scenes/community_meeting', 4, 10, 64, 3, 'fade')],
    gh=12, primary='Community meeting scene', support='Hall',
    missing='Postwar meeting room with seated residents discussing, handout table (#E19)')
scene(20, 'plate', 'none', 'none', [I('master/e1947', 0, 0, 100, 2, 'rise')], gh=0,
    primary='Master plate: church basement renovation (illustrative)', support='none',
    missing='True cross-section only with reference')

scene(21, 'object', 'none', 'none', [
    I('extra/document', 4, 18, 30, 2, 'fade', rot=-6), I('extra/globe', 30, 6, 38, 3, 'fade'), I('props/microphone', 72, 8, 12, 4, 'fade')],
    primary='Globe + petition document (interim)', support='Microphone',
    missing='Petition bundle and a general international assembly hall (no specific emblem) (#E21)')
scene(22, 'strip', 'paper', 'none', [
    I('extra/envelope_air', 14, 24, 24, 3, 'fade', rot=-6), I('extra/globe', 46, 6, 18, 3, 'fade'), I('extra/palm', 74, 8, 9, 2, 'fade')],
    gh=12, primary='Airmail letter + world globe', support='Palm (Pan-African horizon)',
    missing='Map of Africa and the diaspora with route lines (#E22)')
scene(23, 'side-r', 'day', 'wood', [
    I('extra/bunting', 2, 72, 96, 1, 'fade'), I('characters/adult_woman_standing', 12, 8, 15, 3, 'fade'),
    I('characters/adult_woman_walking', 30, 8, 15, 3, 'fade'), I('props/park_bench', 54, 8, 32, 3, 'fade')],
    gh=12, primary='Women’s club gathering', support='Bunting, bench',
    missing='Club-room tea/fellowship scene with banner and seated members (#E23)')
scene(24, 'collage', 'paper', 'none', [
    I('archive/photo_frame', 6, 16, 42, 2, 'fade', rot=-3), I('props/newspaper', 40, 12, 36, 3, 'fade', rot=5), I('extra/rings', 66, 4, 18, 4, 'fade')],
    primary='Newspaper + empty photo frame + wedding rings', support='none',
    missing='1940s wedding party (no real portraits), church steps, vintage press camera (#E24)')
# ---------------- CHAPTER 3 ----------------
scene(25, 'side-l', 'dusk', 'dirt', [
    I('extra/church', 10, 16, 52, 2, 'fade'), I('extra/smoke', 34, 54, 24, 3, 'smoke'), I('extra/flame', 46, 12, 9, 3, 'flame-out'),
    I('props/work_tools', 72, 10, 16, 4, 'fade')], mood='calm', shift='dawn', gh=12,
    primary='Church with fading flame → rebuilding tools (scroll-driven)', support='Smoke, dawn sky',
    missing='Church kitchen/basement interior damaged then repaired, volunteers rebuilding (#E25)')
scene(26, 'side-r', 'night', 'snow', [
    I('extra/church_brick', 4, 14, 40, 2, 'fade'), I('buildings/house', 52, 14, 34, 2, 'fade'), I('extra/clock', 40, 50, 16, 4, 'fade'),
    I('extra/smoke', 70, 52, 22, 3, 'smoke')],
    mood='calm', tint='night', gh=12, primary='Watch Night clock at midnight + church and parsonage', support='Smoke, snow',
    missing='Watch Night service interior with candles and congregation (#E26)')
scene(27, 'plate', 'none', 'none', [I('master/e1955', 0, 0, 100, 2, 'pop')], gh=0,
    primary='Master plate: bus stop solidarity walkers (illustrative, no real persons)', support='none',
    missing='Nothing blocking; no real persons depicted')

scene(28, 'object', 'none', 'wood', [
    I('extra/flag_us', 2, 30, 24, 2, 'fade'), I('props/study_desk', 26, 6, 50, 2, 'fade'), I('extra/document', 36, 34, 25, 3, 'fade'),
    I('extra/signature', 36, 31, 20, 4, 'wipe')],
    gh=12, primary='Signing desk + act document + signature', support='US flag',
    missing='Bill-signing ceremony with pens, desk and flags (no portraits) (#E28)')
scene(29, 'side-r', 'dusk', 'grass', [
    I('motion/sun_disc', 56, 24, 20, 1, 'arc'), I('motion/moon', 78, 66, 9, 1, 'arc'), I('extra/palm', 8, 12, 20, 2, 'fade'),
    I('extra/book_stack', 40, 8, 34, 3, 'fade')],
    mood='calm', shift='night', gh=12, primary='Palm + Encyclopedia books at dusk', support='Sun and moon (dusk to night)',
    missing='Accra skyline/residence study with Encyclopedia Africana files (#E29) — only with verified references')
scene(30, 'scenic', 'day', 'pavement', [
    I('motion/sun_disc', 88, 66, 5, 1, 'arc'),
    G(0, 8, 100, 6.6, [
        I('characters/adult_man_walking', 3, 0, 8, 3, 'pop'), I('characters/adult_woman_walking', 15, 0, 8, 3, 'pop'), I('characters/family_group', 27, 0, 15, 3, 'pop'),
        I('characters/generic_clergy', 48, 0, 8, 3, 'pop'), I('characters/adult_woman_standing', 61, 0, 8, 3, 'pop'), I('characters/adult_man_walking', 75, 0, 8, 3, 'pop', flip=True)], 3, 'march')],
    hills='community', gh=12, ar=4.4,
    primary='Marching crowd (generic figures, staged arrival)', support='Hills',
    missing='Large-crowd landscape with reflecting pool and banners; handmade signs (#E30)')
scene(31, 'side-l', 'dusk', 'grass', [
    I('motion/sun_disc', 50, 22, 22, 1, 'arc'), I('extra/flag_ghana', 18, 42, 22, 2, 'fade'), I('props/podium', 40, 8, 19, 3, 'fade'),
    I('characters/generic_clergy', 66, 8, 12, 3, 'fade')],
    mood='calm', gh=12, primary='Ghana flag, podium and mourner at dusk', support='Setting sun',
    missing='State funeral procession/square with flags and wreaths (#E31) — only with verified references')
scene(32, 'side-l', 'day', 'grass', [
    I('berkshire/tree_summer', 0, 14, 32, 2, 'fade'), I('buildings/historical_marker', 38, 10, 26, 3, 'fade'),
    I('berkshire/tree_autumn', 70, 14, 28, 2, 'fade'), I('extra/bunting', 0, 78, 64, 1, 'fade')],
    hills='roots', gh=12, primary='Historical marker + trees on the open homesite', support='Bunting',
    missing='Dedication ceremony crowd on the homesite lawn (#E32) — homesite landscape from reference')
scene(33, 'collage', 'paper', 'wood', [
    I('props/bookshelf', 2, 10, 26, 1, 'fade'), I('extra/archive_box', 30, 8, 26, 3, 'fade'), I('archive/archive_folder', 58, 8, 26, 3, 'fade'),
    I('archive/archive_stamp', 72, 52, 20, 4, 'stamp')],
    primary='Archive boxes + folder + stamp', support='Bookshelf',
    missing='Special-collections reading room with microfilm reader and white gloves (#E33)')
scene(34, 'plate', 'none', 'none', [I('master/e1980', 0, 0, 100, 2, 'rise')], gh=0,
    primary='Master plate: river garden dedication (illustrative)', support='none',
    missing='Specific garden layout only with reference')

scene(35, 'strip', 'paper', 'snow', [
    I('characters/adult_woman_standing', 22, 8, 8, 3, 'fade'), I('extra/rosette', 42, 12, 11, 4, 'fade'), I('extra/bouquet', 60, 8, 13, 4, 'fade')],
    gh=12, primary='Honour rosette + bouquet', support='Honoree figure',
    missing='December church celebration with banner “Edna Wilks Day” and calendar motif (#E35)')
scene(36, 'side-r', 'day', 'grass', [
    I('buildings/library', 16, 14, 58, 2, 'fade'), I('berkshire/tree_autumn', 76, 14, 22, 2, 'fade'), I('extra/book_stack', 4, 8, 22, 4, 'fade')],
    hills='community', gh=12,
    primary='Library building (generic columns) + books', support='Autumn tree',
    missing='Campus plaza and library exterior only with reference photograph (#E36). The master "1994 library" plate was NOT used: it paints a portrait of a real person in the window')


# ---------------- ADDED IN THE CONTENT REVISION (events 37-38; ids event-37, event-38) ----------------
scene(37, 'halo', 'none', 'none', [
    I('buildings/house', -8, 4, 40, 1, 'fade'), I('motion/sun_disc', 74, 62, 13, 1, 'arc')],
    primary='Original archival photograph (infant with mother) in an archival frame; generic house and dawn sun behind it', support='none',
    missing='A higher-resolution scan of the infant photograph from UMass; the actual birth-house only with reference photographs')
scene(38, 'halo', 'none', 'none', [
    I('buildings/school', -16, 5, 36, 1, 'fade'), I('extra/book_stack', 94, 5, 14, 2, 'fade')],
    primary='Original archival photograph (Class of 1884) in an archival frame; generic school and books around it', support='none',
    missing='The boyhood-home photograph (UMass, ca. 1933) is held back until reuse permission is confirmed')
