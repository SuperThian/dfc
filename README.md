# DFC — Design 2: History in Motion

Implementasi lokal berdasarkan `DFC_History_in_Motion_Implementation_Brief.md`. Bahasa halaman: English. Tidak ada deployment atau perubahan pada file desain sebelumnya.

## File hasil

- `DFC_Timeline_Design2_History_in_Motion.html`: preview lengkap; buka langsung di browser. Koneksi internet diperlukan untuk foto asli dan GSAP, tetapi seluruh teks tetap tersedia offline.
- `DFC_Timeline_Design2_History_in_Motion.txt`: satu snippet mandiri untuk Squarespace; tidak memiliki doctype, html, head, atau body.
- `screenshots/index.html`: galeri 14 screenshot desktop 1440×900 dan mobile 390×844; hero, photo, typography, chapter, feature, archive, serta foto event lengkap.
- `assets/dfc/`: aset ilustrasi SVG (pack kedua `DFC_Scroll_Asset_Library` + SVG tambahan `extra/`). **Wajib diunggah/di-host** agar adegan muncul; lihat bagian Aset di bawah.
- `DFC_EVENT_ASSET_MAPPING.md`: audit aset kedua pack dan peta 36 event → aset utama/pendukung/animasi/aset yang masih kurang (dibuat otomatis dari `motion-src/scenes.py`).
- `DFC_EVENT_SPECIFIC_ASSET_REQUIREMENTS.md`: daftar ilustrasi tambahan yang diminta, lengkap dengan prompt produksi dan prioritas.
- `motion-src/`: sumber CSS/JS, generator deterministik, data pembanding hasil ekstraksi appendix, pengujian browser dan laporan JSON.

## Memasang di Squarespace

1. Gunakan halaman draft/test; jangan mengganti Design 1 atau langsung memublikasikan halaman produksi.
2. Tambahkan **Code Block**, pilih **HTML**, dan matikan **Display Source**.
3. Salin **seluruh isi TXT** ke Code Block. Satu instance per halaman; jangan menempelkan file preview HTML atau menggandakan root `dfc-history-motion`.
4. Gunakan section yang cukup lebar. Konten membatasi lebarnya sendiri hingga 1360–1440px; tidak melakukan viewport breakout.
5. Simpan draft dan uji pada preview di luar editor. Eksekusi JavaScript bergantung pada paket, izin dan konfigurasi Squarespace. Editor dapat menonaktifkan script; konten HTML tetap terbaca. Ketika script berjalan dan kelas `sqs-edit-mode` tersedia, mode arsip ringkas aktif otomatis.
6. Jika JavaScript inline Code Block diizinkan tetapi loader library dibatasi, tambahkan dua library berikut **berurutan** melalui Footer Code Injection di halaman test, sesuai izin paket:

   ```html
   <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
   <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/ScrollTrigger.min.js"></script>
   ```

   Loader mendeteksi library yang sudah tersedia. Jangan memuat versi lain bersamaan. Jika script inline Code Block diblokir, pindahkan isi `motion-src/motion.js` ke Footer Code Injection dan ganti hanya baris pengambilan root dengan `const root = document.getElementById('dfc-history-motion');`. Bungkus dengan tag `<script>` dan hapus initializer asli dari Code Block ketika memindahkannya. Pasang sesudah markup root; jangan menjalankan dua initializer sekaligus. Langkah ini hanya berlaku jika paket dan kebijakan situs mengizinkan JavaScript melalui Code Injection. Tanpa izin tersebut, versi HTML tetap menampilkan narasi dan indeks anchor, tetapi pencarian/mode arsip interaktif tidak tersedia.
7. Verifikasi header, announcement bar, footer, keyboard, mobile, dan lifecycle navigasi aktual di situs draft sebelum menyetujui publikasi.

**Batas verifikasi:** kompatibilitas sudah diperiksa melalui snippet yang terisolasi dan header Squarespace simulasi. Belum diuji di akun/editor/live site Squarespace yang sesungguhnya. Tidak ada klaim bahwa konfigurasi live telah terverifikasi.

## Aset ilustrasi (penting untuk Squarespace)

Code Block tidak bisa membawa file, jadi folder `assets/dfc/` harus di-host. Build default memakai path relatif `assets/dfc/` (cocok untuk preview lokal). Untuk Squarespace, build ulang dengan URL dasar tempat file di-host:

