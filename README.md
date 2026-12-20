# SoNara Website

A static Astro landing page for [SoNara](https://github.com/fuckyoustan/SoNara), rebuilt as a dark hi-fi stage. Self-hosted Sora, local Material Symbols, a static three-screen hero with the genuine Music, Home and Video screens (Home centered), six features presented as a tracklist, and a native bounded screenshot carousel with the existing native viewer use plain HTML and CSS with progressive enhancement. The site ships one dark theme: there is no appearance panel, theme toggle, Material Web runtime or client framework.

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

The 12 unit tests validate site data and fallback links. The 44 Chromium browser tests use the configured URL's base path and cover stylesheet and font delivery; 320/390/600/840/1200/1600px layouts; enlarged text, including a 1440x800 rail with 200% root text; touch targets; rapid feature selection; all six screenshots; gallery boundaries; dialog loading, errors and keyboard focus; mobile navigation; no JavaScript; reduced motion; and dark-theme contrast plus axe scans. Use the same `PUBLIC_SITE_URL` for the build and browser tests. The full browser suite was run at both the root and the `/SoNaraWebsite/` project subpath. `npm run preview` serves the production output locally. These checks are not certification of every browser or assistive technology.

Node 24.11.1 on this Windows workspace showed a libuv assertion on process shutdown after building. Use the pinned Node release for reproducible builds; the error is not treated as a successful build.

## Content and releases

- `src/data/site.ts`: product copy, features, screenshots, Android requirement, and fallback download links.
- `config.primaryDownloadUrl` is the single primary download destination. Primary cards omit `href`; secondary cards provide their own URL. A resolved release replaces that configuration once during page composition.
- `src/lib/github.ts`: fetches the latest stable **SoNara** release at build time, with a five-second timeout. API failure, rate limits, or no stable release retain the configured links and static development message. No API calls or telemetry run in visitors' browsers.
- `src/styles/tokens.css`: static dark-only stage tokens, Sora typography, shape, spacing, state and motion values. No color-generation library is imported, and there is no theme persistence layer.
- `src/data/navigation.ts`: shared Overview, Features, Screenshots and Download destinations for the desktop rail and native compact navigation sheet.
- `public/screenshots/`: optimized WebP images from the app repository. Preserve alt text and bytes when adding images.
- `public/og-image.png` and `public/favicon.svg`: website sharing card and typographic browser icon.

The app repository had **no published releases** when this website was prepared. The site intentionally links to its releases index and source rather than inventing a working APK or nightly URL. Publishing an app release and rebuilding the website updates the primary links and changelog. To add a nightly download, first verify a published nightly release exists, then add its URL to `downloadOptions`.

## Static hosting

`npm run build` produces `dist/`. The production site is hosted by the owner at [appsonara.vercel.app](https://appsonara.vercel.app/). On Vercel, use the Astro preset, build command `npm run build`, output `dist`, and set `PUBLIC_SITE_URL=https://appsonara.vercel.app/` for Production and Preview. An existing environment variable overrides the repository default: remove or replace any old GitHub Pages URL, then redeploy. Do not use `/SoNaraWebsite/` for a Vercel domain served at `/`, because that makes stylesheet, script, screenshot, and home links return 404 despite a successful build.

For another static host, set `PUBLIC_SITE_URL` to its actual public URL. For GitHub Pages, use `PUBLIC_SITE_URL=https://fuckyoustan.github.io/SoNaraWebsite/` and configure an Actions deployment that builds with Node 22.24.0, uploads `dist` using `actions/upload-pages-artifact`, and deploys with `actions/deploy-pages`. Set Pages to GitHub Actions in repository settings.

Canonical metadata, Open Graph URLs, sitemap, robots output, and local asset URLs follow `PUBLIC_SITE_URL`. Rebuild whenever it changes or a new release should appear. Hosting at a project subpath requires serving `dist` at that path; do not duplicate the directory inside `dist`.

## Asset provenance

Screenshots come from `fuckyoustan/SoNara/Assets` at source commit `fb820d2c978846ac0575085dd91c142282672f6f`: `Home.jpeg`, `VideoPlayer.jpeg`, `MusicPlayer.jpeg`, `YourTaste.jpeg`, `Library.jpeg`, and `Shorts.jpeg`. They are resized to 540px wide and converted to WebP. The sharing card includes the same home screenshot. No assets were copied from the design reference websites, and the files under `public/screenshots/` are byte-identical to the pre-redesign site.

SoNara's source repository currently contains upstream **Flow** branding in its README and screenshots. These genuine screenshots are retained rather than relabeled or edited to imply a newer SoNara interface. Flow and its contributors are credited in the [app repository](https://github.com/fuckyoustan/SoNara), whose [GPL-3.0 license](https://github.com/fuckyoustan/SoNara/blob/main/License) governs those assets. The website header uses a text wordmark; its favicon is a typographic site identifier.

Sora is self-hosted via Fontsource under the SIL Open Font License. Official Material Symbols SVGs are local, base-aware assets under Apache 2.0; see [`public/icons/README.md`](public/icons/README.md) and its license. The `css-what` dependency override retains its patched 8.1 release without downgrading Astro.

## Implementation decisions and review

- Static Astro output uses progressive enhancement for the feature tracklist, gallery carousel, viewer and mobile navigation. No client framework, Material Web component or external font service ships.
- The approved [hi-fi design direction](DESIGN.md) replaced the earlier immersive MD3 appearance system with one dark stage, Sora, one amber accent, a static three-screen hero and six feature rows. There is no theme toggle to persist or migrate.
- The hero is a single composition rather than an automatic slideshow: Music and Video sit behind the centered Home screen. Screenshot changes happen only through explicit gallery, viewer or feature controls, never playback or timers.
- With no published APK and issues disabled, the site links to the releases index, source and commit history. A direct download requires an app release.
- Upstream Flow branding remains in the genuine screenshots. A final SoNara app icon remains to be supplied; the website wordmark and typographic favicon are site identifiers.
- GitHub Pages path assumptions were replaced with the owner's Vercel production URL after deployment exposed broken asset paths. Other hosts need `PUBLIC_SITE_URL` and a rebuild.
- Node 22.24.0 avoids the observed Windows shutdown crash. The patched `css-what` override needs maintenance until the dependency chain updates.

Current verification, the full Antislop Delivery Gate and known limitations are in [`docs/hi-fi-redesign-validation.md`](docs/hi-fi-redesign-validation.md). The [immersive MD3 report](docs/md3-immersive-validation.md), [extera report](docs/extera-m3e-validation.md) and [earlier redesign report](docs/antislop-redesign-validation.md) describe historical designs. A repository push does not prove a live Vercel rollout.
