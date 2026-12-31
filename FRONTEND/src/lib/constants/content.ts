import { ABOUT_IMAGES } from "@/lib/constants/images";

/**
 * Centralized text & copy constants for UNIQ PRINTERS.
 * Grounded directly in the official UNIQ PRINTERS Company Profile PDF.
 * Edit any headline, phone number, GSTIN, CTA, or page copy here
 * without touching component JSX.
 */

export const BRAND_CONTENT = {
  name: "UNIQ PRINTERS",
  subTitle: "PACKAGING & PRINT",
  tagline: "Quality You Can Trust",
  logoAlt: "UNIQ PRINTERS Logo",
  gstin: "33AQSPK6744K1Z9",
  address: "540/1 Kamarajar Road, Sivakasi",
  phoneDisplay: "+91 94425 73184",
  phoneHref: "tel:+919442573184",
  email: "uniqprinters123@gmail.com",
  emailHref: "mailto:uniqprinters123@gmail.com",
  // Demo URL. Replace with the official UNIQ PRINTERS profile.
  instagramHref: "https://www.instagram.com/",
  callLabel: "Call Us Direct",
  primaryCtaLabel: "Get Quote",
  primaryCtaHref: "/quote",
} as const;

export const ANNOUNCEMENT_CONTENT = {
  message:
    "Sivakasi's Trusted B2B Partner — Offset Printing, UV Printing & Custom Box Manufacturing!",
} as const;

export const HOME_CONTENT = {
  hero: {
    headlinePrefix: "Custom boxes made easy",
    headlineHighlight: "for your brand",
    descriptionSegments: [
      {
        text: "At UNIQ PRINTERS, we help businesses of all sizes stand out with ",
        bold: false,
      },
      { text: "custom boxes", bold: true },
      { text: ", ", bold: false },
      { text: "offset & UV printing", bold: true },
      {
        text: ", and complete packaging manufacturing from Sivakasi. Combining modern printing technology with skilled craftsmanship, we deliver ",
        bold: false,
      },
      { text: "custom printed packaging", bold: true },
      { text: " with quality you can trust.", bold: false },
    ],
    primaryCtaLabel: "Get Quote",
    primaryCtaHref: "/quote",
    secondaryCtaLabel: "Explore Custom Boxes",
    secondaryCtaHref: "/products",
    showcaseImageAlt:
      "Custom printed mailer box, matte emerald rigid box, mono carton, and branded paper bag by UNIQ PRINTERS",
  },
} as const;

export const PAGE_TITLES = {
  home: `${BRAND_CONTENT.name} — ${BRAND_CONTENT.tagline}`,
  about: "About Us",
  products: "Products",
  services: "Services",
  infrastructure: "Infrastructure",
  certificate: "Certificate",
  contact: "Contact",
  quote: "Request a Quote",
  notFoundTitle: "404 — Page Not Found",
  notFoundBackLabel: "Back to Home",
} as const;

/**
 * Distinct About Us PREVIEW shown when scrolling down the Home page (/).
 * Intentionally different from ABOUT_CONTENT (/about) to avoid repetition.
 */
export const ABOUT_PREVIEW_CONTENT = {
  eyebrow: "WELCOME TO UNIQ PRINTERS",
  headlineLines: ["Protection Beyond", "Expectations."],
  description:
    "We bring ideas to life through premium-quality printing and innovative packaging solutions. Based in Sivakasi, we combine advanced printing technology with skilled craftsmanship to help businesses strengthen their brand identity and leave a lasting impression.",
  learnMoreLabel: "Learn More",
  learnMoreHref: "/about",
} as const;

/**
 * Full About Us page content (/about) — distinct storytelling copy
 * grounded in the official UNIQ PRINTERS Company Profile PDF.
 */
