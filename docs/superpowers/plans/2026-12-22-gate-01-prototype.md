# Auto Aska Gate 0–1 Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver an offline, local-only static hero with a real six-group interactive exploded MPV and replaceable illustrative assets for management review.

**Architecture:** Next.js App Router prerenders business copy and poster. A lazy client boundary owns one R3F Canvas, a pure reducer/transform function, GSAP progress, and HTML controls/detail. Original proxy groups replace inaccessible third-party model files without claiming OEM origin.

**Tech Stack:** pnpm, Next.js, React, strict TypeScript, Tailwind CSS + CSS tokens, Three.js, R3F, Drei, GSAP, Vitest, Playwright. Pin compatible versions and commit lockfile in Task 1; do not guess versions in advance.

**Spec:** `docs/superpowers/specs/2026-12-22-gate-01-visual-design.md` plus binding `docs/prd.md`, `docs/desain.md`, `docs/arsitektur.md`, `docs/3d-spec.md`, `docs/security.md`, `docs/tasks.md`, `docs/testing.md`.

## Global Constraints

- Only Gate 0–1; stop for visual approval before Gate 2. Never deploy, push, connect production services, or change the official website.
- Local dev/preview bind `127.0.0.1`. Static export `out/`; no remote runtime requests, form submission, analytics, secrets, or unsupported OEM claims.
- Six required IDs: `front-panel`, `side-left`, `side-right`, `roof-panel`, `rear-panel`, `floor-assy`; the core remains non-selectable.
- Source media lives in `assets/`; runtime media is validated and synced to `public/assets/`. Keep the original logo PNG unchanged.
- Keyboard, touch, reduced-motion, readable static HTML, and a useful no-WebGL fallback are required. No inert controls.
- While video rendering is active on the same laptop, do not install dependencies, run Next/build, open a test browser, or render media. No Gate 0/1 PASS claims until checks actually run.

## Review Focus

1. A malformed asset path or mismatched manifest must fail before copying to `public/assets/`: Task 2 tests traversal, duplicate nodes, missing required part, and missing image.
2. Repeated or reversed input while tween runs must not drift or leave a stale final mode: Task 3 tests reducer interruptions; Task 4 tests interactive cycle.
3. WebGL unavailable or context lost must never blank static copy/list/detail: Task 5 tests blocked WebGL and retry.
4. Width 320/360 and mobile touch must not crop controls or prevent page scrolling: Task 5 tests viewport overflow and tap/list action.
5. Offline export must make no third-party runtime request or expose source register: Task 5 asserts browser request origins and `out/` contents.

---

### Task 1: Local static foundation

**Files:** Create `package.json`, `pnpm-lock.yaml`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `.gitignore`, `src/app/{layout,page,globals}.tsx`, `src/styles/tokens.css`, `public/robots.txt`, `scripts/{preview,sync-assets}.mjs`, `playwright.config.ts`, `tests/e2e/hero.spec.ts`. Do not overwrite existing `agent/` or `docs/`.

**Interfaces:** Produces `/` as prerendered HTML; `pnpm dev`, `lint`, `typecheck`, `test`, `build`, `preview`, `test:e2e`; preview binds `127.0.0.1:4173` and serves only `out/`.

- [ ] Step 1: Check actual Node/pnpm availability and current release/peer compatibility from package docs and registry. Install/pin pnpm and compatible stable dependencies only when laptop is free; record actual versions.
- [ ] Step 2: Write a failing Playwright test `renders the Indonesian hero without JavaScript` using `javaScriptEnabled: false`, asserting one h1 “Presisi di setiap komponen.”, “Prototipe internal”, and an accessible logo image; add a test `has no dead Gate 2 anchors` asserting every `href="#..."` target exists.
- [ ] Step 3: Run `pnpm test:e2e`; expect FAIL because `/` export/preview does not yet exist.
- [ ] Step 4: Create minimal app/config, tokens from `docs/desain.md`, static heading/copy, logo with local path, temporary semantic hero placeholder, `robots.txt`, and safe local static preview. Add `assets:sync` that validates/copies the provided PNG only; run it before build. Scope `pnpm test` to `tests/unit` so Vitest does not collect Playwright tests. Do not add links to future Gate 2 sections.
- [ ] Step 5: Run `pnpm lint && pnpm typecheck && pnpm test:e2e`; expect PASS for foundation tests after `pnpm build` produces `out/`.
- [ ] Step 6: Commit foundation and lockfile: `git add package.json pnpm-lock.yaml next.config.ts tsconfig.json eslint.config.mjs postcss.config.mjs .gitignore src/app src/styles public/robots.txt scripts/preview.mjs scripts/sync-assets.mjs playwright.config.ts tests/e2e/hero.spec.ts && git commit -m "chore: establish local static prototype"`.

