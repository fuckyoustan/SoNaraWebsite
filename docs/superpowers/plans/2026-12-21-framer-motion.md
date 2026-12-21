# Framer Motion UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Route SoNara's interface animations through Framer Motion while adding restrained scroll reveals, staggered groups, and smooth interactive feedback.

**Architecture:** Keep Astro's static HTML and progressive enhancement. Add a small shared DOM motion initializer that uses `framer-motion/dom` for one-shot reveals and semantic hover/press feedback; use the same DOM API in existing feature, dialog, carousel, anchor-scroll, and canvas modules. Keep CSS responsible for resting states and non-animated focus/selection styling.

**Tech Stack:** Astro, TypeScript, `framer-motion@15.0.3` DOM API, existing self-hosted Sora and MD3 CSS tokens.

**Spec:** `docs/superpowers/specs/2026-12-21-framer-motion-design.md`

## Global Constraints

- Keep Astro static HTML and progressive enhancement; do not add React integration or another package.
- Use `framer-motion@15.0.3` through `framer-motion/dom` for user-visible animation.
- Keep content visible without JavaScript and render motion immediately or statically under `prefers-reduced-motion: reduce`.
- Keep durations within the existing MD3 tokens: short `150ms`, medium `300ms`, long `500ms`; use standard `cubic-bezier(.2, 0, 0, 1)` and emphasized `cubic-bezier(.05, .7, .1, 1)` where appropriate.
- Preserve native links, keyboard operation, visible focus, 44px targets, dialog focus restoration, and current root/subpath behavior.
- Keep the canvas decorative and pointer-transparent; preserve the pause control, offscreen pause, hidden-tab pause, and reduced-motion still frame.
- CSS defines resting appearance and state colors only; it must not run competing transitions, keyframes, or smooth-scroll animation.
- Keep motion within the approved MOTION 2 direction: brief, purposeful, one-shot reveals and interaction feedback, without parallax, autoplay, or decorative loops beyond the existing particle wordmark.

## Review Focus

1. **Reduced motion changes during an active animation:** current UI transitions should stop at a readable final state, and the particle canvas should become a still frame.
2. **JavaScript disabled or the motion module unavailable:** all page content stays visible and native links, tabs' fallback content, and screenshot destinations remain usable.
3. **Rapid feature or viewer actions:** cancelling and replacing transitions should leave the last selected panel visible, keep dialog Escape behavior, and restore focus to the opener.
4. **Carousel interaction during an animation:** pointer dragging and keyboard/button navigation should not fight the scroll tween, and native snap should settle on the intended item.
5. **Hero resize, offscreen movement, or hidden-tab changes:** the Framer Motion clock should stop without duplicate loops and resume once when the hero becomes eligible again.

---

### Task 1: Shared reveal and interaction motion layer

**Files:**
- Create: `src/lib/motion.ts`
- Modify: `src/layouts/BaseLayout.astro`
- Modify: `src/components/ui/Reveal.astro`
- Modify: `src/components/site/Hero.astro`
- Modify: `src/components/site/WhatIs.astro`
- Modify: `src/components/site/FeatureShowcase.astro`
- Modify: `src/components/site/ScreenshotGallery.astro`
- Modify: `src/components/site/DownloadPanel.astro`
- Modify: `src/components/site/ChangelogPreview.astro`

**Interfaces:**
- Produces `initMotion(root: ParentNode = document): () => void` in `src/lib/motion.ts`.
- The initializer owns `[data-motion-reveal]` one-shot targets, `[data-motion-stagger]` groups with `[data-motion-item]` children, and `[data-motion-hover]` interactive targets. `data-motion-hover` accepts the semantic values `control`, `row`, and `image`.
- `BaseLayout.astro` calls `initMotion(document)` once from its existing module script.
- The initializer returns cleanup that stops active Framer Motion controls and disconnects its observers/listeners.

- [ ] **Step 1: Add semantic motion attributes to existing meaningful content groups**

Mark the hero stage/equalizer, reusable `Reveal` wrapper, the three WhatIs statements, feature rows, gallery cards, download options, and changelog rows as reveal or stagger targets. Mark real buttons, navigation links, feature tabs, and screenshot links with the appropriate hover kind. Keep the rendered Astro markup visible by default and preserve each component's existing no-JavaScript output.

- [ ] **Step 2: Implement `initMotion(root: ParentNode = document): () => void` in `src/lib/motion.ts`**

