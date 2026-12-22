# Security, Privacy & Release Boundaries

**Versi 1.1 | Security baseline untuk prototipe lokal.** Tidak ada audit aplikasi nyata yang telah dilakukan; semua kontrol berikut harus diterapkan dan diverifikasi pada implementasi. Ini bukan izin publikasi atau pengganti review keamanan perusahaan.

## 1. Batas mandat dan trust boundary

- **Demo lokal saja:** dev/preview bind 127.0.0.1. Tidak membuka laptop ke LAN, tunnel/public URL, upload ke hosting, atau remote Git publik tanpa persetujuan. Untuk tes HP fisik, pilihan utama jalankan build lokal di perangkat/lingkungan yang disetujui; jika perlu LAN terisolasi, minta izin terlebih dahulu dan batasi akses. Jangan menonaktifkan firewall.
- Website resmi, DNS, WordPress, email, akun hosting, ERP/WPC dan resource internal adalah out-of-scope. Tidak mengubah/scan/crawl internal infrastructure, tidak meminta password perusahaan, tidak mengirim request kontak.
- `public/`, `out/`, JavaScript client dan GLB adalah public-by-design bila dibagikan. Semua geometri dan tekstur dapat diunduh/diinspeksi. Tidak dapat melindungi CAD rahasia melalui obfuscation. Hanya aset sanitized yang diizinkan.
- Noindex dan robots.txt bukan access control; demo jangan dipublish. Jika perusahaan nanti memerlukan staging, gunakan akses terbatas yang disetujui (auth network/hosting, HTTPS), bukan password JavaScript di client.

## 2. Threat model

| ID | Ancaman | Prevent / detect | Gate |
| --- | --- | --- | --- |
| S01 | Exposure file internal/customer, CAD/BOM, metadata foto | Asset approval/register, minimize data, strip EXIF, review public/out, exclude intake original from git | 0–3 |
| S02 | Merek atau mapping OEM palsu | Provenance/status, label ilustrasi, no OEM mark/claim without permission, user review | 1–3 |
| S03 | Malicious GLB/SVG/texture/decoder atau URL tak dipercaya | Allowlist local paths, validate schema, size and file type, inspect license/origin, sanitized SVG, no remote runtime | 0–3 |
| S04 | Supply-chain compromise | Pin/lock dependency, trusted registry, review install scripts, pnpm audit, security patch, no blind force fix | 0–3 |
| S05 | XSS karena unsafe HTML/metadata | Render text React, no dangerouslySetInnerHTML for untrusted input, validate links, CSP production, no arbitrary user content | 1–3 |
| S06 | Leaked secret dalam repo/bundle/log | No secrets, ignore env, no NEXT_PUBLIC keys, scan source/public/out, no production credential | 0–3 |
| S07 | Site exposure/leads collection | Loopback, no form submission/analytics/tracking, no deploy or public repo | 0–3 |
| S08 | WebGL runaway/failure | Size/geometry budget, fallback, single Canvas, reject invalid manifest, bounded load/retry, clean resources | 1–3 |
| S09 | Preview server path traversal/listing | Use trusted static server pinned, loopback, document root out/, no directory listing/symlink escapes, correct MIME; verify protected files not served | 2–3 |
| S10 | Clickjacking/network/script injection saat resmi | HTTPS, CSP response headers, frame-ancestors, nosniff, referrer/policy, staging verification | C |

## 3. Data protection

- Tidak mengumpulkan nama, email, telepon, IP untuk analytics, login, quotation, cookies nonessential atau device fingerprint di demo. Kontak adalah informasi publik perusahaan yang sekadar ditampilkan. Tidak ada integrasi formulir yang berpura-pura sukses.
- Aset asli hanya dari sumber sah, izin local demo vs public dibedakan. Galih mengarahkan riset dari situs resmi Autoaska saat ini untuk internal demo; ini tidak otomatis memberi izin redistribusi publik. Aset induk/third-party yang tidak mempunyai hak jelas dipakai sebagai rujukan nama, bukan gambar runtime; gunakan ilustrasi sendiri. Simpan approval secara privat; jangan mengunggahnya ke website. Jangan memotret atau memakai gambar pabrik internal tanpa izin.
- Review foto/video: hapus atau crop identitas wajah/badge, barcode/label, HMI, data produksi, part ID, dokumen, pelanggan, geolocation; strip metadata. Jangan upload gambar mentah ke pihak ketiga tanpa izin.
- Tidak meminta kredensial, access token, secret, password, API key, access code, VPN, CMS login pada A. Jangan menempel secret di prompt, git, screenshots atau logs. Bila tercatat tidak sengaja, hentikan, beri tahu user, jangan memasukkan ke output, ikuti mekanisme rotasi yang berwenang.
- Tidak mengakses atau mengunduh data internal dari sistem lain. Repo lokal privat; .gitignore private intake, .env*, .next, out, test-results, original media. Jika env.example dibutuhkan di masa depan, hanya nama field bukan nilai rahasia.
- Jangan menyajikan model, part, mesin, atau logo sebagai authorized jika belum ada approval tertulis yang sesuai. Jangan mengklaim kemitraan OEM.

## 4. Input dan asset validation