export const ABOUT_CONTENT = {
  intro: {
    eyebrow: "WHO WE ARE",
    headlineLines: ["From Concept to", "Final Production."],
    description:
      "We are a professional printing and packaging company specializing in Offset Printing, UV Printing, and Packaging & Box Manufacturing. Whether you need attractive custom boxes, high-quality marketing materials, or premium commercial printing, our experienced team delivers every project with precision and excellence.",
    scrollHint: "Scroll to explore our story",
  },
  story: {
    eyebrow: "OUR STORY",
    statementWords: [
      { text: "From", highlight: false },
      { text: "first", highlight: false },
      { text: "concept", highlight: false },
      { text: "to", highlight: false },
      { text: "final", highlight: false },
      { text: "dispatch,", highlight: false },
      { text: "we", highlight: false },
      { text: "pair", highlight: false },
      { text: "modern", highlight: true },
      { text: "printing", highlight: true },
      { text: "technology", highlight: true },
      { text: "with", highlight: false },
      { text: "dependable", highlight: false },
      { text: "service", highlight: false },
      { text: "so", highlight: false },
      { text: "every", highlight: false },
      { text: "product", highlight: false },
      { text: "carries", highlight: false },
      { text: "consistent", highlight: false },
      { text: "quality", highlight: true },
      { text: "you", highlight: false },
      { text: "can", highlight: false },
      { text: "trust.", highlight: true },
    ],
    stats: [
      { value: "Sivakasi", label: "Printing & Packaging Hub" },
      { value: "8+", label: "Core Print & Box Lines" },
      { value: "100%", label: "Custom-Tailored Solutions" },
    ],
  },
  expertise: {
    eyebrow: "OUR EXPERTISE",
    title: "Print, Package, Protect & Deliver.",
    subtitle:
      "End-to-end commercial offset printing and custom box manufacturing tailored for food, retail, pharma, gifting, and corporate brands.",
    steps: [
      {
        number: "01",
        title: "Print",
        description:
          "Offset and UV printing for brochures, catalogues, flyers, business cards, letterheads, posters, product manuals, calendars, food stickers, and corporate stationery.",
        imageSrc: ABOUT_IMAGES.stepPrint,
        imageAlt:
          "Custom offset and UV printed catalogues, brochures, business cards, and sticker label rolls by UNIQ PRINTERS",
        align: "left" as const,
      },
      {
        number: "02",
        title: "Package",
        description:
          "Custom sweet boxes, cake boxes, food packaging, gift boxes, cosmetic boxes, pharmaceutical cartons, metallic boxes, and agarbatti boxes built to your exact specs.",
        imageSrc: ABOUT_IMAGES.stepPackage,
        imageAlt:
          "Matte emerald rigid box, kraft sweet box, and gable-top pastry box crafted by UNIQ PRINTERS",
        align: "right" as const,
      },
      {
        number: "03",
        title: "Protect",
        description:
          "Durable corrugated and custom-printed retail packaging engineered to keep products safe in transit while elevating every brand presentation.",
        imageSrc: ABOUT_IMAGES.stepProtect,
        imageAlt:
          "Open kraft mailer box with forest green interior and custom botanical tissue wrap",
        align: "left" as const,
      },
      {
        number: "04",
        title: "Deliver",
        description:
          "Timely, reliable delivery backed by competitive pricing, responsive customer support, and consistent quality assurance across every batch.",
        imageSrc: ABOUT_IMAGES.stepDeliver,
        imageAlt:
          "Stacked eco-friendly corrugated shipping cartons branded in forest green ready for dispatch",
        align: "right" as const,
      },
    ],
  },
  values: {
    eyebrow: "OUR VALUES",
    title: "Driven by purpose and precision.",
    subtitle:
      "The standards we bring to each print run, packaging brief, and client relationship.",
    items: [
      {
        index: "01",
        title: "Our Mission",
        description:
          "To provide innovative, high-quality printing and packaging solutions that help businesses communicate their brand effectively while building long-term relationships through trust, quality, and excellent service.",
      },
      {
        index: "02",
        title: "Our Commitment",
        description:
          "Every project we undertake is treated with the highest level of care and attention to detail. We are committed to delivering products that exceed expectations and contribute to our clients' success.",
      },
    ],
  },
  vision: {
    eyebrow: "OUR VISION",
    title: "Better packaging for brands in motion.",
    description:
      "We want to be the printing and packaging partner businesses turn to as they grow. That means pairing practical structures with expressive print and bringing the same care to the next run as we did to the first.",
    imageAlt: "A worktable with sample packaging, printed designs, and material swatches",
  },
  cta: {
    eyebrow: "CONTACT",
    title: "Your trusted printing partner.",
    description:
      "Whether you are launching a new product, promoting your business, or enhancing your brand through premium packaging, reach out to our Sivakasi team for a tailored quotation.",
    primaryCtaLabel: "Get Quote",
    primaryCtaHref: "/quote",
    secondaryCtaLabel: "Contact Our Team",
    secondaryCtaHref: "/contact",
  },
} as const;

