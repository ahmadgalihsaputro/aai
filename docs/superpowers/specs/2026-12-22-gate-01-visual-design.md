# Gate 0–1: Rancangan prototype Auto Aska

**Status:** Rancangan untuk review, belum prototype berjalan. Turunan dari `docs/prd.md`, `docs/desain.md`, `docs/arsitektur.md`, `docs/3d-spec.md`, dan `docs/tasks.md`. Hanya dikerjakan di repo/worktree lokal; bukan situs resmi.

## Tujuan dan batas

Tunjukkan kepada manajemen bagaimana satu mobil utuh menghubungkan cerita manufaktur dengan enam kategori komponen yang benar-benar bergerak dalam 3D. Gate 1 berakhir pada hero dan explorer yang dapat diuji, bukan homepage lengkap. Tidak ada deployment, CMS, formulir, analytics, klaim OEM, atau halaman bisnis tambahan sebelum Gate 1 disetujui.

Pengunjung tetap dapat membaca headline, status ilustrasi, daftar komponen, dan detail tanpa WebGL atau JavaScript. Prototipe harus dapat dioperasikan dengan pointer, sentuhan, keyboard, dan reduced motion.

## Pendekatan aset

1. **Prioritas awal: Xpander berlisensi dan separable.** Kandidat ymp889 di Sketchfab mengumumkan CC BY 4.0, 206.185 face, dan arsip GLB sekitar 7,3 MB. Permintaan unduhan tanpa autentikasi menghasilkan HTTP 401 pada 22 Desember 2026. Mesh, hak merek pihak ketiga, dan separabilitas belum dapat diverifikasi; jangan memasukkannya ke build atau menyebutnya siap pakai.
2. **Alternatif Xpander yang ditemukan:** listing Sketchfab lain berisi sekitar 1,95 juta face dan arsip GLB sekitar 102 MB. Ini melampaui anggaran aset awal. Unduhan tetap memerlukan pemeriksaan izin serta akses; bukan aset yang layak diasumsikan.
3. **Rekomendasi sementara: proxy MPV orisinal.** Bentuk dan enam kelompok dibuat sebagai mesh 3D terpisah, memakai siluet MPV yang mudah dikenali tanpa badge OEM. Label permanen: “Ilustrasi MPV — kategori komponen ilustratif”. Tidak disebut Xpander atau produk aktual Autoaska.

Poster `body.webp`, `body-mobile.webp`, `exploded.webp`, dan enam gambar komponen harus berasal dari model proxy yang sama ketika render ringan dapat dijalankan. Gunakan logo PNG asli dari `assets/brand/aai_logo.png`; kanal alpha terverifikasi `(0, 255)` dan keempat sudut transparan (`alpha=0`). Latar abu-abu pada pratinjau bukan latar logo. Logo tetap perlu diuji pada latar gelap saat render tersedia. Foto fasilitas tidak dibutuhkan sampai Gate 2.

## Arah visual dan struktur

Gunakan token di `docs/desain.md`, bukan warna/font hasil rekomendasi generik: latar hero `#0B111B`, panel `#152030`, teks terang `#F4F7FB`, aksen `#2459DC`, highlight `#82B5FF`, dan system font. Pencahayaan studio menonjolkan bentuk silver/graphite; garis bantu teknis hanya jika membantu keterbacaan. Tidak ada neon, badge OEM, atau animasi terus-menerus.

Desktop, mode utuh:

```text
┌───────────────────────────────────────────────────────────────────────┐
│ [logo Autoaska]                              Prototipe internal       │
│                                                                       │
│ AUTO BODY PARTS                 [ kendaraan MPV 3D, sudut ¾ depan ]  │
│ Presisi di setiap komponen.                                           │
│ Manufaktur komponen otomotif dan sistem robotik untuk industri.      │
│ [Eksplorasi komponen]       Ilustrasi MPV · putar untuk melihat       │
└───────────────────────────────────────────────────────────────────────┘
```

Desktop, mode terurai:

```text
┌───────────────────────────────────────────────────────────────────────┐
│ Eksplorasi komponen                  [Satukan kembali] [Reset tampilan]│
│ [Daftar 6 kategori]  [scene 3D ≥ 55% area]  [Detail + gambar lokal]  │
│                     Pemisahan [────────●] 100%                        │
│ Ilustrasi MPV. Pemetaan produk OEM belum terverifikasi.              │
└───────────────────────────────────────────────────────────────────────┘
```

Pada lebar ≤ 1200 px, daftar dan detail pindah ke bawah scene tanpa membuat Canvas kedua. Di HP: headline → tombol → scene/poster rasio sekitar 4:3 → kontrol → daftar dalam grid/wrap → detail teks dan gambar. Tidak ada detail yang menutup mobil. Untuk Gate 1, jangan menampilkan link menuju anchor Gate 2 yang belum ada; heading dan footer sementara boleh berupa teks.

## Interaksi yang dinilai

- Tombol atau tap badan mobil mengubah progress dari 0 ke 1. Enam kelompok bergerak independen dari posisi dasar yang tetap; kamera menampung seluruh batas posisi utuh dan terurai.
- Saat mobil terurai, mesh atau tombol daftar memilih ID yang sama, menyorot kelompok, serta menampilkan gambar dan penjelasan ilustratif. Saat utuh, pilihan dari daftar membuka eksplosi lalu memilih kelompok.
- Slider mengatur 0–100%; tombol “Satukan kembali” mengembalikan posisi tepat ke baseline; “Reset tampilan” hanya mengembalikan kamera. Input cepat terakhir menang.
- Motion mengikuti preferensi sistem dan bisa dimatikan secara manual. Saat dimatikan, aksi langsung mencapai target. Drag orbit tidak dihitung sebagai tap.
- Jika WebGL atau aset gagal, poster/diagram, daftar, dan detail tetap tersedia; tampilkan alasan dan retry manual. Jangan mengklaim poster sebagai bukti 3D.

## Batas kerja saat laptop sedang merender video

Sekarang hanya susun rancangan, metadata, rencana implementasi, dan riset web ringan. Jangan instal dependency, jalankan Next/Chrome/Blender/FFmpeg, build, mengambil screenshot, atau mengukur FPS saat mesin dipakai untuk video. Setelah laptop bebas, lanjut Gate 0 dan Gate 1 di worktree ini, lalu jalankan pemeriksaan pada `docs/testing.md`. Hasil yang belum dijalankan wajib ditandai **BELUM DIUJI**, bukan lulus.

## Keputusan untuk review

- Apakah tata letak hero/explorer dan gaya industrial gelap ini cocok sebagai arah Gate 1?
- Apakah proxy MPV orisinal berlabel ilustrasi dapat menjadi bukti interaksi sementara sambil menunggu akses dan inspeksi model Xpander?
