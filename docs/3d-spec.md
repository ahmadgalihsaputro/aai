# Spesifikasi 3D — Interactive Vehicle Exploded View

**Versi 1.1 | Fitur utama prototipe Autoaska.** Dokumen ini adalah kontrak implementasi, bukan blueprint teknik kendaraan, daftar BOM Autoaska, atau geometri Xpander aktual.

## 1. Experience target

Mobil MPV utuh tampil dengan sudut kamera 3/4 depan. User mengaktifkan explorer lewat button atau tap badan mobil. Kamera mundur ke framing sesuai batas exploded, lalu kelompok body component bergerak menjauh dari core mengikuti offset terdefinisi. Pilih kelompok melalui mesh, hotspot (bila digunakan) atau list. Material/outline highlight dan panel detail menunjukkan bagian yang aktif. Slider 0–100% dapat mengatur eksplosi; aksi assemble mengembalikan seluruh transform awal. Reset view mengembalikan kamera. Scene tetap stabil setelah klik cepat, resize, dan bolak-balik mode.

**Referensi kendaraan yang dimaksud user: Mitsubishi Xpander.** Galih tidak menyediakan GLB atau daftar part. Agent mencari model Xpander open-licensed, memeriksa kandidat awal Xpander 2020 oleh ymp889 di Sketchfab (listing CC Attribution; belum diunduh), dan mengutamakan model tersebut bila lisensi serta mesh memenuhi syarat. Jika tidak layak, cari alternatif atau buat MPV generik orisinal sebagai proxy. Jangan memberikan nama Xpander pada proxy generik. Label contoh untuk model target: "Visualisasi Mitsubishi Xpander — kategori komponen ilustratif"; untuk proxy: "Ilustrasi MPV — kategori komponen ilustratif". Bahkan model Xpander berlisensi tidak otomatis membuktikan Autoaska memasok semua part yang terlihat.

## 2. Strategy aset

| Pilihan | Syarat / penggunaan | Hasil |
| --- | --- | --- |
| A. Xpander open-licensed (prioritas) | Kandidat Sketchfab ymp889; verifikasi hak, akses file, material, geometri. Pisahkan group dan optimasi. | Model target Xpander, mapping tetap ilustratif |
| B. MPV orisinal prosedural / Blender | Jika tidak ada GLB Xpander layak setelah pencarian, buat shape/surface 3D original, mesh group terpisah, siluet MPV terbaca | Proof of concept interaksi, bukan model Xpander akurat |
| C. GLB komersial yang sah | Model kendaraan yang dibeli/diizinkan untuk web/derivative; geometri body dan bagian dalam bisa dipisah; hak untuk embed/distribusi browser diperiksa | Kualitas visual tinggi, perlu mapping dan optimasi |
| D. Modeling khusus | Modeler membuat kendaraan/komponen dari referensi yang legal dan dirilis mitra; hak kepemilikan/penggunaan jelas | Paling terkontrol untuk gaya perusahaan dan part aktual; pekerjaan aset terpisah |
| E. File CAD engineering | Hanya jika perusahaan dan pemilik data mengizinkan ekspor geometry sanitized untuk demo/web. Jangan menggunakan file mentah, ukuran teknik rahasia atau detail produksi pelanggan. | Kandidat setelah persetujuan, bukan default |

Foto/video tidak otomatis menghasilkan 3D eksplodable. Model satu mesh yang tidak bisa dipisah tidak cukup; pisahkan geometri di Blender/manual, buat ulang group yang sesuai, atau gunakan proxy. Tidak mengunduh mesh pihak ketiga tanpa lisensi. Referensi aset dan status disimpan di daftar asset evidence privat; browser hanya menerima hasil yang telah diizinkan.

### Pipeline modeling

1. Inventaris hak penggunaan (jenis lisensi, atribusi, apakah web embedding/derivative dan distribusi file diperbolehkan). Dapatkan model asli yang sah atau buat MPV generic.
2. Blender: gunakan bentuk orisinal, normal konsisten, clean modifiers/topology. Kelompokkan panel per group, pivot masuk akal, scale/transform diterapkan, orientasi sesuai konvensi glTF.
3. Buat root `VehicleRoot`, 6–8 group komponen non-overlap. Mesh body core/vehicle chassis tetap center; part lain punya parent group yang independen. Wheel/glass/trim untuk konteks boleh ikut core atau cluster terpisah; jangan label sebagai produk Autoaska.
4. Uji assembled: panel tidak tembus aneh, tidak overlap tak wajar, terlihat seperti kendaraan utuh.
5. Uji manual exploded di Blender: arah pemisahan mudah dibaca; tidak ada intersection besar.
6. Baked low-detail PBR (basecolor/metalness/roughness), sedikit material; hindari texture 4k tak perlu, video texture, rig/skins yang tidak dibutuhkan.
7. Export GLB, varian high/low dengan naming group identik, optional Draco/Meshopt dan KTX2 bila decoder lolos uji. Render body MPV 3/4, varian mobile, dan exploded still dari scene yang sama; file di assets/vehicle/body.webp, body-mobile.webp, exploded.webp. Image generation boleh membuat poster ilustratif bila renderer belum tersedia, namun tidak menghasilkan mesh interaktif.
8. Validasi node dan bounds, model size, visual comparison, manifest dan izin. Simpan optimized runtime output di assets/models dan sinkronkan ke public/assets/models melalui assets:sync.

