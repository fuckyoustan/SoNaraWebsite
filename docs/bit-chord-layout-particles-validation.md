# BitChord layout rhythm and particle hero validation

Date: 2026-12-21. Owner requested the SoNara page layout follow the rhythm of `https://github.com/kushagrasinghx/LandingPageBitChord` and the hero carry an interactive particle effect like `https://leonida.now/`. The owner then chose: particles behind the stage while the three screenshots stay the focus, full page restructure, particles active while the hero is visible, and the warm SoNara amber palette. The owner later asked to execute the plan and build directly on `main`, and supplied the S mark that became `public/logo.png` and its favicon derivatives.

This report records the delivered state and real command results. `DESIGN.md` section "2026-12-21: BitChord layout rhythm and particle hero" is the design authority.

## Scope and what changed

- Shell: `.container` caps content at 1200px. The left navigation rail is gone. `Header.astro` is a transparent non-sticky top bar with the brand mark and wordmark left, four inline destination links right on desktop, and the existing mobile navigation sheet below 60rem. `BaseLayout.astro` adds a fixed 2px amber scroll progress hairline updated by `src/lib/scroll-progress.ts` with one requestAnimationFrame per scroll frame.
- Hero: `Hero.astro` wraps the hero in a rounded `24px` dark panel with a hairline border and hidden overflow. Three genuine screens stay in the panel: Music, Home centered, Video. The stage sits low and meets the panel bottom edge. A native 2D canvas sits behind the content and draws the `SoNara` wordmark from Sora particles, cream at rest, amber and orange when a pointer or touch pushes particles away. A right-aligned `Pause motion` control below the panel stops and resumes ambient drift, changes to `Play motion`, and stays hidden without JavaScript, under reduced motion, or when 2D canvas is unavailable.
- Sections: `WhatIs.astro` centered heading with three hairlined statements. `FeatureShowcase.astro` six-row tracklist inside one large rounded dark panel. `ScreenshotGallery.astro` centered heading, then a full-bleed shelf aligned to the 1200px shell with a soft edge mask, start-aligned snap via updated `src/lib/carousel.ts` (including scroll-padding), native carousel buttons, indicators and viewer kept. `PrivacySection.astro` quiet two-column panel with `.privacy-details` flattened instead of nested cards. `DownloadPanel.astro` closing CTA panel with a static amber radial wash, five equalizer bars and honest release and source links. `ChangelogPreview.astro` hairline release list. `Footer.astro` compact one-row footer with brand mark, five real links and fine print.
- Brand mark: `public/logo.png` (370x512 transparent), `public/favicon-128.png` and `public/favicon.svg` are derived from the owner-supplied image. Header and footer use the mark with `alt=""` beside the SoNara text wordmark.
- Tests: `tests/hero-particles.test.ts` added for `particleBudget` and `scatterStrength`. Browser coverage added for top header, scroll progress, mobile sheet, hero panel and canvas, offscreen pause, reduced-motion still frame, pause and resume control, resize state recovery, enlarged-text header and logotype wrapping, pointer pass-through, centered editorial rhythm, full-bleed gallery alignment, compact footer. Existing rail selectors were renamed to the top navigation. New assertions in site tests verify the motion toggle is hidden without JavaScript and under reduced motion.

## Provenance

- LandingPageBitChord has no license file. Only layout rhythm and geometry ideas were adapted. No source code, assets, album art, statistics, sections or copy from that repository or site were copied. Section names unique to it such as Integrations, Replay, TV or Apple Music content do not appear.
- Leonida.now particle scatter was reimplemented from scratch in `src/lib/hero-particles.ts` using Canvas 2D. No code or asset was copied. Behavior additions over the reference: offscreen and visibility pause, reduced-motion still frame, deterministic seeded placement, particle budget and DPR caps, passive listeners, Sora sampling and an explicit pause control.
- The six screenshots under `public/screenshots/` are unchanged and byte-identical. Their provenance remains the Flow upstream noted in `README.md`.
- No npm dependencies were added or changed. No external font, third-party script or analytics was added.

