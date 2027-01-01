# Current Task — UNIQ PRINTERS

> **Rule:** Maintain this file alongside `PROJECT_PROGRESS.md`. Update `CURRENT_TASK.md` after major changes and upon completion of the active task.
> - `PROJECT_PROGRESS.md` = overall project roadmap, setup, versions, and session history.
> - `CURRENT_TASK.md` = active task focus, files in play, decisions, and immediate next steps.

**Last Updated:** 2027-01-01

**Status:** Infrastructure page implementation completed and browser-validated on the `infrastructure` branch.

---

## 1. Active Task Focus
- **Completed This Task:**
  - Implemented the finalized `/infrastructure` route from the approved Stitch reference with the immersive hero, built-for-production editorial section, six-entry asymmetric facility documentary gallery, quality approach band, and forest/cream closing CTA.
  - Centralized Infrastructure copy and gallery/quality data in `FRONTEND/src/lib/constants/content.ts`; centralized all replaceable Infrastructure image paths in `FRONTEND/src/lib/constants/images.ts`.
  - Used existing local UNIQ/packaging and process imagery only as clearly labelled illustrative placeholders. No unverified factory claims, stock-image attribution, machinery models, capacity, staff counts, or certifications were added.
  - Added restrained GSAP text/image reveals with `prefers-reduced-motion` support and responsive 1440/1280/768/390/375 layouts.
  - Verified `/infrastructure` in browser at 375px, 390px, 768px, 1280px, and 1440px with no horizontal overflow; local placeholder images load, Quote CTA reaches `/quote`, and mobile Navbar Contact reaches `/#home-contact`.
  - Actual validation: `npm run typecheck`, `npm run lint`, and `npm run build` all passed.
  - Implemented the finalized UNIQ PRINTERS Certificate archive page from the approved Stitch reference, including the Trust, Documented hero, editorial introduction, four-item archive index, featured and alternating document layouts, pending placeholders, and forest-green quote CTA.
  - Centralized Certificate content in `FRONTEND/src/lib/constants/content.ts` with a strongly typed four-record archive structure and centralized placeholder image registry support in `FRONTEND/src/lib/constants/images.ts`.
  - Added a functional document-viewer state that opens only when a configured document URL or preview image is available. Pending records remain non-clickable placeholders and clearly state that upload is awaited.
  - Changed the shared Navbar and footer navigation data so Contact resolves to `/#home-contact`, while preserving `/contact` and dedicated Services, Infrastructure, Products, and Certificate routes.
  - Added `id="home-contact"` to the shared homepage Footer contact-details block and page-scoped Lora, Source Sans 3, and IBM Plex Mono font variables.
  - Verified browser routing and viewport overflow at 375px, 390px, 768px, 1280px, and 1440px; Contact navigation was tested from Certificate, Services, and Infrastructure.
  - Actual validation: `npm run typecheck`, `npm run lint`, and `npm run build` all passed.
  - Paired the category photo gallery with a preselected quotation form, added a numbered order process, and linked the product information sections from a compact navigation row.
  - Expanded About into Introduction, Our Story, Our Expertise, Our Values, Our Vision, and Contact. Refined the desktop pin, typography reveal, photo masks, scroll-linked parallax, and green transition, with reduced-motion support.
  - Restyled the category details with a cream applications panel, a forest-green characteristics panel with category photography, a customization grid, and a pale green industries band.
  - Refined the shared category template with a scroll-linked gallery zoom, light section reveals, and reduced-motion support. Replaced repeated badges and cards with clearer typographic hierarchy and ruled lists.
  - Balanced the mobile footer with side-by-side Quick Links and Products, a centered brand block, and a full-width contact row.
  - The Products hero advances every three seconds and wraps from the last image to the first, including after a visitor taps a carousel dot. Keyboard focus pauses the loop.
  - Removed the transparent peacock from the Products hero while preserving the artwork in Start Your Project.
  - Matched the supplied catalog reference with four equal-width desktop cards per row, consistent image proportions, and compact card spacing. The existing card hover animations and filter transitions remain in use.
  - Fixed the Featured Collection scroll reveal after catalog filter changes. The scroll triggers now measure the filtered layout. Verified all four filters and the Featured Collection reveal in desktop Chrome.
  - Added automatic rotation with a crossfade to the four featured images in the `/products` hero. The existing dots still select a category directly, and the pause button, hover, keyboard focus, and reduced-motion preference control autoplay.
  - Extracted the 8 cohesive product studio images from `uniq_products.html` sprite sheet into `FRONTEND/public/images/products/` (`food-sweet-boxes.jpg`, `micro-flute-boxes.jpg`, `ice-cream-boxes.jpg`, `mono-cartons.jpg`, `paper-bags.jpg`, `tag-cards.jpg`, `rigid-boxes.jpg`, `cake-boxes.jpg`).
  - Generated 3 widescreen editorial studio photos into `FRONTEND/public/images/products/` (`products-preview-cluster.jpg`, `featured-packaging-banner.jpg`, `custom-packaging-studio.jpg`).
  - Created centralized image registry `FRONTEND/src/lib/constants/images.ts` (`COMMON_IMAGES`, `ABOUT_IMAGES`, `PRODUCT_IMAGES`, `PRODUCTS_PAGE_IMAGES`) and migrated `Navbar`, `HeroSection`, `content.ts` (`ABOUT_CONTENT`), `Footer`, and all Products components to use it — zero hardcoded image paths.
  - Created data-driven 8-category catalog `FRONTEND/src/lib/constants/products.ts` (`PRODUCTS_CATALOG`, `PRODUCT_FILTERS`, `HOME_PREVIEW_PRODUCT_SLUGS`) with multi-category filter groups (`All Products`, `Food Packaging`, `Retail Packaging`, `Premium Packaging`). Strictly factual — NO invented GSMs, MOQs, certifications, or consumer pricing.
  - Added `HOME_PRODUCTS_PREVIEW_CONTENT`, `PRODUCTS_PAGE_CONTENT`, and `FOOTER_CONTENT` to `FRONTEND/src/lib/constants/content.ts`.
  - Registered `Flip` plugin in `FRONTEND/src/lib/gsap.ts`.
  - Built reusable `MagneticButton` (`src/components/common/MagneticButton.tsx`), Home `ProductsPreview` (`src/components/home/ProductsPreview.tsx`), `ProductCard`, `ProductsCatalog` (GSAP Flip filtering + asymmetric 3-column desktop grid), `FeaturedShowcase`, `CustomPackagingSection`, `ProductsFinalCta`, `ProductsPageView`, `ProductDetailView` (interactive gallery, overview, applications, characteristics, customization options, industries, related products), `QuotationForm` (Zod 4 validated, strictly honest backend connection — never fakes success), and upgraded `Footer`.
  - Wired `/`, `/products`, `/products/[category]` (static params for all 8 slugs + `notFound()` guard), and `/quote` (pre-selects `?category=`).
