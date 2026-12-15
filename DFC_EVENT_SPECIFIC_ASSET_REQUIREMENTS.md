# DFC — Event-Specific Asset Requirements

Companion to `DFC_EVENT_ASSET_MAPPING.md`. The audit of both asset packs found that **generic decoration is already covered** (clouds, trees, hills, bunting, coins, paper, tape, wheels, flags, etc.). What is missing is **unique, story-bearing illustrations**. Nothing below is a request for generic filler.

Until the art arrives, every slot below is filled by an interim in-house SVG (listed in the mapping). **File names are the contract**: drop the new file in `assets/dfc/extra/` (or the folder named below) under the same name and the page picks it up. No code change is needed unless the layer list changes.

## Rules for every asset
- **Style:** colourful retro comic cartoon, thick dark navy outline (`#1b2340`, about 4–5 px at 400 px width), flat fills with small halftone-dot shading, clean shapes. Same family as `DFC_Scroll_Asset_Library`.
- **Format:** SVG preferred (clean paths, no embedded raster, no filters, no text outlines baked in as images). If PNG: transparent, clean alpha with **no halo or fringe**, exported at **2× the CSS display width** (sizes below are already 2×).
- **People:** anonymous, generic figures only. **No portraits or likenesses of real historical people.** No specific building facades unless a verified reference is supplied by the DFC team; otherwise a *generic period* building.
- **Sensitive events (death, fire, racial violence):** quiet, dignified, no depiction of violence, injury, flames engulfing people, or slurs. Mood: reflective dusk, objects, aftermath, rebuilding.
- **Layers for animation:** where a part is listed under “Separate layers”, deliver it as its own file (same viewBox, same origin) so the page can move it independently.
- **Text:** no baked-in words except where specified; text is set in HTML.

**Shared style prompt prefix (paste before every prompt):**
> `Flat vector retro comic illustration, bold consistent dark navy outlines, saturated full colour, small halftone dot shading, clean simple shapes, playful but respectful tone, historical editorial style, isolated on transparent background, no text, no watermark, generic anonymous figures with no real-person likeness.`

Priority: **P1** = biggest story gain / a whole event depends on it. **P2** = strong improvement. **P3** = nice to have.

---

## A. Replace-the-interim style pack (P1)

### A01 — Church pack (3 buildings, generic 1880s–1950s New England)
- **Events:** 04 (1882), 06 (1886), 07 (1887), 16 (1914), 20 (1947), 25 (1954), 26 (1954), 27 (1955).
- **Files:** `extra/church.svg`, `extra/church_brick.svg`, `extra/church_stone.svg`.
- **Description:** three clearly different small-town churches: (1) white clapboard with square bell tower, (2) red-brick meeting-house with cupola and round window, (3) grey-stone chapel with tall spire. Warm lit windows. **Do not** copy the real Clinton A.M.E. Zion façade unless the DFC team supplies a reference.
- **Composition:** three-quarter front view, flat ground line at the bottom, 400 × 310 viewBox.
- **Target size:** SVG, or 1600 × 1240 PNG.
- **Separate layers:** roof+steeple, walls, door, windows (for lit/unlit swap), cross.
- **Prompt:** `[STYLE] Three separate small-town New England churches in an 1880s style: white clapboard church with a square bell tower and arched windows; red-brick meeting-house with a small cupola and round window; grey-stone chapel with a tall pointed spire. Front three-quarter view, warm yellow glowing windows, flat ground strip, 4:3.`

### A02 — Redraw of interim props to match the library exactly (P2)
- **Files (same names):** `extra/document`, `ledger`, `coins`, `lantern`, `book_open`, `book_stack`, `book_closed`, `quill`, `storefront`, `sewing_kit`, `cornerstone`, `brick_pile`, `globe`, `palm`, `flag_ghana`, `flag_us`, `letter`, `magazine`, `bouquet`, `rings`, `rosette`, `bunting`, `music`, `note`, `clock`, `archive_box`, `envelope_air`, `gravestone_a`, `gravestone_b`, `flame`, `smoke`, `signature`.
- **Description:** same subjects as the current placeholders, redrawn with the library’s outline weight and halftone shading.
- **Target:** SVG, viewBox as the current files (see `assets/dfc/extra/`).
- **Separate layers:** flame (3 tongues), smoke (3 puffs), flag (pole separate), clock hands, lantern flame, book pages.
- **Prompt:** `[STYLE] Prop set on a neutral grid, one object per tile with wide spacing: …` (list the names above).