export const COMPANY_CAPABILITIES = {
  offsetPrinting: [
    "Brochures",
    "Catalogues",
    "Flyers",
    "Business Cards",
    "Letterheads",
    "Posters",
    "Product Manuals",
    "Calendars",
    "Corporate Stationery",
  ],
  packagingAndBoxes: [
    "Sweet Boxes",
    "Food Packaging",
    "Gift Boxes",
    "Cosmetic Boxes",
    "Pharmaceutical Packaging",
    "Corrugated Boxes",
    "Retail Product Boxes",
    "Custom Printed Packaging",
  ],
  pdfShowcaseLines: [
    "Boxes & Cake Boxes",
    "Metallic Boxes",
    "Flyers",
    "Brochures",
    "Food Product Stickers",
    "Company Stationery",
    "Calendars",
    "Agarbatti Boxes",
  ],
  whyChooseUs: [
    "Premium Print Quality",
    "Modern Printing Technology",
    "Creative Design Support",
    "Customized Printing Solutions",
    "Timely Delivery",
    "Competitive Pricing",
    "Reliable Customer Service",
    "Consistent Quality Assurance",
  ],
} as const;

/**
 * Home Page — Products Preview Section (shown below AboutPreview)
 */
export const HOME_PRODUCTS_PREVIEW_CONTENT = {
  eyebrow: "OUR PACKAGING",
  headlinePrefix: "Packaging made",
  headlineHighlight: "for every business.",
  description:
    "From bakeries and sweet brands to retail and corporate gifting, explore our range of custom packaging solutions crafted with precision.",
  clusterImageAlt:
    "Forest green handle box, botanical cream mono carton, and branded paper carry bag by UNIQ PRINTERS",
  exploreCardLabel: "Explore category",
  viewAllLabel: "View all products",
  viewAllHref: "/products",
} as const;

/**
 * Products Page (/products) & reusable Product Detail / Quotation copy
 */
