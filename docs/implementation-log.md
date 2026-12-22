# Implementation Log — Gate 0–1 Local Prototype

## Gate 1 — 2026-12-22

- Scope: Hero statis berbahasa Indonesia, eksplorasi MPV 3D enam kelompok ilustratif, kontrol keyboard/slider, fallback tanpa WebGL, reduced motion, dan bukti lokal. Tidak ada deploy, push, koneksi layanan produksi, atau perubahan situs resmi. Gate 2 belum dimulai.
- Asset kind + verification / provenance:
  - Proxy MPV orisinal prosedural (`modelKind: "proxy"`, `verification: "illustrative"`), enam group: `front-panel`, `side-left`, `side-right`, `roof-panel`, `rear-panel`, `floor-assy`, plus core non-selectable `VEHICLE_CORE`. Label UI: "Ilustrasi MPV · bukan model OEM".
  - Kandidat Sketchfab Xpander 2020 (`ymp889`) tidak dipakai: unduhan file mengembalikan HTTP 401, lisensi/mesh/OEM rights belum terverifikasi. Tidak ada file model Xpander di repo maupun `out/`.
  - Poster (`body.webp`, `body-mobile.webp`, `exploded.webp`) dan enam gambar komponen dirender lokal dari scene proxy yang sama dengan `scripts/render-proxy.mjs` (Chrome + SwiftShader). Provenance lengkap di `assets/asset-register.csv`; status media runtime `ready` untuk enam part wajib, `pending` untuk `crossmember` opsional dan aset fasilitas Gate 2.
  - Logo asli `assets/brand/aai_logo.png` (2048×2048 RGBA, MD5 `98af746f18d7e82a9e659551c0a6b69b`) tidak diubah; runtime memakai salinan PNG RGBA 256×256 (`public/assets/brand/aai_logo.png`, 38.029 byte). Hak publik logo belum diverifikasi.
  - Semua gambar dapat diganti lewat path yang sama di `assets/` lalu `pnpm assets:sync && pnpm build`; validator build menolak path traversal, node duplikat/hilang, offset non-finite, dan gambar hilang.
- Local run / preview command:
  ```bash
  PATH=/tmp/opencode/aai-tooling/node_modules/.bin:$PATH pnpm install --frozen-lockfile
  PATH=/tmp/opencode/aai-tooling/node_modules/.bin:$PATH pnpm lint
  PATH=/tmp/opencode/aai-tooling/node_modules/.bin:$PATH pnpm typecheck
  PATH=/tmp/opencode/aai-tooling/node_modules/.bin:$PATH pnpm test
  PATH=/tmp/opencode/aai-tooling/node_modules/.bin:$PATH pnpm build
  PATH=/tmp/opencode/aai-tooling/node_modules/.bin:$PATH pnpm test:e2e
  PATH=/tmp/opencode/aai-tooling/node_modules/.bin:$PATH pnpm audit --prod
  PATH=/tmp/opencode/aai-tooling/node_modules/.bin:$PATH pnpm preview  # http://127.0.0.1:4173
  ```
- Actual versions dan environment:
  - Node `v26.13.0`, pnpm `12.30.1`.
  - Next.js `16.5.3`, React/React DOM `19.3.1`, Three.js `0.187.0`, `@react-three/fiber` `9.8.2`, `@react-three/drei` `10.7.9`, GSAP `3.15.1`, TypeScript `5.9.3`, Vitest `5.1.2`, Playwright `1.66.1`.
  - OS: Linux Mint 22.2 Zara, kernel `7.0.0-44-generic`, x86_64; CPU Intel Core i3-3217U (4 logical CPU); GPU host Intel 3rd Gen Core Graphics.
  - Browser E2E: Chrome `159.0.8154.112` headless (`channel: 'chrome'`), viewport desktop 1440×900 dan mobile 320/360/390×844. WebGL headless memakai Angular/Vulkan SwiftShader (software), bukan GPU fisik.
