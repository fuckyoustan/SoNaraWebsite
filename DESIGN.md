# SoNara website direction

Status: approved by the owner on 2026-12-20 and amended on 2026-12-21. The twelve-section integration addendum supersedes the earlier page structure and motion details. The latest palette addendum supersedes the earlier amber palette while keeping the approved typography, voice, and truthfulness constraints.

The tagline is fixed by the owner and must appear verbatim: "Stay for the music. Watch what you love."

Design Read: a hi-fi music stage landing for Android users curious about a private YouTube and YouTube Music client. Dark audio-culture editorial. ENERGY 3 / RHYTHM 2 / MOTION 2.

## Goals

- A visitor understands within one screen that SoNara is a private YouTube and YouTube Music client for Android.
- The route to the real download is obvious and honest, even though no APK is published yet.
- The page feels like a place, not a template: one stage, one warm light, a tracklist, real screens.
- Keep what already works: genuine screenshots, build-time release resolution, root and subpath hosting, SEO, keyboard support and reduced motion.

## Non-goals

- No fake playback, audio player, account, search or app simulation.
- No invented release, version, rating, user count, testimonial or performance claim.
- No theme system. The site ships one dark theme.
- No new logo, generated artwork, avatar or stock illustration.

## Anti-goals

- A generic dark SaaS landing with gradient blobs and identical feature cards.
- A clone of Spotify, Apple Music, YouTube or any reference site.
- Mood over comprehension: a visitor leaves impressed but cannot say what SoNara does or where to download it.
- Copy that hides the missing APK behind vague download language.

## Direction decisions

### Palette

One ink family plus crimson for primary actions and coral for readable emphasis. No gradient stack.

| Role | Value | Use |
| --- | --- | --- |
| Ink 0 | `#101114` | Page base |
| Ink 1 | `#16181C` | Raised panels |
| Ink 2 | `#1D2025` | Highest surfaces, hover |
| Line | `#2B2F36` | Hairline separators |
| Text | `#F4F1EA` | Primary copy |
| Text muted | `#B7B2A7` | Secondary copy |
| Primary | `#C8323C` | Primary action and focus indicator |
| Coral accent | `#FF8A80` | Inline emphasis, labels, and hover text |
| Primary ink | `#F4F1EA` | Text on crimson |
| Accent wash | `rgba(200, 50, 60, .14)` | Selection and panel tint |

Contrast targets: text on ink 0 at least 12:1, muted at least 6:1, coral on the darkest surface at least 7:1, and primary ink on crimson at least 4.5:1. Crimson is reserved for fills and non-text indicators because it does not meet normal-text contrast on dark surfaces.

Reason: near-black cool ink keeps the audio-stage identity, crimson marks primary actions, and coral carries smaller emphasis with stronger contrast against dark surfaces.

### Typography

Sora, self-hosted through Fontsource (`@fontsource-variable/sora`), variable weight 300 to 800. One family for display and body. Local Material Symbols stay for icons.

- Display: `clamp(3rem, 9vw, 7rem)`, weight 700, line-height 0.95, letter-spacing -0.03em.
- Headline: `clamp(1.75rem, 3.2vw, 2.75rem)`, weight 650.
- Body: `1rem/1.65`, weight 400.
- Label: `0.8125rem`, weight 600, letter-spacing 0.08em, uppercase only for short section markers.
- Numerals in the tracklist use `font-variant-numeric: tabular-nums`.

Reason: a warm geometric grotesk with a wide weight range holds a giant logotype and long body copy without a second family, and it is not the default Inter or Geist pick.

### Motif

Equalizer bars: five thin vertical bars of uneven height. Static, revealed once with the hero. Reused only as a small section marker and beside the download close. Never animated in a loop, never tied to audio.

Reason: it names the product category without faking playback.

### Geometry

- Radius: 8px controls, 14px panels, 24px stage, full pill only for the single primary download action.
- Borders: hairlines for structure, never a border inside a border.
- Shadows: one soft lift on the stage and on the open viewer only.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px.

## Page structure

