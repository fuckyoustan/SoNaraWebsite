# SoNara homepage using the 18 Family captures

## Intent

Help Android visitors understand how SoNara handles music, video and privacy, see the actual app and find a stable APK or the project source. Replace the current twelve visible sections at `/` with the eighteen supplied compositions in order. Preserve the existing site metadata, skip link, scroll progress and base path handling. Keep the previous source folders out of the page bundle.

## Approaches

The owner chose to adapt the Family captures to SoNara. This keeps their layout, spacing and responsive patterns while intentionally changing type, color, media, content and entrance motion. A separate `/family/` route would preserve the original captures but leave the old homepage intact. Shipping both would duplicate maintenance and publish unrelated wallet content. Neither is in scope.

## Page sequence

Each folder below maps to `src/sections/<folder>/App.jsx` and `style.css`. Wrap each component in a div whose class is the folder name plus `-root`, from `.navigation-and-wallet-hero-root` through `.footer-root`. This is the proposed content mapping, in capture order:

| # | Folder | SoNara content and behavior |
|---|---|---|
| 1 | navigation-and-wallet-hero | Joined S + oNara wordmark, navigation, mobile menu, centered “Stay for the music. Watch what you love.”, Android description, Download SoNara and Browse releases, with real app screens flanking the text. |
| 2 | explore-ethereum | Asymmetric overview grid with one large preview and four smaller panels introducing the app. |
| 3 | send-receive-and-swap | Three phone previews for video, music and Shorts. |
| 4 | wallet-capabilities | Two columns of six feature summaries from the current site. |
| 5 | nft-experience | Music player on the left, queue and lyrics on the right. |
| 6 | watch-wallets | Video playback, chapters and gestures, with player on the right. |
| 7 | understand-wallet-activity | Your taste screen on the left, local recommendations on the right. |
| 8 | wallet-security | Owner logo alongside privacy, account and local data information. |
| 9 | onboarding-and-wallet | Home, library and taste screens in three columns. |
| 10 | latest-from-family | Two links: GitHub releases and source. Use real release data when available, with a usable fallback and no invented posts. |
| 11 | details-and-real-time | Details heading on the left, picture-in-picture on the right. |
| 12 | protect-your-assets | SponsorBlock and DeArrow. |
| 13 | organise-your-wallet | Saved videos, playlists and history. |
| 14 | see-everything-clearly | Themes and OLED black. |
| 15 | friends-of-family | Replace testimonial rows with a touch-scrollable gallery of all six original screenshots, keyboard controls and direct links to the images. |
| 16 | frequently-asked-questions | Three expandable answers about Android compatibility, accounts and downloads. |
| 17 | explore-family-download-call | Closing download action with the Android requirement and a link to browse releases. |
| 18 | footer | Joined wordmark, repository, releases, privacy, documentation and license links. |

Sections 11–14 continue a single two-column story on desktop. Stack in reading order on small screens. Keep the source spacing where the replacement content allows it. Replace the earlier page's feature carousel, feature tabs and release tabs with the visible previews, feature summaries and direct links in this sequence. Preserve the existing destinations for overview, features, privacy, screenshots and download.

## Source, design and interactions

- Use the 18 verified ZIPs in the local temporary `family-20261228/.antislop-pixel/` directory. Copy only each complete `src/section/` tree, including auxiliary files. Adapt its JSX and CSS in place. Keep unused capture assets unreferenced. No invented assets, copied wallet claims, third-party testimonials, video simulations or additional public route.
- Use the existing Astro static output with React islands and Vite raw imports. Enable JS in TypeScript. Scope every imported stylesheet to its wrapper, convert document selectors to `:scope`, isolate stacking, leave font faces and keyframes outside the scope, namespace animations and restore browser defaults where necessary. Reuse local Sora, ink surfaces, crimson actions and coral emphasis from `DESIGN.md`. Use English product copy grounded in `src/data/site.ts` and current sections. Keep the two owner logo files and all six screenshot originals with their alt text.
- Use the existing Framer Motion entrance hooks once per section, with reduced motion support. Essential content, image navigation, FAQ and release links work without JavaScript. Only download actions use the current click-time stable APK selection and its fallback. Browse releases always opens the GitHub release list.
- Builder decisions: exact component boundaries, control implementation, screen crops, responsive breakpoints and small spacing corrections based on comparison. No changes to the GitHub release policy or site deployment.

## Acceptance

Compare each implemented section alongside its 1434px-wide capture. Record intentional brand, content, layout and motion differences. Check mobile and desktop reflow, 200% text, keyboard navigation, reduced motion, no JavaScript, accessible names, contrast, root and project-subpath builds. Update browser tests for the new interactions while retaining coverage of real links, download behavior, accessibility, images and metadata. Run project checks, unit tests, production build and Playwright.
