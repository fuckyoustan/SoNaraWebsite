# Hi-fi redesign validation

Date: 2026-12-20. Scope: the approved redesign of the SoNara website in `DESIGN.md`. This report replaces the current-status claims in `docs/md3-immersive-validation.md`, which remains historical.

Result: **PASS** for the verified scope below. No test failed in the final runs. Known limits are recorded separately and are not presented as coverage.

## What changed

- One dark theme with ink surfaces and a single amber stage light, self-hosted Sora, local Material Symbols and a static equalizer motif.
- Header reduced to the `SoNara` text wordmark, four real destinations and the compact menu. Appearance triggers and the appearance dialog are gone.
- Hero is a static three-screen stage: Music and Video behind a centered, prioritized Home screen, with the fixed tagline once and real download/source links.
- A plain-language What is SoNara section precedes six features shown as numbered tracklist rows that swap one real screenshot and panel.
- The six genuine screenshots keep the native bounded horizontal gallery and native dialog viewer. No automatic playback, tilt, loop or scroll hijacking exists.
- A privacy interlude and an honest download close replace the old appearance and download presentation. Build-time release resolution and root/subpath hosting remain intact.
- The redesign is native Astro, CSS and small progressive scripts. Material Web, Google Sans Flex and theme/accent persistence are no longer shipped.

## Verification evidence

| Check | Result |
| --- | --- |
| `npm test` | 12/12 unit tests passed. |
| `npm run check` | 38 files checked, 0 errors, 0 warnings, 0 hints. |
| `npx playwright install chromium` | Exit 0. |
| Root build, `npx --yes --package=node@22.24.0 -c "npm run build"` | Exit 0, `Complete!`, `dist` produced. |
| Root browser run, `npx playwright test --reporter=line` | 44/44 passed in Chromium from the root URL. |
| Subpath build with `PUBLIC_SITE_URL=https://fuckyoustan.github.io/SoNaraWebsite/` | Exit 0, `dist` produced. |
| Subpath browser run with the same environment | 44/44 passed under `/SoNaraWebsite/`. |
| Final root rebuild with pinned Node | Exit 0, `Complete!`, `dist` restored for the root URL. |
| `git diff main -- public/screenshots` | Empty: the six screenshots are byte-identical to the prior site. |
| Source scan for removed stack and copy | No Material Web, Google Sans Flex, appearance selector, removed hero copy or autoplay timer in `src/`; remaining matches live in historical docs or unrelated product copy. |

The browser suite is split across `site.spec.ts`, `interactions.spec.ts`, `md3.spec.ts`, `m3e.spec.ts` and `redesign.spec.ts`. Coverage includes all six widths, 200% root text, short and compact viewports, touch targets, feature selection including rapid changes and Home/End, every screenshot opening in the viewer, viewer previous/next, Escape and focus return, image failure fallbacks, gallery boundaries, mobile navigation, link activation, no-JavaScript content, reduced motion, and dark-theme contrast plus axe scans.

One intermediate browser run passed 43/44 tests. The failing assertion expected the hero composition to match the viewport center, but the desktop rail offsets the main section. The test was corrected to compare against the hero section's center; the rerun passed 44/44. This changed a test expectation only and did not remove coverage.

A production defect was found during verification: removing the old appearance bootstrap also removed the only code that set `html[data-enhanced]`, so `.js-only` controls, including the mobile menu and gallery buttons, stayed hidden. `src/layouts/BaseLayout.astro` now sets that flag in a tiny inline head script. The full browser suites passed after the fix.

An independent whole-branch review then found doc-to-source mismatches and motion deviations. Fixes removed the extra download glow and non-hero shadows, made the privacy and download markers five-bar equalizers, mapped radii to roles, changed feature panel shifts to vertical and revealed the hero equalizer with the stage. Three new regression assertions in `redesign.spec.ts` failed before those fixes and passed after; the complete root and subpath runs below were repeated on the fixed source. Per the execution process, no second review was dispatched.

## Known limitations

- Browser automation covers Chromium on this host, not Firefox, WebKit, physical phones, real screen readers or assistive-technology combinations.
- Axe and contrast assertions are automated checks, not certification of every WCAG criterion or manual accessibility audit.
- Lighthouse scores, Core Web Vitals, bundle-size budgets and field performance were not measured and are not claimed. Dimensions, priority loading, local fonts and asset requests are checked structurally.
- Node 24.11.1 on this Windows host printed `Complete!` and produced `dist`, then exited with a known libuv shutdown assertion `-1073740791`; final build evidence uses pinned Node 22.24.0.
- `@material/material-color-utilities` remains in `devDependencies` from the earlier design but has no current source import. It is not part of the runtime and is not claimed as a build dependency of the redesign.
- The app repository still has no published APK. The site links to its releases and source honestly; a later release can change the build-time resolved destination.
- Screenshots retain upstream Flow branding. No new app icon, generated artwork, fake playback or testimonial was added.
- No remote push or live deployment was performed as part of this validation. A rebuilt `dist/` shows the source result only.

