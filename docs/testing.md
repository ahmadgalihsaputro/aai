# Testing & Acceptance Plan

**Versi 1.1 | Seluruh hasil masih "belum diuji" pada tahap dokumen.**

## 1. Quality levels

1. Unit: pure state, transformations, manifest validation, status guards.
2. Integration/component: local content, event controls, loading/fallback, nav/aria.
3. E2E: Playwright terhadap hasil static export `out/` via local HTTP.
4. Manual visual/accessibility: actual desktop/laptop dan HP fisik bila ada. Browser software WebGL hanya bukti fungsional terbatas, bukan FPS HP.
5. Security/asset review dan performance lab (terpisah hasil field).
   
Test suite React DOM/R3F tidak wajib menguji GPU pixels di unit tests; gunakan pure transform calculations dan model-ready fixtures untuk deterministic logic; WebGL smoke/manual untuk scene visual actual.

## 2. Test matrix utama

| Test ID | Requirement | Skenario | Hasil yang harus terlihat | Gate |
| --- | --- | --- | --- | --- |
| T01 | FR-01/NFR-03 | Open / dari static export, JS off | Title, headline, info dan poster/HTML terbaca; nav non-JS anchors | 1/2 |
| T02 | FR-02 | Load asset ready/missing | Poster fixed ratio → true 3D saat valid; loading/error fallback tidak blank | 1 |
| T03 | FR-03 / FR-04 | CTA explore, click body | Enam group benar-benar terpisah; semua visible, no crop major | 1 |
| T04 | FR-05 | Klik mesh, kemudian klik list/Enter | ID selection dan detail sama; highlight sesuai, status jelas | 1 |
| T05 | FR-06 | Slider 0/25/50/100, keyboard left/right | Interpolasi monotonic, labels update, exact endpoints | 1 |
| T06 | FR-06 | Assemble + reset view, ulang 10 kali | Group kembali baseline epsilon <=1e-5 scene units, kamera preset mode benar; no drift | 1 |
| T07 | FR-03 / FR-06 | Click explore/assemble cepat; slider saat tween | Last intent wins, tidak ada tween stacking/stale completion, no crash | 1 |
| T08 | FR-07 | Desktop drag, mobile touch drag/pinch | Orbit terbatas, drag bukan click, page scroll di luar viewer | 1 |
| T09 | FR-08/NFR-02 | prefers-reduced-motion reduce + manual off | Langsung ke state akhir, info sama, tanpa tilt/reveal/auto movement | 1/2 |
| T10 | FR-09 | Block WebGL, reject GLB URL/mismatch, context lost (simulated jika didukung) | Poster/diagram+list/detail, retry manual, tidak spinner tak berujung | 1 |
| T11 | FR-12/NFR-01 | 360,390,768,1024,1440 viewport menu/nav | Tidak overflow, semua anchors nyata, menu accessible, contact informasi saja | 2 |
| T12 | FR-10 / FR-11 / FR-16 | Verify copy/capabilities/parts/assets | Source/label correct, two divisions, no unsupported OEM/clients | 2 |
| T13 | FR-13 / FR-14 / FR-15 | Fine pointer card hover/leave, keyboard focus, touch | Spotlight/tilt halus tanpa blocking/click loss; off pada touch/reduced motion; reveal tidak scroll-jack | 2 |
| T14 | NFR-02 | Tab order, skip link, controls, menu esc, axe | Tidak trap/keyboard inaccessible, contrast reviewed, no serious/critical axe issues unresolved | 1/2/3 |
| T15 | NFR-04 / NFR-05 / NFR-06 / NFR-09 | Profile cold local load + 3 cycles + hidden tab | Record LCP/CLS/JS, FPS device, model size, frame/draw stats, pause idle, console clean | 1/3 |
| T16 | NFR-07/S01/S06/S07 | Inspect bundle/public, request log, secret scan | Hanya localhost request runtime, no PII/secrets, no fake submission, no third-party tracking | 1/3 |
| T17 | S09 | Try safe traversal fixture / directory paths against preview | Private fixture not served, correct MIME, no directory listing | 3 |
| T18 | FR-16 | Asset status and output review | Xpander candidate license verified or generic not named Xpander, no unsupported OEM logo, assets provenance and source scope; every image can be replaced and rebuild succeeds | 1/3 |
| T19 | NFR-08 | frozen install, lint, tsc, unit, build, static E2E | No errors; warn findings recorded; output valid | 0–3 |
| T20 | NFR-01 / NFR-09 | Resize assembled→exploded viewport; route refresh/reopen | Canvas persists across mode resize, no clipping/no GPU leak symptoms, controls reset on page reload as expected | 1/3 |

