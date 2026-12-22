# PRD — Autoaska Corporate Website Redesign

**Versi:** 1.1 · **Tanggal:** 22 Desember 2026  
**Status:** Draft untuk prototipe internal, bukan spesifikasi publikasi resmi  
**Pemilik ide:** Galih | **Perusahaan:** PT. Auto Aska Indonesia

## 1. Latar belakang

PT. Auto Aska Indonesia adalah perusahaan manufaktur otomotif di Karawang dengan bisnis komponen otomotif dan sistem robotik. Situs publiknya memperkenalkan fasilitas stamping/press (termasuk 3000 TRF, 1600 TRF dan 800 BLK), welding serta divisi Robot System. Rancangan baru hendak menyampaikan kemampuan tersebut lebih visual, menarik, kredibel, dan mudah dinavigasi oleh pelanggan B2B.

Prototipe ini juga akan menjadi bahan pembuktian konsep kepada atasan. Jangan menganggap figur, merek, model kendaraan, produk OEM, sertifikasi atau kapasitas yang tidak tercantum sebagai fakta perusahaan. Sumber dan status verifikasi dicatat dalam [content-seo.md](content-seo.md).

## 2. Sasaran pengalaman

- Membuat pengunjung memahami bidang usaha perusahaan dalam lima detik pertama dari headline, visual kendaraan dan subheadline.
- Menunjukkan keterkaitan kendaraan utuh, komponen body dan kemampuan manufaktur melalui satu interaksi 3D.
- Memperkuat citra precision manufacturing: konten fasilitas yang nyata, foto berkualitas, informasi akurat dan visual profesional; bukan gaya game, sci-fi atau website penjual mobil.
- Mempermudah calon pelanggan menemukan kapabilitas, dua divisi, dan informasi kontak yang telah dipublikasikan, tanpa mengumpulkan data sungguhan pada demo.
- Mempertahankan pengalaman bermakna di HP, perangkat tanpa WebGL dan keyboard-only.

### Bukan tujuan
Tidak membuat e-commerce, konfigurator warna mobil, viewer repair manual, rekonstruksi teknik OEM, quotation backend, sistem login/ERP/WPC, atau marketplace suku cadang. Tidak mengganti website aktif, tidak menyalin interface website lain.

## 3. Target pengguna

| Persona | Kebutuhan utama | Jalur utama |
| --- | --- | --- |
| Procurement/OEM B2B | Memahami jenis kapabilitas, fasilitas, divisi, jalur kontak | Hero → 3D → kapabilitas → kontak |
| Engineering/customer quality | Mengenali contoh kelompok komponen dan proses; memperoleh konteks manufaktur | 3D explorer → detail → welding/stamping |
| Calon mitra robotik | Menemukan divisi teknologi dan aplikasi sistem robot | Divisi → Robot System |
| Manajemen internal | Menilai kelayakan desain, kualitas 3D, akurasi, biaya aset dan performa | Seluruh demo, termasuk fallback |
| Calon karyawan | Menemukan profil dan karier (tahap berikutnya) | About → Career (fase B) |

## 4. Scope berfase

| Fase | Termasuk | Tidak termasuk / gate |
| --- | --- | --- |
| A. Demo lokal (v1.1) | Satu route /, hero 3D & explorer, profil ringkas, kapabilitas, dua divisi, CTA informatif, responsif, fallback | Tidak ada WordPress, formulir kirim, analytics, cookie tracker, deployment, domain, publik |
| B. Website lengkap lokal | /about, /capabilities, /capabilities/stamping, /capabilities/welding, /capabilities/facilities, /robot-system, /news dan detail artikel, /career, /contact; ID default, EN setelah copy disetujui | Baru setelah review A; URL dan informasi berasal dari approval, tidak menjanjikan tanggal |
| C. Integrasi/release resmi | CMS (migrasi/read-only sesuai kebutuhan), backend formulir terpisah, SEO, redirects, privacy, monitoring, staging/rollout | Hanya setelah approval, hak aset dan konfigurasi produksi jelas; perlu review arsitektur/security |

Untuk Fase A, seluruh link utama mengarah ke anchor yang benar-benar ada: #home, #explore, #about, #capabilities, #divisions, #contact. Mobile nav menutup setelah memilih. News/Career belum menjadi nav demo agar tidak ada halaman mati.

## 5. User journey