---

## B. Unique event illustrations

Each entry: **Event · file · description · composition/perspective · size · separate layers · priority · prompt.**

### E02 — 1849 · Louisa M. Burghardt’s Grave
- **File:** `scenes/cemetery_berkshire.svg` · **P1**
- **Description:** quiet old hillside burying ground: weathered slate and fieldstone markers, iron-rail gate, bare maple, low stone wall, misty Berkshire hills. Calm dawn mood. **No named inscription.**
- **Composition:** side view, 5:4, foreground gate/stones, mid trees, far hills.
- **Size:** SVG, or 2000 × 1600 PNG.
- **Layers:** hills, mid trees (2), markers (separate), gate, drifting mist band, one falling leaf.
- **Prompt:** `[STYLE] Quiet historic New England hillside cemetery at dawn, weathered slate and fieldstone gravestones of different sizes, wrought-iron gate, bare maple tree, low stone wall, soft layered Berkshire hills, calm reflective mood, side view, 5:4.`

### E03 — 1881 · Elm Street Lot Purchased
- **File:** `scenes/lot_for_sale_1881.svg` · **P2**
- **Description:** empty village lot with a hand-painted “For Sale” stake (blank board), neighbouring clapboard houses, dirt street, horse hitching post.
- **Composition:** street-level, 5:4.
- **Size:** SVG / 2000 × 1600.
- **Layers:** sign, houses, tree (sway), cloud.
- **Prompt:** `[STYLE] 1880s New England village street with an empty grassy lot, a blank wooden for-sale board on a stake, two white clapboard houses, dirt road, hitching post, bright morning, 5:4.`

### E04 — 1882 · Rev. J. H. Anderson Arrives
- **File:** `scenes/pastor_arrival.svg` · **P2**
- **Description:** a generic minister with carpet-bag walking up a lane toward a small church, a few congregants welcoming at the door, lantern at the gate, dusk.
- **Composition:** low three-quarter, church at right, path leading in.
- **Size:** SVG / 2000 × 1600.
- **Layers:** minister, 3 greeters (stagger), church door, lantern, sky shift (dusk→night).
- **Prompt:** `[STYLE] A generic minister in a dark coat carrying a carpet-bag walking up a lane toward a small white church at dusk, three congregants greeting at the church door, glowing lantern on a post, winter trees, 5:4.`

### E05 — 1883 · Sewing Society (Temporary Secretary at 15)
- **File:** `scenes/sewing_circle.svg` · **P1**
- **Description:** parlour/vestry room: women around a long table with fabric, thread spools and a quilting frame; one small table with a minute-book and inkwell where a generic teenage secretary writes (no likeness).
- **Composition:** side interior, 3:1 band and 5:4 variant.
- **Size:** SVG / 3000 × 1000 PNG.
- **Layers:** each woman, quilting frame, thread, minute-book + pen.
- **Prompt:** `[STYLE] Interior of a church vestry in the 1880s, four generic women in long dresses sewing around a long table with fabric and thread spools, a quilting frame on the left, a small side table with an open minute-book and inkwell, warm lamp light, wide 3:1.`

### E06 — 1886 · Clinton A.M.E. Zion Cornerstone
- **File:** `scenes/cornerstone_ceremony.svg` · **P1**
- **Description:** a granite cornerstone being set at a foundation trench: mason with trowel, minister with open book, congregation with hats, small time-capsule box, early timber framing behind.
- **Composition:** side, 5:4.
- **Layers:** stone (lowering), trowel, minister, 6 congregants (stagger), timber frame (build-up).
- **Prompt:** `[STYLE] Cornerstone-laying ceremony in 1886: a granite block being lowered into a foundation trench, a mason with a trowel, a minister holding an open book, a small crowd of generic men, women and children in period dress, timber frame of a small church rising behind, bright day, 5:4.`

### E07 — 1887 · Church Nears Completion (framing for the original photo)
- **File:** `scenes/church_construction.svg` · **P2**
- **Description:** small church with scaffolding and ladders, carpenters, shingle bundles, snow on the ground. Used around the archival photo (props, not a photo replacement).
- **Layers:** scaffold, carpenter, ladder, snow drift.
- **Prompt:** `[STYLE] A small wooden church near completion in winter: scaffolding, a ladder, two carpenters shingling the roof, stacks of lumber, light snow, 5:4.`