## Antislop Delivery Gate

Mode used during implementation: during, selected as a session override. Dials: ENERGY 3 / RHYTHM 2 / MOTION 2.

### Block 1: Hard Gate

- R-02 PASS: authored UI copy and this record use plain sentences and hyphens; no em dash appears in the redesigned copy. The verified source scan found no forbidden removal strings.
- R-03 PASS: width loop passes at 320, 390, 600, 840, 1200 and 1600px with no document overflow; 200% text passes at 320px, compact enlarged, short dialog, and 1440x800 rail viewports.
- R-17 PASS: no invented metrics, counters, ratings or statistics appear; only real claims such as six provided screenshots and the configured release destination exist.
- R-18 PASS: no testimonials, avatars, fictional names or job titles exist.
- R-23 PASS: no new artwork or logo was generated; genuine screenshots are byte-identical, Sora and Material Symbols are documented local assets, and the direction was approved in `DESIGN.md` before implementation.
- R-24 PASS: desktop rail, compact sheet and no-JavaScript navigation target existing sections and pages; link activation tests pass for both navigation and destination links.
- R-25 PASS: the dark stage contrast test and dark-theme axe scan pass for shipped text and controls. This is automated Chromium evidence, not a manual audit.
- R-26 PASS: browser tests operate feature tabs, gallery controls, viewer arrows and close, mobile menu, Escape handling and real links; no placebo preview, appearance or playback control remains.
- R-27 PASS: tests cover missing screenshot fallback, failed gallery media inside its reserved area, a recoverable viewer image error, missing-release fallback and no-JavaScript content.
- R-28 PASS: there is no FAQ section, so no generic FAQ content is present.
- R-32 PASS: feature arrows, Home and End, Escape for menu and viewer, dialog focus return, rail keyboard navigation and visible focus outlines are tested.
- R-33 PASS: all source and test changes were written in project source; no feature was added by an external CSS or source patching script.
- R-34 PASS: only one dark theme ships and there is no theme toggle; the shipped theme passes contrast and axe checks. No unverified light theme is exposed.
- R-35 PASS: the site was built, checked and exercised by 12 unit tests and 44 browser tests at both root and subpath, with link, menu, tab, carousel and viewer activation recorded above.
- R-36 PASS: no security, compliance, performance or customer claim is made; the copy and README state the absent APK and unmeasured metrics plainly.
- R-37 PASS: `DESIGN.md` records the approved direction, Design Read and explicit dials before implementation; this was not a draft without direction.
- R-38 PASS: every feature, screenshot, privacy statement and release link describes real product content or an honest fallback; no ghost links, fake team or fictional features exist.
- R-39 PASS: controls are native links, buttons, tabs, dialog and details with accessible names and alt text; document language, title, landmarks and zoom remain intact; touch targets, visible focus, active states and reduced-motion handling are tested.
- R-40 PASS: images declare dimensions, Home loads eagerly with high fetch priority, late sections reserve layout space, fonts and icons are local, and no third-party script blocks rendering in the head. No performance number is reported.

### Block 2: Purpose-Gate

- R-01 PASS: the only atmospheric gradient is the restrained warm stage light behind the hero with a written hierarchy reason; no default gradient stack is used.
- R-04 PASS: local Material Symbols are limited to functional UI actions such as menu, close, previous/next and gallery controls; no sparkle, magic or decorative generic icon set is added.
- R-06 PASS: Sora is chosen in `DESIGN.md` for its warm geometric character and wide weight range; display and body share one family, and uppercase labels are restricted to short section markers.
- R-07 PASS: no blueprint grid, graph paper or dot background exists; the dark ink and stage light carry the identity.
- R-08 PASS: arrows are not sprinkled across buttons; controls name their action or use functional previous/next icons.
- R-09 PASS: no fake status capsules or decorative pill above the heading exist; the equalizer is a documented identity motif, not a badge.
- R-10 PASS: no glassmorphism panels, navigation bars or dialogs are used.
- R-12 PASS: one soft lift is reserved for the stage and open viewer, with hairline borders elsewhere; there is no shadow on every component.
- R-13 PASS: glow appears only as the warm stage light that supports the hero focal point, not on cards, buttons, badges and borders together.
- R-14 PASS: the six features use varied numbered tracklist rows and one shared stage, not six identical feature cards; other sections have distinct structures.
- R-19 PASS: motion matches MOTION 2: one bounded hero reveal, a 200ms feature cross-fade with an 8px shift, native smooth scrolling and reduced-motion removal; no loop, tilt or template animation stack exists.
- R-22 PASS: no generic illustrations, blobs or stock art appear; real screenshots and the equalizer motif serve the product.