1. Pengunjung membuka homepage. Headline corporate dan poster mobil terlihat seketika; load 3D bukan syarat membaca informasi.
2. Canvas lokal siap; poster diganti dengan scene kendaraan utuh tanpa shifting. Terdapat CTA "Eksplorasi komponen".
3. Tekan CTA, klik/tap badan kendaraan saat assembled, atau tekan tombol keyboard. Kamera beralih ke framing lebih luas; kelompok komponen berpindah secara halus; panel/list tampil.
4. Pilih part lewat mesh, label atau list HTML. Bagian aktif diberi highlight, detail singkat membuka kategori, fungsi ilustratif, konteks proses dan status verifikasi.
5. Pengunjung dapat drag model (opsional), ubah slider pemisahan, pilih komponen lain, dan "Satukan kembali". Info juga tersedia sebagai daftar HTML.
6. Pengunjung scroll ke kapabilitas (stamping/press, welding/assembly, fasilitas pendukung) dan dua divisi bisnis.
7. Pilih kontak untuk panel informasi publik dengan label demo; tidak mengirim formulir, email atau data apapun.
8. Saat 3D tidak tersedia, poster/tabulasi komponen menggantikan interaksi; fungsi informasi tetap lengkap.

## 6. Functional requirements (Fase A)

| ID | Prioritas | Ketentuan / acceptance |
| --- | --- | --- |
| FR-01 | P0 | Homepage ber-identitas Autoaska, heading dan deskripsi bidang usaha dapat dibaca pada HTML static export; tanpa 3D pun tidak blank. |
| FR-02 | P0 | Viewer memuat scene mobil utuh dari model modular lokal; skeleton/poster dengan ukuran tetap, status load dan retry/fallback yang jelas. |
| FR-03 | P0 | Tombol Explore dan klik/tap mobil (bukan drag) menjalankan pemisahan group mesh independen; kamera menampung seluruh part. Kedua input setara. |
| FR-04 | P0 | Minimal 6 kelompok demonstrasi yang berbeda dan dapat dipilih (lihat manifest 3d-spec); nama pada list HTML terhubung ke node 3D sesuai ID. Masing-masing punya foto/render lokal di assets/components dan metadata editable. |
| FR-05 | P0 | Klik/tap/Enter dari list memilih bagian yang sama; bagian aktif jelas secara visual dan detail akurat sesuai status. Tidak claim pemasok Xpander. |
| FR-06 | P0 | Kontrol slider 0–100%, tombol "Satukan kembali" dan "Reset tampilan"; dapat dioperasikan keyboard/touch. Setelah reset, transform kembali baseline tanpa drift. |
| FR-07 | P0 | Kamera orbit terbatas; gesture drag/pinch di area viewer sesuai perangkat, tap tidak salah terdeteksi sebagai drag; halaman masih dapat di-scroll di ruang sekitarnya. |
| FR-08 | P0 | Mode reduced-motion mengikuti preferensi sistem, menyediakan kendali off untuk animasi tambahan; state terurai/dipilih tetap dapat dipakai tanpa transisi panjang. |
| FR-09 | P0 | WebGL tidak didukung, gagal load, context lost atau asset manifest invalid: poster/diagram dengan list yang berfungsi, pesan status dan retry manual; tidak crash. |
| FR-10 | P0 | Kapabilitas berisi stamping/press dan welding/assembly, detail 3000 TRF, 1600 TRF, 800 BLK sesuai fakta publik; foto hanya jika sah, tanpa perkiraan kapasitas produksi. |
| FR-11 | P0 | Dua divisi (Auto Mobile Part Division, Robot System Division) jelas, dengan CTA anchor/accordion berfungsi. |
| FR-12 | P0 | Header responsif, navigasi anchor, menu keyboard-accessible; CTA kontak menampilkan informasi publik lokal, bukan form yang mengirim. Footer menyatakan prototipe. |
| FR-13 | P1 | Spotlight card pada kartu kapabilitas/fasilitas (pointer fine), informasi tetap terlihat saat pointer tidak ada. |
| FR-14 | P1 | Tilt card pada divisi/fasilitas terpilih, amplitudo rendah, tanpa mengganggu klik/fokus/copy; default off pada touch/reduced motion. |
| FR-15 | P1 | Scroll reveal pendek pada section di luar hero, tanpa scroll hijacking, animasi dapat dinonaktifkan. |
| FR-16 | P0 | Konten dipercaya: part, render, foto, logo tidak mengesankan kemitraan OEM atau aset fasilitas asli jika belum diverifikasi. Status ilustrasi selalu tampak dekat viewer/detail. |