1. **Header.** Text wordmark `SoNara`, four real destinations (Overview, Features, Screenshots, Download), one mobile menu. No theme control, no accent picker.
2. **Hero stage.** Giant logotype, the fixed tagline, one line of description, primary download action and a secondary source link. The genuine Home screenshot sits centered on a warm spot; the Music and Video screens sit behind it at reduced scale and opacity. Equalizer bars frame the stage.
3. **What is SoNara.** Three plain statements, one each for video, music and privacy, before any feature detail. This answers the visitor's first question instead of assuming it.
4. **Features as a tracklist.** Six numbered rows. Selecting a row swaps the screenshot and the explanation in a fixed stage, like choosing a track. All six existing features stay, with the same real behavior and no fake controls.
5. **Screenshots.** All six genuine screens in a native horizontal carousel with Previous and Next, a position indicator and the existing native viewer.
6. **Privacy.** One quiet section on on-device recommendations and local habits. No security certification.
7. **Download close.** One large primary action to the real releases page, one secondary link to the source, and honest text about the absence of a published APK.
8. **Footer.** Real links to repository, releases, privacy anchor, license and documentation.

## Voice and copy

- English only. Plain sentences. No em dashes.
- Explain before selling. The first two sections state what the product is and does.
- The fixed tagline is the only line allowed to sound like a slogan.
- Buttons name their destination or effect: `Browse releases`, `Read the source`, `View all screenshots`, `Open screenshot`.
- No invented numbers, no "seamless", "revolutionary", "AI-powered", "next-generation".
- The missing APK is stated plainly. The site links to releases and source, never to a fabricated file.

## Motion

Framer Motion's DOM API (`framer-motion/dom`, no React) owns every interface transition. CSS keeps only resting and hover appearance.

- Meaningful section content fades in once as it enters view, using `inView` triggers and a 500ms emphasized fade with a 14px rise. Related items such as the three product statements, feature rows, gallery cards, download options and release cards use a 60ms stagger capped at 350ms.
- Real interactive controls carry subtle Framer Motion hover and press feedback: small displacement or scale with the existing static color states. Touch keeps native tap behavior; disabled controls stay still.
- Feature tracklist selection uses a bounded Framer Motion cross-fade and small vertical shift. Cancellable, final state wins.
- Same-page anchor navigation is tweened with Framer Motion over 300ms, honoring each section's scroll margin. The native skip link stays immediate.
- Carousel movement tweens `scrollLeft` with Framer Motion and native snap. No autoplay.
- Viewer keeps the existing native dialog behavior and adds a Framer Motion enter and exit; Escape, backdrop close and focus restoration are unchanged.
- Framer Motion drives the hero particle frame clock with one linear repeating control. Canvas 2D still samples, paints and scatters the particles.
- Reduced motion removes the reveal, stagger, hover movement, cross-fade, dialog tween and carousel tween, makes selection and scrolling immediate, and freezes the particle canvas to a still frame.

Reason: motion marks arrival, sequence and selection, then stops. It never competes with reading or pretends to play media.

## Constraints

- Static Astro output, no client framework, no runtime color library.
- Build-time release resolution stays; failure keeps honest fallback links.
- Root and project-subpath hosting both work through `withBase` and `PUBLIC_SITE_URL`.
- Genuine screenshots stay byte-identical, with their existing alt text and provenance.
- SEO, canonical URL, Open Graph, sitemap and JSON-LD stay correct.
- Keyboard reachable controls, visible amber focus ring, 44px minimum touch targets.
- No horizontal document overflow at 320, 390, 600, 840, 1200 and 1600px, including 200% root text.
- Essential copy and download links work without JavaScript.
- Every shipped theme works; only one theme ships, so contrast is verified in dark only.

## Approaches considered

Visual direction:

- **Dark hi-fi stage (chosen).** A dark room, one amber light, real screens as the performance. Best fit for a music and video client and for screenshots that already read as bright app surfaces.
- Bright editorial print. Clear and calm, but the genuine screens lose their glow and the page reads like documentation.
- Vivid playful. Memorable, but risks looking like a toy and fighting the real app UI.

Theme handling:

- **Dark only (chosen).** One theme, fully tuned. A music client at night is a credible reason, and one theme means one contrast target and no toggle debt.
- Dark with a light toggle. More considerate in daylight, but doubles the token and verification work for a landing page.
- Dark following the system. Convenient, but a light system would silently replace the approved identity.

