# Rencana redesain beranda AutoAska

**Tujuan:** Membuat calon mitra B2B memahami jenis komponen bodi otomotif yang diproduksi AutoAska, melihat bukti kemampuan produksi, dan menemukan kontak bisnis.

**Prioritas:** Autopart memimpin cerita. Robot System tetap tampil sebagai divisi bisnis tersendiri. Foto produk 2D menjadi bahan utama. Rencana ini mencakup beranda; navigasi ke halaman lain tetap perlu dipetakan jika beranda akan menggantikan situs resmi.

## Arah visual: katalog industri editorial

- Gunakan grafit untuk pembuka dan putih hangat untuk foto katalog serta data teknis. Pakai biru ASKA sebagai aksen navigasi dan aksi utama. Pertahankan logo resmi.
- Susun halaman dengan satu foto dominan per bab, judul yang lapang, dan caption yang konsisten. Gunakan garis tipis dan ruang kosong untuk memisahkan informasi.
- Ganti kumpulan kartu kaca dengan komposisi editorial: foto produk besar, detail dari crop foto, dan angka produksi dalam tabel ringkas.
- Gunakan headline kerja **“Komponen bodi otomotif dari Karawang”**. Aksi utama: **“Diskusikan kebutuhan produksi”**. Aksi sekunder: **“Lihat komponen”**. Konfirmasi kontak penerima sebelum finalisasi.

## Cerita saat scroll

| Bab | Pertanyaan pengunjung | Isi dan cara tampil |
| --- | --- | --- |
| **01 · Pembuka** | Apa yang dibuat AutoAska? | Satu foto komponen unggulan, headline, dan dua aksi. Di ponsel, tampilkan produk pada layar pertama sejauh ukuran layar memungkinkan. Jika foto produk belum cocok untuk pembuka, gunakan dokumentasi press yang terverifikasi, lalu tampilkan produk tepat di bawahnya. |
| **02 · Komponen** | Seperti apa hasil produksinya? | Tampilkan 3–5 komponen yang boleh dipublikasikan, jika tersedia. Satu foto keseluruhan dan satu detail cukup untuk komponen unggulan. Caption berisi nama atau kategori yang disetujui. |
| **03 · Proses dan kapasitas** | Bagaimana komponen ini dibuat? | Hubungkan material, stamping, pengelasan, dan hasil melalui foto atau ilustrasi berlabel. Jadikan Transfer Press 3.000 ton bukti utama; rangkum kapasitas lain dalam tabel. Area mekanik dan pengiriman tampil sebagai bagian dari fasilitas. Jangan mengaitkan foto komponen dengan mesin atau urutan tertentu tanpa konfirmasi. |
| **04 · Robot System** | Apa cakupan divisi satunya? | Beri ruang tersendiri untuk Arc Welding dan Spot Welding, dengan foto yang sesuai bila tersedia. Tambahkan tautan ke detail divisi. |
| **05 · Rekam jejak** | Apa bukti yang bisa saya cek? | Gunakan foto tim, penghargaan kualitas dan pengiriman 2022, serta tautan arsip resmi. Ringkas profil dan sejarah perusahaan. Bedakan tahun pendirian 2012 dari awal operasi 2014. |
| **06 · Kontak produksi** | Siapa yang bisa saya hubungi? | Tampilkan satu aksi bisnis utama, nomor telepon yang bisa diketuk, alamat fasilitas, dan petunjuk singkat untuk inquiry produksi. Gunakan kontak umum resmi sampai kanal khusus disetujui. |

## Penggunaan foto 2D dan animasi

- Pilih foto utama dari komponen yang bentuknya terbaca jelas pada layar kecil. Foto berlatar bengkel tetap berguna bila konteksnya mendukung cerita.
- Gunakan crop berbeda untuk menonjolkan tepian, lubang, atau hasil sambungan yang terlihat pada foto asli. Foto kecil lebih cocok sebagai detail atau dokumentasi.
- Samakan pencahayaan dan framing seperlunya tanpa mengubah bentuk, warna material, atau spesifikasi produk.
- Pakai satu animasi khas: garis proses biru mengikuti urutan produksi saat digulir. Batasi transisi foto ke momen penting, sekitar 300–450 ms. Teks, foto, dan tombol tampil pada posisi akhir saat reduced motion aktif.
- Pertahankan scroll alami. Klik navigasi membawa pengguna langsung ke bab; konten tujuan tidak menunggu animasi. Gunakan kemampuan CSS dan komponen yang sudah tersedia sebelum mempertimbangkan plugin.

## Bahan yang dibutuhkan

Simpan foto mentah di `assets/images/products/`. JPG, PNG, atau WebP boleh. Idealnya tersedia satu foto utuh dan satu detail untuk produk unggulan. Kirim resolusi asli; tidak perlu menghapus latar atau menyiapkan model 3D. Folder tersebut dapat dibuat ketika foto masuk; aset yang sudah digunakan beranda ada di `src/assets/`.

Untuk setiap foto, cukup sertakan nama atau kategori produk dan apakah foto boleh dipublikasikan. Tambahkan proses produksinya hanya jika sudah pasti. Jika detail terkait pelanggan bersifat rahasia, pakai nama kategori yang diizinkan dan pilih foto yang tidak memperlihatkan identitas tersebut.

## Urutan pengerjaan dan kriteria lolos

| Tahap | Hasil yang diperiksa |
| --- | --- |
| **1 · Kurasi foto** | Tentukan satu kandidat hero dan 3–5 foto pendukung sesuai bahan yang tersedia. Tandai foto yang belum diizinkan, cek kategori, dan pilih crop ponsel. |
| **2 · Mockup** | Tinjau hero, Komponen, serta Proses dan Kapasitas dalam ukuran desktop dan ponsel. Calon pengunjung harus bisa menjawab apa yang diproduksi, di mana, dan cara melihat komponen dalam satu layar pertama. Tinjau komposisi sebelum membangun. |
| **3 · Beranda responsif** | Bangun cerita dan jalur kontak dengan aset yang disetujui. Pertahankan tujuan tautan penting, termasuk akses langsung ke Autopart, Fasilitas, Robot System, Arsip, dan Kontak. Cek pada lebar 320, 390, 768, dan 1440 px. |
| **4 · Gerak dan verifikasi** | Tambahkan garis proses setelah versi statis terbaca. Uji menu dan fokus keyboard, lompat bab, reduced motion, keterbacaan label, gambar saat jaringan lambat, dan tampilan ponsel nyata. Jalankan build sebelum penyerahan. |

**Keputusan setelah foto tersedia:** pilih apakah hero menampilkan komponen unggulan atau mesin press. Utamakan komponen bila foto dapat membawa komposisi pada desktop dan ponsel. Nama produk, foto publik, kontak bisnis, dan klaim teknis harus disetujui sebelum publikasi.
