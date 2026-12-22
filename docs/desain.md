# Desain — Autoaska Visual & Interaction System

**Versi 1.1 | Proposal visual, belum brand guideline resmi.** Implementasikan tampilan orisinal; hindari meniru website mobil atau software lain secara persis.

## 1. Art direction

**Modern precision manufacturing**: hero cinematic gelap, model Mitsubishi Xpander 3D (atau proxy berlabel jika tidak layak) berwarna silver/graphite dengan pencahayaan studio, grid tipis seperlunya, typography kuat, whitespace besar; bagian konten corporate terang dan mudah dibaca. Agent mencari foto dari situs resmi Autoaska untuk demo internal sesuai ketentuan asset-plan; bila belum layak digunakan, buat ilustrasi sementara, menonjolkan dimensi mesin dan kualitas pengerjaan. Jangan membuat kesan game, website dealership, tema generik template SaaS, efek neon berlebihan, atau efek animasi di setiap elemen.

- Elemen hero utama: satu kendaraan berposisi three-quarter front, skala besar, pencahayaan lembut, tidak banyak overlay/hotspot saat assembled.
- Fokus visual setelah explore: body component yang terpisah, garis tipis ke titik part, panel informasi yang tidak menutupi model. Detail memuat foto/render komponen lokal yang dapat diganti, serta nama, fungsi, dan status sumber.
- Kartu: hierarki tampak dari foto dan judul; Spotlight di capability, Tilt untuk dua kartu divisi atau fasilitas unggulan. Jangan menduplikasi efek di seluruh grid.
- Logo resmi ketika file disetujui. Sebelum itu, text wordmark netral "AUTO ASKA" tanpa menggambar ulang logo resmi secara spekulatif.
- Jangan mengklaim produk atau angka yang belum terverifikasi. Tidak ada logo OEM sampai disetujui.

## 2. Design tokens

| Variabel | Nilai proposal | Penggunaan |
| --- | --- | --- |
| --hero-bg | #0B111B | Hero dan bagian 3D |
| --surface-dark | #152030 | Explorer controls/panel |
| --bg | #F5F7FA | Latar corporate isi |
| --surface | #FFFFFF | Card/panel |
| --text | #111B2A | Teks utama di terang |
| --text-muted | #526076 | Teks sekunder di terang |
| --on-dark | #F4F7FB | Teks pada hero |
| --on-dark-muted | #B5C2D3 | Teks sekunder di hero |
| --primary | #2459DC | CTA utama + fokus di surface |
| --primary-light | #82B5FF | Part highlight, fokus di hero, link pada hero |
| --line | #D6DDE6 | Border di terang |
| --line-dark | #31445B | Border di hero |
| --success | #177245 | Hanya status sah bila diperlukan |
| --radius-card | 16px | Kartu konten |
| --radius-control | 10px | Button, input |
| --shadow-card | 0 12px 32px rgba(13,24,40,.08) | Card ringan |

Gunakan warna fokus yang kontras 3:1 terhadap latar/elemen di sekitarnya dan rasio teks normal minimum 4.5:1. Uji combo warna yang benar-benar terpakai; border/hotspot bukan satu-satunya penanda state. Warna brand resmi dapat menggantikan accent melalui token setelah dikonfirmasi, bukan refactor tiap section.

**Typography**
- Pilihan font sans yang tenang: Inter local/self-host jika file dan lisensi tersedia; jika belum, system stack `system-ui, -apple-system, Segoe UI, sans-serif`. Heading semi-bold 600–700; body 400–500.
- H1 desktop: clamp(2.4rem, 4.3vw, 4.5rem); di mobile sekitar 32–40 px. Line-height 1.05–1.15; maksimal dua atau tiga baris secara natural.
- H2: 30–40 px desktop, 26–30 px mobile; H3 20–24 px; body 16–18 px line-height 1.55. Label kontrol >= 14 px.
- Layout: max-width 1320 px; desktop gutter 48, tablet 28, mobile 16–20 px. Spacing berbasis 4/8 px; section gap 88–120 desktop dan 56–72 mobile. Header sekitar 72px desktop/64px mobile.
- Button primer tinggi 48–52 px; area sentuh minimal 44×44 px; text label, icon sebagai pendukung. Jangan letakkan tombol pada area murni dekorasi.

## 3. Homepage (Fase A)

