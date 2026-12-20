# SoNara Astro Landing Page Implementation Plan

> **For agentic workers:** Execute this plan task-by-task. Preserve the Global Constraints and use the verification commands in each task.

**Goal:** Build a premium, single-page Astro website for SoNara in this separate repository.

**Architecture:** Static-first Astro components with centralized typed content, Material 3 Expressive CSS tokens, and small progressive-enhancement scripts. GitHub release data is fetched at build time with a static fallback.

**Tech Stack:** Astro, TypeScript, CSS custom properties, `@astrojs/sitemap`, Node test runner through `tsx`.

**Spec:** `docs/superpowers/specs/2026-12-20-sonara-astro-design.md`

## Global Constraints

- Repository is separate from `fuckyoustan/SoNara`.
- English-first copy.
- Use verified SoNara screenshots and release/distribution links.
- Do not copy assets or branding from the reference repositories.
- No web player, accounts, backend, or runtime telemetry.
- Motion must honor `prefers-reduced-motion`.
- Main content must work without JavaScript.

## Review Focus

- Mobile layout must keep the header, hero CTA, and screenshot showcase usable without horizontal overflow.
- GitHub API failure or rate limiting must preserve the page through configured fallback release content.
- Reduced motion must make all content immediately readable without animation.
- Missing screenshot assets must not create broken image UI or collapse the gallery.
- Updateable release data must have one source of truth.

### Task 1: Astro foundation and data contracts

**Files:** package/config files, `src/data/site.ts`, `src/styles/tokens.css`, `src/styles/global.css`, `tests/site-data.test.ts`.

- Add Astro, TypeScript, sitemap, check, and test scripts.
- Define typed site content and `validateSiteData`.
- Add dark-first M3E tokens, global reset, typography, focus, container, and reduced-motion rules.
- Verify data tests and `npm run build`.

### Task 2: Layout shell and metadata

**Files:** `src/layouts/BaseLayout.astro`, `src/components/site/Header.astro`, `src/components/site/Footer.astro`, `src/pages/index.astro`, `public/favicon.svg`.

- Implement semantic document shell, skip link, navigation, footer, canonical/OG metadata, and SoftwareApplication JSON-LD.
- Verify keyboard navigation and metadata in built HTML.

### Task 3: Hero and product narrative

**Files:** `Hero.astro`, `ValueStrip.astro`, `FeatureShowcase.astro`, `PrivacySection.astro`, `ui/Reveal.astro`, page composition.

- Implement hero, value strip, feature narrative, local privacy explanation, progressive feature selection, and cinematic ambient styling.
- Verify static content remains complete without client scripts.

### Task 4: Screenshots, release, and changelog

**Files:** `ScreenshotGallery.astro`, `DownloadPanel.astro`, `ChangelogPreview.astro`, `src/lib/github.ts`, content data, verified public screenshots.

- Add screenshot gallery with alt text and fallback.
- Add build-time GitHub release fetch with fallback.
- Add download cards and changelog preview using verified URLs.
- Verify fetch success/failure behavior and build.

### Task 5: Responsive cinematic polish

**Files:** global/token styles and showcase components.

- Add responsive breakpoints, reveal observer, feature transitions, hover lift, and reduced-motion handling.
- Verify narrow, desktop, keyboard, contrast, and reduced-motion behavior.

### Task 6: Static delivery documentation

**Files:** `astro.config.mjs`, `public/robots.txt`, optional manifest, `README.md`.

- Configure site URL and sitemap, add robots, centralize update instructions, and complete build/preview verification.
