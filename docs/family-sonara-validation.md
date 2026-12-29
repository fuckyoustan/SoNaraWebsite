# SoNara homepage validation, 28 December 2026

The [design](superpowers/specs/2026-12-28-family-sonara-design.md) maps the eighteen 21st.dev Family captures to the [implementation plan](superpowers/plans/2026-12-28-family-sonara.md). The `src/section/` trees came from the supplied archives. Only the adapted React components and their styles are imported into the homepage. Screenshots, logos and Sora come from the existing SoNara project.

## Visual review

Compared all eighteen wrappers in Chromium at 1434 CSS pixels against the 1434px reference PNGs, with a 390px mobile capture beside each pair. Captures used device scale 1 and reduced motion. The comparison covered structure, cropping, alignment and spacing. Brand and content changes make an exact pixel score inappropriate.

| Sections | Comparison and adjustments |
| --- | --- |
| 1–4 | Kept the centered hero, asymmetric overview, three previews and six summaries. Rotated app screens replace illustrations. Adjusted their width to stay inside the hero, set a 250px overview row minimum and restored the two-line preview heading. |
| 5–9 | Kept the alternating player and copy columns, left-hand privacy artwork and three-column return to previews. Lists are shorter. The privacy panel uses a square owner logo. |
| 10–14 | GitHub links replace the two posts. Kept a left heading and four right-aligned details with cropped app screens. Increased the gap above the first detail. |
| 15–18 | Six full screenshots replace testimonial rows. The gallery is taller and supports touch, keyboard and original-image links. Native disclosures, Android download links and project navigation replace the Family actions. The footer switches columns based on available space and font size. |

Application recordings supplied by the owner are cropped to the player area (Android status bar and the stop-recording dialog removed) and loop silently in the music and video previews. They play only while on screen and hold their poster frame under reduced motion. Other previews use intentional crops, and the gallery links to the complete images. Framer Motion handles entrances. Browser zoom checks at 90% and 110% were clean. Checked 320, 390, 600, 800, 960, 1280 and 1434px at normal and 200% text. The only deliberate horizontal scroll region is the gallery.

## Test evidence

| Check | Before | After |
| --- | --- | --- |
| `npm test` | 14 baseline tests passed. The new isolation test found 0 of 18 folders. | 15 passed, including wrapper scopes and keyframe prefixes. |
| `npm run test:browser` | 21 of 44 passed against the former homepage. | 44 passed after adaptation. The added width check reproduced overflow at 960 and 1280px. All three focused sizes then passed. |
| `npm run build` followed by `npm run test:browser` | Set `PUBLIC_SITE_URL=https://fuckyoustan.github.io/SoNaraWebsite/`, then repeat with the variable unset. | One page and 50/50 Chromium checks passed for each build after the video previews. The final local build uses `/`. |
| Video previews (`interactions.spec.ts`, `m3e.spec.ts`, `redesign.spec.ts`) | Hero screens were still images; the first video pass overflowed every width by up to 92px because video lacked the images' max-width constraint. | Music and video previews carry the screenshot accessible labels, play in view, pause offscreen, stay still under reduced motion, and fit every checked width. Both MP4 files load with `video/mp4`. |
| Review regressions in `site.spec.ts` and `interactions.spec.ts` | Four failures: the Framer Motion call threw at 320px and 1280px, Tab returned to the hero after a menu selection, and Enter opened `home.webp` after ArrowRight. | Four passed with a numeric scroll tween, focusable section targets and keyboard focus following the selected screenshot. The tests verify the URL, destination, focus and original file. |

Tests cover accessible names, keyboard navigation, focus, axe, no JavaScript, reduced motion, image requests, metadata and FAQ expansion. Intercepted GitHub responses cover universal, ARM64 and missing stable APK assets, including unchanged Browse releases links. No APK was installed. No live deployment or physical device was tested.

The older gallery keyboard test waits for Astro hydration, which may finish before the React effect registers its listeners. The new tests wait until Previous is disabled. The earlier test can still send a key too early.

`npm run check` reported no errors, warnings or hints across 112 files. On Windows with Node 24.11.1, one root build printed `Complete!` and exited with a libuv `UV_HANDLE_CLOSING` assertion. A separate root build exited successfully and all 49 tests ran against that output. The cause of the intermittent process exit is unconfirmed.

Node's experimental coverage on the unit suite reported 55.71% lines across the modules it loaded, including the legacy particle helper. A separate temporary React server-render check exercised all 18 compositions, including missing release metadata, with 96.72% line coverage across the loaded JSX (`node --import tsx --experimental-test-coverage --test-coverage-include='src/**/*.jsx' --test` with the temporary fixture). Neither figure includes Playwright interaction coverage. The project has no combined coverage or separate lint script.

Running the unit tests and server-render fixture together measured 64.94% of loaded source lines. A separate temporary Chromium fixture ran the two changed navigation helpers on the built page with the original scripts blocked. V8 ranges covered the first non-space character on 55/55 generated lines of `scroll-motion` and 160/178 of `carousel` during anchor, motion preference, resize, keyboard, button and drag checks. These estimates apply to those helpers only. Whole-project coverage of 80% remains unverified.