Urutan final Gate 2:
1. Header sticky ringan (logo/wordmark kiri; nav Tengah: Profil, Kapabilitas, Divisi; CTA Kontak kanan). Label kecil "Prototipe internal" di footer/area header jika diperlukan untuk demo; tidak menyaru situs resmi.
2. Hero `#home` dan explorer `#explore` di section yang sama. H1 business-led, bukan judul "Welcome" generik. Primary CTA eksplorasi; secondary ke kapabilitas. 3D visual dominan; indikator ilustrasi.
3. Profil singkat `#about`: satu paragraf dan 2 fakta publik (berdiri 2012, lokasi Karawang), tanpa klaim absolut atau statistik rekaan.
4. Kapabilitas `#capabilities`: grid berisi Stamping & Press, Welding & Assembly, Fasilitas Pendukung. Foto jika diizinkan; jika belum, gunakan visual orisinal netral dan jelas berlabel ilustrasi. Di bawah tampilkan kartu 3000 TRF, 1600 TRF, 800 BLK; nama saja dan informasi yang sudah diverifikasi. Link anchor/detail accordion berfungsi.
5. Divisi `#divisions`: dua kartu besar Auto Mobile Part dan Robot System; masing-masing copy ringkas serta detail expand inline/anchor yang nyata.
6. `#contact`: panel kontak informatif (alamat/telepon/email publik yang disalin dari sumber terkini dan status demo). CTA "Lihat informasi kontak" mengarahkan ke bagian ini. Tidak ada form/kirim email di Fase A. Jika tombol salin kontak disediakan, benar-benar copy; jika tidak, tampilkan teks selectable.
7. Footer: nama perusahaan, navigasi yang hanya menunjuk anchor nyata, disclaimer prototipe, tahun dinamis atau sesuai tanggal build. Jangan menambah social links tanpa validasi.

## 4. Wireframe desktop

### Hero normal (1440px; header tidak termasuk)

```text
+--------------------------------------------------------------------+
| AUTO ASKA                Profil   Kapabilitas   Divisi   [Kontak]  |
+--------------------------------------------------------------------+
|                                                                    |
|  AUTO BODY PARTS              ┌─────────────────────────────────┐   |
|                               │                                 │   |
|  Presisi di setiap            │      MOBIL 3D UTUH              │   |
|  komponen.                    │      front three-quarter        │   |
|                               │      silver / graphite          │   |
|  Manufaktur komponen ...      │                                 │   |
|                               └─────────────────────────────────┘   |
|  [Eksplorasi komponen]        Drag untuk memutar · Ilustrasi        |
|  [Lihat kapabilitas ↓]                                            |
+--------------------------------------------------------------------+
| Profil singkat  |  Kapabilitas pada scroll berikutnya               |
+--------------------------------------------------------------------+
```

"Auto body parts" bersifat label kontekstual yang membedakan topik, bukan badge dekoratif. Pada layout aktual, tidak perlu framing tebal di sekeliling Canvas. Hero tinggi adaptif +/- 600–720 px desktop; tetap biarkan bagian berikutnya terlihat jika viewport memungkinkan.

### Mode exploded (section explorer memperluas workspace)

```text
+--------------------------------------------------------------------+
| Eksplorasi komponen                   [Satukan kembali] [Reset]    |
|                                                                    |
|  Part browser    ┌──────────────────────────────┐  Detail part     |
|  • Panel depan   │      panel atap melayang     │  Side structure  |
|  • Struktur sisi │   sisi   BODY CORE    sisi   │  Fungsi umum ... |
|  • Panel atap    │    front        rear         │  Proses contoh   |
|  • Floor        │    floor terpisah            │  Status ilustrasi|
|  • Bagian rear  └──────────────────────────────┘                   |
|  • Crossmember    Tingkat pemisahan [────●────] 100%                |
|                  Tampilan: [Depan] [Samping] [3/4]                 |
+--------------------------------------------------------------------+
```

Target: area model >= 55% lebar workspace desktop; list kiri sekitar 180–220 px, panel kanan 280–340 px bila 1440 px. Pada layar <= 1200px, gabungkan list dan detail di satu panel bawah/samping agar scene tetap luas. Peralihan layout tidak membongkar Canvas, hindari reset scene tidak sengaja. Gunakan layout workspace yang tinggi minimum tetap; saat masuk mode explorer, scroll ke bagian tersebut hanya jika perlu, dengan handling reduced motion. Tidak auto-scroll saat memilih part.

### Mobile (360–430px)

```text
+-----------------------------+
| AUTO ASKA            [Menu] |
| Presisi di setiap komponen. |
| Manufaktur komponen otomotif|
| [Eksplorasi komponen]       |
| [      mobil 3D / poster   ]|
| Ilustrasi · drag / sentuh   |
| [Satukan] [Reset]           | hanya saat relevan
| Pemisahan [──────●──] 100% |
| Pilih komponen [list/grid]  |
| Nama komponen & fungsi      |
| Konteks proses / status     |
+-----------------------------+
| Profil                      |
| [ Capability card ]         |
| [ Capability card ]         |
| [ Division card ]           |
| [ Contact ]                 |
+-----------------------------+
```

