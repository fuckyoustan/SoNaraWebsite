# SoNara website direction

Direction comes from the approved SoNara brief: premium Material 3 Expressive, English first, Android media, real app screens, privacy, and a clear route to GitHub releases. Antislop runs in During mode, selected for this session.

Reading this as: an Android music and video landing page for people who want their own media feed, in a tactile, expressive Material visual language. ENERGY 3 / RHYTHM 3 / MOTION 2.

## Design decisions

- Warm graphite and paper neutrals make the site feel like a listening space; lavender is the retained M3 seed accent, used for the primary action and product stage rather than glows everywhere.
- Space Grotesk carries the large, rounded, conversational headlines, echoing Android's geometric interfaces; Inter keeps descriptions and controls readable at small sizes. Both stay self-hosted.
- A centered SoNara headline and concise introduction lead directly to download/source actions, then a layered trio of genuine screens. This follows the owner's exteraWebsite reference without copying its assets, colors, claims or implementation.
- Real music and video previews are switchable, so visitors can see both halves of the app. This is a screenshot preview, not a pretend web player.
- Fine-pointer tilt gives the phone a small physical response; it stops when the pointer leaves and is disabled for touch and reduced motion. No endless animation.
- Feature tabs group six genuine capabilities; a selected rail beside a broad screenshot field gives the product room without a nested card grid.
- A live appearance studio offers Lavender, Sage and Clay website accents. It explicitly distinguishes website customization from the app screenshots, which are never artificially recolored. Material Web's semantic color/type/shape roles and filled/tonal/text hierarchy guide the native implementation; the maintenance-mode library is not presented as a complete M3E runtime.
- The privacy section uses a quiet, contrasting reading surface and plain facts instead of a decorative pseudo-network diagram.
- A scrollable screenshot contact sheet becomes a full-size native dialog on selection. Arrow controls and keyboard navigation provide the same actions as touch.
- Download choices share one release destination, with source access as a secondary action. Unavailable release information uses the existing honest fallback.
- System, light, and dark appearance controls respect the visitor's choice and remember it only on their device. Storage failure never blocks the page. Browser theme-color follows the effective theme, including system changes.
- Pill geometry identifies selectable controls and the primary action; open text sections, square-edged dividers, and generously rounded product surfaces establish different levels of hierarchy.
- Spacing varies: a compact factual line after the hero, generous feature inspection, a shorter privacy reading interval, and an emphatic download close.
- Shadows mark only the phone and modal elevation; surfaces are matte. Arrows are reserved for actual previous/next actions. No new image, logo, avatar, testimonial, or metric is generated.

## Constraints

Keep verified SoNara links, original screenshot provenance, static Astro output, the root Vercel deployment configuration, and GitHub Pages subpath support. All essential content and download links must work without JavaScript. Controls must work with keyboard and touch, all moving effects must respect reduced motion, and both appearance modes must pass automated contrast checks. Do not send images in chat.

## Implementation sequence

1. Add browser regressions for appearance persistence, real preview switching, screenshot dialog navigation, and mobile controls. Observe failure against the current site.
2. Rebuild tokens, hero, navigation, feature inspection, privacy, gallery, and download styling directly in Astro/CSS. Keep verified data and the existing release helper.
3. Run unit tests, Astro diagnostics, production build, and browser checks across mobile/tablet/desktop, dark/light, no JavaScript, image errors, and reduced motion.
4. Record the complete antislop Delivery Gate and click-through evidence, then commit and push through the previously authorized repository workflow.