- **Awaiting Next Instruction:** Next frontend section/page (**Services**, **Infrastructure**, **Certificate**, **Contact**) or backend endpoint wiring (`POST /api/quotes`).

---

## 2. Key Files Currently in Play
- `FRONTEND/src/lib/constants/images.ts` — Centralized image paths (swap paths here once client sends final photos).
- `FRONTEND/src/lib/constants/products.ts` — Data-driven 8-category catalog & multi-group filter logic.
- `FRONTEND/src/lib/constants/content.ts` — All centralized copy constants.
- `FRONTEND/src/lib/schemas/quote.ts` — Added `b2bEnquirySchema` matching prompt's exact B2B form fields.
- `FRONTEND/src/lib/gsap.ts` — Registers `ScrollTrigger`, `Flip`, and `useGSAP`.
- `FRONTEND/src/components/home/ProductsPreview.tsx` — Home page packaging preview matching reference layout.
- `FRONTEND/src/components/products/ProductsHero.tsx` — Featured image rotation and manual category previews.
- `FRONTEND/src/components/products/*` — `ProductsHero`, `ProductCard`, `ProductsCatalog`, `FeaturedShowcase`, `CustomPackagingSection`, `ProductsFinalCta`, `ProductsPageView`, `ProductDetailView`.
- `FRONTEND/src/components/quote/QuotationForm.tsx` — Honest B2B quotation enquiry form (`NEXT_PUBLIC_API_URL/api/quotes`).
- `FRONTEND/src/components/common/MagneticButton.tsx` — Subtle cursor-magnetic CTA wrapper (`prefers-reduced-motion` & touch safe).
- `FRONTEND/src/components/layout/Footer.tsx` — Branded Sivakasi footer using constants.

---

## 3. Immediate Next Steps
- [ ] Replace the demo Instagram homepage URL in `BRAND_CONTENT.instagramHref` with the official profile URL.
- [ ] Review `/`, `/products`, `/products/cake-boxes` (and other 7 slugs), and `/quote` in browser (`cd FRONTEND; npm run dev`).
- [ ] Choose the next page to design (**Services**, **Infrastructure**, **Certificate**, or **Contact**).
- [ ] Replace placeholder/generated images in `FRONTEND/src/lib/constants/images.ts` when final company photography arrives.
- [ ] Wire `NEXT_PUBLIC_API_URL` once Member B exposes `POST /api/quotes` in `BACKEND/`.
