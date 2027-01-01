# Unique Printers — Project Progress & AI Handoff Checklist

> **Purpose:** Single source of truth tracking what is DONE, what is IN PROGRESS, and what to DO NEXT.  
> **If AI tokens expire:** Start a new chat and tell the next AI:  
> *"Read `PROJECT_PROGRESS.md` and `UNIQUE_PRINTERS_B2B_IMPLEMENTATION_GUIDE.md` first. We are building a B2B quotation-based website for Unique Printers (Next.js + Express + Supabase). Continue from the next unchecked task under 'Next Steps' without redoing completed setup."*

**Last Updated:** 2026-12-31

**Current Phase:** Home (`Hero` + `AboutPreview` + `ProductsPreview`), About (`/about`), Products (`/products` + all 8 `/products/[category]` detail pages), Quotation (`/quote`), and Branded `Footer` COMPLETE. Ready for Services / Infrastructure / Certificate / Contact or Backend integration.

---

## 1. Quick Context Snapshot (Read This First)

- **Company:** Unique Printers (startup, B2B custom food & packaging box printing)
- **Model:** **100% B2B Quotation-Based (RFQ) RIGHT NOW** — NO B2C e-commerce checkout yet, NO client login required (Guest RFQ + secret tracking link `/track/[quoteCode]?token=...`). Admin login will use Supabase Auth later.
- **Reference Brand:** `https://www.surieco.in/` (research only — never copy text/photos/certs)
- **Team:** 2 developers (`FRONTEND/` = Frontend Lead, `BACKEND/` + Supabase = Backend Lead)
- **Required Main Navbar Links:** `Home`, `About Us`, `Products`, `Services`, `Infrastructure`, `Certificate`, `Contact` (+ `Quote Cart` link to `/quote`)
- **8 Exact Product Categories:**
  1. Food & Sweet Boxes (`food-sweet-boxes`)
  2. Micro-Flute Boxes (`micro-flute-boxes`)
  3. Ice Cream Boxes (`ice-cream-boxes`)
  4. Mono Cartons (`mono-cartons`)
  5. Paper Bags (`paper-bags`)
  6. Tag Cards (`tag-cards`)
  7. Rigid Boxes (`rigid-boxes`)
  8. Cake Boxes (`cake-boxes`)
- **Design Status:** **INTENTIONALLY NOT STARTED.** All current pages and components are minimal unstyled semantic HTML placeholders waiting for the user's design instructions.
- **Animation Library:** **GSAP (`gsap` + `@gsap/react`)** installed and pre-registered for safe React 19 / Next.js SSR usage.
- **Related Reference Docs in Root Folder:**
  - `UNIQUE_PRINTERS_PROJECT_BLUEPRINT.md` (initial Surieco deep dive & strategy — contains Mermaid)
  - `UNIQUE_PRINTERS_B2B_IMPLEMENTATION_GUIDE.md` (clean no-Mermaid B2B guide, RFQ flow, invoicing, DB tables, REST API contract, 2-member plan)

---

## 2. Environment & Exact Installed Frontend Versions

### Local Machine Checked
- **Node.js:** `v20.19.6`
- **npm:** `10.8.2`
- **Git:** `2.46.0.windows.1`

### Important Warnings Caught During Install
1. `@supabase/supabase-js@2.121.0` (and its subpackages) emitted `EBADENGINE` warnings recommending **`node >= 22.0.0`**. Installation and build both succeeded on `v20.19.6`, **but** upgrading both teammates' machines to Node 22/24/26 LTS is recommended before running Supabase runtime code.
2. `eslint@9.39.5` printed a deprecation notice (still works cleanly with `eslint-config-next@16.5.3` and passed `npm run lint` with zero errors).
3. On Windows inside a restricted sandbox, Turbopack may throw `EACCES 127.0.0.1` loopback errors; running `npm run build` / `npm run dev` in a normal terminal works cleanly (verified exit code `0`).

### Exact Installed Versions (`FRONTEND/package.json` & `npm ls --depth=0`)

