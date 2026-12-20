# Immersive MD3 validation

Date: 2026-12-20. Scope: the approved English-first SoNara website rebuild, using Antislop During and Native inline execution. This report supersedes the visual conclusions in the historical extera and initial redesign reports.

## Outcome and scope

The implementation uses native Astro, semantic HTML/CSS and progressive scripts. It is an MD3-informed Material You website, not a certification or a full implementation of Compose, Flutter or Material Web. Genuine Android screenshots, verified product facts, download resolution, metadata and both deployment bases remain intact.

Implementation history: `de0a030` approved direction/skill installation; `9a6d8eb` foundations; `d3df96e` navigation/product exploration; `523bd72` supporting narrative; `2c268c3` enlarged-rail review fix. The reviewed baseline is `e3bacb054fab087c2f1f73064d28944fa6a06624`. Delivery documentation and remote verification follow these source commits.

**Later refinement (after this report):** a subsequent screenshot-presentation refinement replaced the two-pane Music/Video preview with a static three-screen hero (Music, Home, Video, Home centered), made the gallery the only interactive screenshot surface (a native bounded carousel), switched the self-hosted typeface from Roboto Flex to Google Sans Flex, and uses Material Web selectively for the appearance select. It also removed the copy strings `for Android`, `Free and open source. Android 8.0 and up.`, `Take a closer look`, and `Website colors only. App screenshots stay unchanged.` The evidence in this report describes the earlier completed redesign; the refinement was source-reviewed and passed `npm run check` and `npm run build` without running the test suites (no tests were added or run).

## Verification evidence

| Check | Observed result |
| --- | --- |
| `npm test` | 12/12 unit tests pass, including release failure/fallback, single-source download, schema and deployment config |
| `npm run check` | 39 files, 0 errors, 0 warnings, 0 hints |
| `npx --yes --package=node@22.24.0 -c "npm run build"` | Exit 0, one static page |
| Root full Chromium suite after review fix | 48/48 pass |
| `PUBLIC_SITE_URL=https://fuckyoustan.github.io/SoNaraWebsite/`, pinned build and full Chromium suite | Exit-0 build, 48/48 pass |
| Root asset HTTP check | 27/27 stylesheet/font/icon/screenshot/robots/sitemap URLs return 200 |
| Project-path asset HTTP check | Same 27 URLs return 200 under `/SoNaraWebsite/` |
| Restoration | Previous process environment restored; final pinned root build exits 0 |
| Root metadata | Canonical `https://appsonara.vercel.app/`; robots and sitemap use that domain |
| Project-path metadata | Browser metadata/local-asset contract passes using the configured project URL |
| Layout | 320, 390, 600, 840, 1200 and 1600px; 200% root text; short 320x480 dialogs; enlarged 1440x800 rail |
| Accessibility | Settled axe page and appearance-dialog checks across all six light/dark and Jade/Lavender/Clay pairs; keyboard, focus return, reduced motion and touch contracts |
| Content preservation | Independent reviewer confirmed screenshot/favicon/sharing-image assets unchanged from baseline |

Production builds use Node 22.24.0 because this Windows host previously showed a Node 24 shutdown assertion. A completion message without exit 0 was not accepted as a build pass. Browser scope is Chromium, not all browsers, screen readers or physical devices. Lighthouse, field Core Web Vitals and device performance were **not measured**. The additional 27-URL check ran from plan-local scratch files; the committed browser suite retains base-aware stylesheet, image and metadata coverage.

## Independent review and decisions

One fresh read-only reviewer inspected the complete change and all five plan review-focus cases. It reported no Critical findings, one Important finding and one Minor finding. No second review loop was used.

- **Important, fixed:** at 1440x800 with 200% root text, the fixed desktop rail placed actions below the viewport. The new keyboard regression failed at Download's bottom edge of 824px, beyond the 800px viewport. Internal vertical scrolling and scroll padding now keep every focused rail action reachable. The regression passed after the minimal fix, followed by 12 unit tests, clean Astro diagnostics and the full 48-test browser suite. Both deployment bases were subsequently verified.
- **Deferred minor:** Music/Video copy wrapping can change the hero stage height by 40px at 320/390px with 200% root text. Content and controls remain usable. Default-size stable-footprint and rapid final-selection contracts pass. This is a known polish limitation, not a claim of zero layout shift in every text configuration.
- **Ruling made:** maintain the execution ledger manually because Bash task scripts were unavailable on this Windows host. Cost if wrong: task/verification bookkeeping needs manual enforcement. Separate commits, observed RED/GREEN runs and this report preserve the record.