## Verification results

All commands were run on `main` in `C:\Users\muhammad navis\SoNaraWebsite` after the final code commit and before the documentation commit.

| Check | Command | Result |
| --- | --- | --- |
| Unit tests | `npm test` | 14 passed, 0 failed |
| Astro check | `npm run check` | 41 files, 0 errors, 0 warnings, 0 hints |
| Root build | `npx --yes --package=node@22.24.0 -c "npm run build"` | Exit 0, 1 page built, sitemap created |
| Root browser suite | `npx playwright test --reporter=line` | 57 passed in 48.4s |
| Subpath build | `PUBLIC_SITE_URL=https://fuckyoustan.github.io/SoNaraWebsite/` then `npx --yes --package=node@22.24.0 -c "npm run build"` | Exit 0, 1 page built |
| Subpath browser suite | Same env then `npx playwright test --reporter=line` | 57 passed in 53.2s |
| Root restore | Unset env, `npx --yes --package=node@22.24.0 -c "npm run build"` | Exit 0, `dist` restored to root |
| Screenshot bytes | `git diff 8b8b2ec --stat -- public/screenshots` | Empty |
| Dependency diff | `git diff 8b8b2ec --stat -- package.json package-lock.json` | Empty |
| Whitespace | `git diff --check 8b8b2ec` | Exit 0, clean |
| Em dash scan | Added lines in `git diff 8b8b2ec` excluding historical plan docs | No matches |
| External runtime URLs | Scan of `src/**/*.{astro,ts,css}` | Only build-time GitHub API in `src/lib/github.ts`; no external runtime script, font or image request |

The browser suite was seen failing before each new behavior was implemented (TDD), including the new pause control test before its markup existed, the resize-state test before `start()` was reordered, and the 200% text header and title test before wrapping and logotype fixes. A fresh whole-branch review was dispatched with the diff package; its outcome is recorded under Review notes below.

## Known limits

- Browser verification is Chromium only through Playwright. It is not certification for every browser or assistive technology.
- The particle canvas is decorative and hidden from assistive technology. Its wordmark repeats the visible heading. It pauses offscreen and under reduced motion, and the explicit pause control satisfies WCAG 2.2.2 for motion longer than five seconds.
- The `Pause motion` control sits below the hero panel, visible after a small scroll on a 900px tall viewport, so it does not overlap the panel contents at 200% text on narrow screens.
- Live GitHub release resolution remains build-time only; no client fetch runs.
- The hero particle font wait has a 2.5 second timeout and falls back to `sans-serif` if Sora loading fails.

## Design decision reasons

- Palette stays one dark ink family with one amber accent because it is the approved hi-fi audio stage identity and keeps contrast predictable.
- Sora stays for display and body because the single self-hosted family gives the product its editorial voice and keeps loading local.
- Hero uses a rounded dark panel with particles behind the stage because the particles add motion and identity without competing with the real screenshots or CTAs.
- Warm cream to amber to orange particles mirror the stage light and avoid introducing a second accent family.
- Sections vary composition (panel, hairlines, tracklist, full-bleed shelf, quiet two-column panel, CTA panel, list, compact footer) to follow RHYTHM 3 with the product's real content rather than a repeated card grid.
- Radius stays systematic: 8px controls, 14px cards, 24px panels, full pill only on the single primary download.
- The pause control was added because continuous ambient motion must offer a stop mechanism without relying on operating system settings.

## Antislop Delivery Gate

Full report for a full redesign. Mode is `during`.

### Block 1: Hard Gate (all PASS)

