# SoNara 21st.dev Sections Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Integrate all twelve supplied section sources into SoNara's landing page in order, with SoNara copy and visual tokens, scoped CSS, and Framer Motion entrances.

**Architecture:** Keep Astro as the static page shell and add Astro's React integration for the supplied JSX. Copy each archive's `src/section/` into a numbered `src/sections/section-NN/` directory, preserving its source and data files; mount each app in a uniquely scoped root from the existing page. Use existing SoNara content/assets and the installed Framer Motion DOM layer for site-wide entrance and interaction motion.

**Tech Stack:** Astro 7, React/React DOM with `@astrojs/react`, TypeScript/JSX, existing Framer Motion 15 DOM API, scoped CSS, existing SoNara assets and copy.

**Spec:** `docs/superpowers/specs/2026-12-21-sonara-21st-sections-design.md`

## Global Constraints

- Render the twelve supplied section sources in their supplied order on the existing Astro landing page.
- Keep all copied section source files under `src/sections/section-01/` through `src/sections/section-12/`; do not copy Vite scaffolding or archive metadata.
- Use `@scope (.<section-name>-root)` for section CSS, with `@font-face` and keyframes as the only unscoped rule types.
- Rewrite global `html`, `body`, and `:root` selectors to `:scope`; prefix keyframe identifiers and all references.
- Restore reset-erased browser behavior only within the affected section root.
- Use only factual SoNara copy from `DESIGN.md`, `src/data/site.ts`, and existing site components. Keep “Stay for the music. Watch what you love.” verbatim.
- Remove Fathom-only claims, CTAs, customer marks, ratings, and compliance copy. Do not create substitute claims or assets.
- Reuse existing SoNara screenshots/assets where relevant; do not invent missing source or assets.
- Resolve Vite `?raw` references in an Astro-compatible way and compile supplied JS/JSX/TS/TSX.
- Use Framer Motion for all new entrances and retained DOM motion; reduced motion skips movement and delays. Canvas drawing may remain custom, with Framer Motion owning its frame clock.
- Keep section HTML visible without JavaScript, preserve keyboard and focus behavior, and retain real SoNara download, privacy, release, and repository paths.
- Do not add or run tests under the current harness instruction; verify using `npm run check`, production builds, source inspection, and the requested visual comparison.
- The user's request to push directly to `main` is authorization to work and publish on `main`; do not create a branch or worktree.

## Review Focus

1. **All twelve sources are included:** verify every archive's `src/section/` files are present in its numbered destination, including section 01's `menus.json` and any imported data/assets.
2. **JSX island hydration and static output:** verify each section server-renders useful content, client behavior hydrates, and the Astro build can resolve React, CSS, TypeScript, and raw imports.
3. **CSS leakage:** compare computed selectors and search output to ensure section styles cannot affect other sections and global rules are rooted within the correct wrapper.
4. **SoNara factual copy/assets:** scan rendered content and URLs for Fathom-only terms, claims, logos, and unsupported assets; confirm primary routes use SoNara data.
5. **Reduced motion and long-page usability:** verify entrances are immediate under reduced motion, no section starts hidden, keyboard controls still work, and the twelve sections remain responsive at phone/tablet/desktop widths.

---

### Task 1: Astro React setup and source-preserving section registry

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `astro.config.mjs`
- Create: `src/sections/section-01/` through `src/sections/section-12/` from each archive's `src/section/`
- Create: `src/components/site/ImportedSections.astro`
- Modify: `src/pages/index.astro`

**Interfaces:**
- `ImportedSections.astro` imports each section's default React component from `src/sections/section-NN/App.jsx` and renders the twelve in order inside `.section-NN-root` wrappers.
- Section hydration uses Astro's React client directives only where needed; static markup remains present for no-JavaScript readers.
- `astro.config.mjs` registers `@astrojs/react` alongside the existing sitemap integration.

- [x] **Step 1: Inventory each archive's actual imports and source files**

Record every import by section, local file reference, `?raw` import, image/video/font URL, and motion dependency. Preserve the exact contents of each `src/section/` folder in its numbered destination, including `menus.json`. Exclude root-level Vite files and `node_modules`.

- [x] **Step 2: Install only runtime packages required by retained imports**

Add `@astrojs/react`, `react`, and `react-dom`. Include additional section dependencies only after the import inventory confirms they remain necessary. Migrate user-visible GSAP/Lenis motion to Framer Motion when they are only animation/scroll drivers; do not install unused Vite scaffolding dependencies.

- [x] **Step 3: Register React integration and normalize module imports**

Enable React in `astro.config.mjs`. Resolve every `?raw` import and TypeScript/JSX extension through Astro/Vite's supported import behavior. Make CSS imports relative to their section folder; keep local source/data imports inside the same copied folder.

- [x] **Step 4: Add the ordered section wrapper and replace page composition**