Konvensi internal staging root: Y up, +Z forward, -X sisi kanan kendaraan, +X kiri (sesuai glTF); meter. Jika GLB berbeda, normalisasi sekali di adapter, jangan mengubah offset part berbeda frame. Pivot/offset dihitung relatif parent group yang disepakati (root staging). Semua selectable groups langsung child dari staging root, atau dibungkus transform groups yang menjadikannya setara; jangan ada group selectable yang bersarang selektif.

## 3. Daftar part demonstrasi (bukan daftar produk aktual)

Enam kelompok wajib berikut adalah kategori ilustratif body kendaraan. Part harus terlihat punya bentuk 3D berbeda. Tidak ada klaim jejak supply chain, part number, ukuran atau spesifikasi nyata. Agent isi catalog.json dari riset nama lokal terlebih dahulu; jika tidak ditemukan, kelompok ilustratif ini diperkaya referensi ASKA Jepang dengan scope terpisah. Data dan foto dapat diganti lewat path/data yang sama tanpa mengubah UI.

| ID | Label | Node group | Arah offset contoh (m) | Konteks info ilustratif |
| --- | --- | --- | --- | --- |
| front-panel | Struktur depan | PART_FRONT | (0, 0.20, +1.20) | Panel/struktur area depan; contoh proses pembentukan |
| side-left | Struktur sisi kiri | PART_SIDE_L | (+1.05, 0.15, 0) | Struktur sisi bodi; contoh stamping/assembly |
| side-right | Struktur sisi kanan | PART_SIDE_R | (-1.05, 0.15, 0) | Struktur sisi bodi; contoh stamping/assembly |
| roof-panel | Panel atap | PART_ROOF | (0, +0.95, 0) | Panel atas bodi; contoh pembentukan |
| rear-panel | Struktur belakang | PART_REAR | (0, 0.20, -1.20) | Struktur area belakang; contoh pembentukan |
| floor-assy | Floor / underbody assembly | PART_FLOOR | (0, -0.65, 0) | Struktur lantai bawah; contoh penyambungan panel |
| crossmember | Crossmember (opsional) | PART_CROSS | (+0.45, -0.35, +0.70) | Bagian struktur melintang; ilustrasi assembly |
| body-core | Core kendaraan (non-selectable) | VEHICLE_CORE | (0,0,0) | Visual referensi; tidak termasuk list selectable |

Tanda positif/negatif mengacu konvensi staging root, bukan koordinat kendaraan nyata. Offset dan kamera adalah nilai awal untuk proxy, bukan ukuran teknik. Review model untuk menghindari clipping/intersection; floor group boleh mengubah ground plane/lighting supaya part bawah tetap terlihat. Jika group crossmember tidak tersedia, hapus dari list dan manifest active (opsional). Enam wajib tidak boleh pura-pura ada; fallback jika asset invalid.

### Manifest contoh (untuk proxy)
```json
{
  "schemaVersion": 1,
  "modelId": "demo-mpv-v1",
  "modelKind": "proxy",
  "displayName": "MPV konseptual",
  "verification": "illustrative",
  "posterUrl": "/assets/vehicle/body.webp",
  "parts": [
    {"id":"front-panel","nodeNames":["PART_FRONT"],"offset":[0,0.2,1.2]},
    {"id":"side-left","nodeNames":["PART_SIDE_L"],"offset":[1.05,0.15,0]},
    {"id":"side-right","nodeNames":["PART_SIDE_R"],"offset":[-1.05,0.15,0]},
    {"id":"roof-panel","nodeNames":["PART_ROOF"],"offset":[0,0.95,0]},
    {"id":"rear-panel","nodeNames":["PART_REAR"],"offset":[0,0.2,-1.2]},
    {"id":"floor-assy","nodeNames":["PART_FLOOR"],"offset":[0,-0.65,0]}
  ]
}
```
Ini contoh desain data, bukan aset yang telah ada. Untuk GLB, modelKind=gltf, tambahkan highUrl/lowUrl yang benar. Path poster harus benar-benar berisi file original/licensed saat implementing; jika belum, buat poster orisinal atau fallback CSS text/diagram yang informatif. Cocokkan ID di assets/components/catalog.json yang divalidasi dan dibaca oleh src/content/demo-parts.ts. Detail tiap part menampilkan imagePath lokal. Jangan render ID teknis kepada pengunjung.

