# SoNara homepage implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the twelve visible sections with all eighteen supplied Family compositions adapted to SoNara.

**Architecture:** `ImportedSections.astro` renders the ordered wrappers and builds base-aware props for the React components. Static sections render at build time; use islands for controls that need state. Reuse `BaseLayout.astro` for metadata, Framer Motion and stable APK resolution.

**Tech Stack:** Astro 7, Vite, React 19, Framer Motion 15, TypeScript, Node >=22.23.4, Playwright.

**Spec:** [Approved design and exact folder order](../specs/2026-12-28-family-sonara-design.md)

## Global Constraints

- Use only ZIP `src/section/` trees. Preserve auxiliary files. No new runtime packages required by the imports.
- English, Sora, ink/crimson/coral, existing logo images and six original screenshots. Keep “Stay for the music. Watch what you love.” once.
- No wallet claims, simulated media, fabricated content, extra routes, deployment or changes to release selection.
- Preserve keyboard access, reduced motion, no-JS access and root/subpath builds.

## Review Focus

1. Clicking Download must leave every Browse releases link unchanged.
2. At 320px and 200% text all controls must remain reachable.
3. No JavaScript must still allow reading FAQs and opening original screenshots.
4. Reduced motion must leave all eighteen sections visible.
5. Subpath hosting must preserve logo and screenshot URLs.

---

### Task 1: Capture import and isolation

**Files:** `tests/sections.test.ts`, `tsconfig.json`, `src/sections/<folder>/**` per spec.

**Interfaces:** Files 01–18 in the temporary `family-20261228/.antislop-pixel/` folder map in order to a default `App` export and `style.css` plus every sibling from the archive.

- [ ] Add `captured styles stay isolated` with `assert.equal(folders.length, 18)` and `assert.ok(css.includes('@scope (.' + folder + '-root)'))` for every stylesheet. Check keyframe prefixes and wrapper isolation.
- [ ] Run `npm test` and confirm missing section folders fail.
- [ ] Copy all section trees and enable `allowJs`. Scope each CSS file including platform and color styles. Move font faces and prefixed keyframes outside scopes, rename uses, replace document selectors and correct reset conflicts.
- [ ] Run `npm test` and confirm isolation passes. Commit the import and tests by path.

### Task 2: Adapt the homepage and interactions

**Files:** `src/components/site/ImportedSections.astro`, `src/sections/<folder>/{App.jsx,style.css}`, `tests/browser/{brand-assets,interactions,m3e,md3,redesign,site}.spec.ts`.

**Interfaces:** Use existing `Props` plus derived `logoSrc`, `wordmarkMarkSrc`, `screenshots: Screenshot[]` and `features: Feature[]` with `withBase`. Each `App(props)` renders its part of one main landmark. Mark only APK links with `data-download-url`.

- [ ] Replace obsolete carousel and tab expectations with assertions for the approved sequence, previews, disclosures and gallery. Check `expect(await page.locator('main > [data-motion-reveal]').count()).toBe(18)`, `await expect(page.locator('#screenshots a[href$=".webp"]')).toHaveCount(6)` without JS, and visible FAQ answers after toggling. Retain branding, focus, metadata and axe checks.
- [ ] Mock release responses and intercept the APK request. Assert `await expect(browse).toHaveAttribute('href', 'https://github.com/fuckyoustan/SoNara/releases')` after Download; cover missing stable assets. Check reduced motion, base paths and `expect(scrollWidth).toBeLessThanOrEqual(clientWidth)` at 200%.
- [ ] Run `npm run build` then `npm run test:browser` against the old page to confirm failures on new behavior.
- [ ] Wire the eighteen wrappers with `data-motion-reveal` in order. Adapt sections 1–4 for navigation and overview, 5–9 for product screens, 10–14 for project links and feature detail, and 15–18 for the gallery, native FAQ disclosures, download and footer. Use the supplied layout rules with existing tokens. Keep working menu dismissal and keyboard gallery controls.
- [ ] Run `npm run check`, `npm test`, `npm run build`, `npm run test:browser`. Confirm all pass and commit only the related source and browser tests.

### Task 3: Compare and verify

**Files:** `src/sections/<folder>/style.css`, `docs/family-sonara-validation.md`.

**Interfaces:** The ordered wrapper elements are the screenshot targets, with captures `01.png` through `18.png` at 1434px as baselines.

- [ ] Capture each section in Chromium, inspect side by side, correct spacing and unintended crops, and document intentional differences. Inspect mobile reflow, zoom and reduced motion. Keep comparison files outside the build.
- [ ] Run production build and browser checks with `PUBLIC_SITE_URL=https://fuckyoustan.github.io/SoNaraWebsite/`, then repeat at root. Verify local asset requests, menu, gallery and FAQ.
- [ ] Run `git diff --check`, `npm run check` and `npm test`. Record actual evidence, limitations and any remaining mismatches; commit validation by path.