### Block 3: Liveliness

- Dials explicit PASS: ENERGY 3 / RHYTHM 2 / MOTION 2 is declared in `DESIGN.md`.
- Dial consistency PASS: the page opens with a high-energy full stage, then moves through quieter explanatory, tracklist, gallery, privacy and download movements with varied density and alignment.
- Focal point PASS: every screen leads with a clear center; the hero centers the genuine Home screen under amber light and later screens lead with a heading and one primary control or image.
- Structural whitespace PASS: spacing uses the recorded 4 to 128px scale; large gaps separate movements and alternate typography blocks, not leftover empty areas.
- Deliberate accent PASS: one amber accent is limited to stage light, selection, focus and the single primary download action against neutral ink surfaces.
- Identity motif PASS: five uneven equalizer bars are revealed once with the hero, then recur as static section and download markers without implying audio.
- Design Read declared PASS: the approved read is a hi-fi music stage landing for Android users curious about a private YouTube and YouTube Music client, dark audio-culture editorial.

### Block 4: Craftsmanship and quality locks

- C-1 PASS: every major palette, type, geometry and motion choice has a recorded reason in `DESIGN.md`; no decision rests on an AI default.
- C-2 PASS: unit and browser tests exercise each real interactive element, and no dead control or unlabeled workflow remains.
- C-3 PASS: each section serves a product question or action: what SoNara is, what it offers, real screens, privacy, and where to download or read the source. No pricing, testimonial or filler section exists.
- C-4 PASS: responsive widths, enlarged text, touch, keyboard, no-JavaScript, reduced motion and image failure states remain usable within the Chromium scope stated above.
- C-5 PASS: copy uses product facts and genuine assets; the absent APK and unmeasured performance are stated instead of invented evidence.
- R-05 PASS: the composition follows product narrative order (stage, explanation, tracklist, gallery, privacy, download close) and avoids the generic hero-card-pricing-testimonial template; its varied rhythm matches RHYTHM 2.
- R-11 PASS: radius varies by role: 8px controls, 14px panels, 24px stage and pills only for the single primary download action.
- R-15 PASS: calls to action name destinations or effects: `Download SoNara`, `Browse releases`, `Read the source`, `View source`, `Read recent commits`, gallery `Previous screenshots` and `Next screenshots`, and screenshot links named `Enlarge <label>`. Generic marketing CTAs are absent.
- R-16 PASS: the copy test rejects hype and leftover appearance wording; terms such as seamless, revolutionary and AI-powered are absent.
- R-20 PASS: identity comes from the Sora logotype, real screenshot stage, amber light and equalizer motif; swapping the product name would not leave an anonymous page.
- R-21 PASS: dark-only is a deliberate brand choice for a music client at night, recorded in `DESIGN.md`; there is no required toggle deferred or broken light mode.
- R-29 PASS: the palette stays within cool ink neutrals, warm text and one amber accent; contrast passes the stage assertion and axe scan.
- R-30 PASS: the composition is the approved original stage described in `DESIGN.md`; no reference site artwork or popular-product clone is present, and screenshots are used only as genuine product evidence.
- R-31 PASS: `DESIGN.md` gives one-line reasons for color, typography, geometry, section rhythm, motion, palette and dark-only theme decisions.

### Supplemental skill checks

- UI: no decorative emoji or fake data; nested cards are avoided; tonal grouping, varied section composition, one accent role and bounded directional motion are implemented. No dead hover-only interaction exists.
- Mobile: distinct compact header and sheet, stacked sections, reflowing tracklist and footer pass at 320 to 1600px; visible controls meet touch target checks in the mobile test; hover is not required; gallery overflow is contained in its intentional scroll strip.
- Copy: concrete Android, music, video, local recommendation and privacy language replaces hype; punctuation is plain; headings introduce nearby content; CTAs name destinations; no invented numbers, testimonials or security claims are used.

## Review notes

The final whole-branch review checked the branch diff against `DESIGN.md` and the task constraints. Its Critical and Important findings, documented above, were fixed once with failing-first regressions and repeated root/subpath suites. No second review was dispatched. Deferred minors are: unused legacy theme icon SVGs still copied into `dist/`; README wording that slightly overstates font-file delivery and understates unit-test scope; typography drift (body line-height and hero display clamp/letter-spacing) that partly falls under an open DESIGN tuning item; and test gaps for removed tilt and for the focus ring's amber color. These are recorded for follow-up, not claimed as resolved.

Historical note, 2026-12-21: this report describes the design approved on 2026-12-20. The page layout, top navigation, full-bleed gallery shelf and particle hero were later changed under the 2026-12-21 extension in `DESIGN.md`. Current verification lives in `docs/bit-chord-layout-particles-validation.md`. The evidence above is left as recorded.
