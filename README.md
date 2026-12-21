# SoNara Website

A static Astro landing page for [SoNara](https://github.com/fuckyoustan/SoNara), built as a dark hi-fi stage inside a centered 1200px column. A transparent top header and a 2px scroll progress hairline frame the page. The hero is a large rounded panel with a native 2D canvas particle wordmark behind the three genuine Music, Home and Video screens (Home centered). What is SoNara, the six-feature tracklist, a full-bleed screenshot shelf with the native viewer, the privacy panel, the closing download panel and a compact footer follow in plain HTML and CSS with progressive enhancement. The site ships one dark theme: there is no appearance panel, theme toggle, Material Web runtime or client framework.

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

The 14 unit tests validate site data, fallback links and the particle budget and scatter math. The 57 Chromium browser tests use the configured URL's base path and cover stylesheet and font delivery; 320/390/600/840/1200/1600px layouts; enlarged text, including 1440x800 and 320x480 viewports at 200% root text plus 320px and 960px header and hero title wrapping at 200%; touch targets; rapid feature selection; all six screenshots; gallery boundaries and full-bleed shelf alignment; dialog loading, errors and keyboard focus; top navigation, scroll progress, mobile navigation and the particle canvas lifecycle including resize recovery, pause offscreen, explicit pause and resume control, reduced-motion still frame and pointer pass-through; no JavaScript; reduced motion; and dark-theme contrast plus axe scans. Use the same `PUBLIC_SITE_URL` for the build and browser tests. The browser suite is built for Chromium only. The full browser suite was run at both the root and the `/SoNaraWebsite/` project subpath. `npm run preview` serves the production output locally. These checks are not certification of every browser or assistive technology.

Node 24.11.1 on this Windows workspace showed a libuv assertion on process shutdown after building. Use the pinned Node release for reproducible builds; the error is not treated as a successful build.

## Content and releases

- `src/data/site.ts`: product copy, features, screenshots, Android requirement, and fallback download links.
- `config.primaryDownloadUrl` is the single primary download destination. Primary cards omit `href`; secondary cards provide their own URL. A resolved release replaces that configuration once during page composition.
- `src/lib/github.ts`: fetches the latest stable **SoNara** release at build time, with a five-second timeout. API failure, rate limits, or no stable release retain the configured links and static development message. No API calls or telemetry run in visitors' browsers.
- `src/styles/tokens.css`: static dark-only stage tokens, Sora typography, shape, spacing, state and motion values. No color-generation library is imported, and there is no theme persistence layer.
- `src/data/navigation.ts`: shared Overview, Features, Screenshots and Download destinations for the top navigation bar and the compact mobile navigation sheet.
- `public/screenshots/`: optimized WebP images from the app repository. Preserve alt text and bytes when adding images.
- `public/logo.png`, `public/favicon-128.png` and `public/favicon.svg`: the owner-supplied S mark used in the header, footer and browser icon, plus `public/og-image.png` for sharing cards.

The app repository had **no published releases** when this website was prepared. The site intentionally links to its releases index and source rather than inventing a working APK or nightly URL. Publishing an app release and rebuilding the website updates the primary links and changelog. To add a nightly download, first verify a published nightly release exists, then add its URL to `downloadOptions`.

## Static hosting

`npm run build` produces `dist/`. The production site is hosted by the owner at [appsonara.vercel.app](https://appsonara.vercel.app/). On Vercel, use the Astro preset, build command `npm run build`, output `dist`, and set `PUBLIC_SITE_URL=https://appsonara.vercel.app/` for Production and Preview. An existing environment variable overrides the repository default: remove or replace any old GitHub Pages URL, then redeploy. Do not use `/SoNaraWebsite/` for a Vercel domain served at `/`, because that makes stylesheet, script, screenshot, and home links return 404 despite a successful build.

For another static host, set `PUBLIC_SITE_URL` to its actual public URL. For GitHub Pages, use `PUBLIC_SITE_URL=https://fuckyoustan.github.io/SoNaraWebsite/` and configure an Actions deployment that builds with Node 22.24.0, uploads `dist` using `actions/upload-pages-artifact`, and deploys with `actions/deploy-pages`. Set Pages to GitHub Actions in repository settings.

Canonical metadata, Open Graph URLs, sitemap, robots output, and local asset URLs follow `PUBLIC_SITE_URL`. Rebuild whenever it changes or a new release should appear. Hosting at a project subpath requires serving `dist` at that path; do not duplicate the directory inside `dist`.

## Asset provenance

Screenshots come from `fuckyoustan/SoNara/Assets` at source commit `fb820d2c978846ac0575085dd91c142282672f6f`: `Home.jpeg`, `VideoPlayer.jpeg`, `MusicPlayer.jpeg`, `YourTaste.jpeg`, `Library.jpeg`, and `Shorts.jpeg`. They are resized to 540px wide and converted to WebP. The sharing card includes the same home screenshot. No assets were copied from the design reference websites, and the files under `public/screenshots/` are byte-identical to the pre-redesign site. The S mark in `public/logo.png` and its favicon derivatives come from an image supplied by the site owner on 2026-12-21.

SoNara's source repository currently contains upstream **Flow** branding in its README and screenshots. These genuine screenshots are retained rather than relabeled or edited to imply a newer SoNara interface. Flow and its contributors are credited in the [app repository](https://github.com/fuckyoustan/SoNara), whose [GPL-3.0 license](https://github.com/fuckyoustan/SoNara/blob/main/License) governs those assets. The website pairs the owner-supplied S mark with the SoNara text wordmark in the header and footer.

Sora is self-hosted via Fontsource under the SIL Open Font License. Official Material Symbols SVGs are local, base-aware assets under Apache 2.0; see [`public/icons/README.md`](public/icons/README.md) and its license. The `css-what` dependency override retains its patched 8.1 release without downgrading Astro.

## Implementation decisions and review

- Static Astro output uses progressive enhancement for the feature tracklist, gallery carousel, viewer, top navigation and scroll progress. No client framework, Material Web component or external font service ships.
- The approved [hi-fi design direction](DESIGN.md) and its 2026-12-21 extension set one dark stage, Sora, one amber accent, three-screen hero, six feature rows, the 1200px editorial rhythm and the canvas particle wordmark. There is no theme toggle to persist or migrate.
- The hero is a single composition rather than an automatic slideshow: Music and Video sit behind the centered Home screen. Screenshot changes happen only through explicit gallery, viewer or feature controls, never playback or timers.
- The layout rhythm adapts the BitChord landing page: centered 1200px column, transparent top header, rounded hero panel, centered section headings, full-bleed screenshot shelf and closing CTA panel. The particle wordmark takes its scatter-on-approach idea from Leonida.now. Only the ideas were adapted; no code, assets, data or copy from either reference were copied, and neither adds a dependency.
- The particle canvas is a small native script in `src/lib/hero-particles.ts`. It draws in 2D with the loaded Sora font, caps particle count between 700 and 3600 and device pixel ratio at 2, pauses when the hero is offscreen or the tab is hidden, and renders a single still frame under reduced motion. A `Pause motion` button below the panel stops and resumes the ambient drift; it stays hidden without JavaScript and when reduced motion is requested. The canvas blocks no pointer or touch input.
- With no published APK and issues disabled, the site links to the releases index, source and commit history. A direct download requires an app release.
- Upstream Flow branding remains in the genuine screenshots. The owner supplied an S mark on 2026-12-21; it now appears in the header, footer and favicons.
- GitHub Pages path assumptions were replaced with the owner's Vercel production URL after deployment exposed broken asset paths. Other hosts need `PUBLIC_SITE_URL` and a rebuild.
- Node 22.24.0 avoids the observed Windows shutdown crash. The patched `css-what` override needs maintenance until the dependency chain updates.

Current verification, the full Antislop Delivery Gate and known limitations are in [`docs/bit-chord-layout-particles-validation.md`](docs/bit-chord-layout-particles-validation.md). The [hi-fi report](docs/hi-fi-redesign-validation.md), [immersive MD3 report](docs/md3-immersive-validation.md), [extera report](docs/extera-m3e-validation.md) and [earlier redesign report](docs/antislop-redesign-validation.md) describe historical designs. A repository push does not prove a live Vercel rollout.
