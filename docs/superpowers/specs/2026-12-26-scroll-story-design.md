# AAI Scroll Story — Design

## Intent

Turn the existing PT Auto Aska Indonesia landing page into a clear story while scrolling: company context, stamping capacity, facilities, robot welding, evidence, and contact. Keep the existing seven sections, factual company copy, real ASKA logo, and blue identity.

## Direction

- Product: AAI manufactures automotive body parts and develops robot systems for industrial buyers.
- Character: precise, capable, grounded.
- World: sheet metal, presses, welding cells, and production records.
- Moments: the welding hero; a technical process illustration in section 02 that introduces what the following sections explain.
- Signature: one thin blue production path that connects the process stages and indicates the current section.

## Approaches

1. Full-screen, pinned cinematic scroll sequence: memorable, but slow to navigate, expensive on mobile, and difficult to make motion-safe. Rejected.
2. Modular chapter narrative with one original technical illustration and restrained native scroll motion: retains usable natural scrolling, existing facts, and responsive layouts. Chosen by the user after the audit.
3. Add more generic scroll reveals and stock photos: quick, but does not address the missing story. Rejected.

## Scope

- Replace section 02's generic robot photo with an original, clearly labeled *illustration* of sheet → stamping → welding → finished body part. It is conceptual, not a depiction of AAI's exact production line.
- Connect existing section headings and media into that journey without changing the section order or inventing new factory, customer, performance, or job claims.
- Make section 03 and section 04 legible as production stages, section 05 a welding detail, section 06 evidence/archives, and section 07 the next step.
- Keep the hero welding image and its existing sparks; add a visible pause control for persistent hero motion.
- Use short, distinct chapter entrances, a current-section cue, and one CSS scroll-driven process-line animation. Decorative motion may fall back to a fully visible static state.
- Keep natural scrolling. Mobile must remain readable without pinning or scroll-jacking. Respect reduced motion, keyboard focus, and image descriptions.
- Update the dated "latest news" and career language to avoid implying 2022–2023 entries are current.
- Avoid new dependencies, image generation, copied templates, and new off-site photos. Existing uncommitted edits remain intact.

## Success

- On desktop and mobile, a visitor can describe the AAI story and identify the current chapter.
- No content depends on an animation to be visible. Pause and reduced-motion controls stop persistent movement.
- `npm run build` succeeds, target images load, no horizontal overflow at 320–1440 px, and navigation still works.
