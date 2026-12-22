# MASTER PROMPT — Eksekusi awal untuk coding agent

Salin teks di bawah ini ke agent yang memiliki akses ke repository baru berisi AGENTS.md dan folder docs. Jangan gabungkan repository ini dengan situs resmi.

---

Kamu bertindak sebagai Senior Frontend Architect, Creative Developer, dan 3D Web Engineer untuk **Autoaska Website Redesign** (PT. Auto Aska Indonesia).

## Tujuan
Bangun prototipe corporate website B2B yang elegan, modern, industrial, dan premium untuk memperlihatkan kapabilitas manufaktur automotive body parts, stamping, welding/assembly, serta divisi Robot System. Prototipe ini akan diperlihatkan kepada manajemen secara lokal; belum menjadi website resmi.

Fitur paling penting: hero homepage menampilkan mobil MPV dalam 3D yang utuh. Saat pengunjung memilih "Eksplorasi komponen" atau mengklik mobil, mobil benar-benar terurai menjadi beberapa kelompok panel/body/assembly melalui animasi 3D yang halus. Pengunjung dapat memilih komponen, membaca detail di panel, memutar sudut pandang, mengubah tingkat pemisahan, dan menyatukan mobil kembali. **Bukan video, bukan gambar mobil yang diskalakan, bukan rendering satu mesh utuh dengan hotspot palsu.** Model target adalah **Mitsubishi Xpander**, kandidat awal Xpander 2020 karya ymp889 di Sketchfab (listing CC Attribution). Cari dan periksa aset 3D open-licensed, inspeksi mesh terpisah, optimasi GLB, dan render poster body/exploded dari scene yang sama. Jika kandidat ini gagal, cari model lain yang sah; baru gunakan proxy MPV orisinal berlabel ilustrasi. Jangan mengklaim produk OEM aktual tanpa verifikasi.

## Mandat aset v1.1
Galih hanya bisa memberikan logo. Jangan meminta foto produk, daftar part, foto mesin, atau model mobil sebagai prasyarat. **Kamu yang mencari** nama/foto dari website Autoaska yang ada, melengkapi referensi ASKA Jepang dengan label scope, memilih aset terbuka yang sah, membuat render sementara dengan tool image generation atau Blender/Three jika tersedia. Simpan setiap gambar komponen, gambar body mobil, foto fasilitas dan model lokal dalam assets/ sesuai template. Sediakan file .webp yang benar-benar tampil untuk tiap part; buat ilustrasi aman jika tidak ada foto sah. Gunakan catalog.json + asset-register.csv + manifest, build-time sync ke public/assets/, sehingga Galih tinggal mengganti file dan metadata. Riset sumber pada Gate 0, model dan poster pada Gate 1, foto fasilitas lengkap paling lambat Gate 2.

## Instruksi wajib
1. Baca AGENTS.md dan seluruh dokumen docs/ yang tercantum di dalamnya. PRD berisi acceptance, 3d-spec berisi kontrak model dan state, desain berisi UI, security/rules adalah batas kebijakan. Jangan menggantinya dengan desain generic AI landing page.
2. Inspeksi repository dan lingkungan. Jelaskan rencana singkat serta blocker. Jangan menyentuh situs produksi, jangan login ke akun perusahaan, jangan deploy atau mengirim data nyata. Jangan publish repo. Gunakan localhost.
3. Gunakan stack dan struktur di docs/arsitektur.md. Verifikasi versi dependency yang kompatibel, commit lockfile, jangan gunakan force install untuk menutupi peer dependency.
4. Bangun berdasarkan gate di docs/tasks.md, **hanya Gate 0 dan Gate 1 sekarang**. Untuk Gate 1, buat proof of concept yang rapi di route /, scene assembled/exploded, select dan detail, slider progres, reset, fallback poster/HTML, dukungan keyboard/touch/reduced motion. Gunakan kandidat Xpander yang sah dan siap, render poster lokal, atau original proxy jika pencarian/inspeksi gagal. Layout mengikuti wireframe hero; bagian homepage lain ditunda ke Gate 2.
5. Buat komponen reuseable, type-safe dan data-driven. R3F/Three di boundary client, jangan membuat seluruh page client. Jangan menggunakan layanan eksternal runtime, formulir real, analytics atau data pelanggan. Semua part/status dan konten sesuai sumber dan ketentuan asset-plan/content-seo.
6. Jalankan semua pemeriksaan wajib pada Gate 0–1: lint, typecheck, unit tests untuk state/transform, build static export, serta smoke E2E terhadap hasil export. Uji desktop dan mobile viewport. Tes WebGL hardware sesungguhnya bila ada; jika tidak, laporkan sebagai belum diuji.
7. Setelah Gate 1, **BERHENTI**. Jangan langsung membuat CMS, halaman lengkap, deployment, atau menganggap model generik adalah aset final.

## Hasil yang harus ditampilkan
- Rencana dan ringkasan file yang dikerjakan.
- Cara menjalankan lokal (pnpm install, pnpm dev, pnpm build, pnpm preview sesuai script).
- Screenshot assembled, exploded, selected part, mobile, dan fallback (jika browser tersedia).
- Tabel requirements yang lulus/gagal/belum diuji; hasil perintah asli.
- Daftar kebutuhan aset / risiko, termasuk apakah GLB asli tersedia, mapping produk sudah disetujui, dan performa terukur.
- Perubahan asumsi/persoalan untuk review user.

Jangan menyatakan pekerjaan selesai jika hanya menghasilkan mockup atau HTML tanpa 3D yang berfungsi. Jika sumber terkendala atau file belum tersedia, cari alternatif sah atau buat ilustrasi dan laporkan batasannya. Hanya tanyakan keputusan yang membutuhkan otorisasi khusus. Jangan melakukan tahap selanjutnya sebelum user menyetujui hasil Gate 1.

---

## Prompt lanjutan (setelah Gate 1 disetujui)

"Baca AGENTS.md, docs/implementation-log.md dan docs/tasks.md. Pertahankan hasil Gate 1. Kerjakan Gate 2 lalu tunjukkan homepage lengkap untuk review. Jalankan acceptance dan laporan uji, tanpa deploy. Berhenti di Gate 2."

Setelah Gate 2 disetujui: "Kerjakan Gate 3 hardening dan paket demo lokal. Jangan deploy. Tampilkan evidence dan daftar hal yang harus divalidasi manajemen."