- Commands and exit codes (run final 2026-12-22):
  - `pnpm install --frozen-lockfile`: exit 0, lockfile up to date, `Done in 115ms`.
  - `pnpm lint`: exit 0, tanpa finding.
  - `pnpm typecheck`: exit 0, tanpa error.
  - `pnpm test`: exit 0, 3 file, 19 test lulus (`Duration 1.31s`).
  - `pnpm build`: exit 0, `assets:sync` + Next.js 16.5.3 static export, `✓ Generating static pages (3/3)`, route `/` dan `/_not-found` prerendered statis. `out/` total 1.851.568 byte; JS chunk total 1.622.677 byte (raw).
  - `pnpm test:e2e`: exit 0, **11 passed (2.0m)** — termasuk eksplorasi 3D, slider/assemble/reset 10 siklus, keyboard, reset kamera, blocked WebGL + retry, reduced motion, request eksternal nol, resize + reload, dan mobile 320/360/390.
  - `pnpm audit --prod`: exit 0, `No known vulnerabilities found`; `pnpm audit` penuh juga `No known vulnerabilities found`.
- Screenshots (dihasilkan ulang oleh E2E final di `docs/evidence/gate-1/`):
  - `assembled.png` — hero desktop, poster/3D utuh.
  - `exploded.png` — mode eksplorasi 100%, enam kelompok terpisah.
  - `selected.png` — mesh `Panel atap` dipilih via klik kanvas, lalu `Struktur sisi kiri` via list (aria-pressed).
  - `fallback.png` — WebGL diblokir, poster + list/detail + tombol coba lagi.
  - `mobile.png` — viewport 390×844 tanpa overflow horizontal.
  - Catatan: screenshot dari Chrome headless software WebGL; bukan bukti perangkat fisik atau FPS.
- Device / browser / network / quality:
  - Desktop: E2E Chrome headless 1440×900 (SwiftShader). Mobile: emulasi viewport 320/360/390×844 (layout/overflow saja).
  - Perangkat fisik, Safari/iOS, Android Chrome, Firefox, dan touch/pinch nyata: **NOT TESTED**.
  - Network: E2E memantau seluruh request http(s) di luar origin `http://127.0.0.1:4173/`; hasilnya nol request eksternal setelah 3D siap dan seleksi.
- Test IDs (matrix `docs/testing.md`):