- R-02 PASS: no em dash in added UI copy, README, DESIGN or this report; scan of added lines returned no matches. Indonesian planning chat may use local punctuation, UI ships English.
- R-03 PASS: 320/390/600/840/1200/1600px layouts, 320x800 and 320x480 at 200% text, 320px and 960px header and hero logotype wrapping at 200%, and 390px footer all pass with no horizontal overflow and intact single-line labels; touch target scan passes at 320px including the 44px motion toggle; buttons wrap.
- R-17 PASS: no statistics, counters, ratings or invented numbers exist on the page.
- R-18 PASS: no testimonials or avatars.
- R-23 PASS: the S mark came from the owner's image; navigation follows real existing sections; no invented assets or stats.
- R-24 PASS: header, mobile sheet and footer links point to real sections or real external pages (`#overview`, `#features`, `#screenshots`, `#download`, `#privacy`, GitHub, releases, docs, license).
- R-25 PASS: contrast test and axe WCAG 2.0/2.1 A/AA scan pass; amber focus, muted text and particle backdrop under text were checked in browser contrast assertions.
- R-26 PASS: every control has real behavior: top nav anchors, mobile dialog, scroll progress, six feature tabs, gallery prev/next/indicator, viewer open/close/prev/next, download and source links, pause/resume toggle. Tests click and assert each behavior.
- R-27 PASS: UI states exist. Particle canvas exposes loading/running/paused/static/unsupported. Viewer has loading, loaded and error states. Missing screenshot fallback exists. No-JS renders real content. Static page has no empty list state.
- R-28 PASS: no FAQ section exists.
- R-32 PASS: top nav, mobile sheet, feature tabs, gallery controls, viewer dialog and pause toggle are keyboard reachable with visible amber focus; focus restores after dialog close; Tab order and arrow/Home/End keys are tested.
- R-33 PASS: all features written directly in source; no patch scripts.
- R-34 PASS: no theme toggle is shipped; one deliberate dark audio-stage theme is used consistently and checked in both light OS preference and reduced motion contexts.
- R-35 PASS: build succeeded at root and subpath and full 57-test browser click-through was recorded after the last code change.
- R-36 PASS: no fabricated security, compliance, performance or customer claims. Copy states plainly that no APK is published yet.
- R-37 PASS: direction set from owner-approved references and decisions; dials declared ENERGY 3 / RHYTHM 3 / MOTION 2 in `DESIGN.md`.
- R-38 PASS: no fabricated testimonials, features, statistics or ghost links.
- R-39 PASS: native elements, `cursor: pointer`, accessible names, `alt=""` for decorative logo, hover/active/disabled states, labels for inputs (none), landmarks, lang, title, one h1. Motion honors `prefers-reduced-motion` and continuous particle motion has a `Pause motion` control. ARIA matches native roles.
- R-40 PASS: all images have width and height (or aspect-ratio) and reserved space; hero screens are eager with Home `fetchpriority="high"`; no render-blocking third-party script in head; no unmeasured performance numbers are reported.

### Block 2: Purpose-Gate (all PASS)

- R-01 PASS: gradients have stated purposes. The static amber radial wash marks the closing download CTA; particle colors encode scatter interaction and echo the single accent. No default blue-purple or neon palette.
- R-04 PASS: Material Symbols icons are used only where relevant (download, source, navigation and arrows in mobile sheet, gallery and viewer); no sparkle, star, magic, lightning, diamond, robot or orb icons. Header links are text only.
- R-06 PASS: Sora is self-hosted for a music product with an editorial audio voice; no large monospace headings or uppercase wide-tracked eyebrow labels beyond the existing short labels.
- R-07 PASS: no background grid, blueprint or dot pattern. Particle wordmark is the product name itself.
- R-08 PASS: arrows are not on every button; existing download/source buttons use a download glyph and text, gallery controls use relevant chevrons.
- R-09 PASS: no capsule badges such as AI Powered, Beta, New or Secure. Real status about missing APK is plain prose.
- R-10 PASS: no glassmorphism or backdrop blur on navbar, cards, modals or sidebar.
- R-12 PASS: shadows only on hero art and open viewer as elevation markers; panels use hairline borders. Tracklist device and download glow are intentionally shadowless.
- R-13 PASS: no multi-element glow; focus outline is the amber accent.
- R-14 PASS: feature presentation is one tracklist panel with varying screenshot and explanation, not identical feature cards.
- R-19 PASS: motion matches MOTION 2: one hero reveal, bounded tracklist cross-fade, native smooth gallery snap, particle scatter that serves liveliness and identity, all offscreen-paused and reduced-motion aware. No fade-up, floating, scale or bounce applied to every element.
- R-22 PASS: no generic illustrations; only genuine app screenshots and the owner's mark are used.

