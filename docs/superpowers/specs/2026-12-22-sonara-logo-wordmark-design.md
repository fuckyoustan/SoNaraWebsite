# Integrasi logo dan wordmark SoNara

## Tujuan

Gunakan karya visual yang Anda berikan secara konsisten tanpa mengubah arah desain SoNara yang telah disetujui. Karya berlatar hitam akan menjadi aset logo mandiri situs, sedangkan karya transparan akan menggantikan huruf pertama pada wordmark ringkas di header dan footer.

## Sasaran

- Mempertahankan karya visual yang diberikan tanpa perubahan.
- Menggunakan karya berlatar hitam untuk kebutuhan logo mandiri, termasuk favicon atau metadata bila formatnya mendukung.
- Menggabungkan mark transparan dengan teks `oNara` pada wordmark header dan footer. Mark berfungsi secara visual sebagai huruf `S`, dengan tata letak responsif dan nama yang dapat diakses tetap terjaga.
- Mempertahankan palet crimson/coral, tipografi, jarak, navigasi, dan struktur bagian yang ada.

## Bukan sasaran

- Tidak mendesain ulang halaman, hero, navigasi, atau bagian yang diimpor.
- Tidak membuat logo pengganti melalui generasi atau penelusuran ulang.
- Tidak mengubah tagline tetap maupun teks lainnya.

## Batasan

- Hanya dua file asli dari Anda yang boleh digunakan sebagai aset logo.
- File aset perlu disimpan di `public/` dengan nama yang stabil sebelum dipasang di situs.
- Halaman aktif dirangkai oleh `ImportedSections.astro` dengan header/footer React di `src/sections/section-01/App.jsx` dan `src/sections/section-12/App.jsx`. `public/logo.png` adalah aset logo mandiri yang dipakai bagian-bagian itu, sementara `public/favicon.svg` memuat favicon terpisah.
- Wordmark di header/footer harus tetap berfungsi pada layar sempit dan menyampaikan nama lengkap `SoNara` kepada teknologi bantu.

## Pendekatan yang dipertimbangkan

1. **Wordmark gabungan (pilihan):** letakkan mark transparan pada slot gambar dan tampilkan teks `oNara` di sebelahnya, dengan label aksesibilitas nama lengkap. Ini paling sesuai dengan permintaan visual dan menjaga wordmark tetap responsif.
2. **Satu gambar wordmark lengkap:** markup lebih sederhana, tetapi wordmark tidak dapat menyesuaikan teks secara terpisah dan kehilangan semantik teks yang berguna.
3. **Mark di samping teks lengkap:** jarak lebih mudah dijaga, tetapi tampilannya menjadi ikon di samping `SoNara`, bukan mark yang menggantikan huruf `S`.

## Rancangan implementasi

- Pastikan logo berlatar hitam yang Anda berikan menjadi aset mandiri di `public/logo.png` dan tetap dipakai oleh bagian yang memerlukan logo mandiri. Jangan menganggap file `logo.png` saat ini sama dengan kiriman baru tanpa memverifikasinya.
- Tambahkan karya transparan sebagai aset publik khusus untuk slot huruf pertama pada header/footer.
- Ubah header/footer React aktif (`src/sections/section-01/App.jsx` dan `src/sections/section-12/App.jsx`) agar memakai struktur visual yang sama: mark transparan diikuti `oNara`, dengan nama lengkap `SoNara` tersedia sebagai label aksesibilitas. `Header.astro` dan `Footer.astro` tidak dirender oleh halaman aktif.
- Perbarui metadata favicon di `BaseLayout.astro` agar memakai aset logo mandiri dalam format yang kompatibel dengan browser, sambil mempertahankan helper jalur dasar yang ada.
- Sesuaikan hanya ukuran dan perataan logo setempat sesuai proporsi intrinsik karya; jangan mengubah tata letak global atau token palet.
- Verifikasi dengan `npm run check` dan build produksi, lalu periksa diff serta semua referensi aset.

## Masukan yang masih diperlukan

Implementasi membutuhkan kedua file gambar asli tersedia sebagai file di workspace. Lampiran gambar pada chat tidak tampak sebagai file yang dapat dibaca alat coding. Logo berlatar hitam yang ada di `public/logo.png` juga tidak akan dianggap sebagai kiriman asli tanpa konfirmasi/verifikasi. Nama tujuan yang direncanakan: `public/logo.png` untuk versi berlatar hitam dan `public/sonara-s-mark.png` untuk versi transparan.
