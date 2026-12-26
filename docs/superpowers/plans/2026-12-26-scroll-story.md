# AAI Scroll Story Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the AAI landing page a coherent visual and scroll narrative without obstructing natural navigation.

**Architecture:** Keep `Section` and existing content arrays in `src/App.jsx`. Replace section 02's static photo with an original accessible SVG process illustration; add one current-chapter observer and a hero pause button. CSS handles chapter emphasis and a progressive-enhancement process-line animation; no motion package or additional framework.

**Tech Stack:** React 19, Vite 8, native SVG/CSS, IntersectionObserver.

**Spec:** `docs/superpowers/specs/2026-12-26-scroll-story-design.md`

## Global Constraints

- Keep section order 01–07, real ASKA logo, the welding hero, factual company copy, and ASKA blue (`#0082c6`, `#47c2ff`, `#0073ad`).
- No new dependencies or image generation. Do not copy MotionSites premium templates or imply a diagram shows AAI's literal factory line.
- Preserve existing uncommitted edits; do not commit or push without a new user request.
- Natural scrolling and visible content without CSS scroll-timeline support or JavaScript; reduced motion must be static.

## Review Focus

- JavaScript disabled: all informational text and diagram stages remain visible. Verify with browser JS disabled.
- No CSS scroll-timeline support: process line remains fully drawn. Verify computed CSS fallback.
- Mobile 320px: labels and diagram fit without horizontal overflow. Verify browser widths 320/390.
- Pause button: stops sparks, hero drift, and pulse; reopening restores movement. Verify browser click and computed styles.
- Dated news/career entries: no "latest" or currently-open vacancy claim remains. Verify DOM text.

---

### Task 1: Replace section 02 photo with a process illustration

**Files:**
- Modify: `src/App.jsx`, `src/styles.css`
- Delete: `src/assets/photos/profile-welding.webp` only after it is no longer referenced
- Test: `/tmp/opencode/story-check.mjs` (browser smoke, no repo dependency)

**Interfaces:**
- Produce: `<figure className="process-story" aria-label="Ilustrasi tahapan produksi">` with readable stage labels and a concise figcaption.
- Retain: company profile and milestones below the figure.

- [ ] **Step 1:** Add a browser check asserting section 02 contains four labeled process stages, no `profile-banner` photo, and an illustration label.
- [ ] **Step 2:** Run check against current site; expect failure because the photo is still present.
- [ ] **Step 3:** Render simple original SVG/forms and text for `lembaran`, `stamping`, `pengelasan`, `komponen`; keep shapes decorative and stage names in DOM.
- [ ] **Step 4:** Style one prominent process surface and static visible connectors; add scroll-driven blue line only inside `@media (prefers-reduced-motion: no-preference)` and `@supports ((animation-timeline: view()) and (animation-range: entry))`.
- [ ] **Step 5:** Run the browser check, `npm run build`, and inspect desktop/mobile captures. No commit.

### Task 2: Connect chapters and tame motion

**Files:**
- Modify: `src/App.jsx`, `src/styles.css`, `src/WeldingSparks.jsx`
- Test: `/tmp/opencode/story-check.mjs`

**Interfaces:**
- `WeldingSparks({ paused = false })` preserves the existing visible/hidden/reduced-motion checks.
- Active navigation uses `aria-current="location"` on a section link; no active link while the hero is in view.

- [ ] **Step 1:** Add browser checks for active chapter after scroll, keyboard-accessible pause behavior, and reduced-motion static rendering.
- [ ] **Step 2:** Run checks against current site; expect chapter and pause checks to fail.
- [ ] **Step 3:** Add a single chapter observer that updates active nav links, and a visible hero pause button that stops both the canvas and CSS loops.
- [ ] **Step 4:** Limit one-shot entrances to chapter headings/feature visuals; remove repeated reveal delays from every data card. Keep all content visible if JS fails.
- [ ] **Step 5:** Run browser checks and build; inspect desktop/mobile scrolled sections. No commit.

### Task 3: Clarify proof and verify whole journey

**Files:**
- Modify: `src/App.jsx`, `src/styles.css` only if the proof copy needs layout adjustment
- Test: `/tmp/opencode/story-check.mjs`

**Interfaces:**
- Section 06 title and dated items explicitly read as archive/proof, not current openings or news.

- [ ] **Step 1:** Add a check that DOM copy does not say "Kabar terbaru" or imply February 2023 is an active vacancy.
- [ ] **Step 2:** Run check against current site; expect failure.
- [ ] **Step 3:** Change only the misleading titles/labels; retain verified dates and facts.
- [ ] **Step 4:** Run `npm run build`, browser checks, screenshots at 320/390/768/1024/1440, image-load checks, keyboard menu and pause checks, and `git diff --check`. No commit.
