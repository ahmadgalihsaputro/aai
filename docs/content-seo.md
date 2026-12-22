# Content, Product Taxonomy & SEO

**Versi 1.1 | Source baseline publik; copy proposal, bukan persetujuan resmi.** Jangan mengutip banyak teks situs lama. Gunakan versi orisinal, ringkas, dan faktual.

## 1. Fakta publik yang dapat dijadikan baseline

| Ref | Fakta yang disebut situs resmi | Source | Ketentuan |
| --- | --- | --- | --- |
| C01 | PT. Auto Aska Indonesia bergerak dalam manufaktur otomotif, berdiri sejak 2012. | https://autoaska.co.id/ | Jangan menambah penghargaan/kapasitas yang belum konfirmasi. |
| C02 | Ada Auto Mobile Part Division dan Robot System Division. | https://autoaska.co.id/ ; https://autoaska.co.id/about/ | Gunakan nama konsisten. |
| C03 | Operasional/lokasi perusahaan di Suryacipta City of Industry, Karawang, Jawa Barat. | https://autoaska.co.id/about/ | Alamat/telepon email cek ulang sebelum publikasi. |
| C04 | Situs mencantumkan fasilitas stamping/press 3000 TRF, 1600 TRF dan 800 BLK, serta 3000 Ton Transfer Press pada homepage. | https://autoaska.co.id/stamping-area/ ; https://autoaska.co.id/ | Pertahankan nama 800 BLK; jangan menebak fungsi/capacity selain yang resmi. |
| C05 | Halaman Welding menyebut Robot ARC Welding dan Robot Spot Welding. | https://autoaska.co.id/area-welding/ | Jumlah unit/tipe mesin mungkin berubah; tidak tampilkan angka di demo. |
| C06 | Halaman fasilitas/produk Robot System memuat ARCWELDING SYSTEM dan SPOTWELDING SYSTEM. | https://autoaska.co.id/fasilitas-produk/ | Jangan mengarang sertifikasi, product guarantees, atau daftar klien. |
| C07 | Website publik mencantumkan info@autoaska.co.id, (0267) 863-7771, Suryacipta City of Industry, Jl. Surya Utama Kav. 1-44, Desa Kutanegara, Kec. Ciampel, Karawang 41363. | https://autoaska.co.id/ ; https://autoaska.co.id/about/ | Tampilkan informasi publik saja; tidak ada form submit atau menghubungi secara otomatis. |

Situs publik berhasil ditinjau tanggal 22 Desember 2026 melalui hasil pencarian/web; beberapa konten berasal dari crawl lama, sehingga berstatus **publicly-listed**, bukan verifikasi fasilitas terbaru atau izin resmi perusahaan. User menambahkan bidang automotive body parts dan assembly melalui percakapan dan hanya menyediakan logo. Agent riset nama/foto dari web resmi. Jangan mengaitkan ke OEM/model tertentu tanpa bukti.

### Data statuses
- `publicly-listed`: sumber publik tercatat.
- `illustrative`: kategori/model/foto konsep, tidak menyatakan produk aktual.
- `verified-internal`: user memberikan verifikasi yang dapat dicatat dan izin penggunaan sesuai scope; jangan menandai ini sekadar karena user bekerja pada perusahaan.
- `pending`: jangan tampil sebagai fakta; boleh dalam register internal, tidak di content publik output.

Tanda "Ilustrasi", "Prototipe internal", atau status yang jelas harus dekat dengan area yang berpotensi disalahpahami, bukan hanya disclaimer tersembunyi footer. Jangan mencantumkan presiden direktur, investasi, jumlah mesin, client logo, sertifikasi atau target produksi sampai validasi terkini dan izin.

## 2. Copy starter homepage (ID)

### Hero
**H1:** Presisi di setiap komponen.  
**Subheadline:** Manufaktur komponen otomotif dan sistem robotik untuk kebutuhan industri.  
**CTA:** Eksplorasi komponen  
**Secondary CTA:** Lihat kapabilitas  
**Viewer caption:** Visualisasi Mitsubishi Xpander (jika model Xpander yang sah digunakan) atau MPV ilustratif (jika proxy). Eksplorasi kelompok komponen bodi; pemetaan produk OEM belum terverifikasi.

### Profil
**Judul:** Dari komponen hingga assembly.  
**Isi:** PT. Auto Aska Indonesia bergerak di bidang manufaktur otomotif dan sistem robotik sejak 2012, berlokasi di Karawang, Jawa Barat. (C01–C03)