```powershell
$env:DFC_ASSET_BASE = "https://contoh.com/dfc-assets/"; python motion-src/build.py
```

Seluruh aset adegan adalah **SVG** (tajam di layar high-DPI). Satu-satunya raster di halaman tetap lima foto arsip asli, gambar hero dan logo. PNG kecil dari pack pertama (`asset/`) sengaja **tidak** dipakai: lebar aslinya hanya 38–419 px dan tepinya berhalo. Jika aset gagal dimuat, narasi dan semua fungsi tetap bekerja (ilustrasi bersifat dekoratif, `aria-hidden`).

Aset di `assets/dfc/extra/` digambar internal sebagai pengganti sementara (ditandai *interim* di mapping). Nama file adalah kontrak: ganti dengan karya final bernama sama tanpa mengubah kode.

## Header dan sticky navigation

Seluruh CSS dibatasi ke `#dfc-history-motion`. Tidak ada CSS global atau perubahan terhadap header/footer/body situs. Body style untuk font fallback dan margin nol hanya ada pada pembungkus preview standalone, bukan TXT.

Script membaca tinggi `#header` atau `.header-announcement-bar-wrapper` bila posisinya fixed/sticky, tanpa mengubah elemennya. Untuk header khusus, ubah nilai pertama dalam CSS snippet:

```css
#dfc-history-motion { --dfc-header-offset: 96px; }
```

Nilai default `0px`; nilai yang digunakan adalah maksimum konfigurasi dan tinggi header yang terukur. Scroll margin event memasukkan tinggi navigator. Bila ancestor Squarespace menggunakan overflow/transform yang membatasi sticky, navigator tetap berada dalam document flow dan indeks semua event tetap tersedia di akhir halaman. Jangan mengubah overflow global halaman untuk memaksa sticky. Uji konfigurasi layout section pada draft.

## Perilaku dan progressive enhancement