Add a numbered wrapper for each section with a unique root class (`.section-01-root` … `.section-12-root`) and mount source components in supplied order. Update `src/pages/index.astro` to render the wrapper component. Preserve the shared layout's metadata, progress indicator, skip link, and document shell.

- [x] **Step 5: Run Astro type checking and build the twelve-section shell**

Run `npm run check` and `npm run build` using Node 22.24.0. Both must exit successfully. Inspect built HTML to confirm all twelve wrapper roots render in order.

### Task 2: Scope source CSS and restore section-local browser defaults

**Files:**
- Modify: `src/sections/section-01/style.css` through `src/sections/section-12/style.css`
- Modify: individual section components only where a root class or source-compatible selector requires it

**Interfaces:**
- Every section CSS file is scoped to the wrapper generated by `ImportedSections.astro`.
- Global `html`, `body`, and `:root` source rules become `:scope` rules inside their wrapper.
- Keyframes use a section-specific prefix such as `section-03-fade-in`; every animation reference uses the prefixed name.

- [x] **Step 1: Scope one section stylesheet at a time**

Wrap ordinary selectors in `@scope (.section-NN-root)`. Keep font-face declarations outside scope; prefix keyframes and update all references. Rewrite selectors targeting `html`, `body`, and `:root` to the section root. Do not alter declarations that do not need scoping.

- [x] **Step 2: Restore erased defaults locally where source behavior needs them**

For each component, compare source markup semantics against global CSS reset rules. Add only the needed list markers, margins, heading defaults, control appearance, or other browser behaviors inside that section root.

- [x] **Step 3: Scan for selector escape and keyframe collisions**

Search every copied CSS file for selectors that can reach outside its root and for unprefixed keyframe references. Expected result: no section-authored selector can style another section or the document shell.

### Task 3: Adapt the first section group to SoNara

**Files:**
- Modify: `src/sections/section-01/App.jsx` and its data/CSS
- Modify: `src/sections/section-02/App.jsx` and its data/CSS
- Modify: `src/sections/section-03/App.jsx` and its data/CSS
- Modify: `src/sections/section-04/App.jsx` and its data/CSS
- Modify: `src/data/site.ts` only if a missing reusable SoNara destination/value is needed

**Interfaces:**
- Section components keep their default-export React component API.
- Destinations and text use the existing `SiteConfig`, navigation, feature, and screenshot data where available; no Fathom URLs or claims remain.

- [x] **Step 1: Adapt section 01 navigation/announcement content**

Use SoNara navigation labels and destinations, preserve mobile/keyboard menu behavior, and remove Fathom sign-up, demo, login, announcement, and company branding. Use the existing SoNara logo and header actions.

- [x] **Step 2: Adapt section 02 as the SoNara hero**

Use the fixed SoNara tagline, current factual product description, existing primary download and source URLs, and existing hero screenshots. Remove the astronaut, Fathom ratings, company logos, and compliance statements unless an existing truthful SoNara asset/data source directly supports an element.

- [x] **Step 3: Adapt sections 03 and 04 to video, music, and privacy facts**

Map their supplied compositions to existing SoNara product capabilities and on-device privacy behavior. Use current feature copy and existing app screenshots. Preserve working source interactions that communicate those facts.

- [x] **Step 4: Verify copy and build the first group**

Search sections 01–04 for `Fathom`, meeting-product claims, Fathom destinations, and unsupported ratings/compliance language; remove every user-facing occurrence. Run `npm run check` and a Node 22.24.0 build; both must exit successfully.

### Task 4: Adapt the middle section group to SoNara

**Files:**
- Modify: `src/sections/section-05/App.jsx` and its data/CSS
- Modify: `src/sections/section-06/App.jsx` and its data/CSS
- Modify: `src/sections/section-07/App.jsx` and its data/CSS
- Modify: `src/sections/section-08/App.jsx` and its data/CSS
- Modify: `src/sections/section-09/App.jsx` and its data/CSS

**Interfaces:**
- Existing shared React component/data contracts from Task 1 remain unchanged.
- All links use real SoNara routes or repository targets; non-applicable Fathom plans/team/workflow claims are rewritten to supported SoNara product or release information.

- [x] **Step 1: Adapt sections 05 and 06 to real release options and SoNara features**

Do not introduce paid plans, prices, or availability claims. Use the existing release resolver, download options, and feature data. Keep tabs or selectors only where they select real SoNara content.

- [x] **Step 2: Adapt section 07's team story and motion dependencies**

Map the supplied composition to on-device privacy and everyday Android use. Remove team/customer claims. Replace GSAP, ScrollTrigger, and Lenis motion with Framer Motion when needed to preserve the composition's entrance or scroll behavior.

- [x] **Step 3: Adapt sections 08 and 09 to SoNara's product story and real screens**

Use sourced copy and repository screenshots. Remove hard-coded Fathom meeting stories, names, results, ratings, and remote customer assets. Do not invent a replacement testimonial or user count.