### Block 3: Liveliness (all PASS)

- Dials are explicit: ENERGY 3 / RHYTHM 3 / MOTION 2 in `DESIGN.md` (2026-12-21 section).
- Output matches dials: bold hero particle stage, varied section composition, purposeful bounded motion.
- At least one clear focal point per screen: hero wordmark and three screens; each section heading and its primary object; closing download panel.
- Whitespace is structural: 1200px shell, generous section padding, hairline separations and breathing room around headings.
- One deliberate accent: warm amber family only. Particles stay cream to amber to orange.
- Identity motif: the five-bar equalizer and particle wordmark expressed in Sora, with the owner's S mark in the header and footer.
- Design Read was declared before generation in `DESIGN.md`: hi-fi music stage landing for Android users curious about a private YouTube and YouTube Music client, dark audio-culture editorial.

### Block 4: Craftsmanship and Quality Locks (all PASS)

- C-1 Intentionality: each visual and copy decision has a one-line reason above and in `DESIGN.md`; no AI default palette or template animation.
- C-2 Functional completeness: every interactive element has tested behavior; no dead controls or placebo buttons.
- C-3 Content-driven composition: sections cover the real product story and features; no copied reference sections or filler.
- C-4 Resilience: holds at all tested breakpoints, 200% text, keyboard-only, reduced motion and no-JS; honest missing-APK wording remains.
- C-5 Evidence over claims: only real screenshots, real links and verifiable release state; all displayed claims come from repository sources.
- R-05 PASS: section rhythm is varied and content-driven, not a uniform card grid or AI template; no How It Works, Trusted By, pricing, bento or 4-column footer.
- R-11 PASS: radius system varies by role: 8px controls, 14px cards, 24px panels, full pill only on the single primary download.
- R-15 PASS: CTAs are specific: Download SoNara, View source, Read the privacy details, release and source links; no Get Started or Learn More.
- R-16 PASS: no AI buzzwords; plain English copy, zero em dash, concrete feature names.
- R-20 PASS: identity is specific to SoNara through palette, Sora voice, particle wordmark, owner mark and equalizer motif; swapping the name would not leave the same page.
- R-21 PASS: dark theme is deliberate for a night-listening music and video client with warm stage light; no broken second theme exists.
- R-29 PASS: ink neutrals plus one amber accent, with particle warm tones inside the same amber family; no 5+ color palette.
- R-30 PASS: references were adapted as layout rhythm and interaction idea only; the page is not a clone of BitChord, Leonida or another product, and no copied assets or copy exist.
- R-31 PASS: every major decision has a written one-line reason in this report and `DESIGN.md`.

## Review notes

A fresh whole-branch reviewer read the diff from `8b8b2ec` through `d0f0744` (then `cfe5d9d` carries the review fixes) against `DESIGN.md`, the plan constraints, and the Review Focus items. Verdict: ready to merge with fixes.

### Critical

None.

### Important, fixed in one TDD pass