### Task 2: Validated local asset pipeline

**Files:** Create `assets/models/manifest.json`, `tests/unit/assets.test.ts`; modify `scripts/sync-assets.mjs`, `assets/components/catalog.json`, `assets/asset-register.csv`, `package.json`. Media files are created from the original scene in Task 4, not before the scene exists.

**Interfaces:** Produces validated `catalog.json`/`manifest.json`, `pnpm assets:sync`, local URLs `/assets/...`; `PartMeta` has `id`, `name`, `imagePath`, `verification`, `assetStatus`; proxy `VehicleManifest` has the six stable IDs, `nodeNames`, finite `offset`, `modelKind: "proxy"`.

- [ ] Step 1: Write failing unit tests `rejects asset path traversal`, `rejects missing or duplicate six required groups`, `rejects missing component images`, and `copies only approved runtime media`; use a temporary fixture directory, never source user files.
- [ ] Step 2: Run `pnpm test tests/unit/assets.test.ts`; expect FAIL because validator/sync is absent.
- [ ] Step 3: Extend the logo sync script into one build-time validator/copy script; reject remote URLs, traversal, missing/invalid files, duplicate IDs/nodes, non-finite offsets, model-kind mismatch; copy only allowlisted media/logo/manifest/catalog, never `asset-register.csv`. Keep catalog `assetStatus: "pending"` until WebP files exist. Keep exact asset provenance in register.
- [ ] Step 4: Run `pnpm test tests/unit/assets.test.ts`; expect PASS with real temporary fixture files. Run `pnpm assets:sync` on current source; expect an explicit missing-media error until Task 4 renders the posters. This temporary failure does not count as a passing Gate 0.
- [ ] Step 5: Commit validator and pending data, not generated `public/assets/`: `git add scripts/sync-assets.mjs assets/components/catalog.json assets/models/manifest.json assets/asset-register.csv tests/unit/assets.test.ts package.json && git commit -m "feat: validate local asset inputs"`.

### Task 3: Pure state and reversible transforms

**Files:** Create `src/features/vehicle-showcase/{types,vehicle-reducer,scene-transforms}.ts`, `src/content/demo-parts.ts`, `tests/unit/{vehicle-reducer,scene-transforms}.test.ts`.

**Interfaces:** `vehicleReducer(state: VehicleState, event: VehicleEvent): VehicleState`; `partPosition(baseline: Vec3, offset: Vec3, progress: number): Vec3`; `VehicleState` stores `status`, `mode`, `progress`, `target`, `selectedPartId`, `reducedMotion`; metadata comes only from validated catalog.

- [ ] Step 1: Write tests for `ASSET_READY/ERROR`, `EXPLORE`, `ASSEMBLE`, `SET_PROGRESS(0, .25, .5, 1)`, `SELECT_PART`, `DESELECT`, `RESET_VIEW`, `SET_MOTION`, and `RETRY`. Assert last intent wins, unknown part IDs are rejected, `p=0` clears selection, and a rapid interruption cannot finalize an old target.
- [ ] Step 2: Write transform tests asserting immutable baseline, exact 0/1 endpoints, midpoint, 10 reversed cycles within `1e-5`, and no NaN after clamping invalid progress.
- [ ] Step 3: Run `pnpm test tests/unit/vehicle-reducer.test.ts tests/unit/scene-transforms.test.ts`; expect FAIL because implementation files are absent.
- [ ] Step 4: Implement the declared reducer and pure transform, preserving group baselines rather than accumulating offset each frame; keep camera reset independent of assembly.
- [ ] Step 5: Run `pnpm test && pnpm typecheck`; expect PASS.
- [ ] Step 6: Commit: `git add src/features/vehicle-showcase src/content/demo-parts.ts tests/unit && git commit -m "feat: model reversible vehicle interaction state"`.

