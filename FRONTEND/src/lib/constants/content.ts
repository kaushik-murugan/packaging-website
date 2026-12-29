/**
 * Centralized text & copy constants for Unique Printers.
 * Edit any headline, phone number, CTA, or page copy here
 * without touching component JSX.
 */

export const BRAND_CONTENT = {
  name: "UNIQ PRINTERS",
  subTitle: "PACKAGING & PRINT",
  logoAlt: "UNIQ PRINTERS Logo",
  phoneDisplay: "+91 98400 12345",
  phoneHref: "tel:+919840012345",
  callLabel: "Call Us Direct",
  primaryCtaLabel: "Get Free Quote",
  primaryCtaHref: "/quote",
} as const;

export const ANNOUNCEMENT_CONTENT = {
  message:
    "Low Minimums Starting From 500 Boxes — Free 24-Hr Digital Dieline Proof!",
} as const;

export const HOME_CONTENT = {
  hero: {
    headlinePrefix: "Custom boxes made easy",
    headlineHighlight: "for your brand",
    descriptionSegments: [
      { text: "Supercharge your brand through the power of ", bold: false },
      { text: "custom boxes", bold: true },
      { text: " and ", bold: false },
      { text: "custom packaging", bold: true },
      {
        text: " built with precision. With low minimums, free structural design expertise, fast delivery, and in-house offset & UV presses, our specialists help you create ",
        bold: false,
      },
      { text: "custom printed packaging", bold: true },
      { text: " that stands out.", bold: false },
    ],
    primaryCtaLabel: "Get Free Quote",
    primaryCtaHref: "/quote",
    secondaryCtaLabel: "Explore Custom Boxes",
    secondaryCtaHref: "/products",
    showcaseImageAlt:
      "Custom printed mailer box, matte emerald rigid box, mono carton, and branded paper bag by UNIQ PRINTERS",
  },
} as const;

export const PAGE_TITLES = {
  home: `${BRAND_CONTENT.name} — Custom Boxes & B2B Packaging Made Easy`,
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

export const ABOUT_CONTENT = {
  intro: {
    eyebrow: "ABOUT US",
    headlineLines: ["Protection Beyond", "Expectations."],
    description:
      "UNIQ PRINTERS is a professional printing and packaging company specializing in offset printing, UV printing, and packaging & box manufacturing. We combine advanced printing technology with skilled craftsmanship to deliver quality solutions tailored to our clients' needs.",
    scrollHint: "Scroll to explore our story",
    learnMoreLabel: "Learn More",
    learnMoreHref: "/about",
  },
  story: {
    eyebrow: "OUR STORY",
    statementWords: [
      { text: "Every", highlight: false },
      { text: "great", highlight: false },
      { text: "brand", highlight: false },
      { text: "begins", highlight: false },
      { text: "with", highlight: false },
      { text: "a", highlight: false },
      { text: "first", highlight: false },
      { text: "impression.", highlight: false },
      { text: "We", highlight: false },
      { text: "engineer", highlight: false },
      { text: "custom", highlight: true },
      { text: "packaging", highlight: true },
      { text: "that", highlight: false },
      { text: "protects", highlight: false },
      { text: "what", highlight: false },
      { text: "you", highlight: false },
      { text: "build", highlight: false },
      { text: "—", highlight: false },
      { text: "and", highlight: false },
      { text: "elevates", highlight: false },
      { text: "every", highlight: false },
      { text: "unboxing.", highlight: true },
    ],
    stats: [
      { value: "500+", label: "Minimum Order Quantity" },
      { value: "24-Hr", label: "Digital Dieline Proof" },
      { value: "100%", label: "In-House Press & Finishing" },
    ],
  },
  expertise: {
    eyebrow: "OUR EXPERTISE",
    title: "From Ink to Unboxing.",
    subtitle:
      "Four tightly controlled stages inside our own production workflow ensure color fidelity, structural durability, and dependable B2B dispatch.",
    steps: [
      {
        number: "01",
        title: "Print",
        description:
          "High-quality offset and UV printing for brochures, flyers, catalogues, labels, stationery and more.",
        imageSrc: "/images/about/step-01-print.jpg",
        imageAlt:
          "Custom offset and UV printed catalogues, brochures, business cards, and sticker label rolls by UNIQ PRINTERS",
        align: "left" as const,
      },
      {
        number: "02",
        title: "Package",
        description:
          "Custom packaging solutions including sweet boxes, food packaging, gift boxes, cosmetic boxes, pharmaceutical packaging and more.",
        imageSrc: "/images/about/step-02-package.jpg",
        imageAlt:
          "Matte emerald rigid box, kraft sweet box, and gable-top pastry box crafted by UNIQ PRINTERS",
        align: "right" as const,
      },
      {
        number: "03",
        title: "Protect",
        description:
          "Durable and well-designed packaging that keeps your products safe and enhances your brand presentation.",
        imageSrc: "/images/about/step-03-protect.jpg",
        imageAlt:
          "Open kraft mailer box with forest green interior and custom botanical tissue wrap",
        align: "left" as const,
      },
      {
        number: "04",
        title: "Deliver",
        description:
          "Timely and reliable delivery with consistent quality, ensuring every project reaches you with care and excellence.",
        imageSrc: "/images/about/step-04-deliver.jpg",
        imageAlt:
          "Stacked eco-friendly corrugated shipping cartons branded in forest green ready for dispatch",
        align: "right" as const,
      },
    ],
  },
  values: {
    eyebrow: "OUR VALUES",
    title: "Crafted with conviction.",
    subtitle:
      "Three principles that guide every die-cut, ink calibration, and production batch leaving our floor.",
    items: [
      {
        index: "01",
        title: "Trust & Brand Impact",
        description:
          "Innovative, high-quality printing and packaging solutions that communicate your brand effectively and build lasting B2B partnerships.",
      },
      {
        index: "02",
        title: "Food-Safe Responsibility",
        description:
          "Virgin paperboards, low-migration vegetable inks, and recyclable kraft structures designed for bakeries, sweets, and modern food brands.",
      },
      {
        index: "03",
        title: "Precision in Every Batch",
        description:
          "Every project is handled with strict care—from custom dieline engineering and proof sign-off to final pre-dispatch quality checks.",
      },
    ],
  },
  cta: {
    eyebrow: "LET'S BUILD TOGETHER",
    title: "Ready to think outside the box?",
    description:
      "Share your box dimensions, quantities, and finish ideas. Our packaging specialists reply with a tailored factory quote and free dieline guidance.",
    primaryCtaLabel: "Get Free Quote",
    primaryCtaHref: "/quote",
    secondaryCtaLabel: "Explore Products",
    secondaryCtaHref: "/products",
  },
} as const;