Use `inView` and `animate` from `framer-motion/dom`. Reveal a target once with opacity and a small vertical offset. Stagger only children of explicitly marked semantic groups, with a maximum delay of 350ms. Apply subtle hover/focus and press feedback by semantic kind. If reduced motion is active, do not start movement; if the preference changes during motion, stop active controls and settle targets at their final readable state. Clean up observers, media-query listeners, DOM listeners, and active controls.

- [ ] **Step 3: Replace `Reveal.astro`'s IntersectionObserver and CSS transition implementation**

Remove the unused `delay` prop (no call site supplies it) and route the wrapper through `[data-motion-reveal]`. Preserve class and HTML attribute forwarding. Remove its local script and all reveal transition CSS so the shared initializer is the sole reveal owner.

- [ ] **Step 4: Start the shared initializer from `BaseLayout.astro` and remove the hero's `revealOnce` path**

Replace `selection-motion.ts`'s hero-only reveal observer call from `Hero.astro` with the shared semantic attributes. Do not change the separate feature-panel selection implementation in this task.

- [ ] **Step 5: Run static and production checks for the shared motion layer**

Run `npm run check`, then build with Node 22.24.0 using `npx --yes --package=node@22.24.0 -c "npm run build"`. Confirm both commands exit successfully. Inspect no-JavaScript markup and the reduced-motion branch in source; no content may be hidden by a stylesheet before motion initialization.

### Task 2: Feature selection and interactive hover/press states

**Files:**
- Modify: `src/lib/selection-motion.ts`
- Modify: `src/components/site/FeatureShowcase.astro`
- Modify: `src/components/site/Header.astro`
- Modify: `src/components/site/ScreenshotGallery.astro`
- Modify: `src/components/site/DownloadPanel.astro`
- Modify: `src/components/site/Footer.astro`
- Modify: `src/styles/global.css`

**Interfaces:**
- Consumes `initMotion()` and the semantic hover attributes from Task 1.
- `switchPanel(panels: HTMLElement[], next: HTMLElement, direction: 1 | -1 = 1): void` remains the feature-panel API; its transition and cancellation are implemented with Framer Motion DOM controls.

- [ ] **Step 1: Replace feature panel Web Animations API calls with Framer Motion**

In `src/lib/selection-motion.ts`, use `animate` from `framer-motion/dom` for the existing bounded fade and vertical shift. Preserve `hidden`, `inert`, `aria-hidden`, active classes, last-selection-wins cancellation, and immediate final state under reduced motion. Remove the unused `revealOnce` function after Task 1 has migrated its caller.

- [ ] **Step 2: Remove CSS-owned hover and press transitions from interactive components**

Remove transition declarations and transform/overlay animation rules from `global.css`, `FeatureShowcase.astro`, `ScreenshotGallery.astro`, `DownloadPanel.astro`, and any corresponding Header/Footer rules. Keep resting colors, non-animated hover/focus color distinctions, active semantics, and focus outlines. Framer Motion owns the movement and interpolated feedback.

- [ ] **Step 3: Confirm interaction feedback and reduced-motion behavior**

Review every `[data-motion-hover]` target for pointer enter/leave, keyboard focus/blur, pointer down/up/cancel behavior, and disabled-control exclusion. In reduced motion, colors may change immediately but no transform animation should run. Run `npm run check` and the Node 22.24.0 production build; confirm exit 0.

### Task 3: Viewer, carousel, and in-page navigation motion

**Files:**
- Create or modify: `src/lib/scroll-motion.ts`
- Modify: `src/lib/carousel.ts`
- Modify: `src/components/site/ScreenshotGallery.astro`
- Modify: `src/layouts/BaseLayout.astro`
- Modify: `src/styles/global.css`

**Interfaces:**
- Produces `initAnchorMotion(root: ParentNode = document): () => void` in `src/lib/scroll-motion.ts`; `BaseLayout.astro` starts it beside `initMotion()`.
- `initializeCarousel(options: CarouselOptions): () => void` keeps its existing signature and native drag, keyboard, indicator, and control behavior.
- Viewer continues to use the native `<dialog>` element and existing open/close controls.

- [ ] **Step 1: Move same-page anchor scrolling to Framer Motion**

Implement delegated same-page hash-link handling in `initAnchorMotion`. Animate `window.scrollY` to the destination using the section's computed `scroll-margin-top`; update the URL hash as native navigation does. Use an immediate scroll under reduced motion and stop an active tween at its destination if the preference changes to reduced. Leave the skip link to its native immediate behavior and do not intercept modified clicks or links with external destinations.