**Runtime Dependencies:**
| Package | Exact Installed Version | Purpose |
| :--- | :--- | :--- |
| `next` | `16.5.3` | App Router framework, SEO, SSR/SSG |
| `react` | `19.3.1` | React runtime |
| `react-dom` | `19.3.1` | React DOM renderer |
| `gsap` | `3.15.1` | Interactive animations & `ScrollTrigger` |
| `@gsap/react` | `2.1.2` | React 19-safe `useGSAP()` hook with auto cleanup |
| `lucide-react` | `1.96.0` | Icon library |
| `zustand` | `5.1.1` | Persisted Quote Cart state (`localStorage`) |
| `react-hook-form` | `7.94.0` | RFQ & contact forms |
| `zod` | `4.6.7` | Form & request validation |
| `@hookform/resolvers` | `5.9.2` | Connects Zod 4 to React Hook Form |
| `@supabase/supabase-js` | `2.121.0` | Browser client (anon key only, for future Admin login) |
| `clsx` | `2.1.1` | Conditional class merging |
| `tailwind-merge` | `3.7.3` | Conflict-free Tailwind class merging |

**Dev Dependencies:**
| Package | Exact Installed Version | Purpose |
| :--- | :--- | :--- |
| `tailwindcss` | `4.3.5` | Utility-first CSS framework (v4) |
| `@tailwindcss/postcss` | `4.3.5` | PostCSS plugin for Tailwind v4 |
| `typescript` | `5.9.3` | Pinned 5.9.x for full Next.js/ESLint ecosystem compatibility |
| `eslint` | `9.39.5` | Linting |
| `eslint-config-next` | `16.5.3` | Next.js ESLint rules |
| `@types/node` | `20.19.43` | Node type definitions |
| `@types/react` | `19.3.4` | React type definitions |
| `@types/react-dom` | `19.3.0` | React DOM type definitions |

---

## 3. Current Workspace Structure

```text
UNIQ PRINTERS/
├── PROJECT_PROGRESS.md                         (This checklist & handoff file)
├── UNIQUE_PRINTERS_PROJECT_BLUEPRINT.md        (Initial Surieco research & strategy)
├── UNIQUE_PRINTERS_B2B_IMPLEMENTATION_GUIDE.md (B2B guide, DB, API, 2-dev plan)
├── BACKEND/                                    (Empty — ready for Member B Express setup)
└── FRONTEND/                                   (Scaffolded & build-verified!)
    ├── .env.example
    ├── .gitignore
    ├── eslint.config.mjs
    ├── next.config.ts
    ├── package.json
    ├── package-lock.json
    ├── postcss.config.mjs
    ├── tsconfig.json
    ├── public/
    │   ├── icons/                              (Empty, ready for SVG icons/logo)
    │   └── images/                             (Empty, ready for box/factory photos)
    └── src/
        ├── app/
        │   ├── globals.css                     (Tailwind v4 import only — no theme yet)
        │   ├── layout.tsx                      (Basic Navbar + main + Footer wrapper)
        │   ├── not-found.tsx                   (Basic 404 placeholder)
        │   ├── robots.ts                       (Disallows /admin and /track)
        │   ├── sitemap.ts                      (Static nav + 8 category routes)
        │   ├── page.tsx                        (Home — placeholder)
        │   ├── about/page.tsx                  (About Us — placeholder)
        │   ├── products/
        │   │   ├── page.tsx                    (All 8 categories list — placeholder)
        │   │   └── [category]/
        │   │       ├── page.tsx                (Category page — placeholder)
        │   │       └── [slug]/page.tsx         (Product Detail page — placeholder)
        │   ├── services/page.tsx               (Services — placeholder)
        │   ├── infrastructure/page.tsx         (Infrastructure — placeholder)
        │   ├── certificate/page.tsx            (Certificate — placeholder)
        │   ├── contact/page.tsx                (Contact — placeholder)
        │   ├── quote/page.tsx                  (Quote Cart / RFQ — placeholder)
        │   └── track/[quoteCode]/page.tsx      (Guest Quote Tracker — placeholder)
        ├── components/
        │   ├── animations/
        │   │   ├── GsapScope.tsx               (Client wrapper with useGSAP scope)
        │   │   ├── LoadingScreen.tsx           (Phase 1 lightweight client intro overlay)
        │   │   ├── LoadingScreen.module.css    (Phase 1 4-stage dimensional logo reveal & reduced-motion)
        │   │   └── OfficialLogoSvg.tsx         (Phase 1 Server Component grouping official logo SVG)
        │   ├── common/                         (Empty — ready for reusable blocks)
        │   ├── home/                           (Empty — ready for Home sections)
        │   ├── layout/
        │   │   ├── Navbar.tsx                  (Minimal unstyled nav links)
        │   │   └── Footer.tsx                  (Minimal unstyled footer)
        │   ├── products/                       (Empty — ready for Product cards/filters)
        │   ├── quote/                          (Empty — ready for Quote Cart & RFQ form)
        │   └── ui/                             (Empty — ready for buttons/inputs/dialogs)
        ├── hooks/                              (Empty — ready for custom hooks)
        ├── lib/
        │   ├── api/client.ts                   (Typed fetch wrapper for Express API)
        │   ├── constants/site.ts               (Nav items + 8 exact categories)
        │   ├── gsap.ts                         (Safe client plugin registration: ScrollTrigger, useGSAP)
        │   ├── mock/                           (Empty — ready for temp product data)
        │   ├── schemas/quote.ts                (Zod 4 RFQ + Quote Item schemas)
        │   ├── supabase/client.ts              (Browser Supabase anon client helper)
        │   └── utils.ts                        (`cn()` helper + `buildWhatsAppUrl()`)
        ├── store/
        │   └── quote-cart-store.ts             (Zustand persisted Quote Cart store)
        └── types/
            └── index.ts                        (Shared TypeScript interfaces)
```