The existing dedicated clone was retained, with the owner's explicit authorization to work on and push `main`. No unrelated worktree or user changes were removed. The owner already authorized the non-forced push; repository synchronization is checked separately from live hosting. A push does not prove a Vercel rollout.

## MD3 category review

| Category | Implementation and limits |
| --- | --- |
| Color | Static Material Color Utilities Tonal Spot schemes provide paired semantic roles, containers, inverse and error roles. One active accent, with Jade default and optional Lavender/Clay. These are manual website choices, not Android wallpaper extraction. |
| Typography | Self-hosted Roboto Flex and 15 named baseline MD3 roles establish display, headline, title, body and label hierarchy. The wordmark has a deliberate expressive scale. |
| Shape | Named shape roles distinguish selected controls, rounded action capsules, product stages and dialogs. Keyboard outlines remain; decorative section/card borders were removed. |
| Tonal elevation | Surface-container levels separate privacy, navigation, feature detail and dialogs without ubiquitous shadows. Primary-container surfaces distinguish preview and download moments. |
| Components | Native links, buttons, select, roving feature tabs and modal dialogs have real behavior and labels. Native semantics are preferred over recreating an entire component library. |
| Layout | Two-pane wide introduction, one genuine device, compact stacked/tablet arrangements, selector/detail features, quiet reading and horizontal screenshot browsing. Intentional gallery scrolling is not document overflow. |
| Navigation | Shared four-destination definition, wide rail/current marker and compact app bar/menu. Short heights use compact navigation; enlarged rails can scroll internally. Section tracking does not rewrite history or move focus. |
| Motion | Cancellable directional panel changes, selected-state shape changes and bounded entry/reveal motion explain transitions. No tilt, floating loop or fake playback. Reduced motion removes transitions and makes panel switching immediate. This is not Compose spring/physics parity. |
| Accessibility | Focus-visible ring, native modal lifecycle, focus restoration, keyboard navigation, alt text, reserved media/error states and zoom/reflow contracts. Automated axe results are evidence for tested states, not universal WCAG certification. |
| Themes | System/Light/Dark and all three accents work with persistence, Sage migration, invalid/blocked storage and effective browser-chrome color. No separate increased-contrast preference is implemented. |

### Reasons for major decisions

- Jade: a grounded listening-space identity distinct from the rejected lavender-first presentation.
- Roboto Flex: Android familiarity with enough weight range for expressive product hierarchy.
- Tonal surfaces: communicate grouping and hierarchy without the decorative outlines the owner rejected.
- Two panes and one device: keep the real app and download decision visible without a phone fan.
- Adaptive rail/menu: four real destinations remain reachable across width, height and text-size changes.
- Selector/detail features: let visitors inspect six capabilities without a repetitive marketing-card grid.
- Quiet privacy section: support reading verified local-profile behavior rather than staging a security claim.
- Horizontal gallery: inspect unchanged portrait screens at useful sizes with optional full-view navigation.
- Strong download close: make the genuine release/source destinations the primary conversion.
- Bounded directional motion: preserve selection continuity while keeping download usability independent of animation.

## Recorded click-through inventory

The committed browser tests activate native actions, inspect resulting state/URLs and check errors. External-link activation tests intercept navigation after observing the declared destination; they do not install an APK or certify an external service. The independent reviewer also observed HTTP 200 from the app repository, releases/latest, license and API endpoints.

