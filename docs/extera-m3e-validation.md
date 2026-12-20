# Extera-inspired Material redesign validation

This record covers the redesign from `82f5caa`, using antislop-ai 4.1.2 in the owner's selected **During** mode. [DESIGN.md](../DESIGN.md) and the [approved design](superpowers/specs/2026-12-20-extera-m3e-design.md) state the direction. The reference is exteraWebsite's centered product storytelling, not a pixel clone. Material Web documentation informs native CSS roles and interaction hierarchy; no Material Web runtime or complete M3E compliance is claimed.

## Observed verification

- `npm test`: 12/12 passing.
- `npm run check`: zero errors, warnings, or hints across 33 files.
- `npx --yes --package=node@22.24.0 -c "npm run build"`: exit 0, static page, robots, and sitemap output.
- `npx playwright test --reporter=line`: final 35/35 passing at the default Vercel root.
- Explicit `PUBLIC_SITE_URL=https://fuckyoustan.github.io/SoNaraWebsite/`: final production build exit 0 and 35/35 browser tests passing. The output was then rebuilt for the Vercel root with exit 0. Earlier pre-review runs passed 34 tests on both paths.
- New tests first failed against the prior build for the centered opening, missing accent controls, and fixed browser tint. Actual palette changes, persistence, invalid/blocked storage, and system theme changes now pass. Six light/dark and Lavender/Sage/Clay combinations pass axe WCAG 2 A/AA and 2.1 AA scans of settled states, using reduced motion rather than sampling partial-opacity reveal animations.
- Existing regressions retain four widths (320/390/768/1440px), 200% text, touch, hybrid pointer reset, image failure/stale completion, keyboard, no JavaScript, reduced motion, and gallery/dialog coverage. A new review regression also combines 320px with 200% root text, checks document width and essential control bounds, and passes after the reflow correction below.

These are Chromium/source checks, not a complete WCAG certification, real-device test, field performance measurement, or proof of a completed Vercel rollout.

## Click-through outcomes

| Control | Observed behavior |
| --- | --- |
| Music / Video preview | Changes the genuine central screenshot, description, and pressed state. Enter and touch work; this is not a player. |
| Theme: System / Light / Dark | Changes actual colors. Explicit theme survives reload; System follows media-query changes. Browser theme-color follows the effective theme. Blocked storage does not break controls. |
| Lavender / Sage / Clay website accents | Changes actual primary/container roles and selected text, border, weight, and pressed state. Selection survives reload; invalid saved values are ignored. Screenshots remain unchanged. |
| Six feature tabs | Each activates its corresponding panel; arrows, Home, End, and roving focus work. All panels remain readable without JavaScript. |
| Gallery Previous / Next | Scrolls the native strip in both directions and disables directions at their boundary. |
| All six screenshot links | Each opens the matching native dialog image; without JavaScript, links open the original image URL. |
| Viewer Previous / Next / arrow keys | Changes image and count. Loading and recoverable errors work; stale image completions cannot replace the selected state. |
| Viewer Close / Escape | Closes and restores opening-link focus. |
| Mobile Menu / Escape / section selection | Opens, updates its accessible action name, closes after section selection, and restores summary focus on Escape. |
| Header/footer/source/download/docs/license/commit links | Desktop and mobile link click events resolve to their declared URLs. External navigation is intercepted by the test, not claimed as a successful external download. Hash targets and local CSS/image delivery are checked separately. |
| Phone inspection motion | Responds only to a fine mouse pointer; leaving, touching, pointer preference changes, or reduced motion reset the transform. |

## Block 1: Hard Gate

