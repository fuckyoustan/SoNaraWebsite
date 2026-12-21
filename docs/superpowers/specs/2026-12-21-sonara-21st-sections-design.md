# SoNara 21st.dev Sections Design

## Intent

Integrate all twelve supplied 21st.dev/Fathom section sources into SoNara's landing page in their supplied order, preserving each section's source folder and structure while adapting presentation and content to SoNara. The sections should feel like one SoNara page rather than a Fathom-branded page pasted into the repository.

## Goals

- Keep a copy of each supplied `src/section/` source folder under its own `src/sections/<section-name>/` directory, including source files and data referenced by that section.
- Render the twelve sections in source order on the existing Astro landing page.
- Preserve each section's original composition and behavior where it serves the SoNara story, with wrappers that isolate styles and provide stable per-section roots.
- Apply SoNara's approved colors, typography, layout, copy, and product claims.
- Use Framer Motion for entrance animations and preserve reduced-motion behavior.
- Retain original source asset references only where appropriate and verifiable; reuse existing SoNara assets when they truthfully fit. Do not fabricate source, product claims, screenshots, logos, or other assets.
- Support the supplied JavaScript, JSX, and TypeScript source and handle Vite-specific raw imports through an explicit Astro-compatible path.
- Check the adapted sections against their supplied original screenshots/previews while keeping SoNara's approved visual direction.

## Non-goals and anti-goals

- Do not carry over Fathom's meeting-product claims, customer logos, ratings, compliance claims, signup links, or other business content.
- Do not keep Fathom blue/purple visual branding where it conflicts with SoNara's dark ink, warm amber, and Sora system.
- Do not invent substitute imagery or unsupported product copy when a source asset cannot be used.
- Do not replace unrelated SoNara functionality or remove existing privacy, download, release, navigation, keyboard, or accessibility behavior unless a section's approved replacement explicitly covers it.
- Do not add animation engines alongside Framer Motion for new entrance motion.

## Constraints

- Existing site: static Astro 7, with Framer Motion 15 already installed and pushed to `main`.
- The supplied section implementations use React and JSX; section 07 imports GSAP, ScrollTrigger, and Lenis. Their package scaffolding lists dependencies that may not all be used. Install only dependencies required by retained source behavior.
- Scope each section stylesheet to `@scope (.<section-name>-root)` where supported. Exceptions are `@font-face` and keyframes. Rewrite global `html`, `body`, and `:root` selectors to the section root (`:scope`), and prefix keyframe names and their references to prevent collisions.
- Restore browser defaults only inside a section wrapper when the site's global reset erased behavior the section depends on.
- Preserve only each archive's `src/section/` content in the new section source directories; do not copy Vite app scaffolding or archive metadata.
- Resolve Vite `?raw` imports to a build-safe Astro/Vite form without changing what the section renders.
- Use SoNara facts and copy from `DESIGN.md`, `src/data/site.ts`, and existing components. Keep the required tagline verbatim.
- Reduced-motion users receive immediate/static entrance states. Keep all section content available without JavaScript.
- Existing originals have remote 21st.dev assets. Treat asset availability and relevance as explicit checks; do not claim an asset is bundled if it is only remotely referenced.

## Approaches

- **Chosen: adapt all twelve sections in order.** Keep their section-level source and main composition, add the Astro/React integration required to render their JSX, scope their styles, replace Fathom copy and brand treatment with grounded SoNara content, and use Framer Motion for entrances. This follows the supplied twelve-section package and preserves the largest amount of source structure, at the cost of a larger adaptation and a change from the current page's smaller section set.
- Integrating only a few selected sections would reduce implementation size but would discard the user's supplied order and full set of source folders.
- Using only the captures as visual inspiration would fit the current Astro architecture most closely but would not preserve and integrate the supplied section source.

## Page and motion behavior

- The page renders twelve isolated sections in the supplied order, each inside a uniquely named root wrapper. Navigation and section anchors remain usable and point to the appropriate rendered content.
- Each section keeps its own composition and source-specific interaction where it maps to SoNara. Fathom-only CTAs and data are replaced with real SoNara destinations and copy. If a visual element relies on a Fathom-only claim, logo, or unavailable image, it is removed or replaced with an existing truthful SoNara asset rather than approximated.
- Framer Motion applies a restrained one-shot fade and small vertical entrance to section content, with short stagger for meaningful sibling groups. No content begins hidden in static HTML/CSS. Reduced motion skips movement and delay.
- The source's GSAP/Lenis behavior is reviewed for actual product value and conflicts. Any retained user-visible motion is migrated to Framer Motion; unused or Fathom-specific behavior is removed from the integrated page without deleting the preserved upstream section source copy.

## Visual rationale

Preserving the supplied composition gives the imported sections their reference identity. SoNara's ink surfaces, crimson/coral palette, Sora typography, honest product copy, and actual app screenshots make them belong to the existing landing page. Brief Framer Motion entrances give the long page a consistent reading rhythm while respecting the approved MOTION 2 setting.

## Left to implementation

- Derive stable, descriptive `<section-name>` values from the supplied section order and source headings.
- Map each section to a factual SoNara story and destination using current page content; avoid duplication where two supplied sections communicate the same thing.
- Inventory imports before dependency installation; use the smallest dependency set that supports retained functionality.
- Establish screenshot comparison viewports and compare each completed wrapper against its supplied capture, recording intentional brand/content differences.

## Implementation outcome

- All twelve supplied `src/section/` folders are preserved under `src/sections/section-01` through `section-12`; their styles are loaded explicitly and scoped to the matching wrapper.
- Astro statically renders the twelve sections with React islands for their interactive behavior. Navigation, first-state panels, copy, and destinations remain available without JavaScript; JavaScript-only controls are hidden until enhancement.
- Fathom-specific content and remote artwork were replaced with grounded SoNara data, real local screenshots, and repository/release/license links. No unsupported product claims or substitute imagery were added.
- Framer Motion owns the integrated page's entrances, stagger, interaction feedback, feature transitions, and carousel movement. Reduced-motion preference skips or settles movement immediately. GSAP and Lenis were removed.
- The provided ZIPs contained the section sources but no matching capture or preview images. Therefore, source-capture pixel comparison could not be performed; this limitation is recorded rather than approximated.

## Palette update

The owner requested crimson `#C8323C` as the primary color and coral `#FF8A80` as the supporting accent. Crimson is used for primary fills and non-text indicators; coral is used for small text and emphasis because it has higher contrast on the dark surfaces. Primary text on crimson remains `#F4F1EA` and measures 4.68:1.
