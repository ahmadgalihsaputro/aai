# Arsitektur Teknis — Autoaska Website

**Versi 1.1 · A: prototipe frontend lokal · Pendekatan static-first modular**

## 1. Architecture decision record

| Keputusan | Pilihan | Alasan |
| --- | --- | --- |
| ADR-01 Framework | Next.js App Router + React + TypeScript strict | HTML konten dapat dihasilkan saat build; struktur route untuk website corporate, sekaligus React untuk 3D. |
| ADR-02 Hosting demo | `output: "export"`, local HTTP preview | Tidak perlu backend, database atau CMS. Pemisahan total dari website resmi. |
| ADR-03 Rendering | Server Components (build-time) untuk layout/konten; Client Components granular untuk viewer dan input | Menjaga HTML bermakna, menghindari hydration 3D seluruh halaman. |
| ADR-04 3D | Three.js + @react-three/fiber + @react-three/drei | GLB modular, deklaratif dan mudah ditukar; satu scene, data-driven. |
| ADR-05 Motion | GSAP untuk 3D timeline dan, bila perlu, ScrollTrigger section; CSS untuk hover dan small transitions | Satu sumber timeline, kontrol cleanup. Tidak perlu dua library motion besar. |
| ADR-06 Styling | CSS custom properties + Tailwind CSS; CSS Modules bila kompleks | Design token tetap terpusat, komponen terisolasi, tidak bergantung UI kit yang memberi tampilan template. |
| ADR-07 Konten | typed local data dan file statis | Offline runtime, no network; migrasi konten bisa dibuat adapter kemudian. |
| ADR-08 State | React useReducer untuk state interaksi; refs untuk frame progress/GSAP | Tidak menambah global state framework; posisi tidak memicu React rerender per frame. |
| ADR-09 Testing | lint + tsc + Vitest + Playwright + axe (test only) | Validasi state, navigasi, fallback dan static export. |