- R-02 PASS: authored product source has no em dashes; copy remains direct. Vendored skills are not product copy.
- R-03 PASS: four width checks find no document overflow or broken local images; 200% text reflows and mobile visible controls meet 44px targets.
- R-17 PASS: requirements and feature facts retain app documentation sources; no fabricated user counts, ratings, or speed statistics.
- R-18 PASS: no invented people, testimonials, avatars, or customer quotes.
- R-23 PASS: no new generated image/logo or copied reference asset; genuine app screens and text identity remain.
- R-24 PASS: section targets, local assets, and visible link activations are tested on desktop/mobile and both deployment paths.
- R-25 PASS: six theme/accent combinations pass automated contrast scans, as do existing page/dialog states; this is limited to tested states.
- R-26 PASS: every control family has an actual outcome recorded above; no-JS hides enhancement-only controls while retaining content and links.
- R-27 PASS: release fallback, image-unavailable text, viewer loading/error recovery, and disabled scroll boundaries are explicit.
- R-28 PASS: no generic FAQ filler.
- R-32 PASS: keyboard preview, tabs, menu, viewer navigation/Escape, and restored focus are verified; native focus outlines remain.
- R-33 PASS: Astro/CSS/TypeScript were edited directly with source patches, not transformed by source-rewriting scripts.
- R-34 PASS: real System/Light/Dark and accent values work, including saved, invalid, and blocked preferences.
- R-35 PASS: production builds and the full suites above ran; the click-through table distinguishes action testing from external download availability.
- R-36 PASS: app privacy statements remain sourced; no security guarantee, certification, or performance score was invented.
- R-37 PASS: DESIGN.md and the approved spec declare direction and ENERGY 3 / RHYTHM 3 / MOTION 2 before implementation.
- R-38 PASS: genuine screens, verified links, requirements, and feature text remain; upstream Flow branding is disclosed.
- R-39 PASS: native named controls, landmarks, title/language, pointer/hover/active/focus/disabled states, allowed zoom, and reduced-motion handling remain.
- R-40 PASS: images have dimensions, the initial central music screen is eager/high-priority in HTML, and no third-party blocking script or fabricated metric was added.

## Block 2: Purpose-Gate

- R-01 PASS: paper/graphite neutrals support readability; one active lavender/sage/clay accent organizes primary actions and product fields, without decorative gradients.
- R-04 PASS: descriptive words identify actions rather than a generic icon pack; the menu plus indicates open/close state.
- R-06 PASS: self-hosted Space Grotesk relates to Android geometry and Inter supports dense labels, as recorded in DESIGN.md.
- R-07 PASS: no blueprint, dot-grid, or decorative technical background.
- R-08 PASS: no decorative outbound arrows; Previous/Next names navigation.
- R-09 PASS: no headline badge; download requirements are plain factual text.
- R-10 PASS: navigation and panels use opaque surfaces, not glass.
- R-12 PASS: phone/modal depth has a purpose; ordinary sections and type remain flat.
- R-13 PASS: no glows or looping halo; the static tonal field groups the layered genuine screens.
- R-14 PASS: six capabilities share one inspectable selected feature field rather than a repetitive feature-card grid.
- R-19 PASS: mouse response supports inspection; bounded tab/reveal transitions indicate changes and rhythm; no loops, scroll-jacking, or mandatory motion.
- R-22 PASS: genuine screenshots are the imagery; the studio's simple shape frames a real screen, not a fake app illustration.

## Block 3: Liveliness

- Explicit dials PASS: ENERGY 3 / RHYTHM 3 / MOTION 2 are written in DESIGN.md.
- Consistent dials PASS: large centered identity and layered screens lead into wide inspection, a live palette experiment, quiet privacy reading, and a clear download close.
- Focal point PASS: the headline, selected phone, feature title, studio choice, privacy statement, and primary download each lead their section.
- Structural whitespace PASS: open centered opening, broad feature field, split studio, reading layout, contact sheet, and development rows have distinct rhythm.
- Deliberate accent PASS: only one chosen accent is active; neutral text and genuine image colors remain separate.
- Identity motif PASS: rounded Android-like shapes, geometric text, and genuine music/video screens recur without copying the reference's branding.
- Design Read PASS: audience, landing-page purpose, extera-inspired composition, Material roles, and motion bounds are declared in the design.

## Block 4: Craftsmanship and Quality Locks

