# SoNara Website

A static Astro landing page for [SoNara](https://github.com/fuckyoustan/SoNara), with expressive Material-inspired surfaces, self-hosted variable fonts, and genuine app screenshots. The centered three-screen opening, music/video preview, feature tabs, website accent studio, screenshot viewer, and system/light/dark selector use progressive enhancement.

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

Browser tests use the configured URL's base path and cover stylesheet delivery, 320/390/768/1440px layouts, enlarged text, touch input, theme/accent persistence and blocked or invalid storage, browser chrome following explicit/system theme changes, both hero previews, all feature tabs and screenshots, gallery scroll boundaries, modal loading/errors and keyboard focus, mobile navigation, missing screenshots, no JavaScript, reduced motion, and light/dark accessibility scans across all three accents with axe. Use the same `PUBLIC_SITE_URL` for the build and browser tests. `npm run preview` serves the production output locally. Chromium checks are not a certification of every browser or assistive technology.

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

`npm run build` produces `dist/`. The production site is hosted by the owner at [appsonara.vercel.app](https://appsonara.vercel.app/). On Vercel, use the Astro preset, build command `npm run build`, output `dist`, and set `PUBLIC_SITE_URL=https://appsonara.vercel.app/` for Production and Preview. An existing environment variable overrides the repository default: remove or replace any old GitHub Pages URL, then redeploy. Do not use `/SoNaraWebsite/` for a Vercel domain served at `/`, because that makes stylesheet, script, screenshot, and home links return 404 despite a successful build.

For another static host, set `PUBLIC_SITE_URL` to its actual public URL. For GitHub Pages, use `PUBLIC_SITE_URL=https://fuckyoustan.github.io/SoNaraWebsite/` and configure an Actions deployment that builds with Node 22.24.0, uploads `dist` using `actions/upload-pages-artifact`, and deploys with `actions/deploy-pages`. Set Pages to GitHub Actions in repository settings.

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
- The initial GitHub Pages URL assumption was replaced with the owner's Vercel production URL after deployment exposed broken asset paths. Other hosts need `PUBLIC_SITE_URL` and a rebuild.
- Node 22.24.0 avoids the observed Windows shutdown crash. Reproducing the build requires the documented compatible runtime.
- The patched `css-what` override avoids a framework downgrade. It needs maintenance until the dependency chain updates.

The initial independent review found a duplicated primary fallback destination. It is derived from configuration, with regression tests for fallback and resolved-release URLs and a browser assertion matching the download card to JSON-LD. The redesign also updates the mobile menu's accessible action label when it opens or closes.

## Antislop redesign

The official `antislop-ai` 4.1.2 skills are installed for this project under `.opencode/skills/`, with their OpenCode pointer in `AGENTS.md`. The installer requires a terminal, so installation used the package's own project-target installer functions. No global preference or dependency was added. The owner selected During for this session; future sessions resolve their mode through the installed core skill.

[`DESIGN.md`](DESIGN.md) records the extera-inspired centered product direction, graphite/paper surfaces, lavender default, and reasons for the layout, type, geometry, and motion. The appearance studio switches the website between Lavender, Sage, and Clay; it never recolors app screenshots or changes the Android app. The preview switches genuine screenshots, not audio/video playback. Mouse-only tilt stops for reduced motion. Theme/accent preferences use optional local storage, and controls continue to work if storage is blocked.

The [exteraWebsite](https://github.com/exteraSquad/exteraWebsite) reference informed the concise centered opening, layered screens, and broad feature inspection. No reference assets or source components were copied. [Material Web's theming](https://github.com/material-components/material-web/tree/main/docs/theming) and [button documentation](https://github.com/material-components/material-web/blob/main/docs/components/button.md) informed semantic CSS color/type/shape roles, action hierarchy, and state layers. Material Web is in maintenance mode and is not a complete M3 Expressive toolkit; this is native Astro/CSS, not a claim of using or fully implementing its component library. No new runtime dependency was introduced.

See the current complete [Delivery Gate and click-through evidence](docs/extera-m3e-validation.md). The [earlier redesign report](docs/antislop-redesign-validation.md) remains a historical record; its three deferred minor items (privacy URL, hero copy duplication, and fixed browser chrome tint) are addressed by the current implementation.
