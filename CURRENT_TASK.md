# Current Task — UNIQ PRINTERS

> **Rule:** Maintain this file alongside `PROJECT_PROGRESS.md`. Update `CURRENT_TASK.md` after major changes and upon completion of the active task.
> - `PROJECT_PROGRESS.md` = overall project roadmap, setup, versions, and session history.
> - `CURRENT_TASK.md` = active task focus, files in play, decisions, and immediate next steps.

**Last Updated:** 2026-12-30  
**Status:** Ready for Next Frontend Section / Page  

---

## 1. Active Task Focus
- **Completed Recently:**
  - Home Page (`/`): `AnnouncementBar`, `Navbar`, `HeroSection` (50/50 split, transparent peacock watermark + transparent boxes cutout, GSAP reveal synced to `LoadingScreen`), and `AboutPreview` (`WELCOME TO UNIQ PRINTERS — Quality You Can Trust.` with `"Learn More →"` to `/about`).
  - About Us Page (`/about`): GSAP ScrollTrigger storytelling (`Introduction → Our Story → Print / Package / Protect / Deliver → Our Foundation → Contact CTA`), using distinct copy from `ABOUT_CONTENT` in `src/lib/constants/content.ts`.
  - Removed the sub-pixel green line below the wavy SVG transition in both `AboutPreview.tsx` and `AboutStory.tsx`.
- **Awaiting Next Instruction:** Choose the next section/page to design and build (e.g., **Products (8 categories)**, **Services**, **Infrastructure**, **Certificate**, **Contact**, or **Quote Cart / RFQ**).

---

## 2. Key Files Currently in Play
- `FRONTEND/src/lib/constants/content.ts` — Centralized text constants (`BRAND_CONTENT`, `ANNOUNCEMENT_CONTENT`, `HOME_CONTENT`, `ABOUT_PREVIEW_CONTENT`, `ABOUT_CONTENT`, `COMPANY_CAPABILITIES`, `PAGE_TITLES`).
- `FRONTEND/src/lib/constants/site.ts` — Navigation items (`MAIN_NAV_ITEMS`) & 8 product categories (`PRODUCT_CATEGORIES`).
- `FRONTEND/src/app/page.tsx` — Home page (`HeroSection` + `AboutPreview`).
- `FRONTEND/src/components/home/HeroSection.tsx` — Uses `/images/common/hero-peacock-bg.png` and `/images/common/hero-boxes-showcase.png`.
- `FRONTEND/src/components/home/AboutPreview.tsx` — Home scroll preview linking to `/about`.
- `FRONTEND/src/components/about/AboutStory.tsx` — Full `/about` storytelling page using `/images/about/step-01-print.jpg` through `step-04-deliver.jpg`.

---

## 3. Immediate Next Steps
- [ ] Confirm which page/section to build next (**Products**, **Services**, **Infrastructure**, **Certificate**, **Contact**, or **Quote**).
- [ ] Keep all copy in `FRONTEND/src/lib/constants/content.ts` and maintain responsive + GSAP `prefers-reduced-motion` standards.
- [ ] Update both `CURRENT_TASK.md` and `PROJECT_PROGRESS.md` after major changes or task completion.