- C-1 PASS: DESIGN.md records reasons for composition, type, palette, shape, motion, and real interactions.
- C-2 PASS: click-through checks cover visible outcomes, not toast-only or decorative controls.
- C-3 PASS: content explains media, local recommendations, appearance, screenshots, releases, and source access; no pricing/logo-wall/filler FAQ.
- C-4 PASS: responsive, enlarged-text, touch, theme/accent, keyboard, storage, image-error, no-JS, and reduced-motion regressions pass within the recorded scope.
- C-5 PASS: provenance remains documented; external link activation is not equated with an available APK.
- R-05 PASS: centered opening, layered screens, selected rail, split appearance studio, privacy reading, and horizontal gallery vary composition.
- R-11 PASS: pill actions, selected smaller corners, large product surfaces, asymmetric screen fields, and plain dividers have distinct jobs.
- R-15 PASS: Download SoNara, View source, named accent choices, Browse releases, and named screenshot links describe outcomes.
- R-16 PASS: copy names concrete Android media/library/local-profile features without revolutionary/seamless/AI-powered marketing claims.
- R-20 PASS: paired music/video screens, local taste, and real Android UI carry the identity beyond the name.
- R-21 PASS: system theme is default, with working explicit Light/Dark; browser chrome follows the effective setting.
- R-29 PASS: paper/graphite with one selected accent, while genuine app imagery retains its own colors.
- R-30 PASS: extera informs concise storytelling and broad screen inspection; no reference assets, logo, source components, or claims were copied.
- R-31 PASS: each major stylistic decision has a purpose in DESIGN.md; Material roles map to existing semantic tokens rather than adding a runtime.

## Active skill checklists

UI PASS: written direction and action hierarchy, real content, varied section rhythm, restrained depth, no generic bento/terminal/pricing shell, honest empty/error states, bounded motion, sized media, and eager main image are evidenced above. Dashboard/sidebar/table/form-specific checks are not applicable.

Mobile PASS: layered screens scale without document overflow, reading/studio layouts stack, tabs wrap, the header switches to a named menu, gallery scrolling is native, controls meet tested targets, and 200% text/touch/reduced motion work.

Human PASS: actual light/dark colors, six settled accent/theme contrast scans, non-color selected state text/borders/weight, keyboard controls, focus restoration, named controls, status messages, and zoom tests cover implemented behavior. No text-entry form is present.

Copy PASS: no invented figures/testimonials, fabricated citations, em dashes, decorative quotes, or filler FAQ. The screenshot disclaimer explicitly limits the palette experiment to the website. Product facts and source links remain verifiable.

## Review, rulings, and limits

Execution ruling: Bash task scripts are unavailable on this Windows workspace, so task completion is maintained manually in the ignored plan-specific ledger. Cost: automated task-script enforcement is unavailable; full command results and Git commits remain the evidence.

The three earlier deferred minors are addressed: Hero consumes configured description, PrivacySection consumes the configured repository URL, and browser theme-color follows the effective theme.

A fresh read-only reviewer inspected `82f5caa..b80e5a2` and found no Critical or Important issue in the new diff. The reviewer did not inspect this delivery document or run tests; the implementation session ran the commands recorded above.

Review ruling: the reviewer set aside the pre-existing 320px plus 200% root-text overflow because it predated this diff. It is nevertheless an Important delivery issue: narrow-screen visitors enlarging text should retain usable content. The regression failed at a 640px document width. The root's `20rem` minimum scaled with text, and the preview's non-wrapping choices introduced a second intrinsic-width constraint. A 320px physical minimum, text wrapping, and wrapping preview controls now permit reflow; the new regression passes, as do all 12 unit tests and 35 browser tests on both deployment paths. Cost of the ruling: oversized headings may wrap within words at extreme text sizes instead of maintaining their desktop silhouette; content is retained rather than clipped.

The reviewer found no concrete defect in storage, system-theme updates, selection semantics, or reduced-motion switching. Those implementations stand on the source review and passing regressions; untested browser/assistive-technology combinations remain a limit, not a claim of universal coverage.

### Deferred minor

- If a decorative side screenshot fails on a narrow screen, its tall shared fallback can overlap the caption below the absolutely positioned side phone. The main preview and primary controls remain usable; normal loaded side screens fit. This error-state polish is deferred, not represented as covered by the main-image fallback test.

No new runtime package, analytics, account backend, or web player was added. Release fetching remains build-time and cannot publish a missing app APK. Palette settings are optional local preferences, not app customization. Material Web is in maintenance mode and is not a complete M3 Expressive implementation; these native components use its documented roles and principles. Safari, Firefox, physical devices, and assistive technologies still warrant manual owner testing. No field speed score is claimed. A push does not prove that Vercel has completed its rollout.