| Element | Observed action |
| --- | --- |
| Brand/home | Activates the configured root/base-aware home URL |
| Skip link | Targets the real main-content landmark |
| Rail Overview | Activates `#overview`; current section indicator updates |
| Rail Features | Activates `#features` |
| Rail Screenshots | Activates `#screenshots` |
| Rail Download | Activates `#download` |
| Native scrolling | Updates current marker without taking focus or changing the URL hash |
| Menu trigger | Opens named Site navigation dialog |
| Navigation Overview, Features, Screenshots, Download | Each resolves to a real anchor; selection closes the dialog and returns focus |
| Close navigation, Escape and backdrop | Close the menu and restore the opener |
| Website appearance | Opens the single named appearance dialog from the adaptive shell |
| Close appearance, Escape and backdrop | Close the dialog and restore focus |
| Theme System, Light, Dark | Change effective surface/color scheme; System follows OS changes; browser chrome follows resolved surface |
| Jade, Lavender, Clay | Change real website roles, `aria-pressed` and selected status; reload preserves valid preferences |
| Stored Sage/unknown/storage denied | Sage migrates to Jade; unknown values use valid defaults; blocked get/set does not disable controls |
| Preview Music | Shows genuine music-player image, selected label and copy |
| Preview Video | Shows genuine video-player image, selected label and copy; no audio/video playback is simulated |
| Rapid preview selection | Final requested panel owns visibility and focusability after older animations finish |
| Feature Video | Shows its matching real panel |
| Feature Music | Shows its matching real panel |
| Feature Your taste | Shows its matching real panel |
| Feature Library | Shows its matching real panel |
| Feature Privacy | Shows its matching real panel |
| Feature Appearance | Shows its matching real panel |
| Feature arrows, Home, End | Move roving focus and selection; rapid changes retain only the final active/focusable panel |
| Gallery Previous/Next | Scroll the actual strip; disabled state reflects the beginning/end |
| Enlarge Home feed | Opens corresponding full image |
| Enlarge Video player | Opens corresponding full image |
| Enlarge Music player | Opens corresponding full image |
| Enlarge Your taste | Opens corresponding full image |
| Enlarge Library | Opens corresponding full image |
| Enlarge Shorts | Opens corresponding full image |
| Viewer Previous/Next and Left/Right | Change the real screenshot and count, in both directions |
| Viewer Close, Escape and backdrop | Close the native viewer and restore its specific opener |
| Viewer loading/failure/stale callback | Announce loading, offer another screenshot/close on error, and ignore obsolete image callbacks |
| Gallery image failure | Shows readable fallback within reserved media bounds, without overlapping the caption at 320px/200% |
| Hero Download SoNara | Activates the same configured/resolved destination as primary card and SoftwareApplication JSON-LD |
| Hero View source | Activates the app repository |
| Take a closer look | Activates `#features` |
| Six feature Get SoNara links | Activate `#download` |
| On-device recommendations link | Activates the genuine app repository README anchor |
| Primary download card | Uses `getDownloadHref` and the shared primary destination |
| Secondary source card | Retains its own repository destination |
| Read recent commits | Activates repository `/commits/main/` |
| Release notes or Browse releases fallback | Uses real resolved release data or the honest releases-index fallback, never a fabricated APK/version |
| Footer GitHub, Releases, Privacy, License, Documentation | Activate their repository, releases, `#privacy`, license and README destinations |
| No JavaScript | Essential copy, download/source anchors and feature content remain readable; JS-only controls are not presented as dead controls |
| Touch/reduced motion/enlarged rail | Real previews and viewer work without hover; reduced motion removes spatial effects; keyboard focus scrolls enlarged rail controls into view |

No account, search submission, checkout, web player or other nonexistent workflow is advertised as functional.

## Full Antislop Delivery Gate

PASS here means the stated check passed for this implementation and recorded test scope. It does not erase the disclosed minor or claim untested platform coverage.

### Block 1: Hard Gate