## Open items left to the builder

- Exact Sora weights used per role and the final display clamp values after testing 320px and 200% text.
- Whether the two depth screens behind the hero are cropped by the stage or faded; both must avoid document overflow.
- The precise equalizer bar heights and spacing.
- Final copy for the three "What is SoNara" statements and the download honesty line, written during the copy task against real product facts.

---

## 2026-12-21: BitChord layout rhythm and particle hero

Approved by the owner on 2026-12-21. This section extends the hi-fi stage direction above with a new page rhythm and an interactive hero backdrop. The identity, palette, typography, honest copy rules, and the six genuine screenshots above are unchanged.

Design Read remains: a hi-fi music stage landing for Android users curious about a private YouTube and YouTube Music client. Dark audio-culture editorial. Dial now ENERGY 3 / RHYTHM 3 / MOTION 2, because the centered panel rhythm, full-bleed shelf, and living particle wordmark raise RHYTHM and add a bounded ambient motion.

### Layout rhythm

- One centered column capped at 1200px (`--content-width: 75rem`). All sections live inside this shell; nothing sits in the former left rail.
- Header becomes a transparent, non-sticky top bar inside the shell: wordmark left, four destinations right on wide screens, one menu on narrow screens. The left rail is removed.
- A 2px scroll progress hairline sits fixed at the very top of the viewport, filled in amber as the reader moves down. It is decorative (aria-hidden) and updates on scroll without perpetual animation.
- Hero becomes a large dark panel (24px radius, hairline border, overflow hidden) inside the shell. The intro sits near the top; the three-screen stage sits low so its bottom touches the panel edge.
- What is SoNara: a short centered heading, then the three statements in a hairlined row, no separate cards.
- Features remain the six-row tracklist, now wrapped as one large dark panel with a centered heading.
- Screenshots become a full-bleed shelf whose track bleeds to the viewport edges while its first card stays aligned to the 1200px shell, with a soft mask fading the shelf near the edges. Native carousel, indicators, and viewer stay.
- Privacy becomes one quiet editorial panel with a centered heading and two-column detail on desktop.
- Download becomes the closing CTA panel: large dark panel, static radial amber wash, five equalizer bars, one primary action, honest release and source links.
- Changelog becomes a simple hairlined release list in the centered column.
- Footer becomes one wrapping row: wordmark, real links, fine print.

Layout patterns are adapted from the BitChord landing page (1200px shell, rounded hero panel, centered headings, full-bleed shelves, closing CTA panel). Only rhythm and geometry are borrowed; no section, data, asset, or text from that reference, and none from Leonida, is copied.

### Hero particle wordmark

- A 2D canvas behind the hero content draws the wordmark `SoNara` from the loaded Sora font. No canvas library, no new dependencies, no new image assets.
- Particles sit at rest as warm cream (`--sonara-particle-rest`). On pointer or touch approach they are pushed away and shift through the amber family (`--sonara-particle-warm` toward `--sonara-particle-hot`), then drift back.
- The canvas is decorative: `aria-hidden="true"` and `pointer-events: none`. It never blocks clicks, text selection, or touch scrolling, and never calls `preventDefault` on touch.
- The effect runs only while the hero is on screen and the tab is visible (IntersectionObserver plus visibilitychange). It stops when either is false. Particle budget and device pixel ratio are capped on small screens.
- Under `prefers-reduced-motion: reduce`, the code draws a single static frame and never loops or reacts to pointer. Without JavaScript, the hero shows a plain static backdrop and stays fully usable.
- Motion is bounded: ambient particle drift is gentle, pauses entirely offscreen, and never autoplays anything audio or video.
- A quiet `Pause motion` control sits below the hero panel, right-aligned inside the shell. It stops or resumes the ambient drift on request, satisfying the pause requirement for motion that runs longer than five seconds. It is hidden when JavaScript is unavailable, when motion is already reduced by preference, and if 2D canvas is unavailable. Its 44px target and changing label (`Pause motion` / `Play motion`) make its state clear.

### What stays

Everything approved on 2026-12-20: fixed tagline once, one dark theme, Sora, Material Symbols local icons, real release and source links, honest copy with no invented claims or numbers, keyboard reachability, amber focus, 44px touch targets, no horizontal overflow at 320/390/600/840/1200/1600px including 200% root text, reduced motion support, no-JavaScript fallback, and root and subpath hosting through `PUBLIC_SITE_URL`.