### E08 — 1896 · Railroad Street Fire (Manuel Mason’s Catering Restaurant) — calm
- **File:** `scenes/restaurant_aftermath.svg` · **P1**
- **Description:** dignified aftermath, not a blaze: a brick storefront restaurant with striped awning and blackened upper windows, a small remaining ember glow, a lone standing owner (anonymous, upright posture) beside salvaged chairs and a sign board (blank), dusk, thin smoke.
- **Composition:** street-level, 5:4.
- **Layers:** smoke (3 puffs), ember glow, figure, chairs, awning.
- **Prompt:** `[STYLE] Quiet dusk aftermath on a small-town street: a brick storefront restaurant with a striped awning and smoke-darkened upper windows, thin rising smoke, a lone upright generic figure beside salvaged chairs and a blank signboard, reflective and dignified mood, no people in danger, 5:4.`

### E09 — 1896 · Shirley Graham Du Bois Born (framing for the original photo)
- **File:** `scenes/composer_desk.svg` · **P2**
- **Description:** composer’s desk: manuscript staves, quill, upright piano keys, opera stage curtain edge, books (novels/biographies), small drum. No likeness.
- **Layers:** notes (float), curtain, keys, book stack, quill.
- **Prompt:** `[STYLE] A composer and writer’s desk: handwritten music manuscript with notes, quill and ink, a few piano keys, a red stage curtain edge, a small hand drum, stack of books, warm light, 5:4.`

### E10 — 1900 · Elm Court Parcel Sold to Retire Mortgage
- **File:** `scenes/savings_bank_counter.svg` · **P2**
- **Description:** brass-grilled teller counter with ledger, coin stacks, a “PAID” stamp on a mortgage certificate, pen.
- **Layers:** stamp (thud), coins, ledger.
- **Prompt:** `[STYLE] An 1900 savings-bank teller counter with brass grille, open ledger, stacks of coins, a mortgage certificate with a red PAID stamp, pen and inkwell, 3:1 wide band.`

### E11 — 1906 · Atlanta Race Riot — calm, no violence
- **File:** `scenes/atlanta_dusk_street.svg` · **P1**
- **Description:** empty city street at dusk, shuttered storefronts, a single lit window, newspaper sheets drifting, a manuscript page with lines (“A Litany at Atlanta”) on a table, candle. Grief and reflection only.
- **Layers:** newspaper sheets (slow drift), candle (very slow), window light, moon.
- **Prompt:** `[STYLE] A hushed empty city street at dusk in 1906, shuttered brick storefronts, a single lit window, newspaper pages drifting on the pavement, a manuscript page with handwritten lines and a candle on a small table, mood solemn and reflective, no people, no violence, 5:4.`

### E12 — 1909 · Du Bois Publishes *John Brown*
- **File:** `scenes/book_launch_desk.svg` · **P2**
- **Description:** closed hardcover biography (blank cover plate), manuscript pile, quill, oil lamp, an 1859 calendar page. No portrait of Brown.
- **Layers:** lamp flame, pages, quill.
- **Prompt:** `[STYLE] A writer’s desk: closed dark-red hardcover book with a blank gold title plate, stack of handwritten manuscript pages, quill and ink, oil lamp, calendar page reading 1859, warm light, object-focused, 1:1.`

### E13 — 1909 · First Black Scholar to Address the AHA
- **File:** `scenes/lecture_hall.svg` · **P1**
- **Description:** wood-panelled lecture hall, lectern with papers, rows of seated generic scholars in 1900s dress, a hanging banner (blank).
- **Layers:** audience rows (stagger), papers (fall), lectern.
- **Prompt:** `[STYLE] Wood-panelled academic lecture hall in 1909, a lectern with papers, three rows of seated generic scholars in dark suits and long dresses, tall windows, hanging blank banner, 5:4, front view.`

### E14 — 1910 · Du Bois Becomes Editor of *The Crisis* (framing for the original photo)
- **File:** `scenes/editor_office.svg` · **P2**
- **Description:** editor’s desk: typewriter, proof sheets, wire basket, pigeon-hole shelf, ink bottle, window.
- **Layers:** proof sheets (fall), typewriter carriage.
- **Prompt:** `[STYLE] 1910 magazine editor’s office desk: typewriter, proof sheets, wire in-tray, pigeon-hole shelf with manuscripts, ink bottle, tall window, 5:4.`