- Semua asset path berasal dari manifest internal allowlisted. Tolak absolute external URL, protocol-relative, data URL yang tidak disengaja, traversal '..', path escape, query dynamic user input, file yang tidak cocok extension/type. Bila parser glTF memakai decoder, self-host versi yang match dan tidak fetch ke CDN.
- Validate manifest version, type, count, unique IDs, offset finite/range wajar, node tree non-overlap, GLB bytes/dimensi/triangles/material/draw calls. Fail to fallback. Batasi ukuran/load timeout dan tidak retry infinite. Parse model hanya setelah provenance dan review.
- SVG dari sumber resmi/sanitized; tidak menyisipkan SVG markup tak dipercaya via innerHTML. Hindari dynamic eval/Function, raw HTML, javascript: URLs, remote script, runtime injected styles tak perlu.
- Link eksternal hanya setelah persetujuan konten; rel noopener/noreferrer jika target blank. Fase A utamakan anchors internal, gunakan HTTPS untuk sumber eksternal dokumentasi saja.
- Web preview: tidak mengekspos root repo atau private folder. Pastikan URL `/../` atau encoded traversal tidak mengembalikan private file; uji dengan file fixture nonrahasia, jangan menguji website produksi.

## 5. Dependency dan build checks

- Pin Node/pnpm/dependencies; lockfile versioned. Instal dari registry resmi/yang diizinkan, review package/changelog. Script install hanya pada paket dipercaya. Tidak memasang binary yang tidak dikenali.
- `pnpm install --frozen-lockfile` setelah lock ada; `pnpm audit --prod`; catat severity, status, mitigasi. Jika audit service unavailable, status belum diuji, bukan pass. High/critical vulnerability yang relevan harus ditangani sebelum release; review risiko residual.
- Scan file source dan generated `out/` untuk secret patterns, accidental private content, URL runtime ke domain pihak ketiga dan source map tidak diperlukan. Gunakan checker lokal / approved tooling; jangan upload source ke scanner online tanpa izin.
- Verify no network request selain localhost via E2E/browser network log. Bila developer tooling memerlukan internet saat install, itu bukan runtime demo.
- Review git status, diff, asset register, downloadability. Pastikan `robots.txt` disallow dan metadata noindex; local network bound.

## 6. Static export security headers (phase C, bukan klaim implemented)

Response headers harus diatur pada hosting/reverse proxy/CDN karena Next static export tidak menyediakan runtime headers. Target konfigurasi yang harus divalidasi: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, serta CSP frame-ancestors 'none' (kecuali approved embedding). `X-Frame-Options: DENY` sebagai fallback bila cocok deployment. HTTPS dan HSTS hanya setelah domain/HTTPS benar dan owner menyetujui rollout; jangan mengubah DNS/hosting saat demo.

CSP (contoh arah kebijakan, **bukan konfigurasi siap tempel tanpa uji**):
- default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none' untuk static demo; connect-src 'self' hanya kebutuhan lokal; img-src/font-src/media-src minimal sesuai aset.
- Next export dapat menghasilkan inline bootstrap scripts; GSAP/style props/decoder workers dapat memengaruhi kebijakan. Inventory output tiap build, uji hash-based CSP yang mencakup generated inline script, host response headers; jika decoder membutuhkan blob worker, scope worker-src secara minimal setelah verifikasi; jangan otomatis gunakan wildcard, unsafe-eval atau unsafe-inline script untuk mematikan error.
- Uji mode report-only di staging yang disetujui bila tersedia sebelum enforcement; tidak mengirim CSP report yang berisi data ke pihak luar tanpa review. Jalankan interaksi 3D, fallback, hydration dan navigasi setelah enforcement. Dokumentasikan policy final dan residual risk. Jika Next/CSP memerlukan runtime nonce, ajukan ADR terpisah; static export tidak menghasilkan nonce per request.
- Pastikan server menyediakan MIME .glb/.wasm/.webp benar, cache fingerprinted assets dengan versioning, dan tidak expose private source. Headers bukan pengganti validasi atau izin akses.

## 7. Future forms/CMS (C only)

Jika perusahaan kemudian menyetujui formulir penawaran: buat backend terpisah yang mengautentikasi admin dan menjaga secret server-side; minimal form fields, privacy notice/consent sesuai aturan yang berlaku, server validation, spam/rate limiting, origin/CSRF strategy sesuai auth scheme, data retention, audit access, TLS. CORS bukan auth. Tidak menyimpan PII di client bundle/local storage. Jangan mengirim data lead kepada third-party selain service yang disetujui. Review security/privacy/legal spesifik sebelum implementasi.

Jika WordPress akan migrasi: hanya akses yang diizinkan, backup, build-time readonly feed/caching, sanitasi konten, media provenance, minimal privilege, jangan menghubungkan production CMS ke prototype. Tidak menyetujui publikasi hanya karena build sukses.

## 8. Release go/no-go

**Gate 3 adalah demo local, bukan go-live.** Sebelum C:
- Pemilik situs dan manajemen menyetujui scope, merek, asset rights, mapping part dan data publik.
- Security/Privacy review perusahaan, dependencies patched, headers/enforcement verified, no secrets, legal asset register, accessibility dan performance.
- Staging private, domain/DNS inventory termasuk MX, backup server/database/redirect, rollback rehearsal, monitoring yang disetujui.
- Approval eksplisit untuk implement deployment dan schedule change.
Jika salah satu tidak terpenuhi, berhenti; tetap gunakan demo lokal.
