# Sources & Verification Register

Ditinjau 22 Desember 2026. Sumber perusahaan adalah baseline konten publik, tidak mencakup peninjauan data internal atau hak penggunaan asset. Sebagian crawl halaman bisa tidak terbaru. Teknologi cukup diverifikasi untuk keputusan arsitektur; dependency versions aktual harus diverifikasi lagi saat implementasi. Dokumen ini menyarikan sumber, tidak menyalin narasi website.

## Konteks user
- Percakapan Galih dengan Claude: https://claude.ai/share/9b0c6b04-28dd-4210-a364-209dd5efde0c — snapshot chat dibaca; attachment dokumen Claude tidak tersedia dalam snapshot. Tujuan unofficial local proof, customer B2B, React/Next.js, motion 3D, spotlight/tilt card, interaksi exploded view mobil sample Mitsubishi Xpander.
- Konfirmasi Galih di chat ini: setuju konsep interactive exploded view, meminta paket prompt/architecture docs, lalu menetapkan hanya logo disediakan. Agent mencari foto/nama komponen, model Xpander open-licensed dan merender body untuk web; aset dapat diganti lewat folder assets/.
- Keputusan proposal desain dari penyusun blueprint: palette, layout, MPV proxy jika model tidak tersedia, skema part, target benchmark, gate sequence; semua dapat direview. Tidak ada asumsi valid bahwa Xpander memakai part yang dibuat Autoaska.

## Sumber perusahaan
1. https://autoaska.co.id/ — bidang usaha, dua divisi, menu/fasilitas, nama 3000 Ton Transfer Press, kontak.
2. https://autoaska.co.id/about/ — sejarah singkat/lokasi dan informasi kontak; tidak menjamin manajemen/angka aktual.
3. https://autoaska.co.id/stamping-area/ — nama fasilitas 1600 TRF, 800 BLK, 3000 TRF.
4. https://autoaska.co.id/area-welding/ — robot arc dan spot welding; jangan menganggap angka fasilitas tetap.
5. https://autoaska.co.id/fasilitas-produk/ — Robot System, arc/spot welding application.
   
Nama OEM, data ekspor, daftar produk aktual, hak gambar/model dan kepemilikan lisensi belum diverifikasi.

### Sumber tambahan v1.1
- https://autoaska.co.id/gallery/ dan /mesin-3000-trf/, /mesin-1600-trf/, /mesin-800-blk/, /press-area/ — kandidat foto fasilitas resmi.
- https://www.aska.co.jp/product/ — contoh Cowl Assy, Lower Back, Frame Sub Assy (ASKA Jepang).
- https://www.aska.co.jp/business-automotive/ — kategori pillar, crossmember, roof pada perusahaan induk.
- https://www.aska.co.jp/saiyo/carparts/ — referensi Center Pillar dari ASKA Jepang.
- https://sketchfab.com/3d-models/mitsubishi-xpander-2020-b74c5df4815b45afbf550330ba10ff5b — Mitsubishi Xpander 2020, ymp889; hasil pencarian mencantumkan CC Attribution dan 206.2k triangles. Detail page tidak dapat dibuka lewat web search, belum ada file yang diunduh atau diperiksa.
- https://creativecommons.org/licenses/by/4.0/ — syarat atribusi dan adaptasi pada CC BY 4.0 sebagai referensi; cek versi lisensi model sesungguhnya sebelum memakai.
- https://www.renderhub.com/ilham45/mitsubishi-xpander — alternatif editorial-only, tidak dipilih.
- https://www.cgtrader.com/free-3d-models/car/car/mitsubishi-xpander — listing no-AI, bukan pilihan default.

 Halaman divisi robot langsung tidak berhasil dimuat oleh web search; halaman fasilitas-produk dapat ditinjau. Tidak ada foto/logo/GLB yang diunduh atau dimasukkan ke paket.

## Sumber teknis resmi
- Next.js installation: https://nextjs.org/docs/app/getting-started/installation — system requirements, starter; pilih versi patched yang cocok dengan lingkungan.
- Next.js CSP: https://nextjs.org/docs/app/guides/content-security-policy — request-time nonce membutuhkan dynamic rendering; evaluasi CSP static di hosting.
- Next.js static export: https://nextjs.org/docs/app/guides/static-exports — feature limitations, route generation, static serving. No runtime Next headers/redirects/server actions in static export.
- React Three Fiber installation: https://r3f.docs.pmnd.rs/getting-started/installation — pairing major React dan Fiber.
- R3F performance: https://r3f.docs.pmnd.rs/advanced/scaling-performance — demand rendering, invalidation, LOD; cek versi terinstal.
- Three.js glTF loader: https://threejs.org/docs/pages/GLTFLoader.html — GLTFLoader decoder integration.
- Khronos glTF 2.0: https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html — axes, meters, model convention.
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/ — scroll-triggered motion.
- OWASP HTTP Security Headers: https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html — response header guidance.
- OWASP CSP: https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html — CSP header/report-only policy and risks.
- Web Vitals: https://web.dev/articles/vitals — good thresholds LCP, INP, CLS and field p75; lab does not substitute field.
- W3C WCAG animation from interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions — reduced motion guideline (that specific criterion is AAA; project adopts it additionally while targeting AA overall).

## Limitations of v1.1
Dokumen belum diuji dengan menjalankan kode, tidak ada real model/asset, desain/wireframe belum berupa UI berjalan, tidak ada uji performa, tidak ada deploy. Sumber eksternal diberikan untuk implementasi/review, bukan pengambilan izin penggunaan aset. Fase B/C adalah roadmap yang perlu review ulang saat akan dikerjakan.
