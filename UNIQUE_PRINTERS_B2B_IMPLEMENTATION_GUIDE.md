6# Unique Printers — B2B Implementation Guide (2-Member Team)

> **Scope:** **100% B2B Quotation-Based Website** (NO B2C e-commerce for now)  
> **Goal:** Win large bulk clients (bakeries, restaurants, sweet shops, ice cream brands, cafes, FMCG/gifting brands) through a fast, trustworthy quotation system  
> **Confirmed Stack:** Next.js (`FRONTEND/`) + Express.js (`BACKEND/`) + Supabase (Database, Storage & Admin Auth)  
> **Team Size:** 2 Developers (Member A + Member B)  
> **Format Note:** Zero Mermaid diagrams — only clean tables, numbered steps, and plain-text flow blocks so every editor renders it cleanly.

---

## Table of Contents
1. [Answers to Your 3 Core Doubts](#1-answers-to-your-3-core-doubts)
   - [Doubt 1: Is Client Login Necessary?](#doubt-1-is-client-login-necessary-or-can-anyone-fill-the-quote)
   - [Doubt 2: What is RFQ? How Ordering & Post-Submit Response Works](#doubt-2-what-is-rfq-how-clients-quote-and-what-happens-after)
   - [Doubt 3: How to Manage Bills & Invoice Generation](#doubt-3-how-to-manage-bills-and-invoice-generation)
2. [Unique Printers — Full Breakdown of Your 8 Product Categories](#2-unique-printers--full-breakdown-of-your-8-product-categories)
3. [Complete Site Map (B2B Only)](#3-complete-site-map-b2b-only)
4. [Exact Tech Stack & Versions to Install](#4-exact-tech-stack--versions-to-install)
5. [Supabase Database Tables (Ready-to-Use Blueprint)](#5-supabase-database-tables-ready-to-use-blueprint)
6. [Shared REST API Contract (So Both Developers Don't Block Each Other)](#6-shared-rest-api-contract)
7. [2-Member Team Plan & 6-Week Schedule](#7-2-member-team-plan--6-week-schedule)
8. [Git Workflow & Environment Rules for 2 Developers](#8-git-workflow--environment-rules-for-2-developers)
9. [Ready-to-Copy Admin Response Templates](#9-ready-to-copy-admin-response-templates)

---

## 1. Answers to Your 3 Core Doubts

### Doubt 1: Is Client Login Necessary, or Can Anyone Fill the Quote?

**Short Answer: NO — do NOT force client login to submit a quote.**

| User Type | Login Required? | Why? |
| :--- | :--- | :--- |
| **Public B2B Visitor (New Client)** | **NO (Guest RFQ)** | Large bakery/restaurant owners are busy. If you put a signup/login wall in front of the quote form, **50–70% will leave immediately** and just message a competitor on WhatsApp. |
| **Client Tracking an Existing Quote** | **NO (Secret Link)** | After submitting a quote, email/WhatsApp them a private tracking link like `/track/UP-2026-0042?token=abc123xyz`. They can view their quote status & download the PDF without creating a password. |
| **Unique Printers Staff / Owner (Admin)** | **YES (Supabase Auth)** | Only the owner and sales team log in at `/admin` to view enquiries, set prices, upload digital proofs, generate PDFs, and track payments. |

**Security tip for Guest RFQ (since there's no login):**
- Add **Cloudflare Turnstile** (free, invisible anti-bot check) on the quote form.
- Add **rate limiting** on `POST /api/quotes` (e.g., max 5 requests per IP per 15 minutes).
- Require a **valid phone/WhatsApp number + business name + email** so leads are serious and reachable.

*(When could you add client accounts later? Only after Unique Printers has 30+ repeat corporate clients who ask for a portal to reorder past boxes monthly.)*

---

### Doubt 2: What is RFQ? How Clients Quote, and What Happens After?

#### What does RFQ mean?
**RFQ = Request for Quotation.**  
In B2B printing, you **cannot** put one fixed price like ₹10 on a website, because the price per box changes completely based on:
- Box **size** (L × W × H)
- **Quantity** (500 boxes costs much more per piece than 10,000 boxes)
- **Paper / Board & GSM** (e.g., 300 GSM vs 400 GSM, Kraft vs White SBS, E-flute)
- **Printing colors** (Plain vs 1-color vs 2-color vs Full-color CMYK)
- **Finishing** (Matte/Gloss lamination, grease-proof coating, foil, window cut-out, embossing)
- **Delivery location** (freight depends on weight & city)

So instead of a "Buy Now / Pay Now" cart, you build a **Quote Cart (RFQ Basket)**.

#### Real-World Example of How a Client Uses Your Site
Imagine *"Royal Bake House"* wants packaging for their new branch:
1. They open **Products -> Cake Boxes**, pick `1 Kg (8×8×5 in)`, `350 GSM`, `Full-Color CMYK`, quantity `2,000`, click **"Add to Quote Cart"**.
2. They open **Products -> Paper Bags**, pick `Wide Cake Carry Bag`, `Twisted Handle`, quantity `1,000`, click **"Add to Quote Cart"**.
3. They open **Products -> Tag Cards**, pick `Thank You Card (3.5×2 in)`, quantity `2,000`, click **"Add to Quote Cart"**.
4. They click the **Quote Cart icon (3)** in the top bar -> review all 3 items -> fill Business Name, Phone/WhatsApp, Email, City/Pincode, optional GSTIN, upload their logo PDF (or tick *"I need design help"*), and click **"Request Quote"**.
5. They immediately see: *"Thank you! Your Quote ID is **UP-2026-0042**. Our team will reply within 4 business hours."*

#### Step-by-Step: What Happens AFTER the Client Submits?

```text
[1. CLIENT SUBMITS RFQ]
        |
        v  (Automatic — happens in seconds)
[2. SYSTEM SAVES TO SUPABASE + GENERATES QUOTE CODE (UP-2026-0042)]
    - Sends instant confirmation Email to CLIENT (with tracking link)
    - Sends instant alert Email to ADMIN (with summary + link to /admin)
        |
        v  (Within 2–4 business hours — human step)
[3. ADMIN OPENS /admin/quotes -> REVIEWS REQUEST]
    - Checks box sizes, GSM, quantities, artwork file, delivery city
    - Calls/WhatsApps client ONLY if a spec is missing or unclear
    - Enters: Unit Price per item, Setup/Die/Plate cost (if new),
              Delivery charge, GST % (12% / 18% as applicable), Validity (e.g. 15 days)
        |
        v
[4. ADMIN CLICKS "GENERATE & SEND QUOTE PDF"]
    - Backend creates a branded PDF Quotation (UP-2026-0042)
    - Saves PDF to Supabase Storage
    - Emails PDF to client + gives Admin a "Share on WhatsApp" button
    - Status changes: NEW  --->  QUOTED
        |
        v
[5. CLIENT REVIEWS & NEGOTIATES (IF NEEDED)]
    - If client changes qty (e.g., 2,000 -> 5,000), Admin creates Revision v2
    - Status: QUOTED  --->  NEGOTIATING  --->  APPROVED
        |
        v
[6. PROFORMA INVOICE (PI) + ADVANCE PAYMENT]
    - Admin sends Proforma Invoice asking for advance (typically 50% for custom print)
    - Client pays via Bank Transfer (NEFT/RTGS/IMPS) or UPI
    - Admin marks payment in panel: Advance Received (records UTR/Ref # & date)
    - Status: AWAITING_ADVANCE  --->  ADVANCE_PAID
        |
        v
[7. DIGITAL ARTWORK PROOF APPROVAL (CRITICAL!)]
    - Designer prepares flat die-line + artwork mockup PDF
    - Sends proof to client; NO PRINTING starts until client approves in writing
    - Status: PROOF_SENT  --->  PROOF_APPROVED
        |
        v
[8. PRODUCTION & QUALITY CHECK]
    - Printing -> Lamination/Coating -> Die-Cutting -> Pasting/Folding -> Packing
    - Status: IN_PRODUCTION  --->  QC_READY
        |
        v
[9. BALANCE PAYMENT + DISPATCH + FINAL GST TAX INVOICE]
    - Client clears remaining 50% (or agreed credit terms for big corporate clients)
    - Admin issues final GST Tax Invoice (see Doubt 3 below)
    - Admin enters courier/transport name, LR/Tracking #, dispatch date
    - Status: DISPATCHED  --->  COMPLETED
        |
        v
[10. FOLLOW-UP & REORDER]
    - 15–30 days later, sales calls: "Running low on boxes? We can repeat UP-2026-0042!"
```

#### Quote Status Pipeline (Exact Values for Database & Admin UI)

| Status | Meaning | Who Acts Next? |
| :--- | :--- | :--- |
| `NEW` | Just submitted from website | Admin |
| `CONTACTED` | Admin called/messaged to clarify specs | Admin / Client |
| `QUOTED` | PDF quotation sent to client | Client |
| `REVISED` | Updated quote version sent after negotiation | Client |
| `APPROVED` | Client accepted price & terms | Admin (send PI) |
| `AWAITING_ADVANCE` | Proforma Invoice sent, waiting for payment | Client |
| `PROOF_PENDING` | Advance paid, artwork proof sent for sign-off | Client |
| `IN_PRODUCTION` | Proof approved, boxes being printed/cut | Factory |
| `DISPATCHED` | Balance cleared (or credit approved), shipped | Courier |
| `COMPLETED` | Delivered + final GST Tax Invoice issued | Done |
| `CANCELLED` / `LOST` | Client declined or went silent | Archive |

---

### Doubt 3: How to Manage Bills and Invoice Generation?

In Indian B2B printing, **3 different documents** exist. Mixing them up causes tax problems with your CA!

| # | Document | When Is It Issued? | Is It a Legal GST Bill? | Where to Generate It? |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Quotation / Estimate** | When responding to an RFQ (before order confirmation) | **NO** | **Inside our Express Admin Panel** (PDF) |
| **2** | **Proforma Invoice (PI)** | When client approves the quote & you ask for 50% advance | **NO** (just a payment request) | **Inside our Express Admin Panel** (PDF) |
| **3** | **GST Tax Invoice** | When goods are dispatched / final sale is completed | **YES (Official Tax Bill)** | **Dedicated GST Billing App** (Zoho Invoice Free / Vyapar / myBillBook / Tally) |

#### Why Should a Startup NOT Build a Full GST Accounting System Inside the Website?
Building full GST accounting from scratch means handling:
- Sequential FY invoice numbering (`UP/26-27/0001` — cannot skip or delete numbers legally!)
- Credit notes & debit notes (if boxes are damaged/returned)
- **CGST + SGST** (same state) vs **IGST** (different state) splits
- E-way bills (required in India when consignment value exceeds ₹50,000 for inter-state / state thresholds)
- E-invoicing rules (if turnover crosses threshold)
- GSTR-1 & GSTR-3B JSON/Excel exports for the CA

#### The Smart, Startup-Friendly Billing Architecture
1. **In Our Website Admin Panel (`/admin/quotes`):**
   - Generate crisp branded **PDF Quotations** and **Proforma Invoices**.
   - Track simple **Payment Ledger Records** per order:
     - Total Quoted Amount (₹)
     - Advance Paid (₹), Date, Mode (`UPI / NEFT / RTGS / Cheque`), UTR/Reference #
     - Balance Due (₹)
     - Final Payment Paid (₹), Date, Reference #
     - Field to store the **External Tax Invoice Number** (e.g., `INV/26-27/0014`) + upload the final Tax Invoice PDF generated by their billing app so everything stays linked in one place!
2. **In Zoho Invoice (Free Forever for SMEs) / Vyapar / Tally:**
   - Unique Printers creates the actual **GST Tax Invoice**, E-way bill (if needed), and shares monthly reports directly with their **Chartered Accountant (CA)**.
   - Confirm exact **HSN codes & GST rates** with Unique Printers' CA before printing quotes! *(Common reference starting point to verify with their CA: paperboard folding/corrugated cartons generally fall under Chapter `4819`, paper bags under `4819`, printed cards/tags under `4911` / `4821` — always confirm current exact GST slab with the CA, do NOT hardcode tax rates in the frontend!)*

---

## 2. Unique Printers — Full Breakdown of Your 8 Product Categories

Below is the structured catalog to seed into Supabase so your website feels **genuinely built by packaging experts** (not generic copy-paste cards).

> **Important:** Confirm exact sizes, GSM ranges, and MOQs with Unique Printers' owner before launch — values below are industry-standard placeholders to help you structure the database and UI cleanly.

| # | Category Name | Slug | Best Target Clients (B2B) | Typical Variants / Specs to Show | Key Customization Options | Suggested Photo Shots |
| :- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Food & Sweet Boxes** | `food-sweet-boxes` | Sweet shops (mithai), bakeries, restaurants, cloud kitchens, catering | Laddu/mithai boxes (250g, 500g, 1kg), burger/sandwich/wrap/fries boxes, meal trays, biryani/takeaway boxes | Food-grade virgin board, grease/oil-resistant inner coating, steam vents, window cut-out, cavity dividers/inserts, CMYK food-safe ink | Closed top, open view showing food-safe interior, filled with sweets/burger |
| 2 | **Micro-Flute Boxes** | `micro-flute-boxes` | Pizza brands, heavy meal deliveries, electronics, D2C shipping, bulk bakeries | E-flute & F-flute corrugated printed boxes; tuck-top mailers, pizza boxes (8", 10", 12", 14"), heavy takeaway combos | Outer top-print or inside+outside print, Kraft or White top liner, high crush strength, custom die-cut locks, ventilation slots | Side zoom showing thin E/F-flute wave edge, stacked strength shot, flat-shipped shot |
| 3 | **Ice Cream Boxes** | `ice-cream-boxes` | Ice cream parlors, dessert brands, dairy companies, gelato shops | Party-pack tubs/cartons (500 ml, 750 ml, 1 L), family packs, stick/bar cartons, waffle cone sleeves | Moisture & freezer-resistant barrier coating (PE/food-grade), cold-chain adhesive, vivid gloss/matte printing | Box with frosty/condensation resistance cue, open carton, full family-size lineup |
| 4 | **Mono Cartons** | `mono-cartons` | FMCG brands, snack makers, cookies, pastries, pharma, cosmetics | Reverse Tuck-End (RTE), Straight Tuck-End (STE), Lock-Bottom / Crash-Lock cartons (250–400 GSM SBS/FBB/Kraft) | Spot UV, drip-off, metallic foil stamping, embossing/debossing, matte/gloss lamination, window patching | Flat folded vs erected box, locking bottom close-up, premium finish close-up |
| 5 | **Paper Bags** | `paper-bags` | Bakeries, cafes, restaurants, boutiques, sweet shops, retail stores | Wide-gusset cake carry bags, vertical food takeaway bags, small gift bags (Kraft brown / White SBS / Art paper) | Twisted paper handles, flat handles, braided cotton rope handles, reinforced base card, 1-color to full CMYK + lamination | Side gusset showing cake-box fit, handle strength close-up, front logo print |
| 6 | **Tag Cards** | `tag-cards` | Bakeries, home bakers, sweet boxes, boutiques, gift brands, restaurants | Hang tags, thank-you/loyalty cards, cake-box belly bands/sleeves, QR menu cards, box seal stickers/inserts | Die-cut shapes (round, scallop, arched), string/eyelet punch, foil stamping, double-sided print, QR code integration | Card paired on a box/bag handle, texture close-up, stack of printed tags |
| 7 | **Rigid Boxes** | `rigid-boxes` | Luxury sweet brands, chocolate makers, Diwali/wedding hampers, perfume/corporate gifting | Magnetic flip-top, 2-piece lid & base, drawer/slider box, collapsible rigid box (1.5–3 mm kappa/greyboard) | Soft-touch lamination, velvet/EVA foam/paper cavity inserts, gold/rose-gold hot foil, ribbon pulls, debossing | Magnetic snap open angle, thick board edge zoom, luxury hamper open view |
| 8 | **Cake Boxes** | `cake-boxes` | Bakeries, pastry shops, home bakers, cafe chains, celebration stores | 0.5 kg (7×7×4 in), 1 kg (8×8×5 / 9×9×6 in), 2 kg (10×10×5 / 12×12×5 in), Tall/Tier cake boxes, cupcake/brownie boxes, cake bases | Clear PET window (optional), one-piece interlocking lock, handle-top carry box, extra-strong base, food-safe CMYK print | Closed with window, open flat-lock assembly, tall cake clearance shot |

### Smart Cross-Sell Grouping (Show on Product Pages!)
When a buyer views one product, show **"Frequently Quoted Together"**:
- Viewing **Cake Boxes** → suggest **Paper Bags (wide gusset)** + **Tag Cards**
- Viewing **Food & Sweet Boxes** → suggest **Tag Cards** + **Paper Bags** + **Rigid Boxes**
- Viewing **Mono Cartons** → suggest **Micro-Flute Boxes** (outer shipping carton!) + **Tag Cards**
- Viewing **Ice Cream Boxes** → suggest **Micro-Flute Boxes** + **Tag Cards**

*(This directly increases average B2B order value — one quote becomes 3–4 items!)*

---

## 3. Complete Site Map (B2B Only)

### Public Website Routes (No Login)
| Route | Page | Purpose |
| :--- | :--- | :--- |
| `/` | Home | Hero, 8-category showcase, *"How B2B Ordering Works"*, Industries served, Custom Branding preview, Sample Kit CTA, FAQs |
| `/products` | All Products Catalog | Filter by Category (8 items), Material, Finish, Search |
| `/products/[category-slug]` | Category Page | Dedicated SEO landing page (e.g. `/products/cake-boxes`, `/products/rigid-boxes`) |
| `/products/[category-slug]/[product-slug]` | Product Detail Page | Gallery, specs table, variant/size selector, print/finish options, Qty input, **Add to Quote Cart**, **Ask on WhatsApp** |
| `/custom-packaging` | Custom Printing Guide | Printing methods (CMYK, Foil, Emboss, Lamination), ink safety, artwork file guide, *"Need design help?"* |
| `/sample-kit` | Request Sample Kit | Short form so serious buyers can test paperboard/box quality before ordering bulk |
| `/quote` | Quote Cart & RFQ Form | Multi-item basket + standalone custom-box enquiry + file upload + submit |
| `/track/[quoteCode]` | Quote Status Tracker | Accessed via secret link (`?token=...`) from email/WhatsApp — shows status & PDF download |
| `/about` | About Unique Printers | Startup mission, quality standards, machinery/process, honest trust pillars |
| `/contact` | Contact Us | Address, map, business hours, phone/WhatsApp, email, quick enquiry |
| `/policies/*` | Policies | Shipping & Dispatch SLA, Proof Approval Policy, Cancellation, Privacy, Terms |

### Admin Panel Routes (Supabase Auth Login Required)
| Route | Page | Purpose |
| :--- | :--- | :--- |
| `/admin/login` | Admin Login | Email + Password login via Supabase Auth |
| `/admin` | Dashboard Overview | New RFQs count, Pending Quotes, Active Production, Total Quoted Value, Recent Leads |
| `/admin/quotes` | RFQ Pipeline Table | Filter by status, search by code/business/phone, export CSV |
| `/admin/quotes/[id]` | Quote Detail & Builder | Review specs & artwork, set unit prices/GST/delivery, generate **PDF Quote** & **Proforma Invoice**, update status, log advance/balance payments, upload final Tax Invoice PDF, one-click WhatsApp share |
| `/admin/samples` | Sample Kit Requests | Manage sample kit leads |
| `/admin/products` | Product Manager | Add/Edit/Disable products, manage 8 categories, sizes/variants, MOQs, upload images |
| `/admin/settings` | Company Settings | Quote prefix, default terms, GSTIN, bank/UPI details shown on PDF Quotation/PI, notification email |

---

## 4. Exact Tech Stack & Versions to Install

> **Your Current Local Machine Check:**  
> We checked your system: **Node.js `v20.19.6`**, **npm `10.8.2`**, **Git `2.46.0`**.  
> Good news: `Node v20.19.6` satisfies Next.js 16's minimum (`>=20.9.0`). Make sure **your teammate** has **Node `v20.19+`** (or both install the same latest LTS like Node `22`/`24`/`26` via `nvm-windows` so you never get "works on my machine" errors!).

### Why We Use `@supabase/supabase-js` Directly (Instead of Prisma)
For a **2-member startup team using Supabase**, using `@supabase/supabase-js` inside Express gives you:
1. **Postgres queries** (fast, zero pooler/PgBouncer headache!)
2. **Supabase Storage** (product images bucket + private artwork PDF bucket + quote PDFs bucket)
3. **Supabase Auth** (admin login with built-in password hashing & JWT verification)
4. **One single SDK, zero extra ORM config!**

*(Alternative: If you two strongly prefer an ORM with migration files, pin `prisma@7` + `@prisma/client@7` — do NOT mix latest unpinned Prisma 8 RC with guides written for v6/v7.)*

---

### A. Frontend Packages (`FRONTEND/`)

| Package | Exact Version to Pin | Purpose |
| :--- | :--- | :--- |
| `next` | `16.5.x` (`16.5.3`) | App Router framework, SEO, SSR/SSG, image optimization |
| `react` / `react-dom` | `19.3.x` (`19.3.1`) | React runtime matching Next.js 16 |
| `tailwindcss` | `4.3.x` (`4.3.5`) | Utility-first styling (mobile-first B2B UI) |
| `typescript` | `5.9.x` | **Pin 5.9.x** for rock-solid compatibility across Next.js, ESLint & IDE plugins (avoid TS 7 Go compiler API changes for now) |
| `lucide-react` | `^1.96.0` | Clean SVG icons |
| `zustand` | `^5.1.1` | Quote Cart state persisted in `localStorage` |
| `react-hook-form` | `^7.94.0` | Performant multi-field RFQ & admin forms |
| `zod` | `^4.6.7` | Form & schema validation |
| `@hookform/resolvers` | `^5.2.0` (must be `>=5.x` for Zod 4!) | Connects Zod 4 to React Hook Form |
| `@supabase/supabase-js` | `^2.121.0` | Admin login session on client (using ONLY anon key!) |
| `clsx` + `tailwind-merge` | latest | Clean conditional Tailwind classes (used by shadcn/ui) |

#### Setup Commands for `FRONTEND/`
Run inside `UNIQ PRINTERS/FRONTEND`:

```powershell
# 1. Create Next.js app in the current FRONTEND folder
npx create-next-app@16.5.3 . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

# 2. Pin TypeScript 5.9 for guaranteed ecosystem stability
npm install -D typescript@5.9

# 3. Install core B2B frontend dependencies
npm install lucide-react@^1.96.0 zustand@^5.1.1 react-hook-form@^7.94.0 zod@^4.6.7 @hookform/resolvers@^5.2.0 @supabase/supabase-js@^2.121.0 clsx tailwind-merge
```

*(Optional UI helper: after install, run `npx shadcn@latest init` to pull clean Button, Input, Select, Dialog, Table, Badge, Accordion, Sheet/Drawer components.)*

---

### B. Backend Packages (`BACKEND/`)

| Package | Exact Version to Pin | Purpose |
| :--- | :--- | :--- |
| `express` | `^5.3.0` | REST API (Express 5 natively catches async errors!) |
| `@supabase/supabase-js` | `^2.121.0` | Database queries, Storage uploads/signed URLs, Admin JWT check (uses **Service Role Key** — backend ONLY!) |
| `zod` | `^4.6.7` | Request body & query validation (same version as frontend!) |
| `cors` | `^2.8.6` | Allow only your frontend domain(s) |
| `helmet` | `^9.0.0` | Secure HTTP headers |
| `express-rate-limit` | `^8.7.6` | Spam protection on RFQ/Sample/Login endpoints |
| `multer` | `^2.5.0` | Memory-buffered multipart uploads for artwork files (`PDF/AI/PNG/JPG`) before pushing to Supabase Storage |
| `resend` | `^6.50.0` | Transactional emails (confirmation to buyer + alert to admin + quote PDF link) |
| `@react-pdf/renderer` | `^4.9.2` | Generate branded **Quotation & Proforma Invoice PDFs** cleanly in Node (no heavy Chromium needed on cheap hosting!) |
| `dotenv` | latest (`^16` or `^17`) | Load `.env` variables locally |
| `typescript` | `5.9.x` | Same TS version as frontend |
| `tsx` | `^4.23.16` | Fast dev server (`tsx watch src/server.ts`) |
| `@types/*` | matching majors | `@types/node`, `@types/express`, `@types/cors`, `@types/multer` |

#### Setup Commands for `BACKEND/`
Run inside `UNIQ PRINTERS/BACKEND`:

```powershell
# 1. Initialize Node project
npm init -y

# 2. Install runtime dependencies
npm install express@^5.3.0 @supabase/supabase-js@^2.121.0 zod@^4.6.7 cors@^2.8.6 helmet@^9.0.0 express-rate-limit@^8.7.6 multer@^2.5.0 resend@^6.50.0 @react-pdf/renderer@^4.9.2 dotenv

# 3. Install dev dependencies (TypeScript 5.9 + tsx)
npm install -D typescript@5.9 tsx@^4.23.16 @types/node @types/express @types/cors @types/multer

# 4. Initialize tsconfig.json
npx tsc --init
```

*(Note: If you use `@react-pdf/renderer` with JSX `.tsx` templates for the PDF quote inside `BACKEND/`, set `"jsx": "react-jsx"` in `BACKEND/tsconfig.json` and install `react` in `BACKEND/` — or keep PDF templates simple React element calls.)*

### C. Supabase & External Services
| Service | Tier | Cost | Use |
| :--- | :--- | :--- | :--- |
| **Supabase** | Free Tier | ₹0 | PostgreSQL DB + Auth (admin users) + Storage buckets |
| **Resend** | Free Tier (3,000 emails/mo) | ₹0 | RFQ confirmations, admin alerts, quote emails |
| **Cloudflare Turnstile** | Free | ₹0 | Anti-spam check on RFQ & Sample Kit forms |
| **Frontend Hosting** | Vercel / Cloudflare Pages | ₹0 – ₹1,700/mo | Check commercial terms before launch |
| **Backend Hosting** | Render / Railway / Fly.io / VPS | ₹0 – ₹700/mo | Express API + PDF generation |
| **GST Billing App** | Zoho Invoice Free / Vyapar / Tally | ₹0 (Zoho Invoice Free) | Official GST Tax Invoices & CA reports |

---

## 5. Supabase Database Tables (Ready-to-Use Blueprint)

Create these **8 clean tables** inside Supabase SQL Editor (and store the `.sql` file in `BACKEND/sql/001_schema.sql` so both devs share it via Git!):

### Table 1: `categories`
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | `default gen_random_uuid()` |
| `name` | `text` | e.g., `Cake Boxes`, `Micro-Flute Boxes` |
| `slug` | `text` unique | e.g., `cake-boxes` |
| `short_description` | `text` | Shown on homepage cards |
| `image_url` | `text` | From Supabase public bucket |
| `sort_order` | `int` | Control display order (1–8) |
| `is_active` | `boolean` | `default true` |
| `created_at` | `timestamptz` | `default now()` |

### Table 2: `products`
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `category_id` | `uuid` FK | References `categories(id)` |
| `name` | `text` | e.g., `1 Kg Interlocking Cake Box` |
| `slug` | `text` unique | URL slug |
| `description` | `text` | Full B2B description & use-cases |
| `hsn_code` | `text` nullable | Confirmed by CA (e.g., `4819`) |
| `min_order_qty` | `int` | e.g., `500` |
| `lead_time_days` | `int` | e.g., `7` |
| `default_materials` | `jsonb` | e.g., `["SBS Paperboard", "Virgin Kraft"]` |
| `default_finishes` | `jsonb` | e.g., `["Matte Lamination", "Gloss", "Spot UV"]` |
| `images` | `jsonb` | Array of `{ url, alt, isPrimary }` |
| `is_featured` | `boolean` | Highlight on homepage |
| `is_active` | `boolean` | Soft delete / hide |
| `created_at` | `timestamptz` | |

### Table 3: `product_variants` (Standard Sizes per Product)
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `product_id` | `uuid` FK | References `products(id)` |
| `label` | `text` | e.g., `1 Kg — 8 × 8 × 5 in` |
| `dimensions` | `text` | `8×8×5 in` |
| `gsm_options` | `jsonb` | e.g., `["300 GSM", "350 GSM", "400 GSM"]` |
| `min_order_qty` | `int` nullable | Overrides product MOQ if set |
| `is_active` | `boolean` | |

### Table 4: `quote_requests` (Main RFQ Header)
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `quote_code` | `text` unique | Human ID: `UP-2026-0001` |
| `tracking_token` | `text` unique | Random token for secret `/track/` link (no login!) |
| `business_name` | `text` | Required |
| `contact_name` | `text` | Required |
| `phone` | `text` | WhatsApp/phone (Required) |
| `email` | `text` | Required |
| `city` | `text` | Required |
| `state` | `text` | Helps determine CGST+SGST vs IGST |
| `pincode` | `text` | Required |
| `gstin` | `text` nullable | Optional at RFQ time |
| `target_delivery_date` | `date` nullable | Spots urgent orders |
| `status` | `text` | `NEW`, `QUOTED`, `APPROVED`, `IN_PRODUCTION`, `DISPATCHED`, etc. |
| `client_notes` | `text` nullable | Buyer message |
| `admin_notes` | `text` nullable | Internal only (never expose publicly!) |
| `subtotal` | `numeric(12,2)` | Filled by admin when pricing |
| `setup_charge` | `numeric(12,2)` | Die/plate charge if applicable |
| `shipping_charge` | `numeric(12,2)` | Freight estimate |
| `gst_percent` | `numeric(5,2)` | Editable by admin (verify with CA) |
| `gst_amount` | `numeric(12,2)` | Calculated |
| `total_amount` | `numeric(12,2)` | Grand total |
| `quote_valid_until` | `date` nullable | e.g., 15 days from quote date |
| `quote_pdf_path` | `text` nullable | Supabase storage path |
| `proforma_pdf_path` | `text` nullable | Supabase storage path |
| `external_invoice_no` | `text` nullable | From Zoho Invoice / Tally / Vyapar |
| `external_invoice_pdf_path` | `text` nullable | Uploaded final GST bill PDF |
| `courier_name` | `text` nullable | Filled at dispatch |
| `tracking_number` | `text` nullable | LR / AWB number |
| `created_at` | `timestamptz` | |
| `updated_at` | `timestamptz` | |

### Table 5: `quote_items` (Each Box Requested Inside an RFQ)
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `quote_id` | `uuid` FK | References `quote_requests(id)` |
| `product_id` | `uuid` FK nullable | Null if purely custom box |
| `product_name_snapshot` | `text` | Saved text so old quotes never break |
| `size_selected` | `text` | Variant label OR custom L×W×H |
| `material_selected` | `text` | e.g., `Virgin Kraft` / `SBS` / `E-Flute` |
| `gsm_selected` | `text` | e.g., `350 GSM` |
| `print_option` | `text` | `PLAIN`, `1_COLOR`, `2_COLOR`, `FULL_CMYK` |
| `finish_option` | `text` | `NONE`, `MATTE`, `GLOSS`, `FOIL`, `GREASE_RESIST` |
| `has_window` | `boolean` | `default false` |
| `quantity` | `int` | Required |
| `needs_design_help` | `boolean` | `default false` |
| `artwork_file_path` | `text` nullable | Private Supabase Storage path |
| `quoted_unit_price` | `numeric(10,2)` | Set by admin |
| `line_total` | `numeric(12,2)` | `quantity * quoted_unit_price` |

### Table 6: `quote_payments` (Simple Advance & Balance Ledger)
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `quote_id` | `uuid` FK | References `quote_requests(id)` |
| `payment_type` | `text` | `ADVANCE`, `BALANCE`, `FULL` |
| `amount` | `numeric(12,2)` | Amount received |
| `payment_mode` | `text` | `UPI`, `NEFT`, `RTGS`, `IMPS`, `CHEQUE`, `CASH` |
| `reference_no` | `text` | UTR / Transaction ID |
| `paid_on` | `date` | |
| `note` | `text` nullable | |
| `created_at` | `timestamptz` | |

### Table 7: `sample_requests`
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `business_name`, `contact_name`, `phone`, `email`, `city`, `pincode` | `text` | |
| `interested_categories` | `jsonb` | Array of category slugs |
| `notes` | `text` nullable | |
| `status` | `text` | `NEW`, `CONTACTED`, `SENT`, `CONVERTED` |
| `created_at` | `timestamptz` | |

### Table 8: `company_settings` (Single-row config for PDF Quotes/PIs)
- `company_name`, `tagline`, `address`, `state`, `phone`, `whatsapp`, `email`, `gstin`, `bank_name`, `account_no`, `ifsc`, `upi_id`, `default_terms`, `quote_validity_days`

### Supabase Storage Buckets (Create 2!)
1. **`product-images`** (**PUBLIC**) — Box & category photos (fast CDN display).
2. **`quote-documents`** (**PRIVATE**) — Client artwork files, generated Quotation PDFs, Proforma PDFs, Digital Proofs, and uploaded GST Tax Invoices (only accessible via Express backend **signed URLs** with expiry!).

> **Security Rule (Super Important!):**  
> Enable **Row Level Security (RLS)** on ALL tables. Never put `SUPABASE_SERVICE_ROLE_KEY` in `FRONTEND/`! Only `BACKEND/` holds the Service Role Key.

---

## 6. Shared REST API Contract

Agree on these exact endpoints on Day 1 so **Member A (Frontend)** and **Member B (Backend)** work in parallel cleanly:

### Public Endpoints
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Check server status |
| `GET` | `/api/categories` | All 8 active categories (ordered by `sort_order`) |
| `GET` | `/api/products` | List products (query: `?category=&search=&featured=true`) |
| `GET` | `/api/products/:slug` | Single product + variants + related cross-sell products |
| `POST` | `/api/uploads/artwork` | Upload 1 artwork file (`multipart/form-data`, max 15 MB, PDF/AI/EPS/PNG/JPG) -> returns `{ filePath }` |
| `POST` | `/api/quotes` | Submit guest RFQ (items array + business details + Turnstile token) -> returns `{ quoteCode, trackingToken }` |
| `GET` | `/api/quotes/track/:quoteCode?token=...` | Client checks quote status + downloads signed PDF quote/PI (hides `admin_notes`!) |
| `POST` | `/api/samples` | Submit Sample Kit request |

### Admin Endpoints (Header: `Authorization: Bearer <supabase_access_token>`)
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/admin/dashboard` | Summary counters + recent quotes |
| `GET` | `/api/admin/quotes` | List RFQs (query: `?status=&search=&page=`) |
| `GET` | `/api/admin/quotes/:id` | Full RFQ + items + signed artwork URLs + payments |
| `PATCH` | `/api/admin/quotes/:id` | Update status, admin notes, unit prices, GST, shipping, dispatch tracking |
| `POST` | `/api/admin/quotes/:id/pdf` | Generate `{ type: "QUOTE" | "PROFORMA" }` PDF, upload to private bucket, return signed URL |
| `POST` | `/api/admin/quotes/:id/send-email` | Send quote PDF + tracking link to client via Resend |
| `POST` | `/api/admin/quotes/:id/payments` | Log advance/balance payment |
| `POST` | `/api/admin/quotes/:id/invoice-upload` | Attach final GST Tax Invoice PDF + `external_invoice_no` |
| `GET` | `/api/admin/quotes/export` | Download CSV of RFQs |
| `POST/PATCH/DELETE` | `/api/admin/products` (`/:id`) | Manage catalog & variants |
| `POST/PATCH` | `/api/admin/categories` (`/:id`) | Manage 8 categories |
| `GET/PATCH` | `/api/admin/samples` (`/:id`) | Manage sample kit requests |
| `GET/PATCH` | `/api/admin/settings` | Company details & bank/UPI for PDFs |

---

## 7. 2-Member Team Plan & 6-Week Schedule

Clean split with **almost zero merge conflicts**:
- **Member A (Frontend Owner)** works strictly inside `FRONTEND/`
- **Member B (Backend & Infra Owner)** works strictly inside `BACKEND/` + Supabase Dashboard

### Weekly Split

| Week | Member A — Frontend (`FRONTEND/`) | Member B — Backend & Supabase (`BACKEND/`) | Joint Milestone |
| :--- | :--- | :--- | :--- |
| **Week 1** | Initialize Next.js 16 + Tailwind 4 + TS 5.9 + shadcn/ui. Build Navbar, Footer, Floating WhatsApp button, Home page wireframe using mock JSON matching Section 6. | Create Supabase project, run `001_schema.sql`, create 2 Storage buckets, seed the **8 product categories**, create Express 5 + TS 5.9 + Supabase starter + `/api/health`. | Repo setup, `.env.example` shared, API JSON locked. |
| **Week 2** | Build `/products`, `/products/[category-slug]`, and Product Detail Page (variant/GSM/print/finish selectors + cross-sell row + Zustand Quote Cart drawer). | Build public APIs: `GET /categories`, `GET /products`, `GET /products/:slug`, `POST /uploads/artwork` (strict MIME + size validation), `POST /samples`. | Public catalog connected to live Supabase data! |
| **Week 3** | Build `/quote` (Quote Cart + standalone custom-box RFQ + artwork upload + Turnstile), `/track/[quoteCode]`, `/sample-kit`, `/custom-packaging`. | Build `POST /quotes` (Zod validation, `UP-2026-XXXX` generator, secret token, rate limit, Turnstile verify), `GET /quotes/track`, Resend email alerts (client + admin). | End-to-end Guest RFQ submission works! |
| **Week 4** | Build `/admin/login`, `/admin` Dashboard, `/admin/quotes` table, and `/admin/quotes/[id]` pricing/status/payment UI. | Build Admin Auth middleware (verify Supabase JWT), all `/api/admin/quotes/*` routes, payment logging, CSV export, and **@react-pdf/renderer** Quotation & Proforma PDF generator. | Admin can price & send real PDF quotes! |
| **Week 5** | Build `/admin/products`, `/admin/samples`, `/admin/settings`, `/about`, `/contact`, `/policies/*`. Add SEO metadata, OpenGraph, sitemap. | Build `/api/admin/products/*`, `/api/admin/categories/*`, `/api/admin/samples/*`, `/api/admin/settings`, invoice PDF upload, signed URL hardening. | Full feature-complete staging demo for client! |
| **Week 6** | Mobile QA (360px–430px Android screens!), Lighthouse/image optimization, fix client review edits. | Deploy Express API + production Supabase backups check + domain/CORS/Resend SPF-DKIM verification + seed real client products. | **Production Launch + 5-min Admin Training Video!** |

---

## 8. Git Workflow & Environment Rules for 2 Developers

### Branch Strategy (Simple & Safe)
- `main` — always working/deployable code (never push straight to `main`!)
- `feat/fe-<task>` — Member A branches (e.g., `feat/fe-quote-cart`)
- `feat/be-<task>` — Member B branches (e.g., `feat/be-pdf-generator`)
- Open a quick Pull Request -> teammate glances over -> Merge to `main`.

### `.gitignore` Rules (Commit on Day 1!)
Never commit:
- `.env`, `.env.local`, `.env.production`
- `node_modules/`
- `.next/`, `dist/`
- Uploaded test files

Instead, commit **`.env.example`** files so both laptops know which keys exist:

**`FRONTEND/.env.example`:**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
NEXT_PUBLIC_TURNSTILE_SITE_KEY=YOUR_TURNSTILE_SITE_KEY
```

**`BACKEND/.env.example`:**
```env
PORT=5000
FRONTEND_URL=http://localhost:3000
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SECRET_SERVICE_ROLE_KEY
RESEND_API_KEY=re_xxxxxxxxxxxx
ADMIN_ALERT_EMAIL=sales@uniqueprinters.in
TURNSTILE_SECRET_KEY=YOUR_TURNSTILE_SECRET_KEY
```

### Golden Rule for 2-Person Speed
- Have a **10-minute sync every 2 days** (just 3 points: *What I finished*, *What I'm doing next*, *Any API shape change needed*).
- If either person needs to change a request/response JSON field, update **Section 6 of this file** first and tell the teammate before pushing.

---

## 9. Ready-to-Copy Admin Response Templates

Give these to Unique Printers' owner so they look polished from Day 1!

### Template A: Instant WhatsApp Reply (When RFQ Arrives)
> Hi {{contact_name}}, thank you for contacting **Unique Printers**!  
> We received your bulk quotation request **{{quote_code}}** for **{{business_name}}**.  
> Our team is reviewing your box specs and will send your formal PDF quotation within **4 business hours**.  
> You can also track your request anytime here: {{tracking_link}}

### Template B: When Sending Quotation PDF
> Hi {{contact_name}},  
> Please find attached your customized quotation **{{quote_code}}** for {{item_summary}}.  
> - Valid until: **{{valid_until}}**  
> - Estimated dispatch: **{{lead_time_days}} business days** after digital proof approval  
> - Payment terms: **50% advance** to start production, **50% before dispatch**  
> Let us know if you'd like to adjust quantities or request a sample pack before confirming!

### Template C: Digital Artwork Proof Approval Line (Protects Against Mistakes!)
> Please review spelling, logo placement, colors, contact details, and dimensions carefully.  
> **Reply "APPROVED"** to begin printing. Once approved, no changes can be made to the print run.