export const PRODUCTS_PAGE_CONTENT = {
  hero: {
    eyebrow: "OUR PRODUCTS",
    headlineLines: ["Packaging That Makes", "Your Brand Unforgettable."],
    highlightLineIndex: 1,
    description:
      "Explore our range of custom packaging solutions, crafted to protect your products, elevate your brand, and make every impression count.",
    primaryCtaLabel: "Request Quote",
    primaryCtaHref: "#quotation",
    secondaryCtaLabel: "Browse Categories",
    secondaryCtaHref: "#catalog",
    scrollHint: "Scroll to explore catalog",
  },
  catalog: {
    eyebrow: "PRODUCT CATALOG",
    title: "Packaging solutions built around your brand.",
    subtitle:
      "Select a filter to explore our 8 core packaging categories. Every size, material, and print run is made to order.",
    exploreCtaLabel: "Explore Product",
    quoteCtaLabel: "Request Quote",
    madeToOrderNote:
      "Sizes, materials, printing, and quantities are made to order based on your project enquiry.",
  },
  featured: {
    eyebrow: "FEATURED COLLECTION",
    title: "Built to hold. Styled to stand out.",
    description:
      "From crisp folding structures to gift-ready rigid boxes and coordinated carry bags, each format is tailored around how your product travels, displays, and opens.",
    bannerAlt:
      "Curated collection of custom micro-flute mailer, emerald folding carton, window cake box, tag cards, rigid gift box, and cream paper bag",
    ctaLabel: "Explore Featured Categories",
    ctaHref: "#catalog",
  },
  custom: {
    eyebrow: "BESPOKE PACKAGING",
    titleLines: ["Your Brand. Your Packaging.", "Your Way."],
    description:
      "Tell us what you're looking for, and let's explore a packaging solution that fits your product and brand.",
    imageAlt:
      "Unfolded white paperboard dieline prototype, tactile material swatches, gold-foil rigid box corner, and brass calipers on studio desk",
    ctaLabel: "Request Quote",
    ctaHref: "#quotation",
    pillars: [
      {
        number: "01",
        title: "Shape & Dimensions",
        description:
          "Packaging formats proportioned around your product footprint and presentation goals.",
      },
      {
        number: "02",
        title: "Offset & UV Printing",
        description:
          "Sharp brand color reproduction, clean typography, and coordinated outer or inner artwork.",
      },
      {
        number: "03",
        title: "Materials & Finishing",
        description:
          "Discuss suitable paper, corrugated board, and tactile finishing options for your application.",
      },
    ],
  },
  detail: {
    backLabel: "All Products",
    overviewTitle: "Product Overview",
    applicationsTitle: "Key Applications",
    characteristicsTitle: "Packaging Characteristics",
    customizationTitle: "Customization Options",
    customizationSubtitle:
      "Tailor these parameters to match your product requirements. Final specifications are confirmed during quotation.",
    industriesTitle: "Industries & Applications",
    relatedTitle: "Related Categories",
    orderProcessTitle: "From enquiry to production",
    orderSteps: [
      { title: "Choose your packaging", description: "Start with the format that fits your product and where it will be sold, shipped, or gifted." },
      { title: "Share your requirements", description: "Send your estimated quantity, dimensions, print preferences, and any reference artwork you have." },
      { title: "Review your quotation", description: "Confirm the structure, materials, and print details with our team before approving the quote and artwork." },
      { title: "Approve for production", description: "Once the specifications and artwork are agreed, your order can move to printing and production." },
    ],
    requestQuoteLabel: "Request Custom Quote",
    customNote:
      "No fixed off-the-shelf pricing — every quotation is tailored to your dimensions, materials, print requirements, and quantity.",
  },
  quotation: {
    eyebrow: "B2B QUOTATION ENQUIRY",
    title: "Tell us what you're packing.",
    description:
      "Share your packaging details below for a tailored B2B enquiry. Only essential contact fields are required — leave technical fields open if you'd like our Sivakasi team to guide you.",
    submitLabel: "Submit Enquiry",
    submittingLabel: "Sending enquiry...",
    disclaimer:
      "This enquiry connects directly to our backend endpoint when available and never simulates a fake submission.",
    offlineNoticeTitle: "Online enquiry server is currently unreachable.",
    offlineNoticeBody:
      "Your request was NOT submitted automatically. Please connect directly with our Sivakasi team using the phone or email below so nothing is missed.",
  },
  finalCta: {
    eyebrow: "START YOUR PROJECT",
    headlineLines: ["Let's Create Packaging", "Worth Remembering."],
    description:
      "Have a packaging requirement in mind? Let's discuss your next project.",
    primaryCtaLabel: "Request a Quote",
    primaryCtaHref: "/quote",
    secondaryCtaLabel: "Contact Us",
    secondaryCtaHref: "/contact",
  },
} as const;

export const FOOTER_CONTENT = {
  blurb:
    "Sivakasi-based offset printing, UV printing, and custom packaging & box manufacturing with quality you can trust.",
  quickLinksTitle: "Navigation",
  productsTitle: "Products",
  contactTitle: "Contact",
  gstinLabel: "GSTIN",
  copyrightSuffix: "All rights reserved.",
} as const;