### Task 4: Interactive six-group 3D hero

**Files:** Create `src/features/vehicle-showcase/{vehicle-showcase,vehicle-canvas,vehicle-scene,proxy-vehicle,explore-controls,part-list,part-detail}.tsx`, `src/features/vehicle-showcase/motion-controller.ts`, `assets/vehicle/{body,body-mobile,exploded}.webp`, `assets/components/{front-panel,side-left,side-right,roof-panel,rear-panel,floor-assy}.webp`; modify `src/app/page.tsx`, `src/app/globals.css`, `assets/components/catalog.json`, `assets/asset-register.csv`, `tests/e2e/hero.spec.ts`.

**Interfaces:** Server page passes validated serializable catalog/manifest to `VehicleShowcase`; lazy `VehicleCanvas` contains one R3F Canvas; proxy defines six selectable named independent groups and non-selectable `VEHICLE_CORE`; controls and list share state IDs.

- [ ] Step 1: Add E2E tests `explores and selects a real component`, `slider and assemble restore exact endpoints`, and `keyboard selects list items`; assert visible status/detail, accessible button/range names, and capture assembled/exploded/selected screenshots.
- [ ] Step 2: Run `pnpm test:e2e`; expect FAIL on missing explorer controls and scene.
- [ ] Step 3: Implement original MPV silhouette from mesh groups with wheel/glass/lamps and independent body panels. Render desktop/mobile/exploded posters and six part images from the same proxy scene locally when the machine is free; record provenance and mark media ready only after files exist. Integrate single GSAP scalar driver with kill-on-interrupt, `invalidate()` rendering, bounded OrbitControls, active material feedback, drag/tap distinction, responsive camera bounds, and HTML list/detail. Ensure poster stays visible until scene is ready.
- [ ] Step 4: Run `pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e`; expect PASS on available local WebGL. Inspect screenshots visually; if software GPU only, mark real-device FPS NOT TESTED.
- [ ] Step 5: Commit: `git add src/features/vehicle-showcase src/app assets/vehicle assets/components assets/asset-register.csv tests/e2e && git commit -m "feat: add exploded MPV prototype"`.

### Task 5: Fallback, cross-device proof, and stop

**Files:** Create `src/features/vehicle-showcase/viewer-fallback.tsx`; modify `src/features/vehicle-showcase/{vehicle-showcase,vehicle-canvas}.tsx`, `tests/e2e/hero.spec.ts`, `docs/implementation-log.md`, and responsive styles as needed.

**Interfaces:** `status: "fallback"` retains working list/detail and retry; reduced-motion jumps to target; no static HTML copy depends on client hydration.

- [ ] Step 1: Add failing E2E tests `blocked WebGL keeps information available`, `reduced motion skips transition`, `no external runtime requests`, and `mobile 320/360/390 has no horizontal overflow`; capture mobile and fallback screenshots.
- [ ] Step 2: Run `pnpm test:e2e`; expect FAIL for missing fallback/error handling.
- [ ] Step 3: Add bounded scene load/error/context-loss handling and manual retry, motion preference toggle, mobile layout, static poster/diagram, and clean listener/tween lifecycles. Do not show inactive orbit/slider if visual change is unavailable.
- [ ] Step 4: Run `pnpm install --frozen-lockfile && pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e && pnpm audit --prod`; record exact outputs and failures, desktop/mobile/fallback screenshots, asset mode and license, device/browser, lab numbers only if measured.
- [ ] Step 5: Inspect `out/` for external requests, source register, secrets, and non-runtime media. Complete `docs/implementation-log.md` with T01–T10, T14–T16, T18–T20 as PASS/FAIL/NOT TESTED; do not invent hardware FPS or official approval.
- [ ] Step 6: Commit: `git add src/features/vehicle-showcase src/app tests/e2e docs/implementation-log.md && git commit -m "test: verify local exploded-view prototype"`; stop and request Gate 1 visual approval. Never begin Gate 2.
