# Implementation Roadmap & Agent Gates

**Versi 1.1 | Eksekusi awal: Gate 0 + Gate 1 saja.** Estimasi tidak ditetapkan karena aset 3D, hardware dan tingkat realisme belum diketahui. Kerjakan secara iteratif, jangan membangun CMS dulu.

## Gate 0 — Project foundation

**Goal:** repo lokal terpisah, stack compatible, minimum shell serta evidence.
- G0.1 Read AGENTS.md/all docs; inspect cwd/git/permissions; confirm no official site changes; Galih only supplies logo. Search official Autoaska pages for photo & component metadata, ASKA reference, open-licensed Xpander, log source/rights status; create assets folder catalog/registry and assets:sync. Do not block on missing user photos.
- G0.2 Pick supported Node/pnpm/Next/React/R3F/Drei/Three/GSAP versions by docs; create lock and log. Existing repo? adapt non-destructively; preserve docs.
- G0.3 Setup Next static export, strict TS, ESLint, tokens, local font/system, route / minimal static shell, local preview script, noindex/robots, .gitignore.
- G0.4 Setup Vitest/Playwright and test fixtures, dependency audit as possible; establish `docs/implementation-log.md`.
- G0.5 Run lint/typecheck/unit/build/smoke against export. Record actual installed versions, private boundary, asset mode. No external runtime.
**Exit:** static page runs, scripts work, no secrets, test baseline passes. If dependency/environment blocked, report and stop rather than forcing. Gate 0 is not design acceptance.

## Gate 1 — Critical 3D proof of concept

**Goal:** validate the core idea before investing in full homepage.
- G1.1 Acquire and inspect open-licensed Mitsubishi Xpander model first (candidate ymp889), split/normalize six groups, optimize GLB; if no usable model, create original separable proxy. Render body/mobile/exploded poster, fill component image slots (eligible web media or original illustrative render), manifest, catalog and attribution register; validate. Do not fake real Xpander.
- G1.2 Create hero assembled layout from desain.md, lazy client wrapper with poster/loading/error. Create single canvas and scene camera/lighting; support low quality.
- G1.3 Implement reducer, pure transform algorithm, single GSAP timeline with interruption, explode/assemble, slider, camera reset/orbit; selection from mesh and DOM list, detail panel. Ensure group mapping, exact transforms, framing.
- G1.4 Implement touch/keyboard, reduced-motion/manual toggle and no WebGL/error fallback. Progressive enhancement: important copy and info HTML.
- G1.5 Unit/integration/E2E smoke and visual review against testing IDs T01–T10, T14–T16, T18–T20 as applicable. Capture screenshots desktop/mobile and fallback; actual FPS when hardware available, report gaps.
- G1.6 Run pnpm lint/typecheck/test/build/test:e2e; update implementation-log with verified features, asset provenance and visual issues. Record missing real-world assets and show candidate asset replacement workflow.
**Exit:** true 3D proof and all Gate 1 P0 checks pass, or blocked tests explicitly reported. STOP and present. Ask: "Apakah interaksi exploded, gaya visual dan proxy ilustrasi ini sudah cocok untuk dilanjutkan ke homepage? Apakah model/placeholder foto yang dicari agent sudah cocok sebagai demo sementara?" Do not implement Gate 2 without user approval.

## Gate 2 — Homepage complete

**Requires:** user approves Gate 1.
- G2.1 Build page sections about, capabilities, facilities, divisions, contact, footer; header anchor navigation and mobile menu. Use content-seo.md not fake numbers.
- G2.2 Add Spotlight and Tilt cards following tokens, disabled for touch/reduced motion; subtle section reveal (GSAP ScrollTrigger optional). All cards/links/actions functional.
- G2.3 Populate facilities images from public official pages per asset-plan or eligible substitute, keep replaceable local files, document every provenance and clear labels. Integrate any subsequently supplied original photos without editing UI. Keep 3D viewer usable and do not redo without need.
- G2.4 Check mobile/desktop alignment and scroll, no overflow, detail panel, all anchor targets, a11y, copy accuracy, regressions. Execute T01–T20 applicable to this gate; build/e2e.
- G2.5 Prepare homepage screenshot/full scroll and 3–5 minute demo narrative.
**Exit:** all A P0+P1 (unless explicit user waiver on P1) work; no broken links. STOP for design/content review.

## Gate 3 — Hardening & local demo delivery

**Requires:** Gate 2 approval.
- G3.1 Optimize poster/chunks/models/dpr, test high/low, profiling, repeated scene cleanup and context failure. Address performance and a11y issues.
- G3.2 Security review S01–S09, scan source/out, no external runtime, loopback, preview access/traversal, asset permission status. Test missing asset and no WebGL UI.
- G3.3 Verify clean install/build from fresh working copy, archive runtime static build (only assets authorized for local demonstration), local run instruction and evidence. Do not share/publish to third parties. If static file server installed, restrict to out/ and loopback. Provide actual paths/scripts.
- G3.4 Prepare management demo script and known limitations (proxy vs model target, missing assets, real device coverage).
**Exit:** local demo ready for presentation if acceptance/limitations verified; STOP. No deploy.

## Gate 4 — Expanded local corporate site (Fase B; future)

**Requires:** user/management approval scope and verified content. Add actual routes in PRD, ID/EN copy if approved, detailed capability pages, news/career/contact information. Review old URL inventory and contact data. Maintain static export unless separate ADR. Do not publish. Separate work order.

## Gate 5 — Official integrations & release (Fase C; future)

**Requires:** explicit company authority and approvals to go live. CMS migration/read-only adapter, lead form backend if approved, staging, security/SEO/a11y review, redirect map and rollback plan, backup, domain/email DNS protection. Approval required before production changes. No auto-deploy. Separate PRD/architecture/security updates.

## Gate 3 demo script (3–5 menit)

1. Buka halaman lokal assembled; jelaskan perusahaan dan benefit presentasi.
2. Klik "Eksplorasi komponen"; arahkan perhatian ke pemisahan 6 groups dan status ilustrasi.
3. Pilih dua group; baca detail; atur slider; putar/reset; satukan kembali.
4. Scroll ke stamping/welding dan Robot System, jelaskan fakta publik serta foto yang disetujui.
5. Tampilkan mobile/fallback, jelaskan status demo tidak resmi.
6. Minta masukan aset/brand/daftar part aktual. Jangan klaim model proxy atau benchmark sebagai hasil produksi.

## Definition of done (tiap gate)
Scope sesuai; docs dipertahankan; requirements terkait pass atau blocker dicatat; actual checks/evidence; tidak ada perubahan publik/official; asumsi dan kebutuhan persetujuan dinyatakan; agent berhenti.