### E15 — 1910 · Du Bois Launches *The Crisis*
- **File:** `scenes/print_room.svg` · **P1**
- **Description:** print-shop: flatbed press, type cases, compositors, drying lines of printed pages, bundled magazines with a **blank** cover.
- **Layers:** press bed (stroke), sheets ejecting (3), hanging pages (sway), figures.
- **Prompt:** `[STYLE] A 1910 print shop interior: a flatbed press printing sheets, wooden type cases, two compositors setting type, drying lines of freshly printed pages, bundled magazines with blank covers, wide 3.3:1.`

### E16 — 1914 · Church Property Conveyed for New Sanctuary
- **File:** `scenes/dewey_school_district.svg` · **P2**
- **Description:** village block map-view as illustration: small church, brick school (not named), parsonage, deed with ribbon, survey stakes.
- **Prompt:** `[STYLE] Bird’s-eye illustrated village block: a small church, a red-brick schoolhouse, a parsonage, a surveyor’s stakes line, a rolled deed with ribbon, wide 3.3:1.`

### E18 — 1939 · Final Parsonage Cost Recorded
- **File:** `scenes/parsonage_ledger.svg` · **P3**
- **Description:** parsonage with porch plus an open account book with the figure line left blank.
- **Prompt:** `[STYLE] A modest two-storey parsonage with porch and picket fence in winter beside an open account book and pencil, 1:1.`

### E19 — 1945 · Special Meeting Addresses Racial Attitudes
- **File:** `scenes/postwar_meeting_room.svg` · **P1**
- **Description:** simple hall, chairs in a circle, residents of mixed ages in 1940s dress discussing, a table with handouts and a chalkboard blank.
- **Layers:** each group of speakers (stagger), speech-bubble-free gestures.
- **Prompt:** `[STYLE] Postwar 1945 community hall: folding chairs in a circle, eight generic residents of mixed ages in 1940s clothes in conversation with expressive hand gestures, a table with leaflets, blank chalkboard, warm evening light, 5:4.`

### E20 — 1947 · Church Renovations Begin (cellar → basement)
- **File:** `scenes/church_cutaway.svg` · **P1**
- **Description:** true cross-section: church above, soil layer, the cellar being dug into a basement with timber posts, workers with picks, wheelbarrow.
- **Layers:** soil clip (dig reveal), workers, wheelbarrow, church.
- **Prompt:** `[STYLE] Cross-section cutaway of a small church: the building above ground and below it a cellar being excavated into a basement with timber posts, two generic workers with picks and a wheelbarrow, layered soil, 5:4.`

### E21 — 1947 · “An Appeal to the World”
- **File:** `scenes/appeal_petition.svg` · **P2**
- **Description:** large petition bundle with ribbon seal, globe, empty assembly hall podium, olive-branch motif. **No UN emblem or flags.**
- **Prompt:** `[STYLE] A rolled petition bundle tied with ribbon and a wax seal in front of a world globe, an empty assembly-hall podium behind, olive branch, 1:1.`

### E22 — 1948 · Du Bois Resigns from the NAACP (Pan-Africanism)
- **File:** `scenes/pan_african_globe.svg` · **P2**
- **Description:** globe turned to Africa with route arcs, suitcase and passport-style booklet (blank), airmail letter.
- **Prompt:** `[STYLE] A globe turned to Africa with dotted route arcs, an old suitcase, a blank passport-style booklet and an airmail letter, strip 3:1.`

### E23 — 1948 · Jolly Club #12
- **File:** `scenes/club_fellowship.svg` · **P2**
- **Description:** women’s club tea: banner (blank), round table with teapot and cake, six generic women in 1940s hats and dresses, small piano.
- **Prompt:** `[STYLE] A 1948 church-hall women’s club gathering: six generic Black women in 1940s dresses and hats around a round table with teapot and cake, a blank banner, an upright piano, joyful, 5:4.`

### E24 — 1949 · Edna Dixon Hardy’s Wedding
- **File:** `scenes/wedding_1949.svg` · **P1**
- **Description:** church-steps wedding party (generic bride and groom, no likeness), bridesmaids, confetti, vintage press camera with flash bulb, newspaper clipping frame.
- **Layers:** confetti, flash, couple, camera.
- **Prompt:** `[STYLE] A 1949 wedding on church steps: a generic bride in a long white gown with veil and a groom in a dark suit, two bridesmaids, confetti in the air, a press photographer with a vintage flash camera, joyful and dignified, 5:4.`

