# SoNara Astro Website Design

## Intent

Create a public, single-page website for SoNara, an open-source Android client for video and music, that helps visitors understand the product, view the real app UI, download a release, and find the repository, privacy information, changelog, and community links.

The visual direction is elegant Material 3 Expressive (M3E): tonal surfaces, expressive shapes, large typography, dynamic color accents, and restrained cinematic motion around the app showcase.

## Goals

- Make the download action visible in the hero and download section.
- Explain video playback, music, local recommendations, library, privacy, and themes.
- Use verified SoNara screenshots and release links.
- Provide responsive, keyboard accessible, performant static HTML.
- Add SEO metadata, Open Graph metadata, canonical URL, sitemap, and SoftwareApplication JSON-LD.
- Respect `prefers-reduced-motion`.

## Non-goals and anti-goals

- No web player, accounts, backend, runtime telemetry, or new community system.
- Do not copy code, assets, layout, or branding from the reference repositories.
- Do not use unverified download counts, ratings, or product claims.
- Do not let animation hide content or the download action.

## Approach

Use a separate Astro repository with a static-first one-page layout. Astro components render the complete content without JavaScript; small client scripts enhance mobile navigation, feature selection, screenshot gallery, and reveal motion. Release data may be fetched at build time from GitHub, with configured fallback content.

## Page structure

Header, hero, value strip, feature showcase, privacy section, screenshot gallery, download center, changelog preview, and community footer.

## Visual system

Dark-first graphite surfaces with violet/indigo primary, cyan tertiary, limited warm accents, M3 role tokens, expressive radii, large display typography, tonal elevation, and reduced-motion fallbacks.

## Decisions

- Repository: separate `SoNaraWebsite` repository.
- Copy: English-first.
- Delivery: Astro static output.
- UI: custom Astro components and CSS tokens; no large UI framework.
- Source of truth: verified data from `fuckyoustan/SoNara`, with no invented external links.
