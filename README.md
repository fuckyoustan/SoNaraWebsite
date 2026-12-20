# SoNara Website

A static Astro landing page for [SoNara](https://github.com/fuckyoustan/SoNara), rebuilt around an immersive Material You direction. Tonal surfaces, self-hosted Google Sans Flex, local Material Symbols, adaptive navigation, a three-screen hero with the genuine Music, Home and Video screens (Home centered), and six feature selectors use native HTML/CSS with progressive enhancement. The screenshot gallery is a native bounded carousel; Material Web is used selectively for the appearance select.

## Run locally

Use Node **22.24.0** (see `.node-version`) or a newer compatible LTS release. Astro requires Node >=22.23.4.

```sh
npm ci
npm run dev
```

The production URL defaults to `https://appsonara.vercel.app/`, serving from `/`, including in development. Open the URL printed by Astro. To use another domain or a project subpath, copy `.env.example` to `.env` and set `PUBLIC_SITE_URL` to its absolute URL. Its pathname configures Astro's base path automatically. For example, `https://fuckyoustan.github.io/SoNaraWebsite/` serves from `/SoNaraWebsite/`.

## Verify

```sh
npm test
npm run check
npm run build
npx playwright install chromium
npm run test:browser
```

The 48 Chromium browser tests use the configured URL's base path and cover stylesheet delivery; 320/390/600/840/1200/1600px layouts; enlarged text, including a 1440x800 rail with 200% root text; touch; appearance persistence, migration and blocked storage; browser chrome; rapid preview/feature selection; all screenshots; gallery boundaries; dialog loading/errors and keyboard focus; mobile navigation; no JavaScript; reduced motion; and axe scans across all six theme/accent pairs. Use the same `PUBLIC_SITE_URL` for the build and browser tests. `npm run preview` serves the production output locally. These checks are not certification of every browser or assistive technology.

Node 24.11.1 on this Windows workspace showed a libuv assertion on process shutdown after building. Use the pinned Node release for reproducible builds; the error is not treated as a successful build.

## Content and releases

- `src/data/site.ts`: product copy, features, screenshots, Android requirements, and fallback download links.
- `config.primaryDownloadUrl` is the single primary download destination. Primary cards omit `href`; secondary cards provide their own URL. A resolved release replaces that configuration once during page composition.
- `src/lib/github.ts`: fetches the latest stable **SoNara** release at build time, with a five-second timeout. API failure, rate limits, or no stable release retain the configured links and static development message. No API calls or telemetry run in visitors' browsers.
- `src/styles/tokens.css`: generated light/dark MD3 color roles, 15 typography roles, spacing, shape, state and motion tokens.
- `src/data/navigation.ts`: shared Overview, Features, Screenshots and Download destinations for the rail and native navigation sheet.
- `public/screenshots/`: optimized WebP images from the app repository. Preserve alt text when adding images.
- `public/og-image.png` and `public/favicon.svg`: website sharing card and typographic browser icon.

The app repository had **no published releases** when this website was prepared. The site intentionally links to its releases index and source rather than inventing a working APK or nightly URL. Publishing an app release and rebuilding the website updates the primary links and changelog. To add a nightly download, first verify a published nightly release exists, then add its URL to `downloadOptions`.

## Static hosting

`npm run build` produces `dist/`. The production site is hosted by the owner at [appsonara.vercel.app](https://appsonara.vercel.app/). On Vercel, use the Astro preset, build command `npm run build`, output `dist`, and set `PUBLIC_SITE_URL=https://appsonara.vercel.app/` for Production and Preview. An existing environment variable overrides the repository default: remove or replace any old GitHub Pages URL, then redeploy. Do not use `/SoNaraWebsite/` for a Vercel domain served at `/`, because that makes stylesheet, script, screenshot, and home links return 404 despite a successful build.

For another static host, set `PUBLIC_SITE_URL` to its actual public URL. For GitHub Pages, use `PUBLIC_SITE_URL=https://fuckyoustan.github.io/SoNaraWebsite/` and configure an Actions deployment that builds with Node 22.24.0, uploads `dist` using `actions/upload-pages-artifact`, and deploys with `actions/deploy-pages`. Set Pages to GitHub Actions in repository settings.

Canonical metadata, Open Graph URLs, sitemap, robots output, and local asset URLs follow `PUBLIC_SITE_URL`. Rebuild whenever it changes or a new release should appear. Hosting at a project subpath requires serving `dist` at that path; do not duplicate the directory inside `dist`.

## Asset provenance

Screenshots come from `fuckyoustan/SoNara/Assets` at source commit `fb820d2c978846ac0575085dd91c142282672f6f`: `Home.jpeg`, `VideoPlayer.jpeg`, `MusicPlayer.jpeg`, `YourTaste.jpeg`, `Library.jpeg`, and `Shorts.jpeg`. They are resized to 540px wide and converted to WebP. The sharing card includes the same home screenshot. No assets were copied from the design reference websites.

SoNara's source repository currently contains upstream **Flow** branding in its README and screenshots. These genuine screenshots are retained rather than relabeled or edited to imply a newer SoNara interface. Flow and its contributors are credited in the [app repository](https://github.com/fuckyoustan/SoNara), whose [GPL-3.0 license](https://github.com/fuckyoustan/SoNara/blob/main/License) governs those assets. The website header uses a text wordmark; its favicon is a typographic site identifier.

Google Sans Flex is self-hosted via Fontsource under the SIL Open Font License. Material Web 2.5.0 is imported selectively, so only the appearance select components ship at runtime. Official Material Symbols SVGs are local, base-aware assets under Apache 2.0; see [`public/icons/README.md`](public/icons/README.md) and its license. Development-only Material Color Utilities generate the static Jade, Lavender and Clay Tonal Spot schemes; visitors do not run a color-generation library. The `css-what` dependency override retains its patched 8.1 release without downgrading Astro.

## Implementation decisions and review

- Bash was unavailable, so execution progress was recorded manually. Automated task-script bookkeeping was unavailable.
- The approved four-stage MD3 plan has separate foundation, product-exploration and supporting-surface commits, followed by a regression-tested review fix and delivery documentation.
- With no published APK and issues disabled, the site uses the releases index, source, and commit history. A direct APK requires an app release.
- The upstream Flow logo was replaced by a website text wordmark and typographic favicon. A final SoNara app icon remains to be supplied; genuine screenshot branding is preserved.
- The initial GitHub Pages URL assumption was replaced with the owner's Vercel production URL after deployment exposed broken asset paths. Other hosts need `PUBLIC_SITE_URL` and a rebuild.
- Node 22.24.0 avoids the observed Windows shutdown crash. Reproducing the build requires the documented compatible runtime.
- The patched `css-what` override avoids a framework downgrade. It needs maintenance until the dependency chain updates.

The primary download destination is derived from configuration, with regression tests for fallback/resolved-release URLs and agreement between hero, download card and JSON-LD. The final independent MD3 review found that enlarged desktop rail actions could be unreachable; internal scrolling fixes this, with a regression that failed first and then passed. One minor remains: preview copy can change the stage height by 40px at 320/390px with 200% root text. Content remains usable; default-size preview stability is covered.

## Antislop redesign

The official `antislop-ai` 4.1.2 skills are installed for this project under `.opencode/skills/`, with their OpenCode pointer in `AGENTS.md`. The installer requires a terminal, so installation used the package's own project-target installer functions. No global preference or dependency was added. The owner selected During for this session; future sessions resolve their mode through the installed core skill.

[`DESIGN.md`](DESIGN.md) records the approved immersive MD3 direction and reasons for color, layout, type, geometry and bounded motion. The compact appearance dialog offers Jade (default), Lavender and Clay plus System/Light/Dark. Stored Sage migrates to Jade; valid preferences survive reload and controls still work with blocked storage. Appearance never recolors genuine screenshots or changes the Android app. The hero is a static three-screen composition; the gallery Previous/Next and viewer change the shown screenshot, never playback. There is no tilt or perpetual animation.

The installed `hamen/material-3-skill` is pinned in `skills-lock.json` and supplies the MD3 platform/token/adaptive guidance. This is native Astro/CSS with Material Web used only for the appearance select, not a full Material Web component-library implementation. Material Web is in maintenance mode. Official Material page access had rendering/fetch limitations, documented in the validation report. The earlier extera-inspired composition is historical, not the current target; no reference assets or source components were copied.

See the current [MD3 validation, full Delivery Gate and click-through evidence](docs/md3-immersive-validation.md). The [extera report](docs/extera-m3e-validation.md) and [earlier redesign report](docs/antislop-redesign-validation.md) describe historical designs. A repository push does not prove a live Vercel rollout.