**P0** wajib untuk penerimaan fase terkait; P1 wajibnya untuk kualitas homepage selesai Gate 2 kecuali user menyetujui penundaan dengan alasan. Jangan mengorbankan P0 untuk efek visual.

## 7. Non-functional requirements

| ID | Target demo |
| --- | --- |
| NFR-01 | Responsive mulai 320 px; viewport wajib 360, 390, 768, 1024, 1440 px. Tidak ada horizontal overflow. |
| NFR-02 | Target WCAG 2.2 AA untuk UX dasar (audit manual + automated), juga motion control sebagai requirement tambahan. Semua informasi 3D tersedia di DOM. |
| NFR-03 | Production static export dapat berjalan dari local HTTP server dan tidak bergantung internet saat aset/dependency telah dipasang. Tidak membuka langsung file://. |
| NFR-04 | Target lab: LCP <= 2.5 s, CLS <= 0.1; ukur lab dengan CPU/network profile tetap. Target field masa depan INP <= 200 ms p75 dan LCP/CLS p75; jangan mengklaim field metric dari Lighthouse. |
| NFR-05 | Target R3F interactive: median >= 45 FPS desktop dan >= 30 FPS HP kelas menengah pada perangkat uji yang disebutkan; tidak ada freeze/crash. Jika tidak tercapai, gunakan low-quality atau 2D fallback. |
| NFR-06 | Budget performa awal: JS initial non-3D <= 250 KB gzip, 3D chunk ditunda; GLB+texture <= 6 MB desktop / <= 3 MB mobile, poster <= 200 KB mobile. Target bukan angka hasil pengujian. |
| NFR-07 | Tidak ada traffic ke domain eksternal selama run demo setelah build; testing network memperbolehkan localhost saja. Tidak ada rahasia, trackers, atau PII. |
| NFR-08 | TypeScript strict, data terpusat, model/part schema versioned, asset sync/edit tanpa perubahan komponen UI, lint/typecheck/test/build tanpa error. |
| NFR-09 | Satu model utama dan maksimal satu Canvas; route dan animation cleanup; load failures tidak membuat loop atau state macet. |

## 8. Ukuran keberhasilan manajemen

- Demo lengkap 3–5 menit: hero → exploded → pilih 2 part → assemble → fasilitas → kontak.
- Penguji internal bisa menyelesaikan 5 tugas (explore, pilih, baca, reset, cari capability) tanpa instruksi tambahan; catat hasil 3–5 orang jika tersedia.
- Setiap klaim bisnis punya sumber atau tanda ilustrasi; tidak ada kebingungan bahwa model konsep adalah produk Autoaska yang terkonfirmasi.
- Screenshot desktop dan mobile, proof video/recording lokal (opsional dengan izin), static build, test evidence, dan daftar pekerjaan final terpenuhi.

## 9. Keputusan yang menunggu user

1. Brand guideline/logo resmi dan apakah contoh warna usulan pada desain.md sesuai.
2. Agent mengejar Mitsubishi Xpander, kandidat 2020 CC Attribution, dan mengevaluasi kelayakan mesh. Tahun 2020 adalah usulan berdasarkan kandidat yang ditemukan, bukan preferensi user yang ditetapkan.
3. Daftar part/bagian kendaraan yang benar diproduksi Autoaska, termasuk istilah Indonesia/Inggris, proses yang boleh disebut dan boleh divisualkan.
4. Nama/foto dan model sementara dicari oleh agent dari sumber publik yang sah atau dibuat sebagai ilustrasi. Review hak publikasi resmi dan identitas OEM diperlukan pada Fase C.
5. Persetujuan fase A untuk manajemen, serta apakah lanjut fase B/C.

**Keputusan v1.1:** user hanya menyediakan logo. Agent mencari nama/foto komponen serta fasilitas dari situs saat ini, cari model Xpander open-licensed dan render body sendiri. Gunakan folder assets/ dengan nama file stabil, fallback ilustratif, data provenance, dan pipeline sync ke public/assets/. Jika pencarian model gagal, proxy MPV orisinal berlabel. Daftar part aktual yang belum ada tidak memblokir prototype. Jangan mempublikasikan.
