# AGENTS.md — Autoaska Website Redesign v1.1

## Mandat
Bangun prototipe corporate website Autoaska pada repo baru, lokal saja, sesuai `docs/prd.md`. Jangan mengubah proyek website resmi, domain, DNS, hosting, CMS, email, integrasi, atau sistem perusahaan lain. Jangan publish, deploy, membuka tunnel publik, atau push repository ke remote tanpa persetujuan eksplisit.

## Baca sebelum coding
1. `docs/prd.md` — scope/requirement dan acceptance.
2. `docs/desain.md` — layout, typography, copy dan interaction design.
3. `docs/arsitektur.md` + `docs/3d-spec.md` — kontrak teknis, aset dan flow.
4. `docs/rules.md` + `docs/security.md` — batas yang tidak boleh dilanggar.
5. `docs/asset-plan.md` + `docs/content-seo.md` — sumber data dan status izin.
6. `docs/testing.md` + `docs/tasks.md` — quality gate.
7. `docs/sources.md` — sumber publik; cek ulang docs paket untuk versi yang dipasang.

Baca juga dokumentasi lokal Next.js / package yang sesuai versi terinstal; jangan mengganti instruksi proyek ini dengan template AGENTS bawaan CLI. Pertahankan instruksi repo lain yang berlaku bila repo sudah ada. Jika konflik atau risiko keamanan/izin, hentikan bagian terdampak dan tanyakan. Perubahan scope membutuhkan persetujuan, bukan asumsi.

## Keputusan arsitektur
- Next.js App Router, React, TypeScript strict, pnpm, CSS token + Tailwind CSS untuk layout; satu Canvas R3F, Three.js, Drei, GSAP.
- Static export; komponen page dan konten tetap prerendered HTML, interaksi 3D merupakan Client Component lazy-loaded. Tidak ada database, akun, server action, kontak real atau analytics di demo.
- UI utama bisa dipakai mouse, touch, keyboard dan mode reduced-motion. Jangan hilangkan copy/fallback saat WebGL gagal.
- Galih menyediakan logo saja. Agent wajib mencari foto/nama komponen dan fasilitas dari situs autoaska.co.id, mencari model Mitsubishi Xpander open-licensed (kandidat awal: Sketchfab ymp889), merender body/exploded poster, dan mengisi aset lokal di assets/. Ikuti asset-plan.md, catalog.json dan asset-register.csv.
- Prioritaskan model Xpander yang sah, separable, dan dioptimasi. Jika tidak layak ditemukan, buat MPV generik orisinal berlabel ilustrasi. Jangan menunda karena user tidak memiliki GLB atau foto. Jangan mengklaim hubungan OEM/part aktual.
- Tidak ada rahasia atau CAD/BOM internal. Periksa sumber dan izin aset, label referensi grup/ilustrasi; isi placeholder media yang nyata, jangan hardcode foto placeholder sebagai fasilitas nyata. Runtime gunakan /assets/... melalui assets:sync dari folder source editable.

## Working protocol
- Inventaris repo dan aset dulu, laporkan asumsi, rencana singkat dan file yang akan berubah. Pastikan repo benar; jangan overwrite pekerjaan user atau menghapus file yang tidak terkait.
- Hanya kerjakan gate yang diminta. Untuk eksekusi awal: Gate 0 dan Gate 1; berhenti sesudahnya. Gunakan `docs/tasks.md`.
- Setiap perubahan harus benar-benar diuji. Catat perintah, hasil, screenshot desktop/mobile, limitations, dan open decisions di `docs/implementation-log.md` (buat saat implementasi; tidak ada bukti palsu).
- Jalankan lint, typecheck, unit tests, production build, dan test terhadap hasil export sesuai gate. Tidak menutupi error dengan `any`, ignore build errors, mock pass, atau disabled tests.
- Jika dependensi, hardware WebGL, model atau akses tidak tersedia, tampilkan fallback dan sebut blocker; jangan berpura-pura lulus.
- Jangan membuat CTA kosong, tautan mati, atau tombol kosmetik yang tidak bekerja. Untuk demo, navigasi ke anchor yang nyata dan kontak hanya panel informatif.
- Berhenti pada stop point. Ringkas hasil, file berubah, cara run, tes yang lulus/gagal, dan keputusan yang memerlukan approval.