- [x] **Step 4: Verify copy and build the middle group**

Search sections 05–09 for Fathom-only claims, customer marks, meeting copy, and obsolete external destinations. Run `npm run check` and a Node 22.24.0 build; both must exit successfully.

### Task 5: Adapt closing sections and complete Framer Motion ownership

**Files:**
- Modify: `src/sections/section-10/App.jsx` and its data/CSS
- Modify: `src/sections/section-11/App.jsx` and its data/CSS
- Modify: `src/sections/section-12/App.jsx` and its data/CSS
- Modify: `src/lib/motion.ts`
- Modify: `src/lib/hero-particles.ts` if new section canvas clocks need shared ownership
- Modify: `src/styles/global.css`

**Interfaces:**
- Each source section root uses the existing Framer Motion DOM initializer via `data-motion-reveal` and semantic stagger attributes.
- `initMotion(root: ParentNode = document): () => void` remains the shared entrance/hover initializer.

- [x] **Step 1: Adapt section 10 and 11 closing calls to action**

Use the real SoNara release, repository, and download links. Remove Fathom signup/pricing/contact destinations, unsupported conversion claims, and irrelevant proof. Keep calls to action consistent with the existing honest download state.

- [x] **Step 2: Adapt section 12 footer and legal navigation**

Use SoNara repository, releases, privacy, license, and documentation destinations from existing site data. Remove Fathom links and labels. Preserve keyboard access and external-link semantics.

- [x] **Step 3: Apply Framer Motion entrance and stagger behavior to the imported page**

Mark each top-level section for a one-shot reveal and only mark semantic sibling groups for stagger. Ensure the initializer runs after Astro's server-rendered React markup is present. Keep static HTML visible and skip all movement/delay for reduced motion. Replace retained CSS/GSAP/Lenis DOM transitions with Framer Motion; Canvas 2D drawing may remain custom and should use Framer Motion for its animation clock.

- [x] **Step 4: Remove duplicate or superseded page structure**

Check the final page for duplicate header, hero, features, screenshot, download, changelog, or footer content. Keep one coherent twelve-section narrative and retain essential privacy, release, source, and accessibility paths within the adapted sections.

### Task 6: Visual comparison, responsive/accessibility review, and push

**Files:**
- Modify: `DESIGN.md`
- Modify: `docs/superpowers/specs/2026-12-21-sonara-21st-sections-design.md`
- Modify: implementation files as required by comparison/review

- [x] **Step 1: Check reference availability and review rendered sections**

Check for the supplied captures/previews first. They were not included in the ZIPs or present in the workspace, so an exact comparison is unavailable. Review the rendered sections at desktop and mobile sizes and correct observed layout issues without restoring Fathom branding; do not claim a pixel comparison.

- [x] **Step 2: Review mobile/tablet/desktop, keyboard, and reduced motion**

Manual browser review covered 320px, 390px, 768px, and 1440px; verified no document overflow, menu Escape/focus return, feature and release tabs, section03/10 carousel controls and keyboard navigation, reduced-motion visibility, no-JavaScript content, image loading, and console errors. There is no remaining dialog in the adapted page.

- [x] **Step 3: Run final static and production checks**

Run `npm run check` and `npm exec --yes --package=node@22.24.0 -- npm run build`; both must exit successfully. Inspect the output for the twelve ordered roots, verify no Fathom-only public copy/assets/URLs remain, and search for CSS/GSAP/Lenis animation paths not owned by Framer Motion.

- [x] **Step 4: Update design notes, commit, and push directly to `main`**

Update `DESIGN.md` and the spec to describe the integrated page, Astro/React rendering, scoping, copy/asset substitutions, and motion direction. Review the staged diff, commit with a concise feature message, then push `main` and verify the remote ref matches the new commit.

## Plan self-review

- **Spec coverage:** source preservation/order, React integration, `?raw`, CSS scoping/default restoration, truthful SoNara copy, asset constraints, Framer Motion entrances, reduced motion, static visibility, visual comparison, and direct-main push are assigned to Tasks 1–6.
- **Step scan:** source inventory, runtime registration, each copy group, CSS scoping, final motion behavior, and validation have concrete expected outcomes; no test suite is included because the current harness explicitly forbids running tests unless requested.
- **Type consistency:** Astro imports `App.jsx` default exports through `ImportedSections.astro`; wrapper class naming is the stable `section-NN-root` convention; shared motion retains its existing initializer API.
- **Review focus:** Task 1 checks source and build completeness; Task 2 checks CSS containment; Tasks 3–5 check factual content and interaction behavior; Task 6 checks responsive, keyboard, motion, and final page output.
- **Proportion:** six tasks reflect the independent integration, CSS isolation, three content groups, motion pass, and final visual review needed to carry twelve separate source sections into one existing product page.