| ID | Status | Bukti / catatan |
| --- | --- | --- |
| T01 | PASS | E2E JS-off: satu H1 "Presisi di setiap komponen.", label "Prototipe internal", logo alt, anchor `#explore`; tidak ada anchor mati. |
| T02 | PASS | Asset siap via manifest tervalidasi; E2E menunggu status "Tampilan 3D siap"; fallback blocked WebGL menampilkan poster, list/detail, tombol coba lagi. Timeout load 12 detik terpasang, tidak diuji terpisah dengan waktu nyata. |
| T03 | PASS | E2E `Eksplorasi komponen` mencapai 100%, piksel kanvas berubah dari assembled, screenshot `exploded.png` menunjukkan enam kelompok terpisah dan seluruhnya dalam frame. |
| T04 | PASS | E2E klik mesh pada kanvas exploded memilih `Panel atap` (heading + teks detail); klik list `Struktur sisi kiri` mengubah detail dan `aria-pressed="true"`. |
| T05 | PASS | E2E slider 25% dan 100%, tombol `Satukan kembali` ke 0%/value 0; keyboard slider `Home` → 0%, `ArrowRight` → 1%. Endpoint eksak. |
| T06 | PASS | E2E 10 siklus explore/assemble/reset mempertahankan satu canvas; unit test 10 siklus balik transform tanpa drift (epsilon ≤ 1e-5); reset kamera setelah drag (E2E) + `RESET_VIEW` independen dari assembly (unit). |
| T07 | PASS | Unit test reducer: rapid explore/assemble, stale `ANIMATION_DONE`, settle saat motion off — last intent wins tanpa state basi. Race tween GSAP live tidak diukur khusus di E2E. |
| T08 | PASS | E2E drag mouse mengubah render kanvas dan tombol `Reset tampilan` memulihkan persis; drag tidak memicu seleksi. Touch drag/pinch pada perangkat fisik **NOT TESTED**. |
| T09 | PASS | E2E emulasi `prefers-reduced-motion: reduce`: checkbox "Matikan animasi" checked, explore/assemble langsung ke 100%/0%, informasi tetap terbaca. |
| T10 | PASS | E2E blokir WebGL (context null) + retry: fallback tetap informatif, kontrol 3D nonaktif, retry tidak crash. Handler `webglcontextlost` terpasang dan validator aset unit-test lulus; simulasi context lost dan mode GLB tidak diuji karena manifes proxy. |
| T11 | PASS | Gate 1 hero: E2E tanpa overflow horizontal pada 320/360/390 dan desktop 1440. Menu/nav Gate 2 dan viewport tablet 768/1024 **NOT TESTED** (di luar Gate 1). |
| T12 | PASS | Review konten/register: copy dua divisi (komponen otomotif dan sistem robotik), label ilustratif, tanpa klaim OEM/supply chain; tidak ada nama Xpander di output; referensi ASKA Jepang tercatat ber-scope `parent-company-reference`. |
| T13 | NOT TESTED | Hover/tilt/reveal kartu Gate 2 belum dibangun; perilaku reduced-motion Gate 1 sudah diverifikasi di T09. |
| T14 | NOT TESTED | Subset keyboard/skip link/aria ada dan diuji E2E; audit axe otomatis, review kontras manual, dan screen reader belum dijalankan. |
| T15 | NOT TESTED | Tidak ada pengukuran Lighthouse cold/warm 3×, LCP/CLS/INP, long task, FPS, siklus 10×, atau tab hidden. WebGL hanya SwiftShader software; FPS perangkat fisik tidak diklaim. |
| T16 | PASS | `out/` diperiksa: tidak ada `*.csv`, `asset-register`, `*.glb`, `*.map`, atau string `sketchfab`/`xpander`; tidak ada secret/PII/form/analytics; `robots.txt` `Disallow: /`; E2E request log eksternal kosong. `out/assets/components/catalog.json` memang runtime data publik dan memuat URL referensi, bukan register sumber. |
| T17 | NOT TESTED | Gate 3; fixture traversal/preview MIME belum dijalankan. |
| T18 | PASS | Provenance aset tercatat di register; kandidat Xpander ditolak (HTTP 401, lisensi/mesh belum diverifikasi); proxy ilustratif dipakai; tiap gambar punya jalur penggantian dan build ulang lulus; logo asli PNG tidak diubah. |
| T19 | PASS | `pnpm install --frozen-lockfile`, `lint`, `typecheck`, `test` (19), `build`, `test:e2e` (11), `audit --prod` semuanya exit 0. |
| T20 | PASS | E2E resize 1440×900 → 390×844 saat exploded: satu canvas, progress tetap 100%, tanpa overflow; reload halaman mengembalikan slider ke 0% dengan satu canvas. Kebocoran GPU jangka panjang tidak diukur (T15). |

- Performance: LCP/CLS/TBT/INP/FPS **NOT TESTED**. Ukuran runtime yang terukur: `out/` 1.851.568 byte total; JS chunk 1.622.677 byte raw; aset media runtime: logo 38.029 byte, poster+exploded 45.010 byte, enam gambar komponen 62.178 byte. Model GLB: tidak ada (proxy prosedural).
- Security checks / remaining findings:
  - `pnpm audit --prod` dan `pnpm audit`: `No known vulnerabilities found`.
  - Scan `out/`: tidak ada source register, kandidat model, source map, secret, atau media non-runtime.
  - Semua request runtime di E2E hanya ke `http://127.0.0.1:4173/`.
  - **Belum diverifikasi**: hak publik logo, aksesibilitas axe/kontras, performa lab, perangkat fisik/touch nyata, dan browser non-Chrome.
- User decisions needed:
  - Persetujuan visual Gate 1 atas screenshot `docs/evidence/gate-1/`.
  - Konfirmasi apakah hasil **NOT TESTED** (perangkat fisik/touch, axe/kontras, performa/FPS, T13/T17 di luar Gate 1) diterima sementara untuk review visual internal, atau perlu pengujian tambahan sebelum kelanjutan.
- Stop point: Berhenti di Gate 1. Belum ada perubahan Gate 2, deploy, push, atau perubahan situs resmi.