1. Resize left `data-particle-state` stuck at `loading` because `start()` returned before `setState('running')` while the existing animation frame kept running. Test `hero particle state returns to running after resize` failed first with the canvas rebuilt at 1136x918 and state `loading`; `start()` now validates particles and `shouldRun()`, sets `running`, then schedules only when no frame exists. Test passes and the full suites were rerun.
2. Enlarged text broke the header and hero title. At 320x720 with 200% root text the brand stacked vertically, the Menu label wrapped, and `SoNara` split across two lines; at 960px the desktop nav labels wrapped. Test `enlarged text keeps the header intact and the hero title on one line` failed first. `Header.astro` now wraps the inner row, keeps brand/nav/menu labels `white-space: nowrap`, and merges the duplicate `.site-nav` rule (also closing Minor 12). `Hero.astro` uses `clamp(min(2.25rem, 15.5vw), 16vw, 8.5rem)` so the logotype stays on one line at 320px under 200% text while the normal 320px size stays 51.2px. Test passes at 320px and 960px with no overflow.

After fixes: `npm test` 14/14, `npm run check` 0 errors, Node 22.24.0 root build exit 0, root Playwright 57/57, subpath build and Playwright 57/57, root build restored.

### Declined to judge, ruled by the executor

- Visual fidelity to BitChord or Leonida: the approved spec asks for layout rhythm and a scatter idea, not pixel copies, and provenance prevents asset or code copying. The implementation stands.
- Particle aesthetics such as density and placement: subjective, owner-approved direction and visually verified on desktop and mobile. The implementation stands.
- Whether the owner-supplied S mark is the intended artwork: owner-supplied asset with provenance recorded in `README.md`. No change.
- Build-time GitHub release resolution and live Vercel deployment: unchanged by this diff and dependent on external network state. No change.
- Cross-browser Firefox and Safari behavior: Chromium-only is a documented testing limit; the code uses standard Canvas 2D, observer, dialog and media query APIs. Risk is untested engines, accepted.
- Full WCAG and assistive-technology conformance beyond automated axe and reviewed patterns: cannot be certified from code. Automated checks and manual keyboard patterns stand, with that limit recorded.
- `og-image.png` and `public/icons` provenance: unchanged in this diff. No action.

### Deferred minors

Recorded in the SDD ledger and not fixed in the review pass, except where noted:

1. Gallery first card sits 8px off the container at 1200 to 1263px viewports because the shelf gutter uses `1.5rem` while `.container` uses `2rem` there (Minor 1).
2. Anchor jumps land with a 176px offset under the non-sticky header because `scroll-padding-top` and `scroll-margin-top` still add up (Minor 2).
3. Particle color tokens in `tokens.css` are declared but the canvas still uses matching hard-coded constants (Minor 3).
4. Resize rebuilds are not coalesced; drag resizing can trigger repeated offscreen sampling (Minor 4).
5. Per-particle `fillStyle` assignment remains in the paint loop; palette buckets could reduce style churn (Minor 5).
6. Non-touch `pointercancel` does not clear pointer state for mouse or pen (Minor 6).
7. `build()` has no error containment around sampling or pixel reads, and `setState` is typed as string (Minor 7).
8. A transient empty sample hides the motion toggle permanently for that session (Minor 8).
9. The gallery edge mask dims part of the first card's left focus outline on mobile (Minor 9).
10. The closing CTA uses two layered radials while the design notes describe one static amber wash (Minor 10).
11. `public/favicon-128.png` ships without a link tag; only `favicon.svg` is referenced (Minor 11).
12. Resolved incidentally in the header fix: duplicate `.site-nav` rule merged.
13. `scatterStrength` default `maxPush` is 60 while the call site passes 64 (Minor 13).
14. Browser test gaps remain for tab-hidden pause, unsupported canvas, DPR cap, motion-enabled axe scan, and 1200px gallery alignment; resize and 200% header tests were added during this review pass (Minor 14, partly addressed).
15. Resolved by this documentation commit: docs were uncommitted during the review snapshot.

Reviewer recommendations not adopted in this pass: moving `Pause motion` inside the panel for discoverability, adding the remaining lifecycle tests, reading colors from CSS tokens. These overlap the deferred items and are noted for follow-up.