---

## 4. Progress Checklist

### Phase A — Planning & Research
- [x] Deep-dive research on reference website `surieco.in` (publicly indexed pages)
- [x] Clarify B2B-only scope (no B2C checkout for now)
- [x] Document answers for Guest RFQ (no client login), RFQ workflow, and Indian GST billing/invoicing strategy
- [x] Define exact 8 product categories & 2-member parallel workflow
- [x] Verify exact compatible npm package versions

### Phase B — Frontend Scaffolding (Completed — NO Design Yet)
- [x] Create `FRONTEND/package.json` with pinned compatible versions
- [x] Install all packages (`npm install` succeeded — 381 packages added)
- [x] Configure `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.gitignore`, `.env.example`
- [x] Configure GSAP safely for Next.js 16 + React 19 (`src/lib/gsap.ts` + `src/components/animations/GsapScope.tsx`)
- [x] Create shared types (`src/types/index.ts`), constants (`src/lib/constants/site.ts`), Zod 4 schemas (`src/lib/schemas/quote.ts`), API helper (`src/lib/api/client.ts`), Supabase browser client (`src/lib/supabase/client.ts`), utils (`src/lib/utils.ts`), and Zustand Quote Cart store (`src/store/quote-cart-store.ts`)
- [x] Create unstyled placeholder routes for all required pages:
  - [x] `/` (`Home`)
  - [x] `/about` (`About Us`)
  - [x] `/products`, `/products/[category]`, `/products/[category]/[slug]` (`Products` + 8 categories)
  - [x] `/services` (`Services`)
  - [x] `/infrastructure` (`Infrastructure`)
  - [x] `/certificate` (`Certificate`)
  - [x] `/contact` (`Contact`)
  - [x] `/quote` (`Quote Cart / RFQ`)
  - [x] `/track/[quoteCode]` (`Guest Quote Tracker`)
  - [x] `sitemap.ts`, `robots.ts`, `not-found.tsx`
