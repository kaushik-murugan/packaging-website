# Unique Printers — B2B Custom Food Packaging Website Blueprint

> **Project Type:** Freelance Web Project (B2B Quotation-Based Website → Future B2C E-Commerce)  
> **Client:** Unique Printers (Startup)  
> **Core Domain:** Custom-printed boxes for **Bakeries & Fast-Food Restaurants** (Burger Boxes, Cake Boxes, Pastry Boxes, etc.)  
> **Reference Benchmark:** [Surieco — surieco.in](https://www.surieco.in/) (*"Let's Change The Way We Pack"*)  
> **Prepared:** December 2026  

---

## Quick Note on Reference Research Method

This deep dive into `surieco.in` was compiled from publicly indexed pages across Surieco's storefront, product listings, policy pages, company filings, and YouTube presence.  
> **Note:** A live visual Chrome inspection (exact CSS hex codes, live fonts, hero animations, screenshots, and interactive DOM checkout checks) could not be completed during this session because Chrome remote debugging (`chrome://inspect/#remote-debugging`) was not enabled. Those visual details are intentionally **not guessed** here; once remote debugging is enabled, a quick live visual audit can be appended.

---

## 1. Deep Dive: Reference Website Analysis (`surieco.in`)

### 1.1 Company Profile & Positioning
- **Legal Entity:** Surieco Products Private Limited (founded **2019** by Krishna Subramanian A.)
- **Background:** Linked to **Suri Graphix** (founded 2009), an established Sivakasi printing/packaging company — **critical insight:** Surieco already had manufacturing & printing authority to lean on.
- **Locations:** Registered Office & Sales/Marketing Office in **Sivakasi, Tamil Nadu, India**.
- **Tagline / Motive:** *"Let's Change The Way We Pack"* — core philosophy: *"You eat with your eyes first."* They promise to remove the hassle of sourcing food-safe, sturdy, branded packaging so food businesses can focus purely on food.
- **Core Value Proposition:**
  - Renewable, biodegradable, compostable, food-grade paperboard
  - Heat retention, steam venting, leak/grease resistance, odorless inks
  - Interlocking one-piece designs (easy assembly, safe delivery transit)
  - Full-color CMYK printing using certified food-safe inks
  - End-to-end custom packaging & bulk/wholesale supply

### 1.2 Site Architecture & Verified URL Structure
Surieco runs on **Shopify** (standard `/collections/`, `/products/`, `/pages/` URL patterns).

| Section | URL / Pattern | Purpose |
| :--- | :--- | :--- |
| Home | `/` | Brand motive, eco positioning, category showcase, bulk enquiry prompt |
| Full Catalog | `/collections/all` | Complete product directory |
| Category Collections | `/collections/<category>` | Bakery, cake, burger, cups, bowls, meat/seafood, restaurant takeaway |
| Product Detail Pages | `/products/<product>` | Size variants, pack quantities, pricing (for standard retail/small packs) |
| Custom Print | `/pages/custom-print` | Branding/logo/social-handle printing, CMYK food-safe ink details, 5–7 day custom delivery |
| About Us | `/pages/about-us` | Brand story, mission, sustainability, Sivakasi roots, **certifications** |
| Contact Us | `/pages/contact-us` | Email (`sales@surieco.in`), 3 phone/WhatsApp lines, office addresses, hours |
| Policies | Shipping, Cancellation, Privacy, Terms | Clear SLA windows, no-modification policy, refund rules |
| Blog | Not prominently active | Opportunity for Unique Printers to beat them on B2B SEO later |
| Off-site Media | YouTube (`@Surieco`) | Product showcase videos demonstrating folding, sturdiness, and custom prints |

### 1.3 Complete Product Catalog Breakdown (What Surieco Sells)

| Line | Specific Items Seen on `surieco.in` | Key Details / Sample Pricing Observed |
| :--- | :--- | :--- |
| **Bakery & Confectionery** | Cake Boxes (0.5 kg, 1 kg, 2 kg), Tall Cake Boxes, Cake Bases, Pastry Boxes, Brownie Boxes (1/4/6/9 pcs), Cupcake & Muffin Boxes (with modular inserts), Macaron Boxes (slider lids), Cookie Sleeves, Donut Boxes, Chocolate Boxes, Sweet/Laddu Boxes, Ice-Cake Boxes | Plain cake boxes: **0.5 kg** (7×7×4 in: ₹320–₹360), **1 kg** (8×8×5 in: ₹370–₹470; 9×9×6 in: ₹510–₹580), **2 kg** (10×10×5 in: ₹510–₹630; 12×12×5 in: ₹550–₹750). Custom-print variants: **₹730–₹1,950** depending on dimensions. |
| **Fast Food & QSR** | Burger Boxes (Kraft), Sandwich Boxes, French Fries Holders/Boxes, Shawarma & Roll Boxes, Pizza Boxes (e.g., 8-inch), Chaat Boxes (Pav Bhaji, Samosa, Vada, Channa Masala), Meal Trays | Kraft Burger Box: **Pack of 50 at ₹402.50** (~₹8.05/box) |
| **Restaurant Takeaway** | Biryani Boxes, Noodle / Fried Rice Boxes, Chicken Boxes, Gravy / Soup Containers, Tiffin Boxes | Leak/heat/steam-friendly designs |
| **Cups & Bowls** | Ripple Paper Cups, Hot/Cold Cups (tea, coffee, juice, soup), Paper Bowls (60 ml – 750 ml) with paper/plastic/Kraft/dome lids | Cross-sell ecosystem |
| **Meat & Seafood** | Dedicated boxes for Mutton, Chicken, Fish, Crab Meat, Prawns | Niche expansion vertical |

> **Critical gap spotted on Surieco (opportunity for Unique Printers):**  
> Surieco lists sizes and pack prices, **but exact technical GSM specs aren't prominently shown on every public product page**, and their custom/bulk quote flow relies heavily on generic "Enquire Now" / phone / WhatsApp rather than a structured **B2B RFQ builder** (with MOQ rules, finish choices, artwork upload, GST fields, and saved quote tracking). Also, for a **startup**, don't copy Surieco's entire meat/seafood/cup catalog on Day 1 — stay laser-focused on **Bakery + Fast-Food Boxes** first!

### 1.4 Trust Signals & Certifications Highlighted by Surieco
This is one of the **strongest reasons B2B food buyers trust Surieco**:
- **IS 9845** — Indian Standard Food Grade Certificate (direct/indirect food contact safety)
- **ISO 22000:2018** — Food Safety Management System
- **ISO 9001:2015** — Quality Management System
- **FSC CoC** — Forest Stewardship Council Chain of Custody (responsibly sourced paper)
- **CPCB / Tamil Nadu PCB & Compostable E-Certification**
- **CIPET: SARP Lab Reports**

*(Startup note: Unique Printers probably won't have all 6 on Day 1 — see Section 4 for how to build authentic, honest trust without faking certifications!)*

### 1.5 Logistics, SLA & Support Patterns on Surieco
- **Standard retail shipping:** Free over **₹2,500** in Tamil Nadu & Kerala (regional hub strategy!). Dispatched within 3 business days; delivery in 3–5 days.
- **Custom printed orders:** Delivered across India in **5–7 business days** after artwork approval (separate SLA from standard stock!).
- **Support hours:** Mon–Sat, 10:00 AM – 5:00 PM; multiple phone/WhatsApp lines (`+91` numbers) + `sales@` email.
- **Order modification rule:** Strictly no post-order edits to prevent printing errors (cancel & re-order before production).

### 1.6 How Unique Printers Should Differentiate from Surieco

| Dimension | Surieco (`surieco.in`) | Unique Printers (Recommended Strategy) |
| :--- | :--- | :--- |
| **Primary Mode** | Hybrid retail Shopify store + manual bulk enquiries | **B2B Quotation-First Engine** (RFQ cart + instant spec capture + fast quotes) with B2C architecture ready for Phase 2 |
| **Catalog Scope** | Very wide (bakery, fast food, biryani, cups, bowls, meat, seafood) | **Focused Launch:** Bakery Boxes (cake, pastry, brownie, cupcake) + Fast-Food Boxes (burger, sandwich, fries, pizza, roll/wrap) |
| **Quote UX** | Generic "Enquire Now" + call/WhatsApp | **Multi-item Quote Basket** (like a cart, but outputs a formal RFQ!) + single-product Quick Quote + WhatsApp fallback |
| **Tech Transparency** | High-level "food-grade paperboard" wording | Clear **spec cards** (dimensions, GSM options, paper type, printing, coating, MOQ, lead time, HSN code if applicable) |
| **Artwork Handling** | Upload / custom print page | Structured **Artwork Upload + Dieline/Design Help toggle** (*"I have a logo/artwork"* vs *"I need design help"*) |

---

## 2. Business Model Strategy: B2B Now, B2C Later

Design the platform as a **"Quotation-Ready Commerce Core"**:
- Every product in the database supports **both** modes via simple flags (`isQuoteEnabled`, `isDirectBuyEnabled`, `basePrice`, `tierPricing`, `stockQty`).
- **Phase 1 (Launch — B2B):** Prices can be hidden or shown as *"Starting from ₹X/unit (MOQ Y)"* with **"Add to Quote Cart"** instead of *"Add to Cart / Pay Now"*.
- **Phase 2 (Later — B2C E-Commerce):** Flip on direct checkout, Razorpay/Stripe, fixed small-pack variants (Pack of 25/50/100), real-time shipping rates (Shiprocket/Delhivery), and customer order history — **zero database rewrite needed**.

```mermaid
flowchart LR
    A["Visitor (Bakery / Fast-Food Owner)"] --> B["Browse Categories & Spec Cards"]
    B --> C["Configure Box (Size, Paper, GSM, Finish, Qty, Logo)"]
    C --> D["Add to Quote Cart (Multi-item RFQ)"]
    D --> E["Submit Quote Request (+ Business Details, GST, Artwork)"]
    E --> F["Backend Saves RFQ + Sends Email & WhatsApp Alert"]
    F --> G["Admin Dashboard: Review, Price, Generate PDF Quote"]
    G --> H["Client Receives Quote Link / PDF + Digital Proof"]
    H --> I["Approved -> Offline/UPI Payment & Production"]
    I --> J["Phase 2 Ready: Flip Direct B2C Checkout On"]
```

---

## 3. What Needs to Be Done & Where to Start

### Step 0: Client Discovery (DO THIS BEFORE WRITING CODE!)
Get these exact answers from Unique Printers' owner so you don't hit scope creep or rework:

1. **Product List (Launch MVP):** Confirm the exact **8–15 core box types** they actually print today (don't list boxes they can't produce!).
   - *Bakery:* Cake box (0.5/1/2 kg, tall), pastry box, brownie box, cupcake box, cake base?
   - *Fast Food:* Burger box (single/double/clamshell), fries box/scoop, sandwich box, pizza box, wrap/roll box, meal combo box?
2. **Real Technical Specs:** Exact sizes (L×W×H in inches/mm), paper/board types (White SBS, Natural Kraft, Corrugated E-flute, Food-grade Virgin Kraft), GSM options (e.g., 250/300/350/400 GSM), coatings (matte/gloss/aqueous/grease-resistant PE/PLA lining), printing types (1-color, 2-color, full-color CMYK, offset vs digital), add-ons (window cut-out, foil, embossing, die-cut handles).
3. **MOQs & Lead Times:** Minimum order quantity for **plain** vs **custom printed** boxes; typical turnaround time (e.g., 5–7 business days after proof approval); sample kit availability & cost.
4. **Pricing Policy:** Do they want *"Starting from ₹X/unit"* shown publicly, or **100% hidden ("Get Quote")**? (Startup tip: showing indicative *"Starting from"* or MOQ reduces junk leads!)
5. **Service Area:** Local city only, state-wide, or pan-India shipping? Any free-delivery threshold?
6. **Legal & Trust Assets:** Company logo (SVG/PNG), GSTIN, registered address, business email, dedicated **WhatsApp Business number**, FSSAI/food-grade paper supplier letters, any certifications held, **real photos/videos** of boxes (or mockups plan).
7. **Who Handles Quotes?** Who will reply to RFQs, what is their target response SLA (e.g., *within 2–4 business hours*), and do they want quotes in **Admin Panel + Email + WhatsApp**?
8. **Future B2C Timeline:** Rough idea of when B2C plain-pack e-commerce launches (6 months? 1 year?).

### Phased Build Roadmap

#### Phase 1 — Foundation & Content (Week 1)
- Complete Client Discovery sheet & sign off on **Sitemap + Wireframes** (lock scope in freelance contract!)
- Collect logo, brand colors, product specs spreadsheet, sample photos, testimonials (even 2–3 early bakery clients help).
- Define initial brand visual direction (clean, warm, eco-friendly kraft/cream + fresh accent color — avoid generic cluttered print-shop look).
- Scaffold `FRONTEND/` and `BACKEND/` repositories + Git + `.env` setup.

#### Phase 2 — Public B2B Showcase & RFQ Engine (Weeks 2–4)
- **Pages to Build (MVP):**
  1. **Home Page** (clear hero + tagline + *"Get Custom Quote"* & *"WhatsApp Us"* CTAs, Bakery vs Fast-Food quick split, Top Box Categories, *"How Custom Ordering Works"* 4-step visual, Custom Branding showcase, Sample Kit CTA, Trust/Quality pillars, FAQ accordion, Footer with contact & service area).
  2. **Products / Catalog Page** (filters by Industry: Bakery / Fast Food, Box Type, Material, Window/No-Window, MOQ range).
  3. **Product Detail Page (PDP)** (image gallery with open/closed/folded views, spec table, size/material/GSM/finish selector, quantity tier input, **"Add to Quote Cart"** + **"Request Sample"** + **"Ask on WhatsApp"**).
  4. **Custom Packaging / Branding Page** (dedicated page like Surieco's `/pages/custom-print`: logo upload guide, CMYK food-safe ink details, printing options, *"Need design help?"* option, lead-time timeline).
  5. **Quote Cart / Request a Quote (RFQ) Page** (multi-item basket OR standalone custom-size RFQ form).
  6. **About Us & Quality Standards Page** (startup story, mission, paper sourcing, food-grade assurance, printing capacity).
  7. **Sample Kit Request Page** (critical B2B trust builder for startups — *"Test our box quality before bulk ordering"*).
  8. **Contact Page** (map/location, business hours, phone, WhatsApp, email, quick enquiry form).
  9. **Legal / Policy Pages** (Shipping & Delivery SLA, Custom Order & Artwork Approval Policy, Cancellation/Refund Policy, Privacy Policy, Terms of Service).
- **Optional MVP+:** Simple **Portfolio / Client Work Gallery** showing printed mockups/real boxes for bakeries & burger joints.

#### Phase 3 — Admin Dashboard, Quotes & Notifications (Weeks 4–5)
- Secure Admin Login (JWT + HTTP-only cookies / NextAuth).
- **Product & Category CRUD** (add/edit boxes, upload images, manage sizes, GSMs, MOQs, stock/quote flags — client shouldn't need a developer to add a new box!).
- **RFQ / Lead Management Pipeline:**
  - Status workflow: `New` → `Contacted` → `Quote Sent` → `Proof Pending` → `Approved` → `Won / In Production` → `Dispatched` / `Lost`
  - View uploaded artwork files securely
  - Internal notes, price entry per line item, GST calculation (CGST/SGST vs IGST), delivery charge
  - **One-click PDF Quotation Generator** (branded letterhead with Quote #, validity date, HSN code, payment terms)
  - Auto-email notification to **admin** (new lead) + **buyer** (confirmation + quote ID)
- **CSV Export** of leads/RFQs (super handy for startup founders).
- **Basic Analytics:** Total RFQs this week, top requested box type, conversion rate.

#### Phase 4 — SEO, Testing, Launch & Handoff (Week 6)
- Mobile-first QA (most Indian bakery/cafe owners browse & WhatsApp from **mobile phones!**).
- Local & B2B SEO (e.g., *"Custom Burger Box Manufacturer in [City]"*, *"Printed Cake Boxes Wholesale [City]"*, XML sitemap, OpenGraph tags, Google Business Profile link, schema markup).
- Performance optimization (WebP/AVIF images, lazy loading, Core Web Vitals check).
- Spam protection (Cloudflare Turnstile or reCAPTCHA + rate limiting on RFQ forms).
- Deploy, configure custom domain + SSL + DNS, test real email delivery (SPF/DKIM/DMARC).
- Record a 5-minute Loom/video walkthrough for the client showing how to add products & manage quotes.

#### Phase 5 — Future B2C E-Commerce Upgrade (Later — Do NOT Build Yet!)
When Unique Printers is ready to sell plain/standard packs (e.g., 50/100 pcs) online:
- Turn on `isDirectBuyEnabled` flag on standard SKUs
- Add fixed retail cart + Razorpay checkout (UPI, Cards, NetBanking)
- Add automatic GST invoicing + Shiprocket/Delhivery pincode & shipping API
- Add customer accounts + one-click *"Reorder"* + order tracking
- Add B2B-to-B2C promo/blog content marketing

---

## 4. Startup-Smart Strategy: What to DO and What NOT to DO

### ✅ What to DO (High ROI for a Startup)

1. **Start Narrow, Look Authoritative:** Launch with **Bakery + Fast-Food Boxes** done exceptionally well rather than trying to match Surieco's 50+ meat/seafood/cup SKUs.
2. **Offer a "Sample Box Kit" CTA:** Because Unique Printers is a **new brand**, restaurants won't blindly order 1,000 boxes. A paid or low-cost *"Order a Sample Pack (₹199–₹499, adjusted against first bulk order)"* instantly kills buyer hesitation.
3. **Make WhatsApp a First-Class Channel:** In India's B2B bakery/restaurant market, owners love speed. Add a subtle floating WhatsApp button **and** pre-filled messages on product pages (e.g., *"Hi Unique Printers, I need a quote for 500× 1 kg Cake Boxes (300 GSM, custom logo)."*).
4. **Show Clear Turnaround & MOQ Upfront:** Print *"MOQ starting from X pcs | Dispatch in Y business days"* clearly so the owner stops wasting time replying to 20-box enquiries (unless they want to!).
5. **Show Real Visuals of Box Details:** Open view, closed/locked view, grease/oil-resistant inside view, folded-flat shipping view, and *"Your Logo Here"* printed mockups. Short 10-second folding videos build massive trust.
6. **Build Honest Startup Trust:** Even without ISO/FSC on Day 1, highlight verifiable truths: *"Food-grade virgin paperboard sourced from certified mills,"* *"Odorless food-safe inks,"* *"Free digital proof before printing,"* *"GST invoice provided,"* *"Dedicated founder/team support."* Only display certificates they **actually hold**.
7. **Protect Against Artwork Disputes:** Always include a checkbox + policy line: *"Printing starts only after written/digital proof approval."* Also offer a *"No design yet? Request design help"* option.
8. **Capture Structured Lead Data in the RFQ Form:**
   - Business / Cafe Name & Contact Name
   - Phone / WhatsApp Number (required) & Email
   - City + Delivery Pincode
   - GSTIN (optional for quote, required for tax invoice)
   - Box Type(s), Size, Paper/Material, GSM, Printing Colors, Coating/Finish, Window (Y/N)
   - Quantity (dropdown/tier + custom number)
   - Target Delivery Date (great for spotting urgent/event leads!)
   - Artwork Upload (`.pdf`, `.ai`, `.eps`, `.png`, `.jpg`, max 15–20 MB) OR *"I need design assistance"*
   - Additional Notes
9. **Generate a Quote Reference ID (`UP-2026-0042`):** Makes a startup immediately look organized, established, and trustworthy — and gives both sides a clean reference on WhatsApp/calls.
10. **Design for Mobile First:** 75–85% of small bakery/cloud-kitchen owners will open the site from Instagram/WhatsApp links on their phones.

### ❌ What NOT to DO (Startup Traps to Avoid)

1. **DON'T Build Full E-Commerce + Payment Gateway Now:** It doubles build time, adds GST/shipping/return edge cases, and delays launch for a model the client explicitly doesn't need yet.
2. **DON'T Build a Heavy 3D Box Configurator (Three.js/Pacdora clone) in Phase 1:** Expensive to build, slow on budget Android phones, and rarely increases B2B conversion for a startup. Use clean flat mockups or 2D previews + human digital proofs instead.
3. **DON'T Copy Surieco's Text, Photos, or Certifications:** Legal, ethical, and SEO duplicate-content disaster. Use Surieco purely for **structure and business insight**.
4. **DON'T Fake Client Logos, Reviews, or Fake ISO/FSC Badges:** B2B buyers check. A single caught fake destroys credibility permanently. Use *"Pilot Partner Slots Available"* or real early samples/mockups instead.
5. **DON'T List 100 Generic Unverified Products:** Listing boxes they have to scramble to outsource ruins delivery SLAs. Launch tight and expand based on real quote demand.
6. **DON'T Hide Every Single Signal Behind "Contact Us":** A blank page with just a contact form gets bounced. Give buyers specs, MOQs, use-cases, finishing options, and lead times so they feel informed before requesting a quote.
7. **DON'T Forget File Upload Security & Limits:** Unvalidated public file uploads (for artwork) are a major security & storage risk. Restrict MIME types, max file size, store in private/signed object storage (not inside the repo disk!), and rate-limit the endpoint.
8. **DON'T Hardcode Products in Frontend JSX:** Always drive products from the database + admin panel so the founder can add a new box size or update MOQ without paying you for tiny code edits every week.
9. **DON'T Over-engineer Infrastructure (No Microservices / Kubernetes):** A clean monolithic frontend + REST API on low-cost cloud tiers is 10× faster to ship and costs near-zero while the startup validates demand.
10. **DON'T Skip Written Approval Gates (Freelancer Protection):** Lock MVP scope, revision count, content responsibility (who supplies photos/specs/copy), and payment milestones (e.g., 40% / 30% / 30%) before coding.

---

## 5. Recommended Technology Stack

Since your workspace already has separate **`FRONTEND/`** and **`BACKEND/`** folders, here is the cleanest, most maintainable, startup-budget-friendly **JavaScript/TypeScript monorepo-style stack** (shared language across frontend & backend = faster freelancing delivery & easier hiring later):

### Recommended Primary Stack (Best Fit for Your Folder Structure)

| Layer | Recommended Choice | Why It Fits Unique Printers (Startup + Future B2C) |
| :--- | :--- | :--- |
| **Frontend (`FRONTEND/`)** | **Next.js (App Router) + TypeScript** | Best-in-class **SEO** (crucial for *"custom cake boxes in [city]"*), SSR/SSG speed, image optimization, and seamlessly scales into B2C e-commerce later. |
| **Styling & UI** | **Tailwind CSS + shadcn/ui + Lucide Icons** | Fast, clean, accessible, mobile-first UI components without bloating bundle size. |
| **Forms & Validation** | **React Hook Form + Zod** | Bulletproof multi-step RFQ validation, shared schemas with backend. |
| **State (Quote Cart)** | **Zustand** (persisted to `localStorage`) | Lightweight Quote Cart (*"Add to Quote"*) that later converts cleanly into a B2C Shopping Cart. |
| **Animations** | **Framer Motion** (light, subtle only) | Crisp hover states & step transitions without hurting mobile performance. |
| **Backend (`BACKEND/`)** | **Node.js + Express (or NestJS) + TypeScript** | Clean REST API, easy to maintain, fits your separate `BACKEND/` directory cleanly. *(Express for speed/simplicity; NestJS if you want stricter enterprise structure.)* |
| **Database** | **PostgreSQL + Prisma ORM** | Relational integrity is ideal for **Products → Variants → Quote Requests → Quote Line Items → Orders/Invoices** (future B2C ready!). Free tiers on **Neon** or **Supabase**. |
| **Auth (Admin Panel)** | **JWT (HTTP-only cookies) + bcrypt** (or Auth.js) | Simple, secure admin login now; extendable to B2B buyer accounts & B2C customer logins later. |
| **File Storage (Images + Artwork)** | **Cloudflare R2** or **Cloudinary** | Cloudinary excels for product box photos (auto WebP/resize/CDN); Cloudflare R2 (S3-compatible, zero egress fees) is ideal for private client artwork PDFs/AI files with signed URLs. |
| **Email Notifications** | **Resend** or **Brevo** (free tier) | Reliable transactional emails (RFQ confirmation + admin alert + PDF quote delivery) with strong deliverability. |
| **PDF Quote Generator** | **Playwright / Puppeteer HTML→PDF** or **@react-pdf/renderer** | Generates crisp branded Unique Printers PDF quotations with GST breakdown & Quote ID. |
| **WhatsApp Integration** | Phase 1: **Smart `wa.me` pre-filled deep links** → Phase 2: WhatsApp Business Cloud API (Interakt / Wati / Meta Cloud) | Zero cost at launch; automated quote notifications when volume grows. |
| **Spam / Bot Protection** | **Cloudflare Turnstile** + `express-rate-limit` | Free, privacy-friendly, no annoying image CAPTCHAs for B2B buyers. |
| **Payments (Phase 2 B2C)** | **Razorpay** | Standard in India (UPI, Cards, NetBanking, GST-friendly receipts). Do NOT integrate in Phase 1. |
| **Shipping (Phase 2 B2C)** | **Shiprocket** or **Delhivery API** | Pincode serviceability & courier labels once B2C launches. |
| **Analytics & Monitoring** | **Google Analytics 4 + Google Search Console + Sentry** | Track RFQ form submissions, WhatsApp clicks, top-searched box types, and catch errors early. |

### Alternative Options (If You Prefer Simpler / Faster)

| Alternative | When to Pick It | Trade-off |
| :--- | :--- | :--- |
| **Next.js Full-Stack (skip separate Express)** | Solo freelancer wanting fastest launch & 1 deployment | Leaves `BACKEND/` unused unless used for scripts/workers |
| **WooCommerce / Shopify + RFQ Plugin** | Client wants ultra-low dev cost & off-the-shelf B2C tomorrow | Less flexible custom B2B RFQ workflow, recurring app/plugin fees (₹3k–₹10k+/mo on Shopify), harder to customize deeply |
| **FastAPI (Python) for `BACKEND/`** | Only if you/your team are much stronger in Python | Still great, just slightly more context-switching vs TypeScript end-to-end |

### Estimated Startup Hosting Cost (MVP Launch)

| Service | Free / Starter Tier | Approx Monthly Cost (INR) |
| :--- | :--- | :--- |
| Frontend (`Vercel` / `Cloudflare Pages`) | Generous hobby/free tier (upgrade to Pro when commercial traffic grows) | ₹0 – ₹1,700 |
| Backend (`Render` / `Railway` / `Fly.io` or VPS) | Free/starter or small VPS | ₹0 – ₹700 |
| Database (`Neon` / `Supabase` Postgres) | Free tier (0.5 GB — plenty for thousands of RFQs) | ₹0 |
| Media & Artwork (`Cloudinary` + `Cloudflare R2`) | Generous free tiers | ₹0 |
| Transactional Email (`Resend` / `Brevo`) | 3,000+ emails/month free | ₹0 |
| Domain (`.in` / `.com`) | Annual renewal | ~₹600 – ₹1,200 / year |
| **Total MVP Operating Cost** | **Ultra-lean for a startup!** | **~₹100 – ₹2,500 / month** |

> *(Freelancer note: Verify Vercel Hobby vs Pro terms for commercial client sites, or use a cheap VPS/Coolify/Cloudflare deployment to stay fully compliant and low-cost.)*

---

## 6. Recommended Folder Structure

```text
UNIQ PRINTERS/
├── UNIQUE_PRINTERS_PROJECT_BLUEPRINT.md   ← This blueprint
├── FRONTEND/                              ← Next.js + TypeScript + Tailwind
│   ├── src/
│   │   ├── app/
│   │   │   ├── (public)/
│   │   │   │   ├── page.tsx               # Home
│   │   │   │   ├── products/              # Catalog + [slug] PDP
│   │   │   │   ├── custom-printing/       # Custom print guide & options
│   │   │   │   ├── sample-kit/            # Request sample box kit
│   │   │   │   ├── quote/                 # Quote cart + standalone RFQ form
│   │   │   │   ├── about/                 # Story, mission, quality standards
│   │   │   │   ├── contact/               # Contact details + map
│   │   │   │   └── policies/              # Shipping, Proofing, Privacy, Terms
│   │   │   └── admin/                     # Protected admin dashboard
│   │   │       ├── login/
│   │   │       ├── dashboard/
│   │   │       ├── quotes/                # RFQ pipeline & PDF quote builder
│   │   │       └── products/              # Catalog CRUD
│   │   ├── components/                    # Navbar, Footer, ProductCard, QuoteDrawer, WhatsAppBtn
│   │   ├── store/                         # Zustand quoteCart store
│   │   └── lib/                           # API client, Zod schemas, formatters
│   └── public/
└── BACKEND/                               ← Node.js + Express + TypeScript + Prisma
    ├── prisma/
    │   └── schema.prisma                  # PostgreSQL schema (B2B + B2C-ready)
    ├── src/
    │   ├── config/                        # Env, DB, mail, storage clients
    │   ├── middlewares/                   # Auth, role guard, rate limit, upload validation
    │   ├── modules/
    │   │   ├── auth/                      # Admin login/logout/me
    │   │   ├── categories/                # Bakery, Fast Food, etc.
    │   │   ├── products/                  # CRUD + variants + filters
    │   │   ├── quotes/                    # RFQ submit, status update, PDF generation
    │   │   ├── samples/                   # Sample kit requests
    │   │   └── uploads/                   # Signed URL / validated artwork & image uploads
    │   ├── utils/                         # Quote ID generator, GST helper, email templates
    │   └── server.ts
    └── package.json
```

---

## 7. High-Level Database Schema (B2B Now, B2C-Ready)

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCT : contains
    PRODUCT ||--o{ PRODUCT_VARIANT : has
    PRODUCT ||--o{ PRODUCT_IMAGE : displays
    QUOTE_REQUEST ||--|{ QUOTE_ITEM : includes
    PRODUCT ||--o{ QUOTE_ITEM : referenced_by
    USER ||--o{ QUOTE_REQUEST : manages_or_places
    ORDER ||--|{ ORDER_ITEM : "phase2_b2c"

    CATEGORY {
        uuid id PK
        string name
        string slug
        string industryType "BAKERY | FAST_FOOD | GENERAL"
        int sortOrder
    }

    PRODUCT {
        uuid id PK
        uuid categoryId FK
        string name
        string slug
        string description
        string hsnCode
        boolean isQuoteEnabled "true in Phase 1"
        boolean isDirectBuyEnabled "false until Phase 2"
        int customPrintMoq
        int plainMoq
        int leadTimeDays
        string paperOptions
        boolean isActive
    }

    PRODUCT_VARIANT {
        uuid id PK
        uuid productId FK
        string label "e.g. 1 Kg - 8x8x5 in"
        string dimensions
        string gsm "e.g. 300 GSM"
        string material "SBS | Kraft | Corrugated"
        decimal indicativeUnitPrice "optional"
        int packSize "for Phase 2 B2C"
        int stockQty "for Phase 2 B2C"
    }

    QUOTE_REQUEST {
        uuid id PK
        string quoteCode "UP-2026-0001"
        string businessName
        string contactName
        string phone
        string email
        string city
        string pincode
        string gstin
        string status "NEW | CONTACTED | QUOTED | PROOF_PENDING | APPROVED | WON | LOST"
        date targetDeliveryDate
        string notes
        decimal subtotal
        decimal gstAmount
        decimal shippingEstimate
        decimal totalAmount
        string pdfUrl
        datetime createdAt
    }

    QUOTE_ITEM {
        uuid id PK
        uuid quoteId FK
        uuid productId FK
        uuid variantId FK
        string customSizeText
        string gsmSelected
        string printOption "PLAIN | 1_COLOR | 2_COLOR | FULL_CMYK"
        string finishOption "NONE | MATTE | GLOSS | GREASE_RESIST"
        boolean hasWindow
        int quantity
        boolean needsDesignHelp
        string artworkFileUrl
        decimal quotedUnitPrice
    }

    USER {
        uuid id PK
        string name
        string email
        string passwordHash
        string role "ADMIN | STAFF | CUSTOMER"
    }
```

---

## 8. Key Homepage Wireframe Order (Conversion-Focused B2B Flow)

1. **Top Announcement Bar:** *"Custom Printed Food-Grade Boxes | Low Startup MOQs | Free Digital Proof Before Printing"*
2. **Header / Navbar:** Logo | Products (Dropdown: Bakery Boxes, Fast-Food Boxes) | Custom Printing | Sample Kit | About | Contact | **Quote Cart Icon (badge count)** | **Get Quote CTA Button**
3. **Hero Section:** Strong headline (*"Custom Food-Grade Boxes That Make Your Brand Unforgettable"*), short subtext for bakeries & fast-food brands, **2 CTAs:** `Get a Bulk Quote` + `Request Sample Kit`, crisp hero photo showing branded burger + cake boxes.
4. **Shop by Business Type (2-Card Split):** **For Bakeries & Home Bakers** (cake, pastry, brownie, cupcake) vs **For Fast-Food & Cafes** (burger, fries, sandwich, pizza, roll).
5. **Popular Box Categories Grid:** Clean visual cards with size range, MOQ badge, and *"Add to Quote"* / *"View Specs"*.
6. **How Custom Ordering Works (4 Simple Steps):**
   1. Choose Box & Specs → 2. Request Quote (reply in X hrs) → 3. Approve Free Digital Proof → 4. Print & Deliver.
7. **Why Choose Unique Printers (Trust Strip):** Food-Grade Paperboard • Odorless Safe Inks • Sturdy Transit Lock • Fast Turnaround • GST Billing.
8. **Custom Branding Showcase:** Before/after plain vs branded box visual + *"Upload your logo or let us design it."*
9. **Sample Kit Banner:** *"Not sure about quality? Test our box kit before placing a bulk order."*
10. **FAQs Accordion (B2B Buyer Objections):** MOQ, turnaround time, food safety, artwork formats, GST invoicing, shipping areas, proof approval, cancellation rules.
11. **Final Quote CTA Banner + Footer:** Quick phone/WhatsApp, email, business hours, office address, policy links, copyright.
12. **Floating WhatsApp Button** (non-intrusive, pre-filled message, bottom-right on mobile & desktop).

---

## 9. Freelance Project Execution Tips (Protect Yourself & Deliver Great Work)

- **Suggested Payment Milestones:** `40%` upfront (kickoff + wireframe) → `30%` on public frontend + RFQ demo → `30%` on admin dashboard, deployment & handoff.
- **Explicit Scope Clause:** State clearly that **Phase 2 B2C e-commerce (payment gateway, cart checkout, shipping API)** is a **separate follow-up milestone/contract**, even though the database is architected to support it.
- **Content Clause:** Client provides logos, real box specs, MOQs, legal policies, and raw product photos (or approves stock/mockup images). Delays in content pause delivery timelines.
- **Support Window:** Offer 15–30 days of free bug-fix warranty after launch; new features & product entry go under a small optional monthly maintenance retainer.

---

## 10. Immediate Next Action Checklist

- [ ] Send the **Step 0 Discovery Questions** (Section 3) to Unique Printers and lock the MVP product list (8–15 SKUs).
- [ ] Optional: Enable Chrome remote debugging (`chrome://inspect/#remote-debugging`) if you want a live visual screenshot/CSS audit of `surieco.in`.
- [ ] Decide on **Next.js + Express + PostgreSQL (Prisma)** stack (or confirm preference).
- [ ] Initialize `FRONTEND/` (Next.js + Tailwind + shadcn/ui) and `BACKEND/` (Express + TypeScript + Prisma).
- [ ] Build wireframes / homepage hero first and get client sign-off before coding all inner pages.
