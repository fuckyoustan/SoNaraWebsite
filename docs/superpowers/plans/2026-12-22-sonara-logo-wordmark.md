# Rencana implementasi logo dan wordmark SoNara

> **Untuk agen implementasi:** WAJIB memakai `superpowers:executing-plans` untuk menjalankan rencana ini per tugas. Gunakan kotak centang (`- [ ]`) untuk melacak langkah.

**Tujuan:** Gunakan aset logo berlatar hitam yang disediakan sebagai logo mandiri situs dan favicon, serta pasang mark transparan sebagai huruf `S` pada wordmark header/footer.

**Arsitektur:** Halaman aktif dirender melalui `ImportedSections.astro`, yang meneruskan sumber aset kepada komponen React pada section 01, 09, dan 12. Pertahankan logo mandiri sebagai aset terpisah; teruskan mark transparan hanya ke wordmark header/footer, dengan teks `oNara` dan label aksesibilitas nama penuh `SoNara`.

**Teknologi:** Astro, React 19, TypeScript, CSS yang sudah ada, Playwright, dan file statis di `public/`. Tidak menambah dependensi atau membuat ulang karya visual.

**Spesifikasi:** `docs/superpowers/specs/2026-12-22-sonara-logo-wordmark-design.md`

## Batasan global

- Hanya gunakan dua file gambar asli yang diberikan pemilik; jangan menggambar, menggenerasi, atau menelusuri ulang logo.
- Simpan logo berlatar hitam di `public/sonara-logo.png` dan mark transparan di `public/sonara-s-mark.png`.
- Jangan menganggap aset `public/logo.png` atau `public/favicon-128.png` yang ada sebagai salah satu kiriman tanpa verifikasi.
- Pertahankan palet crimson/coral, tipografi, struktur halaman, tautan, dan konten yang sudah ada.
- Gunakan `withBase()` untuk seluruh URL aset agar root dan GitHub Pages subpath tetap didukung.
- Jangan mengirim screenshot ke chat.
- Jangan staging seluruh repo; file skill `.opencode/skills/` yang tidak terkait adalah perubahan yang harus tetap tidak tersentuh.

## Fokus peninjauan

1. Aset transparan yang salah jalur atau gagal dimuat dapat menghilangkan huruf pertama wordmark. Tes: periksa status respons, `naturalWidth`, dan URL aset mark pada header serta footer.
2. Path root dan subpath dapat berbeda sehingga logo atau favicon rusak hanya di GitHub Pages. Tes: jalankan kontrak aset pada build root dan `PUBLIC_SITE_URL=https://fuckyoustan.github.io/SoNaraWebsite/`.
3. Penggantian huruf dapat membuat nama merek tidak terbaca oleh pembaca layar. Tes: pastikan link header/footer tetap memiliki accessible name lengkap yang memuat `SoNara`, sementara teks visualnya adalah `oNara`.
4. Perubahan ukuran gambar dapat menggeser tinggi header atau menyebabkan overflow layar kecil. Tes: periksa bounds header/wordmark pada 320px dan 390px serta pastikan tidak ada overflow horizontal.
5. Favicon dapat tetap memakai artwork lama setelah logo halaman diganti. Tes: periksa `link[rel="icon"]` mengarah ke `sonara-logo.png` dan file tersebut dapat dimuat.

---

## Tanggung jawab file

- `public/sonara-logo.png`: aset asli berlatar hitam untuk logo mandiri dan favicon.
- `public/sonara-s-mark.png`: aset asli transparan untuk huruf `S` pada wordmark header/footer.
- `src/components/site/ImportedSections.astro`: teruskan URL berbasis `withBase()` untuk logo mandiri dan mark transparan.
- `src/sections/section-01/App.jsx`, `src/sections/section-01/style.css`: wordmark header.
- `src/sections/section-12/App.jsx`, `src/sections/section-12/style.css`: wordmark footer.
- `src/sections/section-09/App.jsx`: tetap memakai logo mandiri berlatar hitam di pusat diagram fitur.
- `src/layouts/BaseLayout.astro`: deklarasi favicon berbasis logo baru.
- `tests/browser/brand-assets.spec.ts`: kontrak aksesibilitas, pemuatan aset, favicon, dan layout responsif.

### Tugas 1: Integrasi aset logo dan wordmark

**Berkas:** Buat `public/sonara-logo.png`, `public/sonara-s-mark.png`, `tests/browser/brand-assets.spec.ts`; ubah `src/components/site/ImportedSections.astro`, `src/sections/section-01/{App.jsx,style.css}`, `src/sections/section-09/App.jsx`, `src/sections/section-12/{App.jsx,style.css}`, dan `src/layouts/BaseLayout.astro`.