- R-02 PASS: English UI copy uses ordinary sentence punctuation, without em dashes or padding; documentation quotes only technical identifiers where useful.
- R-03 PASS: six width contracts have no document overflow; short enlarged dialogs and enlarged rail remain reachable; gallery overflow is intentional within its track.
- R-17 PASS: no invented audience, uptime or performance metrics; screenshot indices, Android requirement and release data have real sources.
- R-18 PASS: no testimonials, invented customers or AI avatars.
- R-23 PASS: the owner approved the direction, navigation and sourced glyphs; genuine screenshots were preserved; no unrequested generated artwork.
- R-24 PASS: four primary destinations and retained privacy/changelog anchors resolve; source/release/license destinations are genuine.
- R-25 PASS: settled axe checks report no contrast violations in all six page/appearance pairs; semantic on-role pairs avoid text on arbitrary decoration. Not a claim of manual certification of every transient pixel or screenshot's upstream UI.
- R-26 PASS: the click-through inventory records actual selection, navigation, scrolling and dialog actions; no toast-only or pretend playback controls.
- R-27 PASS: screenshot loading/error/fallback and missing-release states name the situation and offer another image, close or GitHub destination.
- R-28 PASS: no FAQ is shipped, so no generic filler FAQ is present.
- R-32 PASS: Tab/Enter/Escape, feature arrow/Home/End, viewer arrows, focus outlines and opener restoration are exercised; enlarged rail regression passes.
- R-33 PASS: features and CSS were edited directly in source through normal patches; color generation produced values, not an external source-rewriting script.
- R-34 PASS: Light/Dark and three accents pass the recorded behavior and axe checks; System follows the OS.
- R-35 PASS: pinned production builds and 48 browser contracts ran at both bases; activation inventory is recorded above.
- R-36 PASS: no invented security certification, customer, compliance or performance result; field performance is explicitly not measured.
- R-37 PASS: the owner selected and approved Material You immersive before implementation; DESIGN.md records the Design Read and dials.
- R-38 PASS: source-backed product facts and unchanged screenshots remain; release absence is stated rather than disguised as a downloadable build.
- R-39 PASS: native named controls, visible interaction states, image alternatives, landmarks, English document language, zoom and reduced motion are present and tested in the recorded scope.
- R-40 PASS: screenshots carry dimensions/reserved aspect ratios; hero music image is eager/high priority; no third-party render-blocking head script; no unmeasured performance score is reported.

### Block 2: Purpose-Gate

- R-01 PASS: tonal schemes serve hierarchy and identity; there is no default gradient/glow stack.
- R-04 PASS: sourced Material Symbols denote actual destinations, appearance, closing and selection, not generic magic/AI decoration.
- R-06 PASS: Roboto Flex supports the approved Android character; role-based hierarchy replaces arbitrary competing fonts and tracking.
- R-07 PASS: no decorative grid, blueprint or dot background.
- R-08 PASS: actions use explicit labels rather than arrows on every button.
- R-09 PASS: no redundant pill above the H1 or fabricated status badges; preview capsules are real controls.
- R-10 PASS: opaque tonal surfaces replace page-wide glass effects.
- R-12 PASS: grouping uses surface levels and whitespace, not a shadow on every component.
- R-13 PASS: no simultaneous glow on cards, controls, icons or borders.
- R-14 PASS: six capabilities use a purposeful selector/detail region, not six interchangeable promotional cards.
- R-19 PASS: selection motion explains direction/state; reveal is bounded and reduced-motion aware; no perpetual floating or tilt.
- R-22 PASS: real app screens carry the product story; no unrelated stock illustration.

### Block 3: Liveliness

- Explicit dials PASS: DESIGN.md declares ENERGY 3 / RHYTHM 3 / MOTION 3.
- Consistency PASS: expressive product opening, interactive detail, quiet privacy, browseable gallery and strong download close have different compositions.
- Focal points PASS: wordmark/device, selected feature, privacy heading, screenshots and primary download each establish a local reading priority.
- Structural whitespace PASS: named spacing separates narrative groups and controls rather than filling boxed card mosaics.
- Deliberate accent PASS: one active scheme emphasizes preview, selection and download; ordinary reading uses neutral tonal roles.
- Identity motif PASS: Android typography, real portrait screens and selected-control shape changes repeat a product-specific language.
- Design Read PASS: the approved specification and DESIGN.md recorded the personal listening-space direction before source changes.

### Block 4: Craftsmanship and quality locks

