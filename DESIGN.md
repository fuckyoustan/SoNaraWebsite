# SoNara website direction

Status: approved by the owner on 2026-12-20. This document replaces the earlier immersive MD3 direction. Scope: a from-scratch redesign of the public landing page.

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

One ink family plus one warm accent. No second accent, no gradient stack.

| Role | Value | Use |
| --- | --- | --- |
| Ink 0 | `#101114` | Page base |
| Ink 1 | `#16181C` | Raised panels |
| Ink 2 | `#1D2025` | Highest surfaces, hover |
| Line | `#2B2F36` | Hairline separators |
| Text | `#F4F1EA` | Primary copy |
| Text muted | `#B7B2A7` | Secondary copy |
| Accent | `#F2B64C` | Stage light, focus, primary action |
| Accent ink | `#1A1205` | Text on accent |
| Accent wash | `rgba(242, 182, 76, .12)` | Selection and focus fill |

Contrast targets: text on ink 0 at least 12:1, muted at least 6:1, accent at least 9:1, accent ink on accent at least 8:1. Final values are contrast-checked during the build task.

Reason: near-black cool ink reads as a dark room; a single amber stage light carries identity and every emphasis, so hierarchy never needs a second color.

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

- One short hero reveal on first view: stage and equalizer bars, once, then still.
- Feature tracklist selection uses a bounded cross-fade and small vertical shift. Cancellable, final state wins.
- Carousel uses native smooth scrolling and snap. No autoplay.
- Viewer uses the existing native dialog behavior.
- Reduced motion removes the reveal and the cross-fade and makes selection immediate.

Reason: motion marks arrival and selection, then stops. It never competes with reading or pretends to play media.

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