Pilihan Next.js static export berarti **tidak menggunakan** Server Actions, request-time API, cookies auth, ISR, middleware/proxy, redirects/headers Next.js runtime, atau default server image optimizer. Hal-hal dinamis produksi harus dibuat sebagai service terpisah atau ADR baru. Referensi: [Next.js static export](https://nextjs.org/docs/app/guides/static-exports).

### Stack dan kompatibilitas
- Node.js LTS yang masih didukung dan memenuhi kebutuhan versi Next yang dipilih; 22/24 LTS sebagai kandidat awal yang harus diperiksa ulang di lingkungan.
- pnpm; set `packageManager` di package.json dengan versi aktual, node engine range teruji, dan lockfile. Jangan mencampur npm/yarn.
- Next.js versi stabil yang masih mendapat patch keamanan, React/ReactDOM versi peer-compatible, TypeScript.
- R3F major 9 untuk React 19, R3F major 8 untuk React 18 (lihat docs R3F); target React 19 dengan R3F 9 jika versi Next yang dipilih kompatibel. Sesuaikan Drei/Three sesuai peer dependency; versi spesifik terkunci pada Gate 0.
- `gsap`, `@gsap/react` bila memakai useGSAP; ScrollTrigger hanya untuk section reveal jika diperlukan. CSS untuk hover. Icon set lucide-react (gunakan hanya icon yang perlu).
- Jangan pakai package eksperimental untuk fungsi inti; verifikasi changelog/peer dependency dan audit sebelum install. Jangan mengarang versi pin; log keputusan aktual pada Gate 0.

## 2. Diagram

```mermaid
flowchart TD
  B["Browser localhost"] --> H["HTML dan CSS hasil static export"]
  H --> S["Konten corporate dibaca tanpa WebGL"]
  H --> U["Client UI: nav, card, controls"]
  U --> V["VehicleShowcase / lazy canvas"]
  V --> M["Local GLB + part manifest"]
  V --> R["Scene R3F dan GSAP timeline"]
  V --> F["Poster + HTML part browser fallback"]
  D["Typed local content (build)"] --> H
  D --> U
  R --> U
```

Browser hanya mengambil hasil export dari HTTP server localhost. Tidak ada request production API, CDN font/GLB, metrics telemetry, atau WordPress. Aset publik di output dapat dibaca oleh siapa pun yang memperoleh build; tidak ada rahasia.

## 3. Struktur repository (target Gate 2)

```text
autoaska-redesign/
├── AGENTS.md
├── README.md
├── MASTER_PROMPT.md
├── docs/
│   ├── prd.md
│   ├── desain.md
│   ├── arsitektur.md
│   ├── 3d-spec.md
│   ├── rules.md
│   ├── security.md
│   ├── asset-plan.md
│   ├── content-seo.md
│   ├── testing.md
│   ├── tasks.md
│   ├── sources.md
│   └── implementation-log.md      # dibuat saat coding
├── assets/                        # EDITABLE input by Galih/agent
│   ├── brand/logo.svg
│   ├── components/
│   │   ├── catalog.json
│   │   └── {part-id}.webp
│   ├── vehicle/{body,body-mobile,exploded}.webp
│   ├── facilities/{facility-id}.webp
│   ├── models/
│   │   ├── xpander-2020-high.glb  # jika kandidat layak
│   │   ├── xpander-2020-low.glb
│   │   └── manifest.json
│   └── asset-register.csv
├── public/
│   ├── assets/                    # sync subset runtime assets, relative paths identical
│   ├── decoders/                  # optional, hanya decoder format dipakai
│   └── fonts/                     # jika self-host berlisensi
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── layout/{site-header,site-footer}.tsx
│   │   ├── ui/{button,section-heading,spotlight-card,tilt-card}.tsx
│   │   └── sections/{hero,about,capabilities,divisions,contact}.tsx
│   ├── features/
│   │   └── vehicle-showcase/
│   │       ├── index.ts                # public feature interface
│   │       ├── vehicle-showcase.tsx     # client orchestrator
│   │       ├── vehicle-canvas.tsx       # lazy client-only
│   │       ├── vehicle-scene.tsx
│   │       ├── model-adapter.ts
│   │       ├── proxy-vehicle.tsx       # hanya original generic jika tanpa GLB
│   │       ├── scene-transforms.ts
│   │       ├── vehicle-reducer.ts
│   │       ├── motion-controller.ts
│   │       ├── part-list.tsx
│   │       ├── part-detail.tsx
│   │       ├── explore-controls.tsx
│   │       ├── viewer-fallback.tsx
│   │       └── types.ts
│   ├── content/
│   │   ├── company.ts
│   │   ├── capabilities.ts
│   │   ├── divisions.ts
│   │   ├── contact.ts
│   │   └── demo-parts.ts             # metadata kategoris, separate dari mesh
│   ├── lib/
│   │   ├── asset-validation.ts
│   │   ├── motion-preference.ts
│   │   └── constants.ts
│   └── styles/tokens.css
├── scripts/
│   ├── sync-assets.mjs              # validate/optimize/copy input
│   └── preview.mjs                  # server file statis lokal atau package terpercaya
├── tests/
│   ├── unit/
│   ├── e2e/
│   └── fixtures/
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── eslint.config.mjs
└── .gitignore
```

Struktur folder blueprint adalah target, bukan keharusan membuat file kosong. `assets/` adalah sumber editable. Dengan pnpm assets:sync, validasi catalog.json/manifest, optimasi gambar dan copy subset media ke `public/assets/` memakai path relatif identik; jangan copy register/dokumen izin/source Blender raw ke public. Logo adalah satu-satunya input wajib user; agent isi semua slot media lain dari sumber eligible atau render ilustrasi. Source metadata dibaca secara build-time dan diinferensikan menjadi typed data. Jangan menyimpan versi high dan low sekaligus dalam request awal; pilih satu. Jika proxy prosedural, manifest lokal menjelaskan modelKind dan source; asset URL null. Tidak boleh membuat GLB kosong sebagai pengganti.

## 4. Boundary rendering

- `page.tsx` menyusun server-rendered section; metadata HTML dan heading tersedia tanpa JS.
- Header jika mobile menu memerlukan client boundary kecil. Kartu interaktif client wrappers; content markup tetap tersedia prerendered.
- `VehicleShowcase` client shell menerima typed serializable data, menyediakan poster/controls/list/panel. `VehicleCanvas` di-load melalui dynamic import dengan `ssr:false` **dalam client wrapper**, bukan pada Server Component; import R3F/Three hanya di modul canvas/scene. Mulai load saat hero terlihat/idle setelah critical content; CTA juga boleh memicu. Poster tidak tergantung JS.
- Single canvas instance; scene model adapter memilih modelKind `gltf` atau `proxy` dan memetakan node. No untrusted URL. Part detail reads imagePath from validated catalog. Resource error boundary + context-lost; fallback DOM menggunakan source data yang sama.
- `vehicle-reducer` menyimpan target mode, selectedPartId, progress snapshot ketika input manual, motion preference, viewer status. Frame transform tiap tick lewat refs; UI slider update terbatas atau gunakan nilai target, jangan commit setState setiap frame; detail tidak re-render setiap tick. Driver tunggal memegang timeline dan camera controls (lihat 3d-spec).
- Beri status loading/error dan status selected lewat DOM. Dispose geometry/material/texture yang memang dimiliki scene; jangan dispose shared cache saat masih dipakai. Cleanup listener, GSAP context/ScrollTrigger, RAF, controls pada unmount. Pause render ketika viewport offscreen/tab hidden.
- Gunakan HTML image dengan local optimized WebP/AVIF+dimensions atau Next Image dengan `unoptimized:true` untuk export, bukan default optimizer runtime. Tidak fetch remote.

## 5. Next.js static export dan script

Config contoh (sesuaikan actual API versi installed; validasi build):
```ts
import type { NextConfig } from 'next';
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // Tambahkan transpilePackages: ['three'] hanya jika diperlukan dan teruji.
};
export default config;
```

Gunakan src/ directory dan alias @/*. Jangan aktifkan cache/dynamic runtime features yang tidak kompatibel dengan export. Semua route fase B statis; detail `[slug]` baru dibuat jika slug dapat ditentukan di build via generateStaticParams. Set basePath hanya bila deployment nanti memerlukannya, lewat ADR. Development localhost dengan Next dev; validation terhadap `out/` wajib, bukan hanya dev.

Script minimum:
- `pnpm dev`: next dev, bind loopback bila lokal.
- `pnpm lint`: ESLint (bukan mengasumsikan next lint tersedia).
- `pnpm typecheck`: tsc --noEmit.
- `pnpm test`: Vitest unit non-watch.
- `pnpm assets:sync`: validate catalog dan manifest, resize/encode/strip metadata bila diperlukan, copy selected assets/ ke public/assets/ dengan path tetap. Fail/jelaskan missing file, buat ilustrasi yang benar sebelum sync.
- `pnpm build`: jalankan assets:sync lalu next build menghasilkan out/.
- `pnpm preview`: serve out/ pada 127.0.0.1:4173 (script package yang dipin atau small static server yang tervalidasi, correct MIME, no directory listing, no path traversal; tidak gunakan next start untuk static export).
- `pnpm test:e2e`: Playwright smoke against preview (webServer reuse hanya bila target terverifikasi). `pnpm check` dapat menggabungkan lint/typecheck/unit/build.

Tidak ada `.env` secret atau API key di demo; jika environment config minimal digunakan untuk feature flags, boleh berupa public config yang tidak sensitif. `NODE_ENV` bukan mekanisme auth.

## 6. Kontrak konten dan interaksi

```ts
type Verification = 'publicly-listed' | 'illustrative' | 'verified-internal';
type Vec3 = readonly [number, number, number];
interface PartMeta {
  id: string;
  label: string;
  labelEn?: string;
  description: string;
  processHint?: string;
  verification: Verification;
  evidenceId?: string;   // wajib untuk publicly-listed/verified-internal
  imagePath: string;      // /assets/components/{id}.webp; read from catalog
  sourceScope?: string;   // Autoaska Indonesia / ASKA Japan / illustrative
  assetStatus?: 'pending' | 'ready';
}
interface PartBinding {
  id: string;            // stable PartMeta.id
  nodeNames: readonly string[];
  offset: Vec3;          // relative to staging root, meters
  optional?: boolean;    // optional group only
}
interface VehicleManifest {
  schemaVersion: 1;
  modelId: string;
  modelKind: 'gltf' | 'proxy';
  displayName: string;
  verification: 'illustrative' | 'verified-internal';
  highUrl?: string; lowUrl?: string; posterUrl: string;
  parts: readonly PartBinding[];
}
```

Validate at build/test and runtime manifest load: schema version, unique IDs, at least six mandatory groups, valid finite offset, known local URL with safe relative path, no duplicate node mapping, all ids resolve into metadata. `verified-internal` tidak otomatis mengizinkan klaim OEM; butuh evidence dan izin publikasi. Jangan letakkan evidence rahasia di output (gunakan reference ID/judul nonrahasia). GLB file ada atau proxy selected; mismatch invokes fallback. Data ContentItem pakai `id`, `title`, `body`, `imagePath?`, `verification`, `sourceId?`, `alt?`.

## 7. Performance architecture

- Prioritaskan static text + poster yang responsif dan preload poster bila menjadi LCP; tetapkan dimensions.
- Lazy load 3D chunk; satu GLB varian low mobile/weak GPU, high desktop yang sesuai; poster segera tampil.
- GLB compression (Meshopt/Draco salah satu bila decoder teruji); KTX2 texture bila tersedia dan teruji. Self-host decoder sesuai versi; jangan mengaktifkan format yang tidak diimplementasikan.
- Render on demand untuk scene idle dan invalidate saat timeline/controls mengubah state. Pastikan animasi meminta frame saat aktif; stop setelah selesai. Tidak auto fly camera setiap scroll.
- DPR mobile clamp ~1–1.5, desktop ~1–2; reduce resolution/shadow/AA bila lemah. Satu shadow source opsional, material shared, lights sederhana, no heavy post-processing default. Asset budget dan pengukuran ada di 3d-spec/testing.
- SSR HTML tetap tersedia, mode 2D tetap informatif. Gunakan IntersectionObserver & page visibility untuk pause; cleanup observer.

## 8. Fase B/C: ekspansi tanpa mengubah demo saat ini

- Fase B: route statis yang lengkap sesuai PRD, konten yang terverifikasi, data/adapters reusable, SEO serta aksesibilitas tiap page. Tidak ada placeholder publik.
- Fase C: bila WordPress dipilih untuk news, konsumsi read-only REST di build (validasi, cache, sanitasi HTML) atau CMS lain setelah keputusan; rebuild via CI. Dynamic forms lewat endpoint server-side tersendiri dengan TLS, validasi input, rate-limit dan penyimpanan yang disetujui. Jangan mengirim secret ke browser.
- Redirect legacy dan response security headers di hosting/CDN, terpisah dari Next config untuk static export. Perlu inventory URL, staging, backup, review privacy, hak aset, rollback plan, dan persetujuan pemilik website sebelum menyentuh produksi.
