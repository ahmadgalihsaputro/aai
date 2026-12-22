# Asset Plan — logo saja dari Galih, sisanya dikerjakan agent

**Versi 1.1 | Keputusan user:** Galih hanya bisa menyediakan logo. Agent bertanggung jawab mencari informasi, foto produk, foto fasilitas, nama komponen, model Xpander dan render body kendaraan. Semua aset sementara terpisah, mudah diganti kemudian. Tidak perlu menunggu foto, daftar part aktual atau GLB dari user untuk mulai.

## 1. Pembagian tanggung jawab

| Prioritas | Aset | Siapa menyiapkan / cara | Path sumber |
| --- | --- | --- | --- |
| P0 | Logo Autoaska | Galih menyediakan SVG atau PNG transparan | assets/brand/logo.svg atau logo.png |
| P0 | Nama & image part | Agent riset situs resmi Autoaska, lalu ASKA Jepang/rujukan otomotif dengan scope jelas. Simpan catalog + masing-masing foto/render. | assets/components/catalog.json, assets/components/{part-id}.webp |
| P0 | Model kendaraan | Agent prioritaskan Mitsubishi Xpander 2020 open-licensed, inspeksi/modifikasi/optimasi. | assets/models/xpander-2020-high.glb, xpander-2020-low.glb |
| P0 | Body kendaraan/hero | Agent render studio 3/4, mobile, exploded; Blender/Three dari model yang sama, atau image generation ilustratif bila diperlukan. | assets/vehicle/body.webp, body-mobile.webp, exploded.webp |
| P1 | Foto fasilitas | Agent cari halaman resmi Autoaska (3000 TRF, 1600 TRF, 800 BLK, stamping, welding, Robot System, mekanik, pengiriman). | assets/facilities/*.webp |
| P2 | Video | Opsional; pakai sumber sah atau omit selama demo. | assets/videos/ jika ada |

Semua kecuali logo dapat diselesaikan secara bertahap oleh agent. Jangan membuat permintaan rutin agar Galih memberikan foto atau daftar komponen yang tidak dia miliki. Jika sumber tertentu tidak dapat diakses, beralih ke sumber yang sah atau buat placeholder ilustratif berkualitas, simpan di path tetap dan dokumentasikan. Aset yang belum tersedia tidak boleh menghentikan pengembangan shell, interaksi, ataupun katalog.

## 2. Sumber awal

1. **Prioritas pertama: situs PT. Auto Aska Indonesia** — https://autoaska.co.id/ beserta /gallery/, /stamping-area/, /mesin-3000-trf/, /mesin-1600-trf/, /mesin-800-blk/, /press-area/, /area-welding/, /fasilitas-produk/. Baca nama, alt/caption dan foto terkait. Gunakan materi perusahaan yang tersedia bagi penggunaan demo internal sesuai arahan Galih dan review haknya. Catat URL halaman dan media asli. Jangan bypass login, paywall atau pembatasan akses. Publicly visible tidak berarti public domain atau izin publikasi baru. 
2. **Referensi kelompok perusahaan:** https://www.aska.co.jp/product/ memuat Cowl Assy, Lower Back dan Frame Sub Assy; https://www.aska.co.jp/business-automotive/ memuat kategori pillar, crossmember dan roof. https://www.aska.co.jp/saiyo/carparts/ memuat Center Pillar. Nama tersebut boleh dipakai sebagai contoh referensi kategori **ASKA Jepang**, bukan bukti bahwa Autoaska Indonesia memproduksi part tersebut atau memasok Xpander. Cari informasi lebih spesifik dari situs lokal jika tersedia.
3. **Open-licensed:** untuk media yang tidak ada di situs resmi atau yang tidak layak digunakan, cari CC0/public domain/CC BY atau lisensi yang jelas memperbolehkan modifikasi dan distribusi via browser. Catat lisensi versi tepat, author, source, perubahan, atribusi dan hak pihak ketiga. Hindari editorial-only, no-AI jika diproses dengan AI, noncommercial untuk rencana corporate public, no-derivatives jika perlu modifikasi, atau larangan distribusi model. Harga gratis tidak sama dengan lisensi terbuka.
4. **Original illustration:** jika foto part tidak dapat ditemukan atau hak reuse tidak jelas, gunakan ImageGen jika tersedia atau render orisinal dari mesh/procedural. Gunakan bahan steel industrial, latar netral/matching design; jangan menyalin foto berhak cipta atau menambah logo/nomor part. Beri caption "Ilustrasi komponen". Gambar referensi tidak menjadi klaim produk sebenarnya.

Agen wajib mengecek apakah halaman produk Autoaska Indonesia memiliki nama/label yang spesifik. Bila tidak, pakai starter category pada catalog.json. Jangan mengidentifikasi foto tanpa caption sebagai part tertentu hanya dari kemiripan bentuk. Sumber induk harus berlabel "Referensi ASKA Corporation" dan tidak dipresentasikan sebagai foto plant Karawang.

## 3. Model Xpander & render sendiri

Kandidat awal (telah ditemukan dalam hasil pencarian, belum diunduh/diperiksa mesh):

- **Mitsubishi Xpander 2020 — ymp889**, Sketchfab.
- Halaman: https://sketchfab.com/3d-models/mitsubishi-xpander-2020-b74c5df4815b45afbf550330ba10ff5b
- Listing menyebut CC Attribution dan 206.2k triangles. Buka halaman dan cek lisensi versi tepat, hak redistribusi browser, texture/IP pihak ketiga dan atribusi sebelum menggunakan. Model harus diinspeksi; tidak diketahui apakah body panels terpisah.
- CC BY dapat mengizinkan adaptasi dan redistribusi dengan atribusi sesuai ketentuan versi lisensi, namun tidak otomatis memberikan seluruh hak pihak ketiga (termasuk merek/model kendaraan). Untuk demo, hindari kesan endorsement OEM. Untuk publikasi resmi, review hak penggunaan.
- Alternatif dari RenderHub memiliki editorial-only restriction; jangan pilih untuk showcase corporate. CGTrader yang ditemukan menandai lisensi no-AI dan bukan lisensi terbuka; jangan pakai jika alur melanggar syaratnya.

**Langkah agent:** download secara sah bila feasible → inspeksi mesh → pisahkan group panel/body yang benar-benar dapat bergerak → bila perlu buat bagian struktural ilustratif tambahan secara orisinal → export GLB high/low + manifest → render gambar studio dari model yang sama → test. Prioritaskan visual Xpander, bukan menunggu file dari Galih. Jika kandidat gagal, telusuri kandidat open-licensed lain. Bila tidak ada yang bisa digunakan, buat MPV orisinal dengan karakter MPV sekelas Xpander, label sebagai proxy; jangan menamainya sebagai model Xpander akurat atau mengklaim mapping produk asli. Catat blocker.

GPT-6 Sol/coding agent dapat merancang dan menjalankan pipeline aset jika environment memiliki tool image generation, Blender atau renderer Three.js. Image generation menghasilkan raster (WebP/PNG), bukan mesh GLB siap explode. Render 2D body dan poster 3D dapat dibuat sendiri; untuk interaksi true 3D tetap perlu mesh terpisah (model yang sah atau model orisinal yang dibuat dengan kode/Blender). Jangan menggunakan gambar AI sebagai pengganti 3D dan jangan menjanjikan akses tool yang belum tersedia.

## 4. Struktur folder dan mekanisme ganti asset

Gunakan satu folder assets/ yang user dapat edit. Starter catalog dan register sudah disediakan dalam paket.
```text
assets/
├── README.md
├── asset-register.csv
├── brand/
│   └── logo.svg                 # atau logo.png
├── components/
│   ├── catalog.json
│   ├── front-panel.webp
│   ├── side-left.webp
│   ├── side-right.webp
│   ├── roof-panel.webp
│   ├── rear-panel.webp
│   ├── floor-assy.webp
│   └── crossmember.webp         # opsional
├── vehicle/
│   ├── body.webp
│   ├── body-mobile.webp
│   └── exploded.webp
├── facilities/
│   ├── press-3000.webp
│   ├── press-1600.webp
│   ├── press-800.webp
│   ├── stamping.webp
│   ├── welding.webp
│   └── robot-system.webp
└── models/
    ├── xpander-2020-high.glb     # kandidat target, bukan file yang sudah ada
    ├── xpander-2020-low.glb
    └── manifest.json
```

Agent mengisi file media nyata di saat implementasi. Blueprint v1.1 berisi template metadata, README dan folder, bukan aset foto/model yang telah diunduh. Buat script pnpm assets:sync yang menyeleksi, validasi, resize/encode (mis. sharp pada build), strip EXIF, lalu copy ke public/assets/ dengan path relatif yang sama. Hanya runtime asset yang sesuai masuk public; jangan otomatis salin register/sumber berisi informasi privat atau sumber model mentah. Content dan model manifest memakai URL lokal /assets/... dan stable IDs. Gunakan build-time catalog typed; jangan hardcode filename di banyak komponen.

Jika Galih nanti memberikan foto asli, ganti file dengan nama yang sama, update status/nama/sumber di catalog/register dan jalankan sync/build. Tidak perlu mengubah component UI, layout, state atau animasi. Jika ingin menambah kategori part baru, tambahkan data dan binding model melalui manifest. Ganti GLB model dengan struktur yang cocok serta update node mapping bila perlu. Gunakan placeholder yang benar-benar tampil (gambar WebP ilustratif) untuk semua slot komponen, dan fallback HTML jika decoder/load gagal. Jangan membuat dummy file kosong ber-extension gambar/GLB.

## 5. Katalog awal dan asset register

Catalog JSON menyimpan 6 kelompok 3D wajib + opsional crossmember, stable id, label ID/EN, path foto, assetStatus, verification dan referensi produk. Setiap item dapat diganti nama & foto tanpa mengubah kode. `assets/asset-register.csv` memiliki kolom provenance dan status; isi ulang setelah file didapat atau dibuat, termasuk sumber media (URL bila applicable), creator, license/link, edits and actual local filename. Public credits page/footer bila diperlukan lisensi. Data status source scope membedakan Autoaska Indonesia, ASKA Jepang, sumber open-licensed dan illustration. 
   
## 6. Kriteria selesai aset demo

- [ ] Galih memberikan logo atau sementara wordmark netral; tidak meminta semua aset lain.
- [ ] Agent melakukan riset situs resmi, mencatat sumber nama/foto dan mengisi setiap slot foto komponen dengan file media yang tampil, atau ilustrasi yang sah.
- [ ] Model Xpander dicari dahulu dari sumber open-licensed, diinspeksi dan dioptimasi. Jika tidak layak, proxy nyata 3D dengan label jelas, bukan poster-only.
- [ ] Body render desktop, mobile dan exploded fallback di folder vehicle/.
- [ ] Semua foto dan model runtime disimpan lokal, manifest dan attribution tersedia, tanpa hotlink.
- [ ] Nama dan foto komponen dapat diganti lewat catalog dan file saja. Asset sync dan build diuji.
- [ ] Tidak ada klaim bahwa Xpander atau part-nya merupakan produk aktual Autoaska tanpa validasi, atau foto generic disebut foto pabrik nyata. Tidak ada publikasi resmi.