## 4. State dan flow

Pisahkan **status asset** (`loading | ready | fallback`) dari **mode interaksi** (`assembled | transitioning | exploded | partial`), selection nullable, motion preference, dan logical progress [0..1]. Fallback juga memiliki mode dan list/detail, tetapi jelas menampilkan poster/diagram alih-alih animasi 3D.

```mermaid
stateDiagram-v2
  [*] --> Loading
  Loading --> Assembled: valid model
  Loading --> Fallback: unavailable / invalid GLB
  Assembled --> Transitioning: explore
  Transitioning --> Exploded: reaches 1
  Exploded --> Transitioning: assemble
  Transitioning --> Assembled: reaches 0
  Exploded --> Partial: slider 0<n<1
  Assembled --> Partial: slider 0<n<1
  Transitioning --> Partial: slider interrupts timeline
  Partial --> Assembled: slider 0
  Partial --> Exploded: slider 1
  Partial --> Transitioning: explore / assemble
  Assembled --> Fallback: context lost
  Exploded --> Fallback: context lost
  Partial --> Fallback: context lost
  Transitioning --> Fallback: context lost
  Fallback --> Loading: retry
```

### Event contract
| Event | Effect |
| --- | --- |
| ASSET_READY / ASSET_ERROR | Ready valid scene atau fallback; display relevant status. |
| EXPLORE | Cancel active tween, target p=1 dari current p; mode transitioning, jika reduced motion langsung p=1. Preserve user selection bila ada dari partial. |
| ASSEMBLE | Cancel active tween, target p=0; clear selection, kembali framing asal saat selesai. |
| SET_PROGRESS(n) | Clamp 0..1, cancel tween; apply langsung tanpa tween; mode partial/assembled/exploded. Bila p=0 clear selection. |
| SELECT_PART(id) | Jika id valid, select; saat assembled, trigger explore ke 1 dan select. Untuk fallback, info dibuka dan logical mode dapat berubah. |
| DESELECT | Clear selection, progress tetap. |
| RESET_VIEW | Hanya reset kamera/orbit/zoom ke preset saat ini (tidak merakit). |
| SET_MOTION | Off cancels transition ke target secara deterministik; on tidak mengulang motion yang sudah selesai. |
| RETRY | User explicitly retry, reinit asset status; reset progress dan selection. |

During animation, button label mencerminkan target (Explore/Satukan). Interaksi berulang tidak menumpuk tween: driver tunggal kill/cancel dan mulai dari progress saat ini. Gunakan token generation/ref untuk mengabaikan callback stale; jangan commit akhir animasi yang sudah dibatalkan.

### Transform algorithm

- Simpan `baselinePosition`, `baselineQuaternion`, `baselineScale` setiap group setelah normalisasi model tepat sekali.
- Timeline GSAP menggerakkan satu scalar p. Untuk setiap binding, hitung `position_i(p) = baseline_i + clamp(p,0,1) * offset_i`; baseline quaternion/scale tetap. Jika koreografi tambahan perlu, gunakan mapping e(p) yang monotonic, endpoints exact; jangan menambahkan offset pada posisi frame sebelumnya.
- Update transform refs di motion driver, jadwalkan invalidate sebelum tween dimulai agar frame awal tidak melompat, panggil invalidate pada setiap tick; on settle set p exact target + invalidate final. Hindari React state 60fps. Slider boleh update discrete UI, status progress tampil tersinkronisasi pada akhir/selang yang dibatasi.
- Partial progress harus konsisten saat scrub dua arah. Reset setelah 10 siklus tidak drift; test formula untuk p=0, 0.5, 1.
- Model group cloned bila GLTF cache shared. Untuk highlight, clone material per active part yang membutuhkan perubahan atau gunakan overlay ringan, restore material saat deselect. Jangan ubah shared material seluruh scene.
- Part selection raycast: map event object/ancestor ke part ID, stop propagation pada target; track pointer distance (mis. > 8 px dianggap drag) agar orbit tidak memicu explode/click. Untuk assembled klik mesh/body → explore (bukan pilih part tersembunyi), mode exploded/partial klik selectable mesh → select. DOM list selalu menjadi cara utama alternatif.

## 5. Camera dan lighting