### E25 — 1954 · Fire Damages Church Basement — calm, rebuild
- **File:** `scenes/basement_rebuild.svg` · **P1**
- **Description:** church-hall kitchen aftermath turning to rebuilding: blackened wall, volunteers painting and carrying planks, bright new window, dawn.
- **Layers:** soot overlay (fade out with scroll), volunteers, plank, dawn sun.
- **Prompt:** `[STYLE] A church kitchen after a small fire, soot on one wall, generic volunteers carrying planks and painting, a bright new window letting in dawn light, mood hopeful and calm, no flames, 5:4.`

### E26 — 1954 · Watch Night Fire Damages Parsonage — calm
- **File:** `scenes/watch_night_service.svg` · **P1**
- **Description:** Watch Night service interior: congregation with candles, minister at pulpit, clock near midnight, snow outside the window.
- **Layers:** candles (slow glow), clock hands, snowfall, congregants.
- **Prompt:** `[STYLE] A Watch Night service on New Year’s Eve: a congregation holding candles, a minister at a pulpit, a wall clock near midnight, snow falling past a tall window, quiet and solemn, 5:4.`

### E27 — 1955 · Offering Supports Montgomery Bus Boycott
- **File:** `scenes/bus_boycott_walkers.svg` · **P1**
- **Description:** 1950s bus (period-correct body), people walking together on the pavement, collection plate with coins, church in the distance. No offensive signage.
- **Layers:** bus body, two wheels (spin), walkers (stagger), plate.
- **Prompt:** `[STYLE] A 1955 city bus in side view, a group of generic Black men, women and children walking together on the pavement in solidarity, a church offering plate with coins in the foreground, wide 3.3:1, respectful.`

### E28 — 1957 · Civil Rights Act Signed
- **File:** `scenes/bill_signing.svg` · **P2**
- **Description:** signing table: desk with pens, large document with blank signature line, US flag, flashbulbs, generic officials behind (no likeness).
- **Layers:** pen stroke (signature wipe), flag, document.
- **Prompt:** `[STYLE] A formal bill-signing table: a large document with a blank signature line, fountain pens, a U.S. flag, generic officials standing behind in 1950s suits, camera flashbulbs, 1:1.`

### E29 — 1963 · Anniversary of the Passing of W. E. B. Du Bois — calm
- **File:** `scenes/accra_study.svg` · **P2**
- **Description:** tropical study at dusk: palms, a writing desk with stacked volumes (an encyclopedia in progress), shuttered window. **Only with verified references for any real room.**
- **Prompt:** `[STYLE] A tropical study at dusk in West Africa: palm trees outside an open shutter, writing desk with tall stacks of volumes and a quill, warm lamp, calm, 5:4.`

### E30 — 1963 · March on Washington
- **File:** `scenes/march_crowd.svg` · **P1**
- **Description:** wide crowd of generic marchers (all ages, mixed dress) with blank banners, reflecting-pool horizon (generic, not a specific monument).
- **Layers:** foreground rows, mid rows, banners (sway), horizon.
- **Prompt:** `[STYLE] A wide procession of generic people of all ages walking toward the viewer carrying blank cloth banners, a long reflecting pool and tree line behind, blue sky, hopeful, wide 4.4:1.`

### E31 — 1963 · State Funeral in Ghana — calm
- **File:** `scenes/state_funeral_ghana.svg` · **P2**
- **Description:** solemn procession in a square: mourners in black and white cloth, draped coffin shape (abstract), Ghana flags, drummers, palms. **Reference required** for ceremonial dress.
- **Prompt:** `[STYLE] A solemn state funeral procession in an African city square: generic mourners in black and white cloth, a draped bier, Ghana flags at half height, palms, dusk, calm, wide 3:1.`

### E32 — 1969 · Du Bois Homesite Dedicated
- **File:** `scenes/homesite_dedication.svg` · **P1**
- **Description:** open lawn where a house once stood: low stone foundation outline, blank memorial marker, podium with microphone, gathered crowd, maples in autumn.
- **Prompt:** `[STYLE] An outdoor dedication on a grassy homesite: low stone foundation outline of a vanished house, a blank historical marker, a podium with microphone, a gathered crowd of generic people in 1969 clothes, autumn maples, 5:4.`