- 36 article semantic dalam empat chapter; semua paragraf, tanggal, kategori, inline link, atribusi dan 28 archive links berada dalam HTML awal.
- Hero memakai interior Clinton Church tahun 2015, dengan label dokumentasi kemudian dan tautan sumber. Lima foto event menggunakan `object-fit: contain`; tidak dipotong. Foto hero boleh cover.
- Event tanpa foto memakai kolom baca terpusat. Foto bergantian kanan/kiri, dengan DOM teks lebih dahulu. March on Washington menjadi feature lebar. Tinggi event mengikuti konten.
- Native vertical scrolling; tanpa scroll hijacking, spacer/pin, audio, WebGL, atau framework.
- Navigator menampilkan active year, progress relatif terhadap journey, empat chapter di desktop dan tombol Explore. Panel modal memakai native `<dialog>` untuk focus containment, Escape dan pengembalian fokus.
- Search meliputi tanggal, judul, tahun, kategori, narasi dan sumber; kata pencarian dapat digabungkan dengan kategori. Hasil tahun berulang dibedakan dengan tanggal dan judul. Filter hanya memfilter daftar hasil, tidak menyembunyikan cerita.
- Archive view memakai **DOM article yang sama**, dengan tombol untuk membuka narasi lengkap. Jump hasil/deep link kembali ke journey agar target terbuka. Hash stabil `#event-01` sampai `#event-36`; browser Back/Forward didukung.
- Reduced motion sistem dihormati sejak awal; tombol manual dapat mengurangi motion tambahan. Jika OS meminta reduced motion, tombol menunjukkan status sistem dan tidak dapat meniadakan preferensi OS.
- GSAP dan ScrollTrigger dipin ke **3.14.2**, dimuat async berurutan. URL keduanya memberikan HTTP 200 pada verifikasi. Keduanya berhasil dimuat dalam tes browser. Rujukan: [repository resmi GSAP](https://github.com/greensock/GSAP) dan [dokumentasi instalasi](https://gsap.com/docs/v3/Installation/).
- **Setiap event punya adegan ilustrasi sendiri** (panel komik retro dengan outline navy): 36 komposisi, 8 tata letak (side-r/side-l, collage, object, strip, panorama, scenic, halo di sekeliling foto asli) sehingga tinggi section mengikuti isi. Animasi mengikuti konteks: matahari/bulan melengkung mengikuti scroll, lonceng/awan/pohon bergerak independen, bangunan muncul lewat architectural mask reveal, gereja "terbangun" saat scroll (event 1886), ruang bawah tanah tergali (1947), bus berjalan dan roda berputar (1955), barisan massa maju (1963), mesin cetak mengeluarkan lembar (1910), tanda tangan tertulis (1957), perubahan siang→malam (1882, 1954) dan malam→fajar saat gereja dibangun kembali (1954), sungai mengalir (1980). Event wafat, kebakaran, dan kekerasan rasial (8 event) memakai gerak tenang: hanya fade, api/asap sangat lambat, palet sedikit lebih kalem, tanpa pop atau goyangan. Loop ambient hanya berjalan ketika adegan berada di layar. Di mobile hanya entrance ringan (tanpa parallax/loop); reduced motion mematikan semuanya.
- Motion desktop (GSAP + ScrollTrigger, scrub): intro hero sinematik, matahari DFC berputar, frame pembuka "Travel forward through 165 years" (adegan malam bergerak parallax, kereta, empat pemberhentian chapter), chapter "curtain", pita pemandangan parallax tiap chapter (tanpa kereta), tahun event "terisi" seperti cairan, foto dengan mask reveal + parallax, feature March on Washington membesar, spine timeline, odometer tahun aktif, kursor kustom dan tombol magnetik. Reveal berbasis CSS + scroll tick tetap jalan bila CDN GSAP gagal.
- Font: Fraunces + Instrument Sans dimuat dari Google Fonts (fallback Georgia/system-ui bila gagal).
- Baseline tidak menyembunyikan teks. Tanpa JS: seluruh cerita, caption, sumber dan native event index tetap tersedia. Tanpa CDN: navigasi, pencarian, progress dan active year tetap berjalan. Tanpa gambar: caption/sumber tetap tersedia dan pesan fallback menggantikan foto event.
- Listener scroll passive dengan requestAnimationFrame. ResizeObserver, resize/orientation, font dan image load memperbarui ukuran. Match-media/context GSAP hanya membersihkan trigger milik blok ini. Penghapusan root membersihkan listener, observer dan animasi; initializer ulang pada root yang sama membersihkan instance sebelumnya.

## Integritas data dan catatan editorial

Data diekstrak dari appendix secara deterministik, tanpa menulis ulang narasi. Jumlah kategori: Church History 10, Du Bois 16, Community 8, Civil Rights 2. Lima foto event dan 28 archive links terjaga; hero memakai ulang foto gereja dengan atribusi terpisah.

Kategori yang tampak tidak lazim **tetap dipertahankan**, misalnya:

- `event-03` pembelian lot Elm Street: Du Bois.
- `event-06` cornerstone gereja: Community.
- `event-11` Atlanta Race Riot dan `event-13` presentasi AHA: Church History.
- `event-20` renovasi gereja dan `event-28` Civil Rights Act: Du Bois.
- `event-35` Edna Wilks Day: Civil Rights.

Terdapat dua entry berbeda tentang The Crisis pada January dan November 1910, serta dua resignation NAACP pada 1934 dan 1948. Keduanya tetap terpisah sesuai sumber. Nama event-29 menggunakan “Anniversary” pada tanggal tahun wafat; tidak dikoreksi. Ini catatan untuk peninjauan editorial DFC, bukan hasil fact-check baru. Foto beberapa event adalah dokumentasi era kemudian; caption asli menjelaskannya. Hak penggunaan foto dan kebenaran historis tidak diverifikasi ulang. Tautan asli tidak diganti meskipun suatu layanan eksternal dapat berubah atau menolak akses.

Judul chapter merupakan pengelompokan editorial sesuai brief, bukan kategori resmi DFC. Penutup memakai teks Design 1 yang tersedia. Tidak ditambahkan fakta historis atau destination CTA baru.

## Menjalankan ulang

Python 3 (standard library), Node.js dan Chrome diperlukan untuk tooling; website hasil tidak membutuhkan build tool saat digunakan.

```powershell
python motion-src/build.py
npm install --no-save --package-lock=false playwright @axe-core/playwright
node motion-src/test.mjs
```

Test script menjalankan server HTTP loopback sementara, Chrome headless, dan menutup keduanya setelah selesai. Jalur executable Chrome pada script dapat disesuaikan. `test-results.json` mencatat hasil aktual; screenshot ditulis ke `screenshots/`.

## Pengujian

**Run final: 12 Desember 2026 — ALL TESTS PASSED (61 pemeriksaan).** Chrome headless dengan Playwright, melalui HTTP lokal. Laporan mesin: `motion-src/test-results.json`. Screenshot desktop/mobile juga diperiksa secara visual.

| Viewport | Journey: seluruh 36 event dan chapter | Archive: seluruh 36 ringkasan |
|---|---|---|
| 320×568 | Lulus; tanpa horizontal overflow/teks terpotong | Lulus; tahun tidak membungkus |
| 390×844 | Lulus; tanpa horizontal overflow/teks terpotong | Lulus; tahun tidak membungkus |
| 768×1024 | Lulus; tanpa horizontal overflow/teks terpotong | Lulus; tahun tidak membungkus |
| 1024×768 | Lulus; tanpa horizontal overflow/teks terpotong | Lulus; tahun tidak membungkus |
| 1280×720 | Lulus; tanpa horizontal overflow/teks terpotong | Lulus; tahun tidak membungkus |
| 1440×900 | Lulus; tanpa horizontal overflow/teks terpotong | Lulus; tahun tidak membungkus |
| 1920×1080 | Lulus; tanpa horizontal overflow/teks terpotong | Lulus; tahun tidak membungkus |

Hasil khusus pembaruan adegan ilustrasi (otomatis, Chrome headless 1440×900 dan lebar 768/390/320):

- 36 dari 36 event memiliki adegan sendiri (≥3 aset); tidak ada dua event dengan susunan aset identik; 8 tata letak berbeda.
- Tidak ada gambar ilustrasi yang gagal dimuat; adegan adalah SVG, kecuali 7 "plate" dari `master-assets` (WebP, dikonversi tanpa diperbesar) dan 3 panorama untuk transisi rel.
- Tinggi event tidak melebihi 1,7 layar pada 1440×900 (kecuali dua event dengan narasi 1.300–1.500 karakter). Rentang terukur 535–1.459 px desktop.
- Adegan tidak pernah menutupi teks. Angka tahun satu baris pada 1440/768/390/320, letter-spacing normal (−0,012em, bukan −0,07em), ukuran 80–112 px di desktop.
- Gerak benar-benar mengikuti scroll (transform matahari berubah saat scroll); loop hanya aktif pada adegan yang sedang tampil; kereta selalu bergerak ke kanan (maju) dan menghadap kanan.

Hasil fungsional:

- Tepat 36 event, 5 foto event, dan 28 archive links. Semua judul, tanggal, kategori, paragraf, inline/archive/source URLs, caption dan alt cocok dengan appendix. Semua foto asli, hero dan logo berhasil dimuat pada run final.
- Ketiga file HTML lama identik dengan hash SHA-256 awal; Design 1 tidak berubah. TXT identik dengan root snippet pada preview dan tidak memiliki document wrapper.
- Search gabungan kategori, hasil tahun berulang, empty state, reset, focus trap, Escape, focus return, ekspansi arsip desktop/mobile dan jump hasil pencarian: lulus.
- Seluruh 36 deep link menyinkronkan tahun aktif. Browser Back/Forward: lulus. Progress mencapai 100% pada akhir journey.
- Reduced motion manual/sistem: lulus. Resize tidak menggandakan trigger. Inisialisasi ulang mempertahankan 36 kontrol; penghapusan root membersihkan trigger sendiri dan tidak menghapus trigger milik halaman lain.
- Header fixed simulasi setinggi 96px: tinggi terukur, target tidak tertutup. Style inline body/header host tidak berubah. Wrapper dengan overflow/transform: seluruh narasi tetap terbaca.
- JavaScript disabled, GSAP CDN blocked, image failure, serta reduced motion: seluruh 36 narasi tetap terbaca. Indeks tanpa JS dan pesan fallback foto ikut diperiksa.
- Touch emulation 390×844: Explore → pencarian → jump berhasil.
- Axe WCAG 2.1 AA pada journey, dialog, dan archive: **0 violations**. Error JavaScript implementasi: **0**.

Batas pengujian: FPS/kehalusan di perangkat sungguhan tidak diukur (renderer headless tanpa GPU). Aset `extra/` masih pengganti sementara dan beberapa event menunggu ilustrasi khusus (lihat `DFC_EVENT_SPECIFIC_ASSET_REQUIREMENTS.md`). Pengujian otomatis bukan sertifikasi aksesibilitas. Pengujian pembaca layar dengan manusia, perangkat mobile fisik, Safari/iOS, Firefox, serta Squarespace live tetap membutuhkan verifikasi lanjutan. Link archive dipertahankan dan dicocokkan dengan appendix; seluruh tujuan eksternal tidak diaudit satu per satu.


## Revisi: arah kereta, pembuka, dan layout chapter
- **Kereta dipertahankan dan selalu maju.** Dipakai sebagai motif perjalanan: satu di frame pembuka dan satu di tiap transisi antar-chapter ("Next stop 1900 / 1945 / 1963"). Posisinya mengikuti scroll ke bawah dari kiri ke kanan, menghadap kanan, roda berputar searah maju, latar justru bergeser ke arah berlawanan sehingga terbaca maju. Reduced motion: kereta diam di tengah.
- **Split "36 moments. One continuing legacy." + daftar empat chapter dihapus** (HTML, CSS, JS, test). Diganti `.dfc-depart`: frame malam sinematik (`moonlit_village_church_and_lanterns`), judul "Travel forward through 165 years.", dan empat pemberhentian chapter berupa papan stasiun, bukan daftar isi.
- **Plate dari `master-assets`** dipakai hanya bila tahun/topiknya jelas cocok: 1849 (event 02), 1886 (06), 1947 (20), 1955 (27), 1980 (34). **Plate 1910 dan 1994 sengaja TIDAK dipakai** karena menggambar sosok/potret yang menyerupai tokoh nyata (aturan: jangan mengarang wajah tokoh); event 15 dan 36 tetap memakai adegan SVG. Plate 1994 juga konsep generik, bukan gedung asli. Dikonversi ke WebP 1100 px (native 1448, tidak diperbesar). 1883 *sewing society* tidak dipakai karena tidak ada event 1883 yang cocok. Wajah pada plate yang dipakai adalah ilustrasi generik, bukan tokoh nyata.
- Panorama `charming_historic_main_street`, `retro_comic_hillside_landscape`, `vibrant_cartoon_town_street` dipakai di transisi rel. Aset `04`-`06` (crop kecil 67-337 px) tidak dipakai: terlalu kecil dan berfringe.
- Aset WebP berada di `assets/dfc/master/` dan harus ikut di-host bersama SVG.

## Revisi konten, kategori, dan performa (Desember 2026)
Semua perubahan editorial ada di `motion-src/revisions.py`; appendix brief tidak diubah. Catatan keputusan yang butuh persetujuan client: **`DFC_CONTENT_REVISION_REVIEW.md`**.
- **Historical Chronology menjadi Historical Timeline** (heading, `<title>`, label ARIA, teks pencarian).
- **Event baru** (id stabil, permalink lama tidak berubah): `event-37` W.E.B. Du Bois Is Born (23 Februari 1868) dan `event-38` Early Life in Great Barrington (1868–1885). Total 38 event, 33 archive link. Kelulusan Great Barrington High School (1884) dan keberangkatan ke Fisk University (1885) dimasukkan ke narasi `event-38` (bukan event baru), berdasarkan empat sumber yang diverifikasi klien (UMass, Stanford Encyclopedia of Philosophy, Harvard, Library of Congress). Tidak ada klaim peringkat kelas. Ilustrasi kedua event baru tetap generik.
- **Event wafat** (event-29) menjadi "W.E.B. Du Bois Passes Away", 27 Agustus 1963; tidak ada duplikat.
- **Titik awal 1868 (butuh persetujuan client):** rentang hero, odometer, "134 years" (1868–2002), chapter 1 (1868–1896) dan progress mulai 1868. Event 1829 dan 1849 tetap ada sebagai blok **Historical roots** yang tertutup, terbuka lewat Explore, indeks event, permalink, dan Archive View. Untuk kembali ke 1829: `START_YEAR_1868 = False`.
- **Kategori baru** (diaudit per event dari narasi, bukan rename massal): Black History 10, W.E.B. Du Bois 16, Clinton A.M.E. Zion Church 12, Others 0 (kategori tetap tersedia; Event 28 Civil Rights Act dipindah ke Black History). Tabel dasar keputusan ada di review doc.
- **Penamaan:** tokoh utama ditulis W.E.B. Du Bois dengan non-breaking space, sehingga nama tidak terpotong. Nama institusi (Library, Papers, Centre, Homesite, River Garden), judul link sumber, dan kutipan tetap ejaan aslinya.
- **Performa** (diukur headless Chrome tanpa GPU, build lama vs baru dalam kondisi sama; angka absolut tidak mewakili perangkat nyata, hanya perbandingannya): ScrollTrigger 222 menjadi 52; transfer awal 1740 menjadi 788 KB desktop dan 1747 menjadi 591 KB mobile; total setelah scroll penuh 4095 menjadi 2610 KB; DOM mobile 2350 menjadi 1843 node; karakter split mobile 376 menjadi 42; median frame desktop 101 menjadi 50 ms, mobile 50 menjadi 33 ms. Caranya: satu timeline per adegan, fill tahun dihitung di tick yang sudah ada, layer parallax memakai transform (bukan background-position), nav tanpa backdrop blur, mix-blend/filter dihapus, `will-change` dihapus dari karakter split, WebP responsif (`srcset`) untuk plate/panorama/foto Squarespace, panorama rel dimuat hanya saat mendekat, grain dan cincin hero berhenti di luar viewport, split kata/karakter dimatikan di mobile.
- **Test:** `node motion-src/test.mjs` lulus semua (80 pemeriksaan, 0 error JS), termasuk konten (38 event, id stabil, narasi asli utuh kecuali event 29), kategori, nama tidak terpotong, tanpa overflow di 7 viewport, Explore membuka event 1829/1849, dan batas performa. Belum diuji: Squarespace asli, perangkat nyata, dan fps nyata.

## Scroll performance fix (profiling-based)

- **Root cause (measured with CDP Performance metrics and a CPU profile):** the scroll tick wrote the CSS custom property `--sp` on `.dfc-story`, the ancestor of the whole page. Every scroll frame therefore invalidated style for about 8,800 nodes. Style recalculation took about 87 s over one full scroll in headless Chrome (≈ 85% of all main-thread time), and 600+ long tasks resulted.
- **Fix:** the spine fill now gets its `transform: scaleY()` directly on the leaf element. The tick also no longer performs layout reads (header offset, nav height and rail geometry are cached in `measure()`, which already runs on resize/refresh), and skips DOM writes when a value did not change. The dusk/night sky shift is now animated on the small `.dfc-sky` element instead of the whole stage.
- Visuals, motion, content and Reduce Motion behaviour are unchanged.

## Automatic bandwidth optimization

No modes or buttons were added. Measured transferred bytes (headless Chrome, uncompressed local server, no hero/logo from the Squarespace CDN):

| | Before | After |
|---|---|---|
| Desktop first load | 791 KB | 643 KB |
| Mobile first load (3x DPR) | 793 KB | 451 KB |
| Mobile, full scroll | 3,621 KB | 2,382 KB |
| Desktop, full scroll | 2,790 KB | 2,791 KB (everything is still fetched if you read it all) |

Changes: the mobile rail panoramas were loading the desktop file because a later CSS rule overrode the media query; chapter and scene parallax SVGs now load only when their chapter is within ~1,600 px; plates got an extra 860 px variant; the dimmed intro background uses the 900 px file on small screens; scene images start loading 1,500 px ahead in every browser. Layout dimensions were already reserved (width/height and aspect-ratio), so no layout shift was added.

## River Garden date and attribution update

- Event 34 (id/permalink unchanged) is now dated **September 28, 2002**, as approved by the client, per https://gbriverwalk.org/historic-places/du-bois-river-park/ (linked in the event). It now sits after the 1994 event, so the journey is 1868–2002 (134 years); chapter 4 reads 1963–2002; hero, odometer, ribbon, intro and coda copy follow. "Thirty-six moments" in the intro now reads "thirty-eight".
- Each archival photograph now has a small rights line (author, date, status as stated on the linked record, source link). See `DFC_HISTORICAL_ACCURACY_AND_PHOTO_REVIEW.md` for unresolved historical and permission items.
