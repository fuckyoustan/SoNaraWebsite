# SoNara Material You immersive redesign

Status: approved by the owner in conversation. The owner selected the Material You immersive approach and approved the design, including Roboto Flex and sourced Material Symbols.

## Intent and feedback

Rebuild the website's visual composition, not another cosmetic pass on the extera layout. The owner dislikes decorative outlines, rigid shapes, ordinary presentation, insufficient interaction, AI-template patterns, and a disorganized layout that does not convincingly follow MD3.

The result remains an English-first Astro landing page for the genuine Android music/video app. Download is the primary conversion; product inspection, personalization and privacy give people reasons to explore first. Previously verified content, release resolution, SEO, root hosting and subpath support remain infrastructure, not visual constraints.

## Approaches considered

1. **Material You immersive, selected by owner:** a continuous product narrative, adaptive navigation, a real-screen preview stage and purposeful motion. All essential content remains readable in one document.
2. **MD3 product explorer, not selected:** app-like destination switching with a single changing content pane. More structured but hides the product narrative behind navigation and adds complexity to static/no-JavaScript access.

## Design system and platform boundary

- Use the installed `hamen/material-3-skill` plus project Antislop During. Its local entry point is `.agents/skills/material-3/SKILL.md`, not `.opencode/skills/material-3`; `skills-lock.json` records source commit `14385f2bf3804d8779f8b4db2604211f1e70b4c1`. MD3 supplies component anatomy, semantic roles, type scale, shape scale and adaptive layout. Antislop filters unjustified decoration, fake controls, repetitive composition and unsupported claims.
- Keep Astro and native semantic HTML/CSS with small progressive scripts. No framework migration and no `@material/web` requirement. Material Web is maintenance-only and does not provide full Expressive parity; do not claim otherwise.
- Use official Material guidance as primary references: [color roles](https://m3.material.io/styles/color/roles), [typography](https://m3.material.io/styles/typography/type-scale-tokens), [shape](https://m3.material.io/styles/shape/shape-scale-tokens), [layout](https://m3.material.io/foundations/layout/understanding-layout/overview), [motion](https://m3.material.io/styles/motion/overview), [navigation rail](https://m3.material.io/components/navigation-rail/overview), [buttons](https://m3.material.io/components/buttons/overview). Some official pages require browser-side rendering; record any access limitations rather than claiming a complete measured audit.
- Default palette: jade seed, chosen to make the new direction distinct from the rejected lavender composition and connect personal listening with a calmer tonal environment. Generate coherent light/dark semantic schemes rather than manually mixing isolated colors. Retain Lavender and Clay as optional site palettes, with the default explicitly Jade. Migrate the previous `sage` preference to Jade, preserve valid lavender/clay choices, and reject unknown stored values.
- Use `--md-sys-color-*` as the source of truth: primary, secondary, tertiary, their on/container pairs, surface container levels, on-surface variant, outline roles and error roles. Colors change together. No arbitrary color literals in component styles, apart from immutable screenshot pixels.
- Self-host Roboto Flex for display and plain text. Use MD3 Display/Headline/Title/Body/Label roles and their corresponding line heights/weights, with a documented larger display treatment only for the main product statement. Avoid the previous tight negative tracking throughout all headings.
- Spacing follows a shared 4/8-pixel-derived scale. Component geometry uses named MD3 shape tokens, not a different arbitrary radius in each section. Buttons are full, cards medium, dialogs extra-large; larger product-stage forms are intentional section surfaces, not falsely labeled standard cards.
- Remove decorative section borders, outlined secondary buttons, underlined selected tabs, and visible outline boxes around theme choices. Separate regions with spacing and tonal contrast. Keep a visible keyboard focus ring, necessary control boundaries and clear error states; those are not decorative outlines.
- ENERGY 3 / RHYTHM 3 / MOTION 3: expressive product-first composition with choreographed, bounded transitions, not perpetual movement or a motion-heavy whole page.

## Composition and layout

### Navigation and first impression

- Desktop/expanded: a compact left navigation rail and a constrained main column. Four real section destinations: Overview (`#overview`), Features (`#features`), Screenshots (`#screenshots`), Download (`#download`). Each has a visible label and a purpose-matched official Material Symbol. Current section receives a tonal indicator plus weight/shape distinction and `aria-current="location"`, not color alone.
- Compact/medium: a top app bar with the SoNara text wordmark, appearance trigger and labeled Menu trigger. A navigation sheet exposes the same four anchors; Escape, backdrop and selection dismiss it and return focus appropriately. Do not force a rail into enlarged-text or short-height layouts.
- Use 600/840/1200/1600 CSS-pixel size classes as planning landmarks, then constrain text and validate where actual content fits. Compact starts with 16px outer margin, medium with 24px, and the readable desktop product canvas is approximately 1040px maximum. Desktop rail space is reserved, never overlaid on content.

### Hero and product stage

- Replace the centered giant product name plus three overlapping phones with a two-pane supporting layout: SoNara and a short music/video statement on one side, a large tonal real-screen stage on the other. Compact stacks copy/actions before the stage.
- One primary filled Download action and one text/tonal source action. Android requirement is factual supporting text, not a badge. Keep the release destination resolved through the existing single source of truth.
- A connected Music / Video selection actually swaps the matching genuine screenshot, supporting label and description. Indicate selection with shape and a check mark as well as color. This is a screenshot preview, never a working player claim.
- Keep one central preview with generous tonal framing and a small offset secondary screenshot only if it serves the selected product story without clipping or repetition. No three-phone fan, oversized device outlines or pointer-following tilt. Preview media is sized, initial image eager/high priority.

### Product narrative

- Features become a deliberate selector/detail composition with six verified capabilities. On wide screens, a compact vertical list of feature choices sits beside one generous preview/detail pane; on phones, choices reflow above the pane. Preserve keyboard selection, accessible panel associations and a useful reading order without JavaScript. Do not duplicate a decorative carousel with another identically composed section.
- Personalization is a compact in-context website appearance sheet/panel rather than an entire oversized screenshot section repeating the hero. It contains System/Light/Dark and Jade/Lavender/Clay choices, genuinely changes the website, persists best-effort and explicitly says it does not recolor app screenshots. Its trigger stays reachable on all layouts. Essential content does not depend on storage or script success.
- Privacy is a calm reading interval with verified local-recommendation facts and a source link, not a diagram or repeated feature cards.
- Screenshots form an intentionally browsable media strip/contact sheet; real previous/next controls and native full-size dialog preserve keyboard, touch, loading, error and focus-return behavior. Reuse reliable gallery behavior, not the old visual skin. Reserve fallback dimensions so failed images cannot overlap captions.
- Download closes the narrative with a broad tonal surface and a clear release/source distinction. Development history stays a short secondary block with the honest existing release fallback. Footer is compact and has only genuine links.

## Motion and interaction contract

- Hero introduction: one short stagger that establishes copy, action and preview hierarchy. Initial content remains visible if scripts fail. Do not impose animation delays on the Download action's usability.
- Music/Video and feature selection: bounded directional/shared-axis enter/exit transitions connecting the outgoing and incoming content, approximately 200ms exit and 300-400ms enter. Keep the stage footprint stable so selection does not shift surrounding content. Rapid input cancels/replaces earlier transitions; stale callbacks cannot restore the wrong selection.
- Press feedback: state layer and a restrained shape/scale response on genuine controls. Add a moving active indicator where it explains selected state, not decorative underlines or floating glows. Touch and keyboard receive equivalent state feedback.
- Navigation: section-current indicator updates from actual section visibility without stealing focus, rewriting history on every scroll or scroll-jacking. The page remains normal native scrolling. No pinned long sequence or mandatory animated tour.
- Reveal only selected narrative groups once; no blanket fade-up applied to every element. No endless music bars, autoplay media, perpetual float or pointer-chasing background.
- Reduced motion disables spatial movement, stagger, smooth scrolling and shape morphing while preserving immediate state changes. No hover-only functionality. Focus remains visible in every theme and accent.

## Assets, claims and constraints

Existing SoNara screenshots remain genuine and unchanged, including upstream Flow branding with provenance. Keep the text wordmark; no new logo, generated illustration, avatar, album art, fake playback, review or metric. Proposed standard Material Symbols are sourced UI glyphs, not invented branding; include only the symbols actually used and self-host them rather than loading remote trackers. Approval of this design includes using those standard glyphs and self-hosting Roboto Flex.

Maintain static Astro output, current repository/download/license/documentation links, build-time GitHub fetch with fallback, software schema, canonical/OG/sitemap/robots, Vercel root and explicit GitHub Pages subpath support. No accounts, backend, runtime analytics, web player or external network request for appearance changes. No images sent in chat. Do not delete unrelated user work; rebuild the visual layer while retaining proven functional infrastructure where appropriate.

## Verification and acceptance

- Demonstrably new composition, typeface and component structure, not the old layout with new colors. No decorative outlines in normal resting UI. Clear focal preview, orderly alignment and purposeful variation of density.
- Verify 320/390/600/840/1200/1600 widths and enlarged text, including 320px plus 200% root text. No document horizontal overflow, clipped controls, unreadable rail or overlapping image-error messages. Use 48px control hit areas with sensible spacing.
- Click through every control and section link. Test keyboard, touch, rapid repeated switching, active-section navigation, appearance persistence/invalid values/blocked storage, both themes with every accent, system preference changes and browser theme-color synchronization.
- Retain no-JavaScript readable features/download/gallery links, screenshot failure/recovery, stale gallery image events, native dialog close/focus restoration and reduced motion coverage. Adapt outdated visual assertions to the new design without weakening functional assertions.
- Run full unit suite, Astro diagnostics, production build and browser suite at Vercel root and GitHub Pages subpath. Use existing pinned Node 22.24.0 build workaround on this Windows host. No unverifiable field performance numbers or claims of universal browser/WCAG certification.
- Deliver a complete Antislop gate and an evidence-based MD3 category review, plus one fresh final code review, before the previously authorized push. Record unresolved limitations honestly.

## Builder decisions

The builder may settle precise generated color values, copy phrasing consistent with existing facts, icon file/subset delivery, component/file decomposition, responsive thresholds needed for text resilience, timing refinements within the above bounds and test implementation. These decisions must not change the selected page structure, no-outline intent, genuine-preview boundary or accessibility requirements. The previous design direction is superseded only after this document is approved.
