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
