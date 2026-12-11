# DFC Historical Chronology — Design 2: History in Motion

## 1. Task untuk coding agent

Implementasikan halaman Historical Chronology untuk The Du Bois Freedom Center (DFC) sebagai **Immersive Historical Journey**: website sejarah berbasis vertical scrollytelling yang cinematic, graphical, enjoyable, user-friendly, dan responsive. Ini alternatif Design 2, bukan revisi Design 1. Pertahankan Design 1 dan file sebelumnya tanpa perubahan. Jangan hanya membuat mockup; hasilkan implementasi interaktif yang berfungsi.

Website target: https://www.duboisfreedomcenter.org/historical-timeline

Referensi visual dan interaksi:
- [Lusion — About](https://lusion.co/about/): oversized typography, clean composition, premium motion, smooth transitions.
- [SBS — The Boat](https://www.sbs.com.au/theboat/): scroll-driven storytelling, layered archival visuals, atmospheric transitions, pacing.

Ambil inspirasi prinsip desain, bukan menyalin desain, kode, ilustrasi, atau aset kedua website. Arah kreatif: sekitar 60% storytelling The Boat + 40% motion dan visual polish Lusion. Tidak perlu WebGL, Three.js, audio autoplay, atau TimelineJS.

## 2. Tujuan dan constraints

- Seluruh 36 historical events (1829–1994), deskripsi lengkap, tanggal, kategori, inline links, archive links, lima foto dan atribusinya wajib dipertahankan. Data lengkap dari Design 2 sebelumnya tersedia pada Appendix di bawah. Jangan menambah fakta, mengubah urutan, atau mengoreksi kategori secara diam-diam. Jika ada anomali data, laporkan terpisah.
- Bahasa UI dan konten publik: English. Gunakan judul **Historical Chronology** dan intro persis seperti di bagian 3.
- Desain harus berbeda nyata dari Design 1 (horizontal, satu event per layar) dan dari Design 2 sebelumnya (accordion cards). Fokus pada natural vertical scroll dan editorial storytelling.
- Layout desktop lega, tidak terlalu full width; konten utama max-width sekitar 1280–1440px, side gutters responsif, teks nyaman dibaca. Hindari ruang kosong yang tidak memiliki fungsi.
- Jangan memaksa semua event menjadi satu viewport. Tidak boleh memotong narasi, foto, caption, atau sumber. Hindari nested scrolling pada narasi utama, fixed-height card, dan scroll hijacking.
- Jangan mengubah header, footer, global CSS, halaman lain, atau memublikasikan halaman live tanpa persetujuan.

## 3. Hero dan visual direction

**Historical Chronology**

A visual record of key moments in the history of W. E. B. Du Bois, the Clinton A.M.E. Zion Church, and the Black community of Great Barrington.

- Tampilkan logo DFC asli, judul, deskripsi, rentang 1829–1994, dan CTA `Begin the journey ↓` menuju event pertama. Judul pembuka tidak diulang sebagai header permanen.
- Hero: cinematic archival image, charcoal overlay secukupnya untuk kontras, subtle zoom saat scroll, judul muncul bertahap. Gunakan foto arsip yang sudah tersedia dan relevan (misalnya interior Clinton Church 2015, dengan atribusi yang menyatakan foto tersebut adalah dokumentasi kemudian). Jangan mengklaim foto sebagai dokumentasi era berbeda. Jika foto tidak termuat, hero tetap terlihat baik dengan warna dasar dan tipografi.
- Logo: https://images.squarespace-cdn.com/content/v1/627ed852513c57015d1be779/11d758e8-49eb-42ba-97f0-4307665b8dfb/CROPPED+Logo_Color.png?format=1500w
- Brand: cream `#FFF9EA`, charcoal `#221E1C`, terracotta `#B03F26`, gold `#F5B02E`. Inherit font website DFC bila tersedia. Gunakan typography editorial, tahun besar, line height 1.55–1.75, body sekitar 16–19px, dan spacing berbasis clamp.
- Foto sejarah harus tampil utuh (`object-fit: contain` pada foto event), tidak gepeng. Hero boleh memakai cover secara hati-hati untuk efek visual, tetapi jangan menghilangkan informasi penting dari foto; sediakan sumber/atribusi.

## 4. Chapter dan storytelling

Pembagian chapter berikut adalah usulan editorial, bukan klasifikasi resmi DFC. Kategori asli event tidak berubah.

| Chapter | Tahun | Tema visual |
|---|---|---|
| 01 — Roots & Foundations | 1829–1896 | warm cream `#FBF5E7` |
| 02 — Ideas & Institutions | 1900–1939 | parchment `#F4E6CD` |
| 03 — Community & Change | 1945–1957 | muted sage `#E8ECE4` |
| 04 — A Living Legacy | 1963–1994 | charcoal `#353831`, teks terang |

Tampilkan chapter intro singkat (judul dan rentang tahun; jangan mengarang narasi historis). Background dan accent berubah secara gradual ketika pengguna masuk chapter. Setiap chapter tetap bagian dari satu halaman, tanpa reload. Pertahankan kontras pada setiap tema.

### Variasi layout event

1. **Photo right** — tahun, kategori, judul, teks dan archive di kiri; foto dan caption di kanan.
2. **Photo left** — variasi komposisi untuk foto berikutnya, tetapi urutan DOM tetap logis dan mobile mengikuti urutan baca.
3. **Typography-only** — event tanpa foto tidak menyisakan kolom kosong. Tahun besar sebagai fokus grafis, judul dan narasi dalam blok yang centered dengan max-width 65–75ch; teks panjang boleh rata kiri agar nyaman. Archive links tetap menyatu dalam komposisi. Jangan menggunakan gambar generik palsu sebagai pengganti arsip.
4. **Cinematic feature** — gunakan foto landscape March on Washington (1963) sebagai feature dengan frame lebar, caption dan teks lengkap. Tidak perlu menutupi narasi dengan gambar.

Jangan memberi semua event min-height 100vh. Event pendek dibuat compact; event panjang bertambah tinggi natural. Variasikan ritme antar-event dengan garis, angka tahun, label kategori dan chapter breaks, bukan tumpukan kartu identik.

## 5. Motion specification

| Elemen | Efek desktop | Mobile / fallback |
|---|---|---|
| Hero | zoom ringan 1 → 1.08 saat scroll, text fade/translate | static atau fade ringan |
| Tahun | angka besar berubah saat event aktif; transition opacity/translate | angka statis per event, active year tetap sinkron |
| Foto event | mask reveal dengan clip-path, parallax ringan sekitar 12–24px | reveal ringan, tanpa parallax |
| Narasi | judul dan paragraf masuk bertahap, stagger kecil 60–100ms | fade ringan atau langsung tampil |
| Progress | garis isi berdasarkan progress scroll area journey | sama, tanpa animasi berat |
| Chapter | interpolasi warna background/accents | perubahan ringan atau langsung |

Gunakan animasi yang subtle dan purposeful, tidak memblokir membaca. Hindari animasi keluar yang membuat konten hilang ketika pengguna scroll kembali. Jangan menggunakan scroll hijacking, auto-scroll, atau pin setiap event. Apabila ingin pin, gunakan hanya sebagai enhancement hero/elemen tahun pada desktop setelah pengujian; tidak boleh membuat halaman blank atau menambah spacer berlebihan. Prioritaskan transform dan opacity; hindari animasi layout pada tiap frame.

## 6. Navigasi, accessibility dan UX

- Desktop: sticky journey navigator di kiri atau atas (sesuaikan header Squarespace). Menampilkan 4 chapter, tahun aktif, progress, serta jump langsung ke event. Gunakan `aria-current` pada item aktif. Navigator tidak boleh menutupi teks atau footer.
- Mobile: compact sticky bar berisi active year, progress, dan tombol `Explore`/`Jump to year` yang membuka panel navigasi. Pastikan panel dapat ditutup, fokus keyboard dikelola, dan tidak menutupi isi halaman saat tertutup.
- `Jump to year/event`: tahun berulang harus bisa dibedakan dengan tanggal dan judul. Target event punya ID stabil dan deep link. Atur scroll-margin-top untuk header.
- `Search` dan `Category filter`: cari nama, tahun, tempat, judul, dan isi narasi; dukung kombinasi filter dan reset. Prefer tempatkan dalam mode Archive / panel Find an event agar alur cinematic tidak terganggu. Tampilkan jumlah hasil dan empty state. Klik hasil membuka event terkait di journey; bila ada filter yang menyembunyikan target, reset atau jelaskan secara jelas.
- `Archive view`: alternatif tampilan daftar ringkas (year, title, category, date dan akses narasi lengkap). Gunakan data/DOM sumber yang sama atau generate secara aman tanpa duplikasi ID. Mode ini berguna untuk pembaca yang tidak ingin mengikuti seluruh cerita.
- `Reduce motion`: hormati prefers-reduced-motion dari awal dan sediakan kontrol manual bila memungkinkan. Mode ini menonaktifkan parallax, scrub visual, pin, dan smooth scroll tetapi tetap mempertahankan navigasi dan konten.
- Semua tombol semantic, memiliki focus state dan label yang jelas; touch target sekitar 44px; kontras teks memadai. Jangan menggunakan warna saja sebagai penanda kategori. Native scrolling tetap berfungsi.
- Penutup: `Reflect. Remember. Continue the Legacy.` Gunakan penutup dari Design 1 jika tersedia; CTA opsional hanya menggunakan URL resmi yang sudah diverifikasi, jangan mengarang destination.

Kategori yang harus dipertahankan:

| Kategori | Warna | Jumlah |
|---|---|---:|
| Church History | `#EC6E56` | 10 |
| Du Bois | `#FFA62B` | 16 |
| Community | `#4A90A4` | 8 |
| Civil Rights | `#7B68C8` | 2 |

Gunakan versi warna teks lebih gelap/terang yang sesuai background, dan label kategori tetap terbaca.

## 7. Technical implementation

Stack: HTML + CSS + vanilla JavaScript + GSAP + ScrollTrigger sebagai progressive enhancement. Tidak memerlukan build tool atau framework.

- Buat satu root unik, misalnya `#dfc-history-motion`. Scope semua CSS, DOM selectors dan event handlers ke root. Jangan override `body`, `html`, header/footer Squarespace, atau CSS global.
- Render seluruh narasi sebagai semantic HTML, bukan hanya data yang baru tampil ketika JS berhasil. Baseline CSS harus menampilkan semuanya dengan jelas; jika JS tidak tersedia, masih bisa dibaca dan dinavigasi menggunakan anchor links. Untuk editor gunakan fallback compact yang memungkinkan semua record dibuka (misalnya native details), tanpa membuat konten live tersembunyi.
- GSAP dan ScrollTrigger: gunakan versi stabil yang sama dan dipin dari CDN setelah memverifikasi dokumentasi/URL resmi. Load asynchronous secara berurutan, register plugin hanya jika keduanya tersedia. Jika CDN gagal, aktifkan native IntersectionObserver + CSS untuk active year dan progress atau tampilkan versi statis penuh. Jangan membuat konten opacity:0 sampai animasi benar-benar siap.
- Gunakan `gsap.matchMedia()` atau matchMedia native untuk desktop/mobile/reduced motion, dan clean up trigger/observer/listener saat mode berganti. Jangan membuat duplicate initialization ketika Squarespace memuat ulang blok. Scope cleanup, jangan kill trigger dari halaman lain.
- Update progress relatif terhadap section journey (bukan total dokumen); active event berdasarkan posisi section atau intersection. Pada resize, orientation change, fonts/image load dan pergantian mode, refresh ukuran dan trigger secara aman.
- Native scroll event listener passive, update progress melalui requestAnimationFrame. Hindari polling berat. Load foto event lazy, hero eager; tetapkan dimensi/aspect ratio yang sesuai jika diketahui untuk mengurangi layout shift. Jika image error, tampilkan caption dan tautan sumber, bukan blank frame.
- Gunakan natural document flow. CSS sticky harus diuji terhadap ancestor overflow/transform Squarespace; jika tidak berfungsi, fallback navigator in-flow tetap dapat digunakan. Jangan gunakan viewport breakout agresif yang membuat horizontal overflow.
- Hindari hardcoded header height: ukur header jika sesuai dan sediakan CSS variable konfigurasi `--dfc-header-offset` yang mudah disesuaikan. Di editor yang menonaktifkan JS, jangan memaksakan fixed height atau menyembunyikan konten.
- Pastikan Code Block Squarespace menggunakan HTML dan Display Source OFF. Eksekusi JavaScript bergantung paket dan konfigurasi website; jika library perlu Code Injection, dokumentasikan langkah terpisah. Jangan mengklaim kompatibilitas live sebelum diuji.

## 8. Deliverables

1. `DFC_Timeline_Design2_History_in_Motion.html` — standalone browser preview, berfungsi dengan data lengkap.
2. `DFC_Timeline_Design2_History_in_Motion.txt` — paste-ready Squarespace snippet (root + scoped style + markup + script; tanpa doctype/html/head/body).
3. `README.md` — cara pemasangan, opsi header offset, dependency, fallback, dan test results.
4. Screenshot desktop dan mobile (hero, event berfoto, event tanpa foto, chapter transition, archive mode). Jika screenshot atau live test tidak dapat dilakukan, laporkan jelas.

Kerjakan bertahap: baseline layout dan data → navigasi → motion progressive enhancement → responsive/accessibility → testing. Jangan berhenti hanya di desain atau rencana. Tidak perlu menunggu approval untuk prototype lokal; jangan deploy live.

## 9. Acceptance criteria

- [ ] Tepat 36 event, 5 foto event, 28 archive links; semua paragraf, inline links, caption, dan tanggal tetap utuh sesuai appendix.
- [ ] Design 1 dan halaman lain tidak berubah.
- [ ] Hero, chapter transitions, image masking, animated typography, active year, progress dan subtle parallax berfungsi pada desktop yang mendukung motion.
- [ ] Semua event tanpa foto memiliki layout centered tanpa kolom kosong; event panjang terbaca utuh.
- [ ] Filter/search, reset, deep links, jump event dengan tahun berulang, Archive mode dan navigasi keyboard berfungsi.
- [ ] Tidak ada horizontal page overflow, konten tertutup header, overlapping text, clipped images atau blank spacer berlebihan.
- [ ] Uji minimal 320×568, 390×844, 768×1024, 1024×768, 1280×720, 1440×900, 1920×1080; uji resize dan mobile touch.
- [ ] Uji reduced-motion, JavaScript disabled, GSAP CDN blocked, image load gagal, serta header simulasi Squarespace.
- [ ] Tidak ada JS error yang disebabkan implementasi; tidak ada animasi atau trigger duplikat saat resize.
- [ ] Uji seluruh 36 event serta transisi chapter; laporkan ukuran layar, kondisi pengujian, hasil aktual dan keterbatasan. Jangan menyatakan sudah diuji jika belum.

## 10. Catatan untuk agent

Prioritas: **storytelling + usability > motion complexity**. Kalau efek visual mengganggu readability, hilangkan efek tersebut, bukan kontennya. Error pada percobaan sebelumnya belum memiliki log yang dapat diperiksa; jangan menebak penyebabnya. Mulai dari baseline HTML yang berfungsi, baru tambah animasi, dan catat error konkret bila muncul.

---

# Appendix — Historical content (36 events)

Data berikut diekstrak dari `DFC_Timeline_Design2_Journey_Explorer.txt`, bukan hasil riset atau penulisan ulang. Gunakan sebagai sumber konten implementasi; fakta historis dan validitas/izin tautan foto tidak diverifikasi ulang dalam brief ini. Pertahankan teks asli, bahkan jika terdapat kategori yang tampak tidak lazim. URL foto dan referensi harus tetap tersedia.

## 01. Elizabeth Freeman Passes

**Date:** December 28, 1829  
**Year:** 1829  
**Category:** Church History  
**Event ID:** event-01

Elizabeth “Mumbet” Freeman, whose 1781 freedom suit helped end slavery in Massachusetts, died in Stockbridge at age 85. Enslaved in the household of Colonel John Ashley, she secured her freedom through a landmark constitutional case and later served as a midwife, nurse, and respected community figure. Du Bois identified Freeman as his great-grandmother, grounding his intellectual lineage in her enduring struggle for justice.

**Photo**

- Image URL: <https://upload.wikimedia.org/wikipedia/commons/2/28/Mumbett70.jpg>
- Alt text: Portrait of Elizabeth Freeman in her later years; not a depiction of her death.
- Caption: Portrait of Elizabeth Freeman in her later years; not a depiction of her death.
- Credit: Susan Ridley Sedgwick · Massachusetts Historical Society, via Wikimedia Commons. [Image source ↗](https://commons.wikimedia.org/wiki/File:Mumbett70.jpg)
- Original source: <https://commons.wikimedia.org/wiki/File:Mumbett70.jpg>

**Explore the archive**

- [Elizabeth Freeman’s story](https://www.amrevmuseum.org/virtualexhibits/when-women-lost-the-vote-a-revolutionary-story/pages/elizabeth-freeman) — Exhibition; Museum of the American Revolution.

## 02. Louisa M. Burghardt’s Grave

**Date:** October 9, 1849  
**Year:** 1849  
**Category:** Du Bois  
**Event ID:** event-02

Louisa M. Burghardt’s grave became the oldest known resting place of a Du Bois ancestor, marking the deep and enduring roots of Black life in Great Barrington. Her legacy reflects the early presence and perseverance of African American families who built the foundation of the community that shaped W. E. B. Du Bois.

## 03. Elm Street Lot Purchased

**Date:** November 1, 1881  
**Year:** 1881  
**Category:** Du Bois  
**Event ID:** event-03

A $1,500 purchase from Mark and Phoebe Humphrey established a permanent home for faith and community in Great Barrington. The Elm Street site became a center for worship, education, and civic life—laying the foundation for today’s Du Bois Freedom Center.

**Explore the archive**

- [The Clinton Church history](https://www.duboisfreedomcenter.org/theclintonchurch-clintonamezionchurch-theduboisfreedomcenter) — Historic site; Du Bois Freedom Center.

## 04. Rev. J. H. Anderson Arrives

**Date:** December 10, 1882  
**Year:** 1882  
**Category:** Church History  
**Event ID:** event-04

Rev. Anderson’s arrival marked a new phase of pastoral leadership and strengthened spiritual life within the Great Barrington community served by Clinton A.M.E. Zion.

## 05. Du Bois Elected Temporary Secretary at Age 15

**Date:** December 19, 1883  
**Year:** 1883  
**Category:** Church History  
**Event ID:** event-05

At just fifteen, Du Bois was elected Temporary Secretary of the Sewing Society when officers were needed to bridge a leadership transition. Biographer David Levering Lewis notes that this early role marked the beginning of Du Bois’s lifelong engagement in organized community life—particularly alongside women who shaped many of the civic spaces that nurtured his development.

## 06. Clinton A.M.E. Zion Church Cornerstone

**Date:** October 6, 1886  
**Year:** 1886  
**Category:** Community  
**Event ID:** event-06

The cornerstone of the Clinton A.M.E. Zion Church was laid, symbolizing faith, unity, and resilience in the face of racial exclusion. The church became a spiritual and social center for Great Barrington’s Black community—a lasting testament to collective strength and hope.

**Explore the archive**

- [Explore the church’s history](https://www.duboisfreedomcenter.org/theclintonchurch-clintonamezionchurch-theduboisfreedomcenter) — Historic site; Du Bois Freedom Center.

## 07. Church Nears Completion

**Date:** January 1887  
**Year:** 1887  
**Category:** Church History  
**Event ID:** event-07

January 1887 marks the period when the Clinton A.M.E. Zion Church was nearing completion, as reported in the Berkshire Courier. The construction established a permanent church building serving the Black community of Great Barrington, Massachusetts.

**Photo**

- Image URL: <https://images.squarespace-cdn.com/content/v1/627ed852513c57015d1be779/2e559f0d-e595-4cf4-bdd0-b6805d7d3756/CCR%2BClinton%2BAME%2BZion%2BChurch%2Binterior%2B2015.jpg>
- Alt text: Interior of the Clinton A.M.E. Zion Church in 2015; a later view of the historic building.
- Caption: Interior of the Clinton A.M.E. Zion Church in 2015; a later view of the historic building.
- Credit: The Du Bois Freedom Center · contextual photograph. [Image source ↗](https://www.duboisfreedomcenter.org/theclintonchurch-clintonamezionchurch-theduboisfreedomcenter)
- Original source: <https://www.duboisfreedomcenter.org/theclintonchurch-clintonamezionchurch-theduboisfreedomcenter>

**Explore the archive**

- [History of Clinton A.M.E. Zion Church](https://www.duboisfreedomcenter.org/theclintonchurch-clintonamezionchurch-theduboisfreedomcenter) — Historic site; Du Bois Freedom Center.

## 08. Railroad Street Fire

**Date:** October 1896  
**Year:** 1896  
**Category:** Du Bois  
**Event ID:** event-08

A devastating fire destroyed Manuel Mason’s Catering Restaurant, a beloved Black-owned business in Great Barrington. Mason’s perseverance and dignity in the aftermath stood as a reflection of the endurance and determination that defined the early Black Berkshires community.

## 09. Shirley Graham Du Bois Born

**Date:** November 11, 1896  
**Year:** 1896  
**Category:** Du Bois  
**Event ID:** event-09

On November 11, 1896, Shirley Graham Du Bois was born in Indianapolis, Indiana. A gifted artist and intellectual, she studied music at Oberlin College and the Sorbonne in Paris, becoming an accomplished composer and playwright. Her opera [Tom-Tom (1932)](https://www.youtube.com/watch?v=yeP_53aGwBA&ab_channel=Caramoor) was among the first by an African American woman to be staged nationally and to feature an all-Black cast, drawing tens of thousands to its Cleveland premiere.

Over the following decades, she established herself as a novelist, biographer, and cultural worker, publishing widely read books on figures such as Phillis Wheatley, Frederick Douglass, and Paul Robeson that brought Black history to a broader public. In 1951, she married W. E. B. Du Bois, with whom she shared a deep commitment to Pan-Africanism, socialism, and global anti-colonial struggles. Together they lived in Ghana during its early independence years, working alongside Kwame Nkrumah. After W. E. B. Du Bois’s death in 1963, Shirley remained active internationally, spending her later years between Africa, China, and the United States.

Her legacy extended into academia as well: she became part of the emerging [Afro-American Studies Department at the University of Massachusetts Amherst](https://www.umass.edu/diversity/black-presence-project/shirley-graham-du-bois), where W. E. B. Du Bois’s papers and intellectual influence became foundational to the program. She continued her global advocacy until her death in Beijing in 1977.

**Photo**

- Image URL: <https://upload.wikimedia.org/wikipedia/commons/b/b4/Portrait_of_Shirley_Graham.jpg>
- Alt text: Shirley Graham in 1946, decades after her birth.
- Caption: Shirley Graham in 1946, decades after her birth.
- Credit: Carl Van Vechten · Library of Congress, via Wikimedia Commons. [Image source ↗](https://commons.wikimedia.org/wiki/File:Portrait_of_Shirley_Graham.jpg)
- Original source: <https://commons.wikimedia.org/wiki/File:Portrait_of_Shirley_Graham.jpg>

**Explore the archive**

- [Tom-Tom (1932) — performance](https://www.youtube.com/watch?v=yeP_53aGwBA) — Video; Caramoor · YouTube.
- [Portrait of Shirley Graham, 1946](https://www.loc.gov/item/2004662958/) — Photo archive; Library of Congress.

## 10. Elm Court Parcel Sold to Retire Mortgage

**Date:** December 21, 1900  
**Year:** 1900  
**Category:** Community  
**Event ID:** event-10

Trustees approved the sale of a portion of Elm Court property for $480, enabling the retirement of the church’s mortgage with Great Barrington Savings Bank and securing financial stability for the congregation.

## 11. Atlanta Race Riot

**Date:** September 22–24, 1906  
**Year:** 1906  
**Category:** Church History  
**Event ID:** event-11

Over three days in Atlanta, white mobs—spurred by false newspaper reports—attacked Black neighborhoods, killing dozens and devastating businesses. W. E. B. Du Bois narrowly escaped the violence and later captured the trauma in his powerful work “A Litany at Atlanta.” The riot reinforced his belief in organized resistance and exposed the fragility of America’s promises of equality.

**Explore the archive**

- [1906 Atlanta Race Massacre — archival collection item](https://dlg.usg.edu/record/geh_athpc_1044) — Photo archive; Digital Library of Georgia.

## 12. Du Bois Publishes John Brown

**Date:** December 2, 1909  
**Year:** 1909  
**Category:** Du Bois  
**Event ID:** event-12

On the 50th anniversary of John Brown’s execution, W. E. B. Du Bois released his landmark biography John Brown. Du Bois portrayed Brown as a moral revolutionary who confronted slavery as an intolerable evil requiring decisive action—foreshadowing themes that would shape his later scholarship.

**Explore the archive**

- [John Brown, 1909 edition](https://www.loc.gov/item/09024274/) — Digitized book; Library of Congress.

## 13. First Black Scholar to Address the AHA

**Date:** December 27–31, 1909  
**Year:** 1909  
**Category:** Church History  
**Event ID:** event-13

Du Bois made history as the first Black scholar to present at the American Historical Association’s annual meeting. His paper, Reconstruction and Its Benefits, challenged dominant racist interpretations of Reconstruction and anticipated the major arguments later developed in Black Reconstruction in America (1935).

## 14. Du Bois Becomes Editor of The Crisis

**Date:** January 1910  
**Year:** 1910  
**Category:** Church History  
**Event ID:** event-14

W. E. B. Du Bois began his role as editor of The Crisis, the official magazine of the National Association for the Advancement of Colored People (NAACP). Under his editorship, the publication addressed civil rights, politics, and culture in the United States.

**Photo**

- Image URL: <https://upload.wikimedia.org/wikipedia/commons/1/12/Motto_web_dubois_original.jpg>
- Alt text: W. E. B. Du Bois, photographed circa 1911, around the early years of The Crisis.
- Caption: W. E. B. Du Bois, photographed circa 1911, around the early years of The Crisis.
- Credit: Addison N. Scurlock · National Portrait Gallery, via Wikimedia Commons. [Image source ↗](https://commons.wikimedia.org/wiki/File:Motto_web_dubois_original.jpg)
- Original source: <https://commons.wikimedia.org/wiki/File:Motto_web_dubois_original.jpg>

**Explore the archive**

- [The Crisis — digitized issues](https://onlinebooks.library.upenn.edu/webbin/serial?id=crisisnaacp) — Magazine archive; University of Pennsylvania Libraries.

## 15. Du Bois Launches The Crisis

**Date:** November 1910  
**Year:** 1910  
**Category:** Church History  
**Event ID:** event-15

In November 1910, W. E. B. Du Bois launched [The Crisis, the official magazine of the NAACP](https://naacp.org/find-resources/history-explained/history-crisis), serving as its editor until 1934. Under his leadership, the magazine became one of the most influential Black publications of the 20th century, combining political commentary, investigative journalism, literature, and art. [The Crisis](https://onlinebooks.library.upenn.edu/webbin/serial?id=crisisnaacp) gave voice to issues of racial injustice, promoted civil rights campaigns, and published works by writers such as Langston Hughes, Countee Cullen, and Zora Neale Hurston, making it a central platform of the Harlem Renaissance and the broader struggle for Black equality.

**Explore the archive**

- [First issue of The Crisis](https://www.loc.gov/exhibits/naacp/founding-and-early-years.html) — Magazine archive; Library of Congress.
- [The covers of The Crisis](https://nmaahc.si.edu/explore/stories/the-crisis) — Digital exhibit; Smithsonian NMAAHC.

## 16. Church Property Conveyed for New Sanctuary

**Date:** December 23, 1914  
**Year:** 1914  
**Category:** Community  
**Event ID:** event-16

Congregants transferred church property to Warren H. Davis in exchange for constructing a new sanctuary and parsonage near Dewey School, signaling community growth and renewed investment in shared worship space.

**Explore the archive**

- [Explore the church’s history](https://www.duboisfreedomcenter.org/theclintonchurch-clintonamezionchurch-theduboisfreedomcenter) — Historic site; Du Bois Freedom Center.

## 17. Du Bois Resigns from the NAACP

**Date:** January 1934  
**Year:** 1934  
**Category:** Church History  
**Event ID:** event-17

January 1934 marks the resignation of W. E. B. Du Bois from the NAACP after more than two decades of leadership and involvement, reflecting a transition in his professional and organizational affiliations.

## 18. Final Parsonage Cost Recorded

**Date:** December 11, 1939  
**Year:** 1939  
**Category:** Community  
**Event ID:** event-18

Financial records confirmed the completed cost of the parsonage at $2,794.41, reflecting decades of sustained effort to support pastoral housing and community infrastructure.

## 19. Special Meeting Addresses Racial Attitudes

**Date:** December 23, 1945  
**Year:** 1945  
**Category:** Community  
**Event ID:** event-19

Amid shifting postwar social dynamics, a special meeting confronted white attitudes toward Black residents—an early example of community-level dialogue on race and equity in Great Barrington.

## 20. Church Renovations Begin

**Date:** January 19, 1947  
**Year:** 1947  
**Category:** Du Bois  
**Event ID:** event-20

On January 19, 1947, renovation work began to convert the cellar of the Clinton A.M.E. Zion Church into a functional basement, expanding the building’s usable space for congregational and community purposes.

**Explore the archive**

- [The Clinton Church history](https://www.duboisfreedomcenter.org/theclintonchurch-clintonamezionchurch-theduboisfreedomcenter) — Historic site; Du Bois Freedom Center.

## 21. “An Appeal to the World”

**Date:** October 23, 1947  
**Year:** 1947  
**Category:** Du Bois  
**Event ID:** event-21

On behalf of the NAACP, W. E. B. Du Bois submitted “An Appeal to the World” to the United Nations, denouncing racial injustice in the United States as a violation of human rights. This landmark action positioned the struggle for racial equality within the global movement for justice and peace.

**Explore the archive**

- [An Appeal to the World, 1947](https://www.loc.gov/exhibits/naacp/world-war-ii-and-the-post-war-years.html#obj11) — Document; Library of Congress · NAACP Records.

## 22. Du Bois Resigns from the NAACP

**Date:** October 28, 1948  
**Year:** 1948  
**Category:** Church History  
**Event ID:** event-22

Du Bois resigned from the NAACP for the second and final time, choosing to devote his energy to Pan-Africanism and global liberation. His decision marked a turning point toward a broader vision of freedom that transcended national boundaries.

## 23. Jolly Club #12

**Date:** November 6, 1948  
**Year:** 1948  
**Category:** Community  
**Event ID:** event-23

Led by Mrs. Pinkie Brooks, Jolly Club #12 fostered fellowship, service, and joy in post-war Great Barrington—strengthening community bonds and celebrating Black woman leadership.

## 24. Edna Dixon Hardy’s Wedding

**Date:** October 13, 1949  
**Year:** 1949  
**Category:** Community  
**Event ID:** event-24

Edna Dixon Hardy became the first Black woman in Berkshire County to have her wedding featured in the Berkshire Courier. The publication of her photo and story represented a quiet yet powerful act of recognition and equality during a time of limited Black visibility in local media.

## 25. Fire Damages Church Basement

**Date:** November 4, 1954  
**Year:** 1954  
**Category:** Community  
**Event ID:** event-25

A fire damaged the church basement and kitchen ($500) in 1954, but the community rebuilt—turning loss into renewal. Faith and solidarity kept the doors open and the mission alive.

## 26. Watch Night Fire Damages Parsonage

**Date:** December 31, 1954  
**Year:** 1954  
**Category:** Du Bois  
**Event ID:** event-26

A second fire during Watch Night services caused significant damage to the basement and parsonage, challenging the congregation yet again as it rebuilt its sacred spaces.

## 27. Offering Supports Montgomery Bus Boycott

**Date:** December 4, 1955  
**Year:** 1955  
**Category:** Du Bois  
**Event ID:** event-27

In a powerful act of solidarity with the growing Civil Rights Movement, the congregation contributed $19.59 to support those resisting segregation during the Montgomery Bus Boycott.

**Explore the archive**

- [Montgomery Bus Boycott](https://www.nps.gov/articles/montgomery-bus-boycott.htm) — Digital exhibit; National Park Service.
- [Civil rights era exhibition](https://loc.gov/exhibits/civil-rights-act/civil-rights-era.html) — Photo archive; Library of Congress.

## 28. Civil Rights Act Signed

**Date:** September 9, 1957  
**Year:** 1957  
**Category:** Du Bois  
**Event ID:** event-28

President Dwight D. Eisenhower signed the Civil Rights Act of 1957—the first civil rights legislation since Reconstruction. Designed to protect African American voting rights, especially in the segregated South, it created the Civil Rights Division in the Department of Justice and the U.S. Commission on Civil Rights. Though limited in enforcement, it marked a turning point and paved the way for the sweeping civil rights laws of the 1960s.

**Explore the archive**

- [Civil Rights Act of 1957](https://www.govinfo.gov/app/details/COMPS-340) — Document; U.S. Government Publishing Office.

## 29. Anniversary of the Passing of W. E. B. Du Bois

**Date:** August 27, 1963  
**Year:** 1963  
**Category:** Du Bois  
**Event ID:** event-29

August 27 marks the anniversary of the death of Dr. W. E. B. Du Bois, one of the most influential intellectuals and freedom fighters of the 20th century. He died in Accra, Ghana, at the age of 95, where he had spent the final years of his life in exile, invited by President Kwame Nkrumah to work on the [Encyclopedia Africana](https://www.blackpast.org/african-american-history/w-e-b-dubois-and-making-encyclopedia-africana-1909-1963/).

**Explore the archive**

- [Portrait of W. E. B. Du Bois, 1946](https://www.loc.gov/item/2004662838/) — Photo archive; Library of Congress.
- [The making of Encyclopedia Africana](https://www.blackpast.org/african-american-history/w-e-b-dubois-and-making-encyclopedia-africana-1909-1963/) — Article; BlackPast.

## 30. March on Washington for Jobs and Freedom

**Date:** August 28, 1963  
**Year:** 1963  
**Category:** Civil Rights  
**Event ID:** event-30

His passing occurred on the eve of the historic Civil Rights March on Washington for Jobs and Freedom, at which Roy Wilkins, Executive Secretary of the NAACP, addressed the 250,000 people gathered at the Lincoln Memorial and proclaimed: “[At the dawn of the 20th century, his was the voice that was calling to you to gather here today in this cause.](https://www.youtube.com/watch?v=W98BAu5w8AM&ab_channel=MotownRecords)”

**Photo**

- Image URL: <https://upload.wikimedia.org/wikipedia/commons/3/3d/View_of_Crowd_at_1963_March_on_Washington.jpg>
- Alt text: Crowd gathered on the National Mall during the March on Washington, August 28, 1963.
- Caption: Crowd gathered on the National Mall during the March on Washington, August 28, 1963.
- Credit: U.S. Information Agency · National Archives, via Wikimedia Commons. [Image source ↗](https://commons.wikimedia.org/wiki/File:View_of_Crowd_at_1963_March_on_Washington.jpg)
- Original source: <https://commons.wikimedia.org/wiki/File:View_of_Crowd_at_1963_March_on_Washington.jpg>

**Explore the archive**

- [March on Washington — original recording link (8:30)](https://www.youtube.com/watch?v=W98BAu5w8AM&t=510s) — Video; Motown Records · YouTube.
- [March on Washington photographs](https://www.loc.gov/item/2021640337/) — Photo archive; Library of Congress.

## 31. Du Bois Given a State Funeral in Ghana

**Date:** August 29–30, 1963  
**Year:** 1963  
**Category:** Du Bois  
**Event ID:** event-31

W. E. B. Du Bois was honored with [a state funeral in Ghana on August 29 and 30, 1963,](https://credo.library.umass.edu/view/full/mums312-i0790) just days after his death. The [ceremonies](https://credo.library.umass.edu/view/full/mums312-b277-i029) reflected the [high regard in which he was held](https://credo.library.umass.edu/view/full/mums312-b156-i262) across Africa and the African diaspora. Ghanaian President Kwame Nkrumah, who had welcomed Du Bois as a citizen and collaborator, [delivered a powerful eulogy](https://credo.library.umass.edu/view/pageturn/mums312-b160-i098/#page/3/mode/1up) calling him a “citizen of the world” and a “great African patriot” whose life was devoted to the liberation of oppressed people.

Dignitaries, scholars, and freedom fighters from across the globe attended the funeral, which was both a political and spiritual affirmation of Du Bois’s lifelong struggle for human rights, Black dignity, and Pan-African unity. His burial in Accra marked a final symbolic homecoming to the African continent. Today, the [W. E. B. Du Bois Centre for Pan-African Culture](https://webduboiscentreaccra.ghana-net.com/), located at his former home and burial site, continues to serve as a place of research, remembrance, and pilgrimage for those carrying forward his legacy.

**Explore the archive**

- [State funeral in Ghana](https://credo.library.umass.edu/view/full/mums312-i0790) — Photo archive; UMass Amherst · Credo.
- [Funeral ceremonies](https://credo.library.umass.edu/view/full/mums312-b277-i029) — Photo archive; UMass Amherst · Credo.
- [Kwame Nkrumah’s eulogy](https://credo.library.umass.edu/view/pageturn/mums312-b160-i098/#page/3/mode/1up) — Document; UMass Amherst · Credo.

## 32. Du Bois Homesite Dedicated

**Date:** October 18, 1969  
**Year:** 1969  
**Category:** Du Bois  
**Event ID:** event-32

The W. E. B. Du Bois Homesite in Great Barrington was dedicated in a ceremony led by Julian Bond and Ossie Davis. Despite local resistance, the dedication honored Du Bois’s legacy and affirmed his enduring importance to American and global history.

**Explore the archive**

- [Du Bois Boyhood Homesite](https://www.umass.edu/du-bois/homesite) — Historic site; UMass Amherst.
- [National historic landmark](https://www.nps.gov/places/massachusetts-web-du-bois-boyhood-homesite-great-barrington.htm) — Historic site; National Park Service.

## 33. W. E. B. Du Bois Papers at UMass Opened

**Date:** September 19, 1980  
**Year:** 1980  
**Category:** Du Bois  
**Event ID:** event-33

Seventeen years after Du Bois’s death, the University of Massachusetts Amherst officially opened his papers to the public. Secured through efforts led by Chancellor Randolph Bromery in the 1970s, the collection brought Du Bois’s intellectual legacy to Western Massachusetts. Today, the archive remains a cornerstone for scholars of Black history and thought.

**Explore the archive**

- [W. E. B. Du Bois Papers](https://www.library.umass.edu/about-w-e-b-du-bois/) — Digital archive; UMass Amherst Libraries.

## 34. Du Bois River Garden Dedicated

**Date:** September 28, 1980  
**Year:** 1980  
**Category:** Du Bois  
**Event ID:** event-34

In Great Barrington, the W. E. B. Du Bois River Garden Park was dedicated at the First Congregational Church, with Dr. David Graham Du Bois delivering the keynote. Du Bois often evoked rivers as symbols of justice and freedom—“born by a golden river,” he wrote of the Housatonic near his birthplace. The River Garden honors that vision, linking racial justice with environmental justice.

## 35. Edna Wilks Day Established

**Date:** December 12, 1982  
**Year:** 1982  
**Category:** Civil Rights  
**Event ID:** event-35

Edna Wilks was honored for more than forty years of service to the church, her recognition becoming an annual December tradition until her passing in 1997.

## 36. W. E. B. Du Bois Library Named

**Date:** October 5, 1994  
**Year:** 1994  
**Category:** Du Bois  
**Event ID:** event-36

The University of Massachusetts Amherst renamed its main library the W. E. B. Du Bois Library, commemorating his intellectual legacy and lifelong pursuit of truth. The renaming recognized Du Bois not only as a scholar but as one of the most profound thinkers in American history.

**Explore the archive**

- [Naming of the Du Bois Library](https://www.umass.edu/diversity/black-presence-project/web-du-bois) — Digital exhibit; UMass Amherst.