- C-1 PASS: color, type, layout, shape and motion reasons are written above and in DESIGN.md.
- C-2 PASS: native interactive elements perform the recorded actions; no unlabeled dead workflow.
- C-3 PASS: sections answer product inspection, local recommendations, source/download or development questions; no pricing/testimonial filler.
- C-4 PASS: recorded width/theme/error/storage/no-JS/keyboard/touch states remain usable; the disclosed enlarged-preview height change is a polish limitation, not hidden content.
- C-5 PASS: product facts/provenance and observed test results replace invented social or performance evidence.
- R-05 PASS: varying section structures implement the approved rhythm rather than a generic hero/card/pricing template.
- R-11 PASS: shape roles distinguish action capsules, selected controls, containers and dialogs; not every element is a pill.
- R-15 PASS: Download SoNara, View source, Read recent commits and image/menu actions identify their actual destination or effect.
- R-16 PASS: copy names music, video, on-device recommendations and Android behavior instead of revolutionary/seamless/AI-powered claims.
- R-20 PASS: genuine app images, listening language and inspectable source/release behavior anchor the identity beyond a replaceable logo.
- R-21 PASS: System is the initial theme choice; Light/Dark are available and tested, not deferred or forced.
- R-29 PASS: each generated scheme has coherent semantic roles; three choices are alternatives, not simultaneous competing accents.
- R-30 PASS: the rejected reference composition was rebuilt; no copied popular-product components or assets.
- R-31 PASS: one-line reasons cover every major color/layout/type/spacing/container/media/motion decision.

## Active supplemental checklists

### UI

- Palette PASS: generated Jade/Lavender/Clay choices match DESIGN.md, not an arbitrary gradient set.
- Accent placement PASS: product preview, selection and download are key accent moments; reading surfaces stay quieter.
- Decorative emoji PASS: none in UI headings, bullets or buttons.
- Composition PASS: product, feature, privacy, gallery, download and development layouts vary.
- Default AI shapes PASS: no bento mosaic, fake terminal, pricing columns or meaningless edge stripes.
- Nested boxes PASS: borderless tonal grouping and typography replace borders inside borders.
- H1 space PASS: no redundant label capsule above the product name.
- Real behavior PASS: native destinations and actual control effects appear in the activation inventory.
- Motion purpose PASS: bounded directional selection and narrative reveal; no endless loop.
- Effect dose PASS: no page-wide glass/glow/shadow; shape varies by role.
- Colored markers PASS: appearance swatches represent selectable palette seeds, not fake health/status lights.
- Decision focus PASS: this landing page centers app inspection and download, not a dashboard-stat template.
- Navigation shell PASS: shared grouping/current marker and a working compact menu replace the wide rail adaptively; this is not a collapsible dashboard sidebar.
- Numbers PASS: no invented deltas/feed/table rows; release information comes from actual build-time resolution.
- Empty fields PASS: no fake-filled form or table exists.
- UI states PASS: loading/error screenshot text and missing-release help describe what happened and where to go next.
- Responsive/theme/keyboard PASS: six widths, six theme/accent pairs, enlarged dialogs/rail and keyboard contracts pass within stated scope.
- Media/performance PASS: dimensions and early hero loading are explicit, fonts/icons are local, and unmeasured metrics are not claimed.

### Mobile layout

- Distinct compact state PASS: stacked intro and app bar/menu replace the desktop two-pane rail composition.
- Intermediate states PASS: tablet preview layout and small-laptop grids have dedicated breakpoints, exercised at 600/840/1200px.
- Mobile scale PASS: compact padding, type roles and section gaps replace the wide-screen spacing.
- Grid reflow PASS: minmax columns stack for features, privacy, download, development and footer rather than colliding.
- Overflow/clipping PASS: document bounds and short enlarged dialogs pass; the screenshot track intentionally scrolls.
- Touch targets PASS: tested visible controls meet at least 44px bounds; common action controls use 48px minimums and spacing.
- Tap alternatives PASS: previews, tabs, menus and screenshots work by touch; hover is not required.
- Navigation reflow PASS: named Menu opens a native compact navigation sheet.
- Fixed navigation PASS: rail space is reserved, short headers leave the fixed pattern and enlarged rail scrolls internally; tested focus is not covered.
- Breakpoint verification PASS: 320/390/600/840/1200/1600px, short compact dialogs and enlarged desktop navigation were exercised.

### Copywriting