Gunakan Canvas aspect ratio 4:3 atau square dengan min-height sekitar 260 px (sesuaikan safe area); DOM controls terpisah. Teks detail tidak ditempatkan di overlay kecil menutupi model. Label touch "Pilih dari daftar" jelas. Jangan mengunci scroll halaman. Bila daftar panjang, gunakan wrap/dedicated panel (tanpa memerlukan horizontal scroll).

## 5. Component library

| Komponen | Props/States utama | Perilaku |
| --- | --- | --- |
| SiteHeader | navItems, activeAnchor?, menuOpen | anchor scrolling; menu drawer keyboard, escape, focus return |
| PrimaryButton | label, onClick/href, disabled, pending | hover/focus/active, tidak memakai div clickable |
| SectionHeading | title, description? | hanya copy yang menjelaskan, tidak label filler |
| VehicleShowcase | manifest, state, mode | lazy 3D, poster/fallback, controls |
| ExploreControls | progress, selection, motion, status | explore/assemble, slider, reset, optional view preset |
| PartList | parts, selectedPartId | button list dengan aria-pressed; scroll natural |
| PartDetail | selectedPart, verification | heading, fungsi umum, proses, label status; close/deselect |
| SpotlightCard | content, href/action | radial spot follow pointer dengan CSS vars; pointer leave cleanup |
| TiltCard | content, href/action | perspective rendah; stable focus/hitbox; no auto tilt |
| CapabilityCard | title, image/placeholder, detail | informasi nyata dan link/expand bila ada |
| ContactPanel | contactData | data selectable; tak ada submit |
| SiteFooter | links, disclosure | anchor dan status prototipe |

### Spotlight card spec
- Default surface solid dengan border. Pointer fine hanya: radial gradient biru rendah opacity mengikuti koordinat relatif card, lerp atau CSS transition singkat; jangan animate React state setiap pointer move.
- Highlight tidak memudarkan teks, tidak menghalangi event (pointer-events:none pada overlay). Fokus keyboard memiliki border/ring yang setara.
- Pointer leave kembali tenang 180–240ms. Tidak aktif pada prefers-reduced-motion/touch.

### Tilt card spec
- CSS transform pada inner wrapper saja, wrapper luar sebagai hitbox stabil. Max rotateX/Y 5°, translateZ ringan, perspective +/- 1000px. Return neutral 220–300ms; optional small shadow.
- Stop/clear pada focus, touch, reduced motion, pointer leave; link tetap normal. Jangan tilt kartu teks panjang, form/controls atau semua kartu.

### Motion system
- Hero entry 500–700ms (hanya opacity/translate kecil). Poster langsung tampil; 3D bukan syarat entry.
- Exploded: timeline GSAP 0.8–1.2s dengan ease power2.inOut; sinkronisasi canvas/camera; tidak ada infinite auto-rotate/loop. Assemble 0.8–1.2s.
- Card hover 160–250ms; reveal section once 300–500ms, translateY max 12px, tidak pin/jack scroll. Kurangi motion pada layar kecil.
- Reduced motion: langsung ke state target; tanpa smooth scrolling, tilt, parallax, entrance transform atau orbit otomatis. Pengguna tetap dapat memilih tindakan.
- Fokus dan input tetap responsif selama animasi; jangan sembunyikan informasi dari screen reader.

## 6. Bahasa, copy & aksesibilitas

Default Bahasa Indonesia; istilah teknis original (stamping, welding, assembly, transfer press). Copy starter dari content-seo.md. Jangan buat language toggle yang tidak punya terjemahan lengkap. EN ditambahkan pada fase B setelah disetujui; JP opsional.

Gunakan landmark header/main/footer, satu h1, heading berurutan, skip-to-content, focus-visible, tombol dengan accessible name, kontrol slider native/semantik, aria-live polite untuk status pemuatan/pilihan (jangan announce setiap frame), dan text alternatif kontekstual. Canvas visual tidak menjadi satu-satunya sumber informasi. Hasil pemilihan part dibaca melalui panel DOM. Jika ada dialog menu/detail, fokus ditahan hanya pada modal yang sungguh-sungguh dan dikembalikan saat tutup. Hindari fungsi bergantung hover, kontras rendah, flashing, atau menyembunyikan info dalam tooltip saja.

## 7. Review sebelum lanjut

Review Gate 1: hero pada desktop/mobile, scene utuh/terurai, keterbacaan part, kontrol dan fallback. Review Gate 2: tampilan semua section, hierarki dan CTA, typography, image crop, token, kondisi touch/reduced-motion. Jika visual kurang realistis karena proxy, jelaskan bahwa penggantian GLB final adalah deliverable terpisah — jangan menyebut proxy sebagai 3D Xpander final.
