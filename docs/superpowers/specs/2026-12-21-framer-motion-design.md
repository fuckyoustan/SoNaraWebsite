# Framer Motion Design

## Intent

Use Framer Motion for the site's interface motion: scroll-triggered fades, restrained staggered reveals, smooth hover and press feedback, feature selection, viewer entry, carousel movement, and the hero particle clock. The purpose is to direct attention to content as it enters view and make interactive feedback feel continuous while preserving SoNara's dark editorial stage.

## Goals

- Use Framer Motion's DOM entry from the existing static Astro site, without adding React or hydrating page content.
- Apply one-shot fades to meaningful section content and stagger related rows or cards with short delays.
- Animate existing interactive hover and press states with subtle, consistent movement and color changes.
- Route existing feature-panel, viewer, carousel, in-page scroll, and particle timing motion through Framer Motion.
- Keep all content visible without JavaScript and make motion immediate or static under `prefers-reduced-motion: reduce`.
- Preserve the particle pause control, offscreen/tab pause, keyboard behavior, and native HTML destinations.

## Non-goals and anti-goals

- No React integration, component rewrite, new visual assets, autoplay, parallax, or perpetual decorative motion beyond the existing hero particle effect.
- Do not hide page content while waiting for JavaScript or an observer.
- Do not animate every text node independently; motion follows section and content-group hierarchy.

## Constraints

- Astro remains a static HTML site with progressive enhancement and root/subpath hosting.
- Use the installed `framer-motion@15.0.3` DOM API; no additional packages are needed.
- Preserve 44px targets, keyboard operation, visible focus, and reduced-motion behavior.
- Keep the hero particle canvas decorative and pointer-transparent; preserve pause, visibility, and viewport lifecycle behavior.
- CSS may define resting and hover appearance, but must not run competing keyframe, transition, or smooth-scroll animations.

## Approaches

- **Chosen: Framer Motion DOM API.** Use `animate` and `inView` from `framer-motion/dom` with the existing Astro markup and focused client scripts. A single motion layer can own DOM transitions and drive the canvas clock without introducing a React runtime.
- React islands were rejected because they add a framework and hydration work to a static site whose markup already works without JavaScript.
- Keeping CSS/WAAPI for some effects was rejected because it would leave animation behavior split across engines after the request to use Framer Motion for all animations.

## Motion behavior

- Initial content renders in its final readable state. When Framer Motion is available and reduced motion is not requested, meaningful sections fade in once as they enter view; related content uses modest stagger delays.
- Hover and press transitions apply only to real interactive controls and image links, use small displacement or scale with color feedback, and have no hover-only function.
- Feature-panel and viewer transitions retain their current final-state, cancellation, focus, and keyboard behavior.
- Carousel and in-page anchor movement use Framer Motion's animation controls and stop or jump immediately for reduced motion.
- Framer Motion drives the existing hero particle render clock. Canvas drawing and pointer-scatter math remain custom because the effect is a pixel simulation, not DOM content.
- Under reduced motion, no entrance, hover movement, dialog movement, carousel tween, or particle loop runs. Static colors and immediate state changes remain.

## Visual-motion rationale

Fades orient visitors to the next section without competing with reading. Stagger is limited to semantic groups such as the three product statements and gallery items so it communicates sequence. Hover and press feedback confirms that controls are active. Existing feature, viewer, carousel, and particle movement continue to explain state or product identity. The overall motion remains within the approved MOTION 2 direction.

## Left to implementation

- Choose short durations and stagger intervals consistent with the existing MD3 motion tokens.
- Keep animation initialization centralized where possible and clean up Framer Motion controls and listeners when their owning component is removed.
- Verify that no CSS transition or keyframe remains responsible for a user-visible animation.

## Implementation state

Implemented on 2026-12-21, within the approved scope above:

- `src/lib/motion.ts` owns reveal, stagger and hover/press motion from semantic data attributes; `BaseLayout.astro` starts it. `Reveal.astro` no longer carries its own CSS transition or observer.
- `src/lib/selection-motion.ts` cross-fades feature panels with Framer Motion controls; `src/lib/scroll-motion.ts` tweens same-page anchor scrolling.
- `src/lib/carousel.ts` tweens `scrollLeft` with Framer Motion; the screenshot dialog animates open and close around the native dialog lifecycle.
- `src/lib/hero-particles.ts` keeps its Canvas 2D simulation but runs the frame clock through a repeating Framer Motion animation.
- CSS transitions, the `dialog-enter` keyframe and `scroll-behavior: smooth` were removed; reduced-motion states settle animation controls at their final readable state.