- Real evidence PASS: no invented metrics, testimonials, people or releases; source and asset provenance are explicit.
- Specific vocabulary PASS: Android, music/video, synced lyrics, queue and local recommendation profile identify real product behavior.
- Punctuation PASS: no em dashes in the authored delivery/UI copy.
- Quotation restraint PASS: quotation marks identify actual labels/technical values, not default hype emphasis.
- Capitalization PASS: no all-caps emphasis clauses in user-facing copy.
- Actors PASS: SoNara, FlowNeuro, Android or the user perform the described actions; no abstraction claims magical understanding.
- CTAs PASS: source, downloads, commits, screenshot and appearance actions name their effect.
- Rhythm PASS: no forced marketing triad, negative-parallelism stack or theatrical takeaway; short labels serve controls.
- Suspense PASS: headings introduce their visible subject, not a hidden reveal or hypothetical sales scene.
- Tack-ons PASS: no paragraph-ending praise clauses or mic-drop summaries.
- Reader address PASS: product instructions replace chatbot openers, audience sweeps and straw-man setups.
- Keynote cadence PASS: no escalation tails, repeated speech-like anaphora or neutral exclamations.
- Plain verbs PASS: copy uses play, watch, keep, read, install and inspect, without vague invented quantities.
- Headings PASS: feature, privacy, screenshot, download and development headings introduce the nearby content; no generic takeaway section.
- Temporal padding PASS: no fast-paced-world or digital-landscape opening.
- Sentence case PASS: ordinary lists/controls use natural case, retaining proper product names and technical abbreviations.
- Voice PASS: friendly listening-oriented English follows the approved personal-space direction, not a corporate template.
- Read-aloud review PASS: copy was reviewed for concise natural phrasing; no claim of user research or professional editorial certification.

## Provenance and reference limits

- Installed `hamen/material-3-skill`, locked to `14385f2bf3804d8779f8b4db2604211f1e70b4c1` in `skills-lock.json`; its token, navigation and adaptive guidance informed the implementation.
- `@material/material-color-utilities` 0.4.0, `SchemeTonalSpot`, contrast 0, default 2021 specification; seeds Jade `#006B5E`, Lavender `#6750A4`, Clay `#884433`. Static generated values live in `src/styles/tokens.css`; no runtime color-generation dependency.
- Roboto Flex through Fontsource, self-hosted under SIL Open Font License.
- Eleven official Material Symbols Rounded SVGs from Google's material-design-icons `symbols/web/{name}/materialsymbolsrounded/{name}_24px.svg`, retrieved 2026-12-20. Apache 2.0 license and exact names/URLs are in `public/icons/README.md` and `public/icons/LICENSE`.
- Screenshots originate in SoNara Assets at `fb820d2c978846ac0575085dd91c142282672f6f`, resized/converted before this rebuild. Home, VideoPlayer, MusicPlayer, YourTaste, Library and Shorts remain genuine and retain upstream Flow branding. See README for GPL/source credit.
- Material Web [theming](https://github.com/material-components/material-web/tree/main/docs/theming) and [button documentation](https://github.com/material-components/material-web/blob/main/docs/components/button.md) informed semantic roles and action hierarchy; the library itself is not used as a runtime and is in maintenance mode.
- Official Material website fetch/render access had limitations. Complete interactive inspection or independent official MD3 certification is not claimed. The installed skill and inspectable source/token references supplement, not conceal, that limit.
- The extera reference informed a historical design, not the current approved composition. No reference website artwork or source components were copied.

## Delivery limitations

The deferred enlarged-preview height change remains. No new SoNara app icon, published APK, runtime player, analytics, increased-contrast setting or wallpaper-derived scheme was invented. External release availability can change; the build-time fallback handles absence. Physical-device, non-Chromium, screen-reader and field-performance coverage is not claimed. Remote synchronization and live deployment are different checks; the final handoff records the pushed commit after comparing it with `origin/main`.

## Later redesign (2026-12-20)

This report is historical and describes the immersive MD3 site as it shipped before the approved hi-fi redesign. The later redesign replaced the generated palette schemes, Google Sans Flex, Material Web appearance select, appearance persistence and adaptive theme dialog with one dark stage, self-hosted Sora, a static three-screen hero, a feature tracklist, privacy interlude and honest download close. Material Web and Google Sans Flex are no longer shipped, and there is no theme toggle to persist. Links, genuine screenshot assets and build-time release resolution remain.

Current verification, the full Antislop Delivery Gate and known limitations are in [`hi-fi-redesign-validation.md`](hi-fi-redesign-validation.md). The results above remain unchanged as the record for the earlier design and are not evidence for the current build.