### Implementation notes (2026-12-21)

- The particle wordmark is sized to about 76% of the panel width and sits behind the top edge of the stage, which keeps it clear of the intro copy and CTA labels on desktop and mobile. Its center tracks the measured stage position, so it reflows when the panel resizes.
- Particle count follows the panel area: clamped between 700 and 3600, with device pixel ratio capped at 2. Pointer and touch push uses a 140 to 240px radius and up to 64px of displacement, then eases back.
- The hero canvas writes its lifecycle state to `data-particle-state` for tests: `loading`, `running`, `paused`, `static`, or `unsupported` when 2D canvas is unavailable. After a resize or orientation change that rebuilds the particles, the state returns to `running`, `paused`, or `static` according to visibility, user pause, and motion preference.
- At 200% root text the header wraps onto a second row instead of breaking labels across lines, and the hero logotype uses a viewport-aware minimum so `SoNara` stays on one line at 320px without horizontal overflow. This was verified in the root and subpath browser suites.
- The brand mark supplied by the owner on 2026-12-21 appears beside the wordmark in the header and footer and in the browser icons. It is decorative (`alt=""`) because the adjacent text names the product.
- The privacy detail column sits directly inside its panel with no inner card or second border. The panel is the only framed surface in that section.
- Validation and the full Antislop Delivery Gate are recorded in `docs/bit-chord-layout-particles-validation.md`.

---

## 2026-12-21: Twelve-section SoNara landing page

Approved by the owner on 2026-12-21. This integration replaces the previous eight-section page composition and its hero particle loop. It keeps the ink surfaces, crimson/coral palette, Sora, fixed tagline, real product facts, reduced-motion support, and root/subpath hosting.

### Page structure

The twelve supplied section folders render in order as one page: responsive navigation; SoNara hero; feature carousel; privacy story; release/source paths; feature detail tabs; on-device privacy principles; video/music/library story; feature map; screenshot gallery; download close; footer. Section anchors target the single hero, feature, privacy, screenshot, and download destinations. Each section uses its own `.section-NN-root` wrapper and scoped stylesheet.

The imported compositions are adapted to SoNara copy, existing app screenshots, and actual repository/release/license links. Fathom branding, claims, customer logos, ratings, remote artwork, team claims, and unsupported metrics are removed. No substitute assets or product claims are invented.

### Rendering and motion

Astro statically renders the page and React hydrates section interactions. The first two sections hydrate on load; the rest hydrate near the viewport. Their content and first useful state exist in server-rendered HTML. JavaScript-only controls stay hidden until enhancement is available, leaving navigation, copy, links, and native horizontal scrolling usable without JavaScript.

Framer Motion's DOM API owns the imported page's section entrances, semantic stagger, hover/press feedback, feature selection, and carousel movement. CSS provides resting layout and color states. `prefers-reduced-motion: reduce` skips or immediately settles those movements. No GSAP or Lenis dependency remains.

### Source and visual validation

Only each archive's `src/section/` files were copied into `src/sections/section-01` through `section-12`. The original capture and preview images were not present in the supplied ZIPs or workspace, so an exact comparison against those captures was not possible. Existing genuine SoNara screenshots are used in the page; no screenshot comparison is claimed.

---

## 2026-12-21: Crimson and coral palette

Requested by the owner on 2026-12-21. This palette supersedes the amber values above. The page keeps its dark ink surfaces and Sora typography.

- Crimson `#C8323C` is the main color for primary fills and non-text focus indicators.
- Coral `#FF8A80` is used for smaller colored text and secondary emphasis, where its contrast against dark surfaces is stronger.
- Primary text on crimson is `#F4F1EA`. Coral is not placed over crimson fills.
- Crimson measures 3.58:1 against the page base and 3.09:1 against the raised ink surface, so it is reserved for large text or non-text indicators on dark surfaces. Primary text on crimson measures 4.68:1, and coral on the darkest ink surface measures 8.27:1.

Reason: crimson gives primary actions a clear brand color, while coral keeps secondary text and emphasis readable on dark surfaces.
