# Autoaska Website Redesign — Blueprint v1.1

**PT. Auto Aska Indonesia | 22 Desember 2026 | Draft proposal internal (unofficial)**

**Perubahan v1.1:** Galih hanya menyediakan logo. Agent wajib mencari nama/foto produk dan fasilitas dari web resmi yang ada, mencari model Mitsubishi Xpander open-licensed, merender poster/body sendiri, dan mengisi asset folder agar bisa diganti kemudian. Lihat assets/README.md dan asset-plan.

Paket spesifikasi siap diberikan ke coding agent untuk membangun website corporate B2B yang baru, bukan mengedit website resmi. Fokus pertama adalah homepage dengan **interactive 3D exploded-view vehicle showcase**, bukan video dekoratif atau sekadar mobil berputar.

## Cara menggunakan paket ini

1. Ekstrak ZIP dan salin isi folder `autoaska-web-blueprint-v1.1/` ke root repository baru yang terpisah dari situs resmi.
2. Simpan `AGENTS.md` di root, folder `docs/` di root, dan folder assets/ yang sudah disiapkan sesuai struktur pada [asset-plan.md](docs/asset-plan.md).
3. Buka coding agent (misalnya Codex, Claude Code atau Cursor) pada repository itu. Berikan isi [MASTER_PROMPT.md](MASTER_PROMPT.md).
4. Agent hanya mengerjakan Gate 0 dan Gate 1 pada permintaan pertama; tampilkan hasil uji 3D untuk review. Setelah disetujui, lanjutkan Gate 2–3 untuk homepage lengkap.
5. Presentasikan prototipe lewat laptop lokal. Website milik perusahaan tetap tidak disentuh.

## Peta dokumen

| File | Fungsi / otoritas |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Instruksi persisten agent, batas kerja dan urutan baca |
| [MASTER_PROMPT.md](MASTER_PROMPT.md) | Prompt eksekusi awal yang tinggal disalin |
| [prd.md](docs/prd.md) | Tujuan, scope, requirement ID, kriteria penerimaan |
| [desain.md](docs/desain.md) | Desain visual, layout, komponen, wireflow, responsive |
| [arsitektur.md](docs/arsitektur.md) | Stack, batas server/client, folder, arsitektur data |
| [3d-spec.md](docs/3d-spec.md) | Kontrak GLB, state machine, animasi, part mapping, fallback |
| [asset-plan.md](docs/asset-plan.md) | Daftar file, prioritas, foto/video, model, hak penggunaan |
| [content-seo.md](docs/content-seo.md) | Copy, fakta perusahaan, data konten dan roadmap SEO |
| [rules.md](docs/rules.md) | Engineering, code quality, workflow dan batas keputusan |
| [security.md](docs/security.md) | Threat model, privasi, supply chain, release gate |
| [testing.md](docs/testing.md) | Test matrix, target performa, acceptance dan evidence |
| [tasks.md](docs/tasks.md) | Milestone berurutan, deliverable dan stop points |
| [sources.md](docs/sources.md) | Referensi publik dan status validasi |
| [assets/README.md](assets/README.md) | Template folder editable, catalog.json, register media |

## Ringkasan keputusan v1.1

- **Platform:** Next.js App Router + React + TypeScript; static export; tinggal dijalankan lokal, tanpa server/backend produksi.
- **3D:** React Three Fiber + Three.js + Drei; GSAP untuk timeline; satu Canvas, model GLB modular, poster fallback.
- **Visual:** corporate industrial premium; hero gelap dengan mobil metallic; isi halaman terang, editorial dan berorientasi fasilitas perusahaan. Warna/typography masih proposal, bukan brand guideline resmi.
- **Demo:** satu homepage fungsional dengan navigasi anchor, eksplorasi 3D, kartu kapasitas, dua divisi, profil singkat dan CTA lokal. Halaman tambahan, WordPress, formulir sungguhan dan deploy baru setelah persetujuan.
- **Kendaraan:** Mitsubishi Xpander (kandidat awal 2020, CC Attribution pada listing Sketchfab). Agent mencari, memverifikasi lisensi dan mesh, mengoptimasi, merender body dan exploded poster. Jika model tidak layak, gunakan MPV konseptual orisinal berlabel proxy. Mapping produksi OEM tetap ilustratif.
- **Data:** fakta publik situs resmi sebagai baseline; data manufaktur sensitif, BOM internal, CAD, foto dan logo pelanggan tidak boleh otomatis dimasukkan.
- **Kriteria utama:** mobil betul-betul dapat berubah dari utuh menjadi terurai, part dapat dipilih, informasinya dapat dibaca tanpa 3D, dan pengguna dapat merakit kembali melalui UI.

## Status keputusan

| Topik | Status |
| --- | --- |
| Tujuan B2B dan citra perusahaan; demo lokal | Disepakati lewat percakapan |
| React/Next.js dan konsep interactive exploded-view | Disepakati secara arah |
| Nama kategori part, palet, typography, komposisi | Proposal untuk ditinjau |
| User menyediakan logo saja | Disepakati; logo belum diterima |
| Foto, nama part, model Xpander, poster body | Agent mencari/merender; sumber kandidat ditemukan, file media belum diunduh |
| Folder assets/ dan template katalog/register | Disediakan; agent mengisi file media |
| Deployment, migrasi DNS/CMS, kontak aktif, publikasi | Di luar mandat demo; perlu persetujuan |

**Bukan website jadi.** Paket ini merupakan dokumen perencanaan, kontrak implementasi, prompt agent dan template aset editable. Angka performa adalah target uji; belum ada kode, GLB, atau benchmark yang dijalankan.