**Antarmuka:** `ImportedSections.astro` menghasilkan dua properti string pada `sectionProps`: `logoSrc = withBase('/sonara-logo.png')` dan `wordmarkMarkSrc = withBase('/sonara-s-mark.png')`. Section 01 dan 12 memakai `wordmarkMarkSrc` pada gambar dekoratif dengan `alt=""`, menampilkan teks visual `oNara`, dan mempertahankan label link aksesibel penuh yang sudah ada (`SoNara overview` dan `SoNara, back to overview`). Section 09 tetap memakai `logoSrc`.

- [ ] **Langkah 1: Tulis tes browser yang gagal untuk kontrak wordmark dan aset.** Buat `tests/browser/brand-assets.spec.ts`. Pastikan link `.sonara-header .brand` dan `.footer-brand` memiliki accessible name yang menyebut `SoNara`, keduanya menampilkan teks visual `oNara`, mark transparan merujuk ke `sonara-s-mark.png` dan berhasil dimuat (`naturalWidth > 0`), logo mandiri section 09 memakai `sonara-logo.png`, serta favicon memakai `sonara-logo.png`. Tambahkan tes bounds pada viewport 320px dan 390px untuk memastikan wordmark terlihat dan lebar dokumen tidak melampaui viewport.

- [ ] **Langkah 2: Jalankan tes baru sebelum implementasi.** Jalankan `npm run build`, lalu `npx playwright test tests/browser/brand-assets.spec.ts --reporter=line`. Hasil yang diharapkan: tes gagal karena prop mark, markup wordmark, dan deklarasi favicon baru belum ada. Jika ada selector yang keliru terhadap DOM aktif, koreksi tes sebelum mengubah kode.

- [ ] **Langkah 3: Pasang file asli dan ubah markup serta styling.** Pastikan kedua gambar asli tersedia; bila belum, berhenti dan minta pemilik menaruh file berlatar hitam di `public/sonara-logo.png` dan file transparan di `public/sonara-s-mark.png`. Jangan menyalin aset yang tidak dapat diverifikasi. Teruskan kedua path dengan `withBase()` dari `ImportedSections.astro`. Ganti elemen gambar header/footer menjadi mark transparan di samping teks `oNara`, dengan label aksesibel yang mempertahankan nama `SoNara`. Tambahkan aturan lokal untuk mempertahankan proporsi gambar, baseline, tinggi header/footer saat ini, dan tidak memotong mark. Arahkan section 09 ke logo mandiri baru dan ubah deklarasi favicon `BaseLayout.astro` ke `withBase('/sonara-logo.png')` dengan tipe PNG. Jangan mengubah `og-image.png` atau logo hero.

- [ ] **Langkah 4: Jalankan tes kontrak pada hasil implementasi.** Jalankan `npm run build`, kemudian `npx playwright test tests/browser/brand-assets.spec.ts --reporter=line`. Hasil yang diharapkan: seluruh tes baru lulus, kedua aset merespons sukses, dan tidak ada overflow pada ukuran yang diuji.

- [ ] **Langkah 5: Verifikasi keseluruhan dan subpath.** Jalankan `npm test`, `npm run check`, build produksi tersemat `npx --yes --package=node@22.24.0 -c "npm run build"`, serta seluruh `npx playwright test --reporter=line` pada root. Lalu, dalam PowerShell, simpan nilai lama `$env:PUBLIC_SITE_URL`, set ke `https://fuckyoustan.github.io/SoNaraWebsite/`, jalankan build dan tes `brand-assets.spec.ts`, kemudian pulihkan nilai environment sebelumnya dalam blok `finally`. Pastikan aset tetap memakai `/SoNaraWebsite/` dan semua tes lulus. Jalankan `git diff --check`.

- [ ] **Langkah 6: Commit dan push perubahan yang diminta.** Stage hanya dua aset baru, berkas implementasi, tes, dan dokumen rancangan/rencana ini. Buat commit `feat: integrate SoNara logo wordmark`. Push non-forced ke `origin main` sesuai otorisasi pemilik yang sudah ada. Verifikasi `git ls-remote origin refs/heads/main` sama dengan `git rev-parse HEAD` dan laporkan hasil serta status perubahan tanpa mengubah berkas tak terkait.

## Pemeriksaan mandiri rencana

- Semua keputusan visual dalam spesifikasi terhubung ke langkah implementasi: logo mandiri, mark sebagai huruf `S`, accessible name, path dasar, dan preservasi desain.
- Arsitektur menargetkan React section yang benar-benar digunakan halaman utama; komponen Astro `Header.astro` dan `Footer.astro` tidak diubah.
- Aset menjadi prasyarat nyata; implementasi harus berhenti daripada membuat atau menebak gambar pengganti.
- Tes mencakup aksesibilitas, pemuatan aset, favicon, responsivitas, root, dan subpath. Tidak ada dependensi baru.