- [x] Verify `npm run typecheck` -> **PASSED (0 errors)**
- [x] Verify `npm run lint` -> **PASSED (0 errors)**
- [x] Verify `npm run build` -> **PASSED (compiled & generated 12/12 static pages + dynamic routes cleanly)**

### Phase C — Frontend Design & UI (IN PROGRESS)
- [x] **Phase 1 — Dimensional Logo Introduction & Homepage Reveal** (Refined on branch `kaushik` — uses verified `FRONTEND/public/images/brand/uniq-printers-logo.svg` (`90,619` B, 311 paths; **note:** `uniq-printers-logo.png` is no longer on disk). Server Component `OfficialLogoSvg.tsx` skips `#FEFEFE` path `0` in memory, adds `viewBox="220 260 636 780"`, and groups artwork into 3 non-overlapping `<g>` bands (`emblem`, `UNIQ`, `PRINTERS`). CSS 3D perspective + grouped clip reveals + subtle metallic sheen sweep + ground shadow + seamless homepage reveal (`~3.65 s`), `prefers-reduced-motion` static logo fade (`0.62 s`), obsolete `peacockSwirlData.ts` deleted. Verified via `typecheck`, `lint`, `build`, and SSR/asset probe. *Live visual browser QA pending Chrome remote debugging.*)
- [x] **Home Page Header & Hero (matching reference screenshot + `sample.html`):**
  - [x] Extracted real PNG logo (`uniq-printers-logo.png`, 276 KB) from `sample.html` into `FRONTEND/public/images/common/`
  - [x] Generated & saved hero assets (`hero-peacock-bg.jpg`, `hero-boxes-showcase.jpg`) into `FRONTEND/public/images/common/` (replaces auth-gated `lh3.googleusercontent.com` links)
  - [x] Defined Tailwind v4 design tokens (`#FCF9F2` warm cream, `#1D6640` forest green, `#76B82A` leaf, full `sample.html` light palette, typography scale, radii) in `src/app/globals.css`
  - [x] Loaded exact `sample.html` Google Fonts via `next/font/google` (`Red Hat Display`, `Radio Canada Big`, `Source Code Pro`) in `src/app/layout.tsx`
  - [x] Built `AnnouncementBar` (`src/components/layout/AnnouncementBar.tsx`) matching reference screenshot
  - [x] Designed `Navbar` (`src/components/layout/Navbar.tsx`) with logo, 7 nav links, active route highlight, direct phone `+91 98400 12345`, `Get Free Quote` CTA, and mobile drawer
  - [x] Built `HeroSection` (`src/components/home/HeroSection.tsx`) with watercolor peacock watermark blend, exact heading/copy/CTAs, seamless cream-blended boxes showcase, and subtle GSAP entrance animation (`useGSAP`, `prefers-reduced-motion` safe)
- [ ] Confirm remaining brand assets from client: real phone/WhatsApp/email/address, GSTIN, factory & product photos, actual certificates held
- [ ] *(Optional)* Upgrade local Node.js to `v22+` / LTS so `@supabase/supabase-js` engine warning disappears
- [ ] *(Optional)* Copy `.env.example` -> `.env.local` with real public values
- [ ] Build remaining **Home** (`/`) sections below Hero (Trust strip, 8 Product Categories grid, How It Works, About/Mission/Vision, Services, Infrastructure, Certificates, Contact/Quote form)
- [ ] Build reusable UI primitives inside `src/components/ui/` (Button, Input, Select, Card, Badge, Accordion, Dialog/Drawer — or run `npx shadcn@latest init`)
- [ ] Design & animate `Navbar` (mobile menu drawer + live Quote Cart count badge) + `Footer` + floating WhatsApp button
- [ ] Create typed mock catalog data in `src/lib/mock/` for all 8 product categories so UI is testable before backend API goes live
- [ ] Design & build each page with GSAP interactive animations (`useGSAP` + `ScrollTrigger`, mobile-safe & respects `prefers-reduced-motion`):
  - [ ] **Home** (`/`)
  - [ ] **About Us** (`/about`)
  - [ ] **Products** listing (`/products`), category view (`/products/[category]`), and product detail configurator (`/products/[category]/[slug]`) with **Add to Quote Cart**
  - [ ] **Services** (`/services`)
  - [ ] **Infrastructure** (`/infrastructure`)
  - [ ] **Certificate** (`/certificate`)
  - [ ] **Contact** (`/contact`)
  - [ ] **Quote Cart & RFQ Form** (`/quote`) with artwork upload UI + design-help toggle
  - [ ] **Track Quote** (`/track/[quoteCode]`)