- [ ] **Step 2: Replace the carousel's native smooth-scroll behavior with a cancellable Framer Motion tween**

Use `animate` from `framer-motion/dom` to tween `track.scrollLeft` between the current offset and the existing start-aligned snap position. Stop a running tween before a new button/key command or pointer drag. Keep reduced-motion navigation immediate, stop an active tween if reduced motion becomes enabled, keep horizontal touch scrolling native, and leave the scroll listener used for indicator updates as a listener rather than an animation.

- [ ] **Step 3: Move screenshot viewer entry and exit motion to Framer Motion**

Remove the shared dialog keyframe from `global.css`. Animate viewer entry after `showModal()` and animate close before calling `dialog.close()`. Route the close button, backdrop click, and Escape cancellation through the same cancellable close path; reduced motion closes immediately, and enabling reduced motion during either transition settles the dialog at its current requested open/closed state. Preserve native fallback links, loading/error states, keyboard image navigation, and focus restoration.

- [ ] **Step 4: Remove CSS smooth scrolling and dialog keyframes**

Remove `scroll-behavior: smooth` and `dialog-enter` animation ownership from `global.css`. Retain scroll padding/margins, the immediate reduced-motion behavior, and all non-animated layout/focus styles.

- [ ] **Step 5: Run static and production checks for navigation and viewer changes**

Run `npm run check` and the Node 22.24.0 production build. Confirm exit 0 and inspect that there is no remaining CSS `transition`, CSS `@keyframes`, `animation`, or `scroll-behavior: smooth` responsible for user-visible motion in the edited UI files.

### Task 4: Framer Motion particle clock and design record

**Files:**
- Modify: `src/lib/hero-particles.ts`
- Modify: `DESIGN.md`
- Modify: `docs/superpowers/specs/2026-12-21-framer-motion-design.md`

**Interfaces:**
- `initHeroParticles(panel: HTMLElement, toggle?: HTMLButtonElement | null): () => void` keeps its current public signature.
- Canvas sampling, particle budget, palette, scatter math, and paint function remain native Canvas 2D. Framer Motion owns only the recurring frame clock.

- [ ] **Step 1: Replace the particle requestAnimationFrame loop with a Framer Motion animation control**

Create one linear repeating `animate` control while the panel is visible, the tab is visible, reduced motion is off, and the user has not paused. Its update callback calls the existing `paint(performance.now(), false)`. Stop and clear that control on offscreen, hidden-tab, reduced-motion, manual pause, and cleanup transitions. Resume with at most one active control and preserve `data-particle-state` values and still-frame rendering.

- [ ] **Step 2: Update the approved motion direction and implementation notes**

Update `DESIGN.md` to state that Framer Motion DOM owns interface transitions, staggered reveals, and the particle frame clock while Canvas 2D still draws particles. Record the purpose of fades, stagger, and hover/press motion and retain the MOTION 2, reduced-motion, no-JavaScript, and pause-control decisions. Mark the design spec's implementation state as complete without changing its approved scope.

- [ ] **Step 3: Run final static and production checks and inspect all motion sources**

Run `npm run check`, then `npx --yes --package=node@22.24.0 -c "npm run build"`. Confirm both exit 0. Search `src` for CSS transitions, keyframes, smooth scrolling, Web Animations API calls, and requestAnimationFrame loops; classify scroll-progress throttling and canvas timing correctly, and confirm all user-visible animation paths route through Framer Motion. Check the root `PUBLIC_SITE_URL` build and preserve the user's uncommitted dependency changes.

## Plan self-review

- **Spec coverage:** reveal/stagger and no-JS behavior are in Task 1; hover/press and feature selection are in Task 2; viewer, carousel, and anchor movement are in Task 3; particle timing and written design rationale are in Task 4. Reduced motion, lifecycle cleanup, static Astro output, and removal of competing CSS motion are covered across the owning tasks.
- **Step scan:** every step names a bounded implementation or check and its expected behavior; no implementation step leaves an interface undefined.
- **Type consistency:** `initMotion`, `initAnchorMotion`, `switchPanel`, `initializeCarousel`, and `initHeroParticles` use one consistent set of names and signatures.
- **Review focus:** each of the five conditions maps to the task that owns the reveal, interaction, navigation, or particle lifecycle. Verification is static/build inspection because no test additions or test-suite runs were requested.
- **Proportion:** four tasks follow the four distinct motion surfaces while sharing one DOM motion layer; the plan remains shorter than the design spec.