- Root centered, ground di sekitar base kendaraan. Gunakan bounds assembled dan expanded (union baseline/endpoints; tambah framing margin 10–20%). Sesuaikan camera distance atau fit camera berdasarkan aspect ratio; hindari hardcoding desktop crop. Nilai awal perspective fov 35–42°, camera tiga perempat dari X/Y/+Z, near/far berdasarkan bounds. Pan dan zoom dibatasi agar part tak mudah hilang.
- OrbitControls untuk drag/zoom; disable autoRotate default, pan opsional off, batasi polar angle supaya tidak masuk ke bawah scene secara tak terduga. Controls damping hanya saat diperlukan dan invalidate sampai stabil. Kamera transit bersama p dengan satu driver bila memungkinkan; saat user orbit, jangan timpa kamera setiap frame (pause preset animation/stop camera tween).
- Jika mobil dibuka dari viewport kecil, kamera menyesuaikan seluruh part; pada selection cukup highlight, tidak auto zoom agresif. Preset depan/samping/3⁄4 opsional; reset kembali preset framing mode.
- Lighting studio: hemisphere/ambient lembut, key directional/area-like, fill dan optional subtle rim; background gelap. Contact shadow ringan opsional, no heavy bloom/cinematic effects default. Tidak HDRI internet; local licensed environment map bila perlu.
- Label/hotspot opsional max 6 pada desktop, fokus active; gunakan projection yang tidak jitter dan collision/occlusion handling. DOM part list always available, di mobile label minimal. Hotspot tidak menutupi detail utama dan bukan syarat acceptance.

## 6. Fallback dan lifecycle

- State loading: poster statis, CTA/part list dapat diakses, status "Menyiapkan tampilan 3D" tanpa bypass akses. Jika user Explore saat loading, logical intent dipertahankan saat ready atau tampil fallback. Batasi load timeout (mis. 12s untuk localhost, bisa disesuaikan dan dilaporkan) dan retry manual.
- No WebGL/context error/missing asset: poster utuh/terurai lokal jika ada; jika tidak, diagram/simple CSS silhouette orisinal dengan label + list. Jangan memperlihatkan spinner infinite. Mode fallback masih dapat memilih part, baca detail, reset. Kontrol 3D-specific (orbit dan slider bila tidak menghasilkan visual) tidak ditampilkan sebagai tombol inert; logical assembled/exploded dapat ditampilkan via diagram dan list.
- Gunakan error boundary yang hanya membungkus scene; header/konten tetap hidup. Listen webglcontextlost/restored secara aman; fallback pada lost, manual retry setelah cleanup.
- Low quality auto saat DPR/GPU lemah atau user memilih 2D. Jangan lakukan fingerprinting; gunakan device capability dan frame measurement sementara, tidak dikirim ke luar.
- Pause frame/timeline offscreen/tab hidden, resume dengan endpoint yang konsisten atau settle sesuai target saat kembali. Hentikan listener/RAF/timeline saat unmount. Jangan buat Canvas kedua saat mobile.

## 7. Asset budget & target terukur

| Item | Baseline target |
| --- | --- |
| GLB + textures | High <= 6 MB; Low <= 3 MB; hanya varian yang dipakai di-load |
| Triangles | High <= 150k; Low <= 60k; cek actual draw stats |
| Texture | 1k–2k mayoritas, 512–1k low; atlas/shared bila sesuai |
| Draw calls | <= 100 high / <= 60 low sebagai target setelah model siap |
| DPR | 1–2 desktop; 1–1.5 HP; lebih rendah saat kualitas turun |
| FPS saat tween | median >=45 desktop, >=30 HP fisik kelas menengah; sertakan perangkat/browser |
| Poster | <= 300KB desktop, <= 200KB mobile; aspect ratio stabil |

Angka di atas batas kerja yang dapat dianalisis. Jika kualitas realisme tidak cocok dengan budget, review opsi LOD/texture/modeler sebelum mengorbankan fallback atau aksesibilitas. Tidak mengatakan "60 FPS" tanpa pengukuran.

## 8. Acceptance Gate 1

- Mobil utuh yang terasa seperti kendaraan (bukan sekadar kumpulan balok demo tanpa siluet kendaraan yang terbaca dan orisinal) dan minimal enam group yang terurai independen.
- Tiga cara explore/select yang relevan: button atau tap mobil untuk explore; mesh/list untuk pilih; keyboard melalui controls dan list.
- Slider, assemble, reset camera, reduced motion dan fallback berfungsi; tes state dan bounds berhasil.
- Bukti screenshot assembled, exploded, selected, mobile, fallback; report asset mode, license/verification, FPS (atau not tested). User menyetujui visual proof sebelum homepage lengkap.