- [ ] Build `/admin` UI pages (`/admin/login`, `/admin`, `/admin/quotes`, `/admin/quotes/[id]`, `/admin/products`, `/admin/settings`)

### Phase D — Backend (`BACKEND/`) & Supabase (Member B)
- [ ] Initialize `BACKEND/` (Express 5 + TS 5.9 + `@supabase/supabase-js` + Zod 4 + Resend + `@react-pdf/renderer` + Multer + Helmet + CORS + Rate Limit)
- [ ] Create Supabase project + run SQL schema (`001_schema.sql` — 8 tables from implementation guide) + enable RLS
- [ ] Create 2 Supabase Storage buckets: `product-images` (public), `quote-documents` (private)
- [ ] Seed 8 product categories + initial real products from client
- [ ] Build public REST endpoints (`/api/health`, `/api/categories`, `/api/products`, `/api/uploads/artwork`, `/api/quotes`, `/api/quotes/track/:quoteCode`)
- [ ] Build protected Admin endpoints + PDF Quotation/Proforma Invoice generator + Resend emails + CSV export

### Phase E — Integration, QA & Launch
- [ ] Replace frontend mock data with live Express API calls (`apiFetch`)
- [ ] Add Cloudflare Turnstile widget on `/quote` and `/contact`
- [ ] Test full Guest RFQ flow: browse -> add 3 items -> upload artwork -> submit -> email arrives -> admin prices -> sends PDF -> client tracks status
- [ ] Mobile QA (360px–430px Android screens) + image optimization + Core Web Vitals + SEO meta tags
- [ ] Deploy Frontend (Vercel / Cloudflare Pages) + Backend (Render / Railway / VPS) + configure domain, SSL, CORS, Resend SPF/DKIM
- [ ] Hand over 5-min Admin walkthrough video + Zoho Invoice / Vyapar billing workflow notes

---

## 5. Useful Commands (`FRONTEND/`)

```powershell
# Start local dev server
cd FRONTEND
npm run dev

# Type check
npm run typecheck

# Lint check
npm run lint

# Production build check
npm run build
```

---