T01 Gate 1 hanya hero minimum; Gate 2 seluruh homepage. Gunakan fixture mode test untuk simulate asset failure atau reduced motion, jangan menampilkan dummy test-only toggle di production build. Jika fungsi WebGL belum bisa dites, tandai "NOT TESTED" dan tetap present 2D fallback. Test API reducer/transform tidak menggantikan tes mouse/touch aktual.

## 3. Unit cases

- Manifest: 6 group valid; duplicate id/node, missing node, unknown id, untrusted path, invalid finite offset, modelKind mismatch, missing required group → reject; optional group omission permitted.
- Reducer: loading→ready/fallback, explore/assemble rapid, slider clamp, selection assembled triggers explode, p=0 clears active, invalid id ignored or fail safely, retry resets, reduced motion uses endpoint, reset camera independent.
- Transform function: p=0 baseline, p=1 baseline+offset, p=.5 midpoint; baseline unchanged; reversed cycles exact; no NaN; group-local/normalized transforms consistent.
- Asset/content: all displayed categories match metadata, no source-less verified item; valid links exist, expected local assets present; no missing image render.
- UI: action button accessible names, selected label/aria, disabled state only when actual unavailable, keyboard range and reset.

## 4. E2E runbook

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm assets:sync
pnpm build
pnpm test:e2e
# manually: pnpm preview (127.0.0.1:4173)
```

Fresh bootstrap first installs dependencies and creates lockfile; subsequent commands use frozen install. Preview scripts are implemented at Gate 0. Playwright browser installed using supported method; record environment and browser versions. Network log assert request origin localhost (allow internal data/blob URLs if generated by expected browser APIs). Observe cache cold and warm separately. Ensure no JS console runtime errors on supported mode. In unsupported WebGL mode, UI still readable, expected fallback status not treated as app crash. Add accessibility snapshot/manual checklist.

### Viewports and browser checks
| Profile | Min check |
| --- | --- |
| Desktop 1440×900 | assembled, 3D exploded fit, upper fold, typography |
| Laptop 1024×768 | compact explorer mode, nav, no cropping |
| Tablet 768×1024 | touch control spacing and responsive cards |
| Mobile 390×844 | full page, list/detail, menu, tap, scroll |
| Small 360×800 (also 320px width stress) | no overflow, H1 wrap, buttons manageable |
| Chrome/Edge + Firefox | primary functional smoke |
| Safari desktop/iOS real device, Android Chrome real device | WebGL and fallback manual where available |

Use latest supported browsers for installed Next version, document actual. Device emulation verifies layout/gestures only partially. Do not claim real device FPS from desktop throttling.

## 5. Performance testing

### Method
- Use production static export; record date, hardware CPU/GPU/RAM, OS/browser, viewport, throttling, model variant, texture size, network, fresh/warm cache.
- Run Lighthouse or browser performance audit 3× on mobile profile with consistent throttling/cold cache; report median LCP/CLS and TBT (lab proxy for blocking, not INP).
- Record real interaction latency in trace and long tasks while performing explore/select/assemble. Field INP and p75 metrics are future production acceptance; not available on private prototype. Reference thresholds LCP <=2.5s, CLS <=0.1, INP <=200ms field p75.
- Inspect network transfer sizes split critical initial JS vs lazy 3D chunk. GLB/texture total target 6MB high/3MB low; poster budget as PRD. For each GLB calculate triangle/draw-call counts if tooling available.
- FPS: use requestAnimationFrame trace or renderer metrics during 3 representative cycles with browser/device noted; measure median FPS over motion window, not idle demand mode. Desktop 45+, mobile physical 30+ target. Check for severe stutter, memory/resource growth over 10 cycles. If budget fails, lower quality/LOD/disable heavy effects, retest or switch 2D, report trade-off.
- Test tab hidden/offscreen; no uncontrolled loop. Real-device tests are distinct from software GPU/VM.

### Accessibility
Automated axe checks + manual keyboard traversal, contrast review, screen reader labels representative, focus visible, no flashing, system/manual reduced motion, native touch controls. AA is target, not certification. Project additionally adopts optional reduced motion behavior even beyond AA baseline.

## 6. Evidence template (implementation-log.md)

```markdown
## Gate X — YYYY-MM-DD
- Scope:
- Asset kind + verification / provenance:
- Local run / preview command:
- Node / pnpm / Next / React / R3F / Three actual versions:
- Commands and exit codes:
- Screenshots: assembled, exploded, selected, mobile, fallback, homepage
- Device/browser/network/quality:
- Test IDs: PASS / FAIL / NOT TESTED, actual notes
- Performance: LCP/CLS/TBT lab, texture & model bytes, median measured FPS or not tested
- Security checks/remaining findings:
- User decisions needed:
- Stop point:
```

No gate passes with applicable P0 failure. Unrun device tests/performance may be accepted as explicitly provisional by user for internal visual review only, not official release. Record any user waiver and retest before final release.
