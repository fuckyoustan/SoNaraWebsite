# SoNara Website

A static Astro landing page for [SoNara](https://github.com/fuckyoustan/SoNara), with Material 3 Expressive colors, self-hosted variable fonts, real app screenshots, and restrained showcase motion.

## Run locally

Use Node **22.24.0** (see `.node-version`) or a newer compatible LTS release. Astro requires Node >=22.23.4.

```sh
npm ci
npm run dev
```

The default project URL is `/SoNaraWebsite/`, including in development. Open the URL printed by Astro. To use a custom domain, copy `.env.example` to `.env` and set `PUBLIC_SITE_URL` to its absolute URL. Its pathname configures Astro's base path automatically. For example, `https://sonara.your-domain.com/` serves from `/`.

## Verify

```sh
npm test
npm run check
npm run build
npx playwright install chromium
npm run test:browser
```

Browser tests use the default `/SoNaraWebsite/` base path and cover 320/390/768/1440px layouts, feature keyboard controls, mobile navigation, missing screenshots, no JavaScript, reduced motion, and dark/light WCAG checks with axe. Run them without a custom `PUBLIC_SITE_URL`. `npm run preview` serves the production output locally.

Node 24.11.1 on this Windows workspace showed a libuv assertion on process shutdown after building. Use the pinned Node release for reproducible builds; the error is not treated as a successful build.

## Content and releases

- `src/data/site.ts`: product copy, features, screenshots, Android requirements, and fallback download links.
- `config.primaryDownloadUrl` is the single primary download destination. Primary cards omit `href`; secondary cards provide their own URL. A resolved release replaces that configuration once during page composition.
- `src/lib/github.ts`: fetches the latest stable **SoNara** release at build time, with a five-second timeout. API failure, rate limits, or no stable release retain the configured links and static development message. No API calls or telemetry run in visitors' browsers.
- `src/styles/tokens.css`: dark/light Material color roles, spacing, expressive corners, and motion durations.
- `public/screenshots/`: optimized WebP images from the app repository. Preserve alt text when adding images.
- `public/og-image.png` and `public/favicon.svg`: website sharing card and typographic browser icon.

The app repository had **no published releases** when this website was prepared. The site intentionally links to its releases index and source rather than inventing a working APK or nightly URL. Publishing an app release and rebuilding the website updates the primary links and changelog. To add a nightly download, first verify a published nightly release exists, then add its URL to `downloadOptions`.

## Static hosting

`npm run build` produces `dist/`. Upload that directory to any static host. The default URL anticipates a GitHub Pages project site; it does not activate Pages or claim that the website is already deployed. For GitHub Pages, configure an Actions deployment that builds with Node 22.24.0, uploads `dist` using `actions/upload-pages-artifact`, and deploys with `actions/deploy-pages`. Set Pages to GitHub Actions in repository settings. For Cloudflare Pages, Netlify, or Vercel, use build command `npm run build`, output `dist`, and set `PUBLIC_SITE_URL` to the actual public URL.

Canonical metadata, Open Graph URLs, sitemap, robots output, and local asset URLs follow `PUBLIC_SITE_URL`. Rebuild whenever it changes or a new release should appear. Hosting at a project subpath requires serving `dist` at that path; do not duplicate the directory inside `dist`.

## Asset provenance

Screenshots come from `fuckyoustan/SoNara/Assets` at source commit `fb820d2c978846ac0575085dd91c142282672f6f`: `Home.jpeg`, `VideoPlayer.jpeg`, `MusicPlayer.jpeg`, `YourTaste.jpeg`, `Library.jpeg`, and `Shorts.jpeg`. They are resized to 540px wide and converted to WebP. The sharing card includes the same home screenshot. No assets were copied from the design reference websites.

SoNara's source repository currently contains upstream **Flow** branding in its README and screenshots. These genuine screenshots are retained rather than relabeled or edited to imply a newer SoNara interface. Flow and its contributors are credited in the [app repository](https://github.com/fuckyoustan/SoNara), whose [GPL-3.0 license](https://github.com/fuckyoustan/SoNara/blob/main/License) governs those assets. The website header uses a text wordmark; its favicon is a typographic site identifier.

Inter and Space Grotesk are self-hosted via Fontsource and distributed under the SIL Open Font License. The `css-what` dependency is overridden to its patched 8.1 release to address the transitive selector parser advisories without downgrading Astro.

## Implementation decisions and review

- Bash was unavailable, so execution progress was recorded manually. Automated task-script bookkeeping was unavailable.
- Tasks 3–6 share layout, data, and browser checks and were committed together. This makes their history less granular.
- With no published APK and issues disabled, the site uses the releases index, source, and commit history. A direct APK requires an app release.
- The upstream Flow logo was replaced by a website text wordmark and typographic favicon. A final SoNara app icon remains to be supplied; genuine screenshot branding is preserved.
- GitHub Pages is the default URL assumption. Other hosts need `PUBLIC_SITE_URL` and a rebuild; hosting has not been activated.
- Node 22.24.0 avoids the observed Windows shutdown crash. Reproducing the build requires the documented compatible runtime.
- The patched `css-what` override avoids a framework downgrade. It needs maintenance until the dependency chain updates.

The independent final review found a duplicated primary fallback destination. It is now derived from configuration, with regression tests for fallback and resolved-release URLs and a browser assertion matching the download card to JSON-LD. Final validation: 10 unit tests, 11 Chromium tests, zero Astro diagnostics, and a successful Node 22.24.0 build.

Deferred minor: the native mobile menu retains the accessible label “Open navigation menu” when expanded. Its native expanded state, keyboard behavior, and closing behavior work; a state-neutral action label would be clearer.