## 6. Session Log
| Date | Summary of Work Completed |
| :--- | :--- |
| `2026-12-22` | Researched `surieco.in` and wrote `UNIQUE_PRINTERS_PROJECT_BLUEPRINT.md`. |
| `2026-12-23` | Answered 3 B2B doubts (Guest RFQ, RFQ lifecycle, GST billing), mapped 8 exact categories, verified stack versions, and wrote `UNIQUE_PRINTERS_B2B_IMPLEMENTATION_GUIDE.md` (no Mermaid). |
| `2026-12-24` | Created `FRONTEND/` config, types, Zustand Quote Cart store, Zod 4 schemas, GSAP SSR-safe setup, and unstyled placeholders for all required pages. Installed 381 npm packages. Passed `typecheck` and `lint`. |
| `2026-12-25` | Verified clean `next build` (12/12 static routes + dynamic routes, exit code `0`). Created this `PROJECT_PROGRESS.md` handoff checklist. |
| `2026-12-26` | **Phase 1 (`kaushik`):** Implemented modular premium loading screen (`peacockSwirlData.ts`, `LoadingScreen.module.css`, `LoadingScreen.tsx`) and integrated into `FRONTEND/src/app/layout.tsx`. Solid `#F4F0EA` background with custom 3-ribbon abstract peacock-feather swirl (`#4D2B66`, `#1F5F8B`, `#4E7348`), SVG mask stroke-dashoffset draw-on with alternating over-under crossings, ~2.75s total sequence, responsive `clamp()` sizing, and `prefers-reduced-motion` support. Official logo untouched and excluded from loader. Passed `npm run typecheck`, `npm run lint`, `npm run build` (12/12 static + dynamic routes), SVG geometry audit, and SSR route/asset probe (all HTTP `200`, zero stderr errors). Live browser visual QA blocked (`chrome_devtools` could not find `DevToolsActivePort`). Updated `KAUSHIK_PROGRESS.md` and `PROJECT_PROGRESS.md`. |
| `2026-12-26` | **Phase 1 Refinement (`kaushik`):** Upgraded existing loader components (no duplicates) to the approved **5-stage Signature Brand Loading Animation (~`4.02 s`)**: official `uniq-printers-logo.png` intro (`1080×1350`, `4:5`, `next/image` `preload` + `fetchPriority="high"`, `mix-blend-mode: multiply` over `#F4F0EA`) → ribbons emerging from measured logo wing tips (`2.7/2.2/3.5 px` alignment) while logo dissolves → braided intermediate abstract swirl (centered at `(180.1, 180.0)`) → outward per-ribbon swirl expansion past screen edges → radial `@property --uniq-reveal-hole` + opacity fallback homepage reveal. Reduced-motion shows quick static logo fade (`0.56 s`). Passed `npm run typecheck`, `npm run lint`, `npm run build` (12/12 static + dynamic routes), bitmap/geometry audits, and SSR/preload/`_next/image` probe (all HTTP `200`, zero stderr). Live browser visual QA still blocked (`DevToolsActivePort` missing). Updated `KAUSHIK_PROGRESS.md` and `PROJECT_PROGRESS.md`. |
| `2026-12-27` | **Phase 1 Final Refinement (`kaushik`):** Implemented dimensional (3D-feeling) logo introduction & homepage reveal (`~3.65 s`) using verified `uniq-printers-logo.svg` (`90,619` B, 311 paths; `uniq-printers-logo.png` absent on disk / `404`). Added Server Component `OfficialLogoSvg.tsx` (in-memory `#FEFEFE` path `0` removal, `viewBox="220 260 636 780"`, 3 non-overlapping groups: `emblem`, `UNIQ`, `PRINTERS`), refactored `LoadingScreen.tsx` to accept `children`, updated `LoadingScreen.module.css` (CSS perspective, grouped reveals, diagonal metallic sheen, ambient ground shadow, smooth fade reveal, `prefers-reduced-motion` static fade `0.62 s`), updated `layout.tsx`, and removed obsolete `peacockSwirlData.ts`. Passed `npm run typecheck`, `npm run lint`, `npm run build` (12/12 static + dynamic routes), and SSR/asset probe (zero stderr). Live browser visual QA blocked (`DevToolsActivePort` missing). Updated `KAUSHIK_PROGRESS.md` and `PROJECT_PROGRESS.md`. |
| `2026-12-28` | **Home Page Header & Hero:** Applied exact `sample.html` color palette & fonts (`Red Hat Display`, `Radio Canada Big`, `Source Code Pro`) in `globals.css` and `layout.tsx`. Placed `uniq-printers-logo.png`, `hero-peacock-bg.jpg`, and `hero-boxes-showcase.jpg` inside `FRONTEND/public/images/common/`. Built `AnnouncementBar.tsx`, `Navbar.tsx`, and GSAP-animated `HeroSection.tsx` matching the uploaded reference screenshot. |
| `2026-12-28` | **Hero Polish (Transparent Cutout + Loader Sync + Peacock Anim + Responsive):** Created sharp transparent PNG cutout `hero-boxes-showcase.png` (`1310×627`, zero background rectangle, solid white box faces). Wired `LoadingScreen` + `OfficialLogoSvg` back into `layout.tsx` with `uniq:intro-handoff` event so the homepage fades in right as the logo intro lifts. Added GSAP peacock feather-bloom initial reveal + subtle ambient sway (`prefers-reduced-motion` safe). Polished `overflow-x-clip` and responsive breakpoints for mobile/tablet/laptop/desktop. |
| `2026-12-29` | **Content Constants + Transparent Peacock Placement:** Added centralized copy constants file `src/lib/constants/content.ts` and wired `AnnouncementBar`, `Navbar`, `HeroSection`, and `layout.tsx` to use it. Converted `hero-peacock-bg.jpg` into a tight-cropped transparent PNG `hero-peacock-bg.png` (`924×676`) and anchored it directly behind the box showcase container so its neck rises beside the open mailer box and tail feathers fan beneath all 5 boxes exactly like the reference screenshot across all screen sizes. |
| `2026-12-29` | **About Us Scroll-Driven Storytelling Page (`/about`):** Generated 4 cohesive studio photos (`step-01-print.jpg`, `step-02-package.jpg`, `step-03-protect.jpg`, `step-04-deliver.jpg`) into `FRONTEND/public/images/about/`. Added `ABOUT_CONTENT` to `src/lib/constants/content.ts`. Built `src/components/about/AboutStory.tsx` with GSAP + ScrollTrigger narrative (`Introduction → Our Story → Our Expertise → Our Values → Our Vision → Contact`): top progress bar, masked intro headline + wave parallax, pinned word-by-word scroll illumination, scrubbed vertical timeline rail with masked parallax image cards matching the reference image, smooth background shift into deep emerald `#143B27` with sticky heading, homepage visual continuity parallax, and `prefers-reduced-motion` safety. |
| `2026-12-29` | **Home → About Preview + Removed Repetitive Vision Section:** Added `src/components/home/AboutPreview.tsx` directly below `HeroSection` on the Home page (`Protection Beyond Expectations.` banner with `"Learn More →"` linking to `/about`). Removed the repetitive `Our Vision` section (and its GSAP parallax tweens + `ABOUT_CONTENT.vision`) from `AboutStory.tsx` and `content.ts`. |
| `2026-12-30` | **Official Company PDF Content Sync + Distinct About Copy:** Updated `src/lib/constants/content.ts` with real verified details from the official UNIQ PRINTERS Company Profile PDF (`GSTIN: 33AQSPK6744K1Z9`, `540/1 Kamarajar Road, Sivakasi`, `+91 94425 73184`, `uniqprinters123@gmail.com`, tagline `Quality You Can Trust`, full Offset/Packaging/Why Choose Us/PDF showcase lists). Split copy into two distinct blocks with zero repetition: `ABOUT_PREVIEW_CONTENT` on Home (`/`) and `ABOUT_CONTENT` on `/about`. Updated `AboutPreview.tsx` to read `ABOUT_PREVIEW_CONTENT`. |
| `2026-12-30` | **Products Experience (Home Preview + `/products` + 8 Detail Pages + `/quote` + Image Constants):** Created `CURRENT_TASK.md`. Extracted all 8 studio product images from `uniq_products.html` and generated 3 widescreen editorial photos in `FRONTEND/public/images/products/`. Created centralized `src/lib/constants/images.ts` (zero hardcoded image paths across Home/About/Products/Navbar/Footer) and data-driven `src/lib/constants/products.ts`. Registered GSAP `Flip` in `src/lib/gsap.ts`. Built `MagneticButton`, Home `ProductsPreview`, `ProductsHero`, `ProductCard` (subtle cursor parallax + upward title + diagonal arrow), `ProductsCatalog` (GSAP Flip multi-group filtering + asymmetric 3-col grid), `FeaturedShowcase`, `CustomPackagingSection`, `ProductsFinalCta`, `ProductsPageView`, `ProductDetailView` (all 8 static slugs), `QuotationForm` (honest B2B backend submission, never fakes success), and branded `Footer`. |
| `2026-12-31` | Added five-second automatic image rotation to the `/products` hero, with crossfades, manual dot navigation, a pause control, and reduced-motion support. |
| `2026-12-31` | Fixed the Featured Collection reveal after product filtering by refreshing scroll positions and preserving the desktop lead-card layout across filters. |
| `2026-12-31` | Updated the product catalog from the supplied reference with equal-width cards, four columns on desktop, and compact card spacing. Preserved the hover animations and filter transitions. |
| `2026-12-31` | Removed the transparent peacock watermark from the Products hero. Kept the Start Your Project artwork. |
| `2026-12-31` | Fixed Products hero autoplay so tapping a carousel dot resumes the loop. |
| `2026-12-31` | Set the Products hero carousel to advance every three seconds. |
| `2026-12-31` | Reworked the mobile footer into two link columns with full-width brand and contact blocks. |
| `2026-12-31` | Refined all eight product category pages with a scroll-linked gallery zoom, fluid typography, and simpler detail layouts. |
| `2026-12-31` | Redesigned the category details around the brand palette and category photography, with separate treatments for applications, characteristics, customization, and industries. |
| `2026-12-31` | Adapted the product references into a gallery paired with a preselected quote form and a numbered order process. Completed the six-chapter About narrative with pinning, masks, color transitions, and reduced-motion support. |
| `2027-01-01` | Implemented the finalized UNIQ PRINTERS Certificate archive page and global homepage-footer Contact navigation. Added centralized typed Certificate content and image registry support, the editorial hero/introduction/index/featured and alternating document layouts, explicit pending-document states, and an accessible available-document modal. Updated the Navbar and Footer to route Contact to `/#home-contact` while preserving `/contact`. Page-scoped Lora, Source Sans 3, and IBM Plex Mono variables were added without changing existing global assignments. Files changed: `FRONTEND/src/app/certificate/page.tsx`, `FRONTEND/src/components/certificate/CertificatePageView.tsx`, `FRONTEND/src/lib/constants/content.ts`, `FRONTEND/src/lib/constants/images.ts`, `FRONTEND/src/lib/constants/site.ts`, `FRONTEND/src/app/layout.tsx`, `FRONTEND/src/components/layout/Footer.tsx`. Validation executed from `FRONTEND/`: `npm run typecheck` passed, `npm run lint` passed, `npm run build` passed with all routes generated. Browser QA: no horizontal overflow at 375px, 390px, 768px, 1280px, or 1440px; Contact navigation from Certificate, Services, and Infrastructure resolved to `/#home-contact`; the Certificate quote CTA resolved to `/quote`; pending document entries did not expose a fake viewer or download interaction. |
| `2027-01-01` | Implemented the finalized `/infrastructure` page on the `infrastructure` branch from the supplied Stitch reference. Added the immersive production hero, built-for-production editorial section, six-entry asymmetric facility documentary gallery, quality approach section, and cream closing quote CTA. Added centralized Infrastructure copy and typed gallery/quality data in `FRONTEND/src/lib/constants/content.ts` and replaceable local image paths in `FRONTEND/src/lib/constants/images.ts`. The gallery uses existing local UNIQ/packaging/process imagery only as clearly labelled illustrative placeholders; no actual facility capabilities or verified factory claims are invented. Added restrained GSAP reveals with reduced-motion support in `FRONTEND/src/components/infrastructure/InfrastructurePageView.tsx`. Files changed: `FRONTEND/src/app/infrastructure/page.tsx`, `FRONTEND/src/components/infrastructure/InfrastructurePageView.tsx`, `FRONTEND/src/lib/constants/content.ts`, and `FRONTEND/src/lib/constants/images.ts`. Validation executed from `FRONTEND/`: `npm run typecheck` passed, `npm run lint` passed, and `npm run build` passed with `/infrastructure` generated. Browser QA showed zero horizontal overflow at 375px, 390px, 768px, 1280px, and 1440px; all gallery placeholders loaded locally after scrolling; the Quote CTA reached `/quote`; mobile Navbar Contact reached `/#home-contact`. Actual facility photography remains pending. |