### E33 — 1980 · W. E. B. Du Bois Papers at UMass Opened
- **File:** `scenes/reading_room.svg` · **P1**
- **Description:** archive reading room: long table, archive boxes, white gloves, magnifier, microfilm reader, desk lamp.
- **Prompt:** `[STYLE] A university special-collections reading room: long table with grey archive boxes, white cotton gloves, magnifying glass, microfilm reader, green desk lamp, shelves of boxes, 5:4.`

### E34 — 1980 · River Garden Dedicated
- **File:** `scenes/river_garden.svg` · **P1**
- **Description:** Housatonic-style golden river with garden beds, a footbridge, benches, flowering plants, interpretive sign (blank), church spire in the distance.
- **Layers:** sky, hills, river (flow), bridge, plants (sway), birds.
- **Prompt:** `[STYLE] A riverside memorial garden at golden hour: a calm river, a small footbridge, curved garden beds with flowers, benches, a blank interpretive sign, a church spire in the distance, wide 3:1.`

### E35 — 1982 · Edna Wilks Day Established
- **File:** `scenes/honour_day.svg` · **P3**
- **Description:** December church celebration: small stage with blank banner, wrapped gift, bouquet, tree with lights, generic honoured woman receiving a plaque.
- **Prompt:** `[STYLE] A December church celebration: a small stage with a blank banner, a generic older woman receiving a wooden plaque, bouquet, string-light tree, 3:1.`

### E36 — 1994 · W. E. B. Du Bois Library Named
- **File:** `scenes/library_plaza.svg` · **P2**
- **Description:** generic campus plaza with a library façade (do **not** depict the real tower without a reference), students reading, fall trees, a blank naming plaque.
- **Prompt:** `[STYLE] A generic university library plaza in autumn: tall columned library façade, students reading on steps, fall trees, a blank bronze naming plaque, 5:4.`

### E01 — 1829 · Elizabeth Freeman Passes (framing for the original photo)
- **File:** `scenes/freedom_suit_props.svg` · **P3**
- **Description:** props only: court docket book, midwife’s bag, wool shawl, winter tree. No portrait (the archival image already carries that).
- **Prompt:** `[STYLE] Object set: a leather court docket book, a midwife’s bag, a folded wool shawl and a bare winter tree, 5:4.`

---

## C. Production notes
- Deliver SVG when possible; otherwise PNG at 2× the listed display size (display widths used on the site: side panels 560 px, strips up to 1100 px, wide bands 1200 px).
- Keep every layer’s origin at the bottom-left of a shared viewBox.
- Name files exactly as above. A scene made of several layers should be delivered as `name__layer.svg` files plus a flattened `name.svg` preview.
- Anything a historian would find questionable (clothing, flags, ceremony details) goes back to the DFC team for a reference before drawing.

## Events 37 and 38 (added in the content revision)

- **Event 37, W.E.B. Du Bois Is Born (1868)** and **Event 38, Early Life in Great Barrington (1868–1885)** use generic illustrations only (a house, trees, a stone wall, a school, a boy silhouette, books). No face or specific building is depicted.
- Replace them only with authentic reference material, such as a licensed archival photograph of the Great Barrington school or house, supplied by DFC.

### Update: archival photographs on Events 37 and 38

- **Event 37** now shows the infant-with-mother photograph at its native 165 × 240 px (never enlarged), labelled "Contextual photograph" because it is undated (c. late 1860s–early 1870s) and not a photograph of the birth. Public domain in the US per Wikimedia Commons. A higher-resolution scan from UMass would allow a larger display.
- **Event 38** now shows the Great Barrington High School Class of 1884 photograph (1506 × 1026, aspect ratio kept). Credit: New York Public Library, as credited by DFC; CC0 is stated only by a third-party NYPL mirror, so **confirm DFC's right to reuse its scan** before publishing.
- **Not used:** the ca. 1933 Burghardt boyhood-home photograph (UMass Special Collections). No reuse licence was verified, so it stays in `archival-source/` only, and is not in `assets/dfc/`. Add it as a second, clearly labelled "Contextual photograph (later)" once UMass approves.
- The cartoon scenery sits behind each frame as separate layers; it is hidden on narrow screens like the other photo halos.