### Kapabilitas
**Judul:** Kapabilitas manufaktur  
- Stamping & Press — Fasilitas pembentukan komponen logam; 3000 TRF, 1600 TRF dan 800 BLK sebagai nama fasilitas yang tercantum. (C04)
- Welding & Assembly — Proses penyambungan dan perakitan komponen; fasilitas robot spot dan arc welding. (C05; assembly berasal dari konteks user.)
- Fasilitas pendukung — Area mekanik dan pengiriman yang tercantum pada navigasi situs resmi. Deskripsi netral; jangan menambah metode lean, metrik kualitas atau lead time tanpa izin.

### Divisi
- **Auto Mobile Part Division:** Manufaktur komponen otomotif melalui kegiatan produksi seperti stamping dan welding. (C02, C04–C05)
- **Robot System Division:** Kapabilitas sistem robotik, termasuk aplikasi arc welding dan spot welding yang ditampilkan situs resmi. (C02, C06)
- CTA: "Lihat kapabilitas" menuju #capabilities atau buka detail inline yang benar.

### Kontak
**Judul:** Hubungi Auto Aska Indonesia  
**Isi:** Informasi kontak perusahaan yang tercantum di situs resmi (C07). Untuk prototipe ini, tidak ada pengiriman pesan atau data. Tampilkan teks kontak yang bisa disalin secara manual; jika copy button, berfungsi dan tidak membuat request.

### Footer
PT. Auto Aska Indonesia — Prototipe redesign internal; bukan situs resmi.  
Model dan kelompok komponen yang berlabel ilustrasi tidak menyatakan pemasokan ke merek/model kendaraan tertentu.

## 3. Contoh metadata part

Enam id dan offset mengikuti [3d-spec.md](3d-spec.md) serta assets/components/catalog.json. ASKA Corporation memuat Cowl Assy, Lower Back, Frame Sub Assy (https://www.aska.co.jp/product/), Center Pillar (https://www.aska.co.jp/saiyo/carparts/), dan pillar/crossmember/roof (https://www.aska.co.jp/business-automotive/). Ini referensi perusahaan induk; tidak membuktikan pabrik Indonesia atau model Xpander. Jika nama tersebut dipakai, tandai "Referensi ASKA Corporation" dan jangan klaim pemasok. Tampilkan nama Indonesia/istilah teknik umum. Copy tiap part 1–2 kalimat yang menyampaikan fungsi ilustratif, kategori, konteks proses umum. Misalnya untuk roof-panel: "Ilustrasi panel bagian atas bodi kendaraan. Contoh kelompok komponen yang dapat dibentuk melalui proses stamping." Status ilustrasi. Jangan mengatakan Autoaska menghasilkan panel ini pada Xpander sebelum ada bukti.

Jika daftar actual approved nanti tersedia: buat mapping `partId → nama produk publik → kategori → proses → sumber izin → foto/public asset`. Jika ada model part yang tidak produksi Autoaska, label "Komponen konteks visual" atau exclude dari selectable catalog. Tidak memberi nomor internal atau geometry produksi.

## 4. SEO Fase A

- Metadata static: title `Auto Aska Indonesia | Prototipe Website`, description singkat akurat, html lang=id, one h1, heading hierarchy, alt image, link anchor semantik.
- Demo `robots: noindex, nofollow` dan robots.txt disallow all; ini bukan security/access control. Tidak daftarkan search console, analytics, sitemap publik/canonical ke website asli. **Jangan deploy.**
- Copy utama di static HTML agar tetap terlihat tanpa JS; link navigasi tidak harus menyalakan Canvas.
- Tidak menggunakan JSON-LD yang mengesankan demo sebagai official site atau menghubungkan OEM. Tidak membuat testimonial/review palsu.

## 5. Roadmap SEO untuk Fase B/C (setelah approval)

Route statis dengan unique title/description, slug yang jelas, internal links, canonical domain resmi setelah authorisasi, OG image yang diizinkan, sitemap, robots sesuai keadaan, structured data Organization dan Breadcrumb bila fakta disetujui. Hreflang hanya saat semua locale lengkap. Redirect 301 harus di-hosting berdasarkan inventory sumber lama, bukan diarahkan semua ke homepage.

| Navigasi lama (kandidat URL, cek live & audit sebelum migrasi) | Tujuan baru |
| --- | --- |
| / | / |
| /about/ | /about/ |
| /stamping-area/ | /capabilities/stamping/ |
| /area-welding/ | /capabilities/welding/ |
| /fasilitas-produk/ | /robot-system/ |
| URL legacy 3000/1600/800, press, mekanik, pengiriman | deep link capability atau halaman ekuivalen setelah URL inventory |
| News, artikel, Career, Contact | /news/, /news/[slug]/, /career/, /contact/ setelah mapping content |

Tabel ini bukan daftar 301 final. CMS/News perlu migrasi data legal dan pemeriksaan URL, tanggal, judul, media, redirect, duplikat. Wajib backup dan rollback sebelum perubahan. Jangan mengubah canonical atau header domain resmi pada tahap demo.
