import { PRODUCT_IMAGES } from "@/lib/constants/images";

export type ProductFilterGroup = "all" | "food" | "retail" | "premium";

export interface ProductFilterOption {
  id: ProductFilterGroup;
  label: string;
}

export interface ProductGalleryItem {
  src: string;
  alt: string;
  label: string;
}

export interface ProductCustomizationOption {
  title: string;
  description: string;
}

export interface ProductCatalogItem {
  id: string;
  order: string;
  name: string;
  slug: string;
  shortDescription: string;
  overview: string;
  filterGroups: Exclude<ProductFilterGroup, "all">[];
  image: string;
  imageAlt: string;
  gallery: ProductGalleryItem[];
  applications: string[];
  characteristics: string[];
  customizationOptions: ProductCustomizationOption[];
  industries: string[];
  relatedSlugs: string[];
  /** Visual framing hints for the asymmetric editorial 3-column desktop grid */
  featuredInShowcase?: boolean;
  showcaseTag?: string;
}

export const PRODUCT_FILTERS: ProductFilterOption[] = [
  { id: "all", label: "All Products" },
  { id: "food", label: "Food Packaging" },
  { id: "retail", label: "Retail Packaging" },
  { id: "premium", label: "Premium Packaging" },
];

/**
 * Exact 8 UNIQ PRINTERS product categories.
 * Strictly factual descriptions grounded in the company profile and prompt —
 * NO invented GSM specs, MOQs, or unverified certifications.
 */
export const PRODUCTS_CATALOG: ProductCatalogItem[] = [
  {
    id: "food-sweet-boxes",
    order: "01",
    name: "Food & Sweet Boxes",
    slug: "food-sweet-boxes",
    shortDescription:
      "Custom packaging solutions for sweets, confectionery, bakery products, and food brands.",
    overview:
      "Thoughtfully printed paperboard packaging for sweets, mithai, snacks, and food items. Designed to present your products cleanly while carrying your brand identity across takeaway, gifting, and retail counters.",
    filterGroups: ["food", "retail"],
    image: PRODUCT_IMAGES.foodSweetBoxes,
    imageAlt:
      "Custom printed emerald and cream Food & Sweet Boxes filled with assorted sweets by UNIQ PRINTERS",
    gallery: [
      {
        src: PRODUCT_IMAGES.foodSweetBoxes,
        alt: "Open emerald and cream Food & Sweet Box with inner tray",
        label: "Open Sweet Box Presentation",
      },
      {
        src: PRODUCT_IMAGES.cakeBoxes,
        alt: "Matching cream and forest green bakery display box",
        label: "Coordinated Bakery Pair",
      },
      {
        src: PRODUCT_IMAGES.paperBags,
        alt: "Matching custom printed carry bags for takeaway gifting",
        label: "Takeaway Bag Pairing",
      },
    ],
    applications: [
      "Mithai and traditional sweet assortment boxes",
      "Bakery treats, confectionery, and dessert packs",
      "Takeaway food cartons and snack presentation",
      "Festive and seasonal sweet gifting packs",
    ],
    characteristics: [
      "Tailored structure built around your food portion and layout",
      "Clean outer and optional inner-lid brand printing",
      "Easy folding and neat counter-ready presentation",
      "Coordinated designs matching carry bags and tag cards",
    ],
    customizationOptions: [
      {
        title: "Custom Dimensions",
        description:
          "Sized to suit single portions, assorted sweet trays, or larger gift packs.",
      },
      {
        title: "Printing Options",
        description:
          "Offset and UV printing tailored to your brand colors, patterns, and logos.",
      },
      {
        title: "Material & Finish Preferences",
        description:
          "Discuss suitable board types and surface finishes for your food product.",
      },
      {
        title: "Brand Artwork",
        description:
          "Share your existing artwork or request creative design support from our team.",
      },
    ],
    industries: [
      "Sweet Shops & Mithai Brands",
      "Bakeries & Confectioneries",
      "Restaurants & Takeaway Brands",
      "Festive Corporate Gifting",
    ],
    relatedSlugs: ["cake-boxes", "paper-bags", "rigid-boxes"],
    featuredInShowcase: true,
    showcaseTag: "Confectionery & Food",
  },
  {
    id: "micro-flute-boxes",
    order: "02",
    name: "Micro-Flute Boxes",
    slug: "micro-flute-boxes",
    shortDescription:
      "Lightweight corrugated packaging designed for structural protection and presentation.",
    overview:
      "Fine-flute corrugated cartons that balance light weight with dependable structural strength. Well suited for brands that want reliable product protection alongside sharp printed presentation.",
    filterGroups: ["food", "retail"],
    image: PRODUCT_IMAGES.microFluteBoxes,
    imageAlt:
      "Open natural kraft Micro-Flute corrugated box with dark forest green interior by UNIQ PRINTERS",
    gallery: [
      {
        src: PRODUCT_IMAGES.microFluteBoxes,
        alt: "Open kraft Micro-Flute mailer box showing printed interior",
        label: "Open Mailer View",
      },
      {
        src: PRODUCT_IMAGES.monoCartons,
        alt: "Inner printed retail folding cartons",
        label: "Retail Carton Pairing",
      },
      {
        src: PRODUCT_IMAGES.tagCards,
        alt: "Custom printed brand insert cards and hang tags",
        label: "Unboxing Insert Cards",
      },
    ],
    applications: [
      "Lightweight shipping and mailer packaging",
      "Sturdy retail outer cartons with custom graphics",
      "Takeaway and combo food delivery packs",
      "Protective product kits and promotional mailers",
    ],
    characteristics: [
      "Balanced strength-to-weight fine corrugated construction",
      "Supports clean exterior and interior printed branding",
      "Neat tuck-top and locking styles for smooth packing",
      "Built for dependable handling and shelf display",
    ],
    customizationOptions: [
      {
        title: "Custom Dimensions",
        description:
          "Engineered to fit your product snugly and minimize excess space.",
      },
      {
        title: "Printing Options",
        description:
          "Custom offset and UV printed surfaces for strong visual identity.",
      },
      {
        title: "Material Options",
        description:
          "Discuss suitable corrugated board combinations for your use case.",
      },
      {
        title: "Branding Requirements",
        description:
          "Incorporate logos, instructions, QR codes, and interior artwork.",
      },
    ],
    industries: [
      "Retail & Consumer Brands",
      "Food Delivery & Restaurants",
      "E-Commerce & Dispatch Kits",
      "Electronics & Light Hardware",
    ],
    relatedSlugs: ["mono-cartons", "rigid-boxes", "tag-cards"],
  },
  {
    id: "ice-cream-boxes",
    order: "03",
    name: "Ice Cream Boxes",
    slug: "ice-cream-boxes",
    shortDescription:
      "Custom printed packaging for ice cream brands and frozen dessert businesses.",
    overview:
      "Vibrant, brand-forward packaging formats created for ice cream makers and frozen dessert parlors. Share your product format and storage needs so our team can suggest suitable paperboard and printing options.",
    filterGroups: ["food"],
    image: PRODUCT_IMAGES.iceCreamBoxes,
    imageAlt:
      "Custom printed cream and sage Ice Cream tub and frozen dessert carton by UNIQ PRINTERS",
    gallery: [
      {
        src: PRODUCT_IMAGES.iceCreamBoxes,
        alt: "Printed ice cream tub and companion carton",
        label: "Tub & Carton Formats",
      },
      {
        src: PRODUCT_IMAGES.cakeBoxes,
        alt: "Dessert and patisserie packaging format",
        label: "Dessert Range Pairing",
      },
      {
        src: PRODUCT_IMAGES.foodSweetBoxes,
        alt: "Assorted confectionery packaging",
        label: "Sweet Lineup Pairing",
      },
    ],
    applications: [
      "Family pack and tub carton sleeves",
      "Frozen dessert and novelty bar outer boxes",
      "Parlor takeaway and brand promotion packs",
      "Seasonal flavor editions with distinct graphics",
    ],
    characteristics: [
      "Sharp color printing to differentiate flavors clearly",
      "Adaptable shapes for retail freezers and takeaway counters",
      "Material and finish suitability discussed per storage need",
      "Unified brand styling across multiple flavor SKUs",
    ],
    customizationOptions: [
      {
        title: "Custom Dimensions",
        description:
          "Carton formats matched to your tub, bar, or frozen dessert sizes.",
      },
      {
        title: "Printing Options",
        description:
          "Crisp custom offset and UV printing for eye-catching shelf appeal.",
      },
      {
        title: "Material Options",
        description:
          "Discuss paperboard and coating options suitable for cold storage.",
      },
      {
        title: "Flavor Variant Runs",
        description:
          "Plan consistent design templates across your dessert lineup.",
      },
    ],
    industries: [
      "Ice Cream & Gelato Brands",
      "Dairy & Frozen Dessert Producers",
      "Dessert Parlors & Cafes",
      "Catering & Takeaway Kitchens",
    ],
    relatedSlugs: ["food-sweet-boxes", "cake-boxes", "paper-bags"],
  },
  {
    id: "mono-cartons",
    order: "04",
    name: "Mono Cartons",
    slug: "mono-cartons",
    shortDescription:
      "Premium printed folding cartons for retail, consumer products, and branded packaging.",
    overview:
      "Clean, precision-cut folding cartons suited for retail shelves across consumer goods, cosmetics, pharmaceuticals, incense, and food items. Engineered for crisp edges, sharp artwork reproduction, and consistent assembly.",
    filterGroups: ["retail", "premium"],
    image: PRODUCT_IMAGES.monoCartons,
    imageAlt:
      "Trio of tall emerald and cream custom printed Mono Cartons by UNIQ PRINTERS",
    gallery: [
      {
        src: PRODUCT_IMAGES.monoCartons,
        alt: "Tall forest green and cream folding mono cartons",
        label: "Retail Carton Trio",
      },
      {
        src: PRODUCT_IMAGES.microFluteBoxes,
        alt: "Protective micro-flute outer packaging",
        label: "Protective Outer Box",
      },
      {
        src: PRODUCT_IMAGES.tagCards,
        alt: "Printed brand hang tags and product cards",
        label: "Labeling & Tag Cards",
      },
    ],
    applications: [
      "Cosmetic, skincare, and personal care packaging",
      "Pharmaceutical and wellness product cartons",
      "Consumer retail goods and FMCG shelves",
      "Agarbatti, fragrance, and specialty retail boxes",
    ],
    characteristics: [
      "Shelf-ready folding geometry with clean die-cut lines",
      "High-clarity print space for ingredients, compliance, and branding",
      "Compact flat shipping for efficient storage before packing",
      "Consistent color tone across repeat production runs",
    ],
    customizationOptions: [
      {
        title: "Custom Dimensions",
        description:
          "Accurate folding structures fitted to bottles, jars, tubes, or sachets.",
      },
      {
        title: "Printing Options",
        description:
          "Offset and UV printing built for fine typography and brand graphics.",
      },
      {
        title: "Finishing Options",
        description:
          "Discuss suitable visual finishes aligned with your brand positioning.",
      },
      {
        title: "Design & Layout Support",
        description:
          "Our team can help refine packaging layouts prior to production.",
      },
    ],
    industries: [
      "Cosmetics & Personal Care",
      "Pharmaceutical & Healthcare",
      "FMCG & Packaged Consumer Goods",
      "Agarbatti & Lifestyle Brands",
    ],
    relatedSlugs: ["rigid-boxes", "micro-flute-boxes", "tag-cards"],
  },
  {
    id: "paper-bags",
    order: "05",
    name: "Paper Bags",
    slug: "paper-bags",
    shortDescription:
      "Custom branded paper bags for retail, food businesses, and promotional packaging.",
    overview:
      "Sturdy, thoughtfully printed carry bags that extend your brand experience well beyond the counter. Ideal for pairing with cake boxes, sweet assortments, retail purchases, and corporate gift kits.",
    filterGroups: ["food", "retail", "premium"],
    image: PRODUCT_IMAGES.paperBags,
    imageAlt:
      "Forest green and cream custom branded Paper Bags with twisted handles by UNIQ PRINTERS",
    gallery: [
      {
        src: PRODUCT_IMAGES.paperBags,
        alt: "Forest green and cream luxury paper carry bags",
        label: "Brand Carry Bags",
      },
      {
        src: PRODUCT_IMAGES.cakeBoxes,
        alt: "Cake boxes sized to pair with wide-base paper bags",
        label: "Bakery Box Pairing",
      },
      {
        src: PRODUCT_IMAGES.rigidBoxes,
        alt: "Premium rigid gift box pairing",
        label: "Gift Bag Pairing",
      },
    ],
    applications: [
      "Bakery, cafe, and sweet shop takeaway bags",
      "Retail boutique and showroom carry bags",
      "Corporate event, launch, and gifting bags",
      "Coordinated outer bags for rigid and cake boxes",
    ],
    characteristics: [
      "Clean printed panels turning every carry into brand visibility",
      "Practical upright proportions tailored to box footprints",
      "Handle and paper choices discussed to suit carry weight",
      "Coordinated artwork matching boxes, stationery, and tags",
    ],
    customizationOptions: [
      {
        title: "Custom Dimensions",
        description:
          "Tall, wide-base, or compact bag formats sized around your products.",
      },
      {
        title: "Printing Options",
        description:
          "Single-color minimal prints through vibrant multi-color branding.",
      },
      {
        title: "Material & Handle Choices",
        description:
          "Discuss suitable paper stocks and handle styles with our team.",
      },
      {
        title: "Tag Integration",
        description:
          "Pair with matching printed hang tags for a cohesive presentation.",
      },
    ],
    industries: [
      "Bakeries & Cafes",
      "Sweet Shops & Food Retail",
      "Apparel & Lifestyle Boutiques",
      "Corporate Events & Gifting",
    ],
    relatedSlugs: ["cake-boxes", "food-sweet-boxes", "tag-cards"],
  },
  {
    id: "tag-cards",
    order: "06",
    name: "Tag Cards",
    slug: "tag-cards",
    shortDescription:
      "Custom printed tags and cards for product branding, labeling, and presentation.",
    overview:
      "Sharp, tactile printed tags and brand cards that add finishing polish to boxes, paper bags, apparel, and gift packs. Versatile for thank-you notes, care instructions, product labeling, and QR-enabled brand stories.",
    filterGroups: ["retail", "premium"],
    image: PRODUCT_IMAGES.tagCards,
    imageAlt:
      "Die-cut forest green and cream custom printed Tag Cards with twisted cords by UNIQ PRINTERS",
    gallery: [
      {
        src: PRODUCT_IMAGES.tagCards,
        alt: "Die-cut emerald and cream hang tag cards",
        label: "Die-Cut Hang Tags",
      },
      {
        src: PRODUCT_IMAGES.paperBags,
        alt: "Paper bag ready to pair with branded tag cards",
        label: "Bag Tag Pairing",
      },
      {
        src: PRODUCT_IMAGES.rigidBoxes,
        alt: "Luxury rigid box with card insert pairing",
        label: "Gift Insert Pairing",
      },
    ],
    applications: [
      "Product hang tags and price/info cards",
      "Thank-you cards and unboxing inserts",
      "Box belly bands, seals, and branding notes",
      "QR code cards linking to menus or brand pages",
    ],
    characteristics: [
      "Crisp die-cut shapes and clean hole punching options",
      "Sharp print legibility for compact typography and marks",
      "Lightweight addition that elevates perceived brand value",
      "Matches box palettes and stationery systems seamlessly",
    ],
    customizationOptions: [
      {
        title: "Custom Shapes & Sizes",
        description:
          "Rectangular, rounded, arched, or bespoke die-cut silhouettes.",
      },
      {
        title: "Printing Options",
        description:
          "Single- or double-sided offset and UV printing tailored to your artwork.",
      },
      {
        title: "Material Options",
        description:
          "Discuss textured, matte, or uncoated card preferences with our team.",
      },
      {
        title: "Branding Details",
        description:
          "Include logos, QR codes, social handles, and care information.",
      },
    ],
    industries: [
      "Bakeries & Gift Makers",
      "Apparel & Accessories",
      "Cosmetics & Artisan Brands",
      "Corporate Stationery & Events",
    ],
    relatedSlugs: ["paper-bags", "rigid-boxes", "mono-cartons"],
  },
  {
    id: "rigid-boxes",
    order: "07",
    name: "Rigid Boxes",
    slug: "rigid-boxes",
    shortDescription:
      "Premium rigid packaging for luxury products, gift sets, and high-end brand experiences.",
    overview:
      "Elevated, structured presentation boxes built to turn high-value products and festive hampers into memorable keepsakes. Crafted with attentive alignment, clean wraps, and tailored interior presentation.",
    filterGroups: ["premium", "retail"],
    image: PRODUCT_IMAGES.rigidBoxes,
    imageAlt:
      "Open luxury matte forest green Rigid Box with cream interior and matching lidded box by UNIQ PRINTERS",
    gallery: [
      {
        src: PRODUCT_IMAGES.rigidBoxes,
        alt: "Open matte emerald rigid box with cream interior",
        label: "Flip-Top Rigid Box",
      },
      {
        src: PRODUCT_IMAGES.paperBags,
        alt: "Matching luxury carry bag for rigid gifting",
        label: "Coordinated Carry Bag",
      },
      {
        src: PRODUCT_IMAGES.tagCards,
        alt: "Matching branded hang tags and gift cards",
        label: "Finishing Tag Cards",
      },
    ],
    applications: [
      "Luxury gift sets and festive corporate hampers",
      "High-end confectionery, chocolate, and sweet collections",
      "Cosmetics, fragrance, and boutique retail keepsakes",
      "Product launch kits and VIP presentation boxes",
    ],
    characteristics: [
      "Solid non-folding construction for unmistakable substance",
      "Refined lid alignment and clean wrapped interior styling",
      "Memorable opening experience tailored to gift-ready products",
      "Pairs naturally with matching carry bags and thank-you cards",
    ],
    customizationOptions: [
      {
        title: "Custom Dimensions & Styles",
        description:
          "Lid-and-base, flip-top, or bespoke box structures sized to your gift.",
      },
      {
        title: "Printing & Branding",
        description:
          "Outer wrap and inner branding aligned with your visual identity.",
      },
      {
        title: "Finishing Preferences",
        description:
          "Discuss suitable tactile finishes and subtle accent treatments.",
      },
      {
        title: "Presentation Pairing",
        description:
          "Coordinate inserts, tag cards, and outer carry bags in one enquiry.",
      },
    ],
    industries: [
      "Luxury Retail & Cosmetics",
      "Corporate & Festive Gifting",
      "Premium Sweets & Chocolates",
      "Jewelry, Watch & Lifestyle Brands",
    ],
    relatedSlugs: ["food-sweet-boxes", "paper-bags", "tag-cards"],
    featuredInShowcase: true,
    showcaseTag: "Luxury Gifting",
  },
  {
    id: "cake-boxes",
    order: "08",
    name: "Cake Boxes",
    slug: "cake-boxes",
    shortDescription:
      "Custom cake packaging designed for bakeries, patisseries, and dessert brands.",
    overview:
      "Clean, sturdy, presentation-ready cake boxes created for bakeries, home bakers, patisseries, and celebration brands. Custom printed to showcase your logo clearly while protecting delicate creations during pickup and delivery.",
    filterGroups: ["food", "premium"],
    image: PRODUCT_IMAGES.cakeBoxes,
    imageAlt:
      "Cream and emerald window Cake Box holding decorated cake by UNIQ PRINTERS",
    gallery: [
      {
        src: PRODUCT_IMAGES.cakeBoxes,
        alt: "Window cake box displaying decorated cake inside",
        label: "Window Cake Box",
      },
      {
        src: PRODUCT_IMAGES.foodSweetBoxes,
        alt: "Coordinated sweet and confectionery box",
        label: "Sweet & Pastry Range",
      },
      {
        src: PRODUCT_IMAGES.paperBags,
        alt: "Wide-base paper carry bag pairing",
        label: "Carry Bag Pairing",
      },
    ],
    applications: [
      "Celebration cakes and custom bakery orders",
      "Patisserie assortments, pastries, and dessert slices",
      "Café and cloud-kitchen takeaway presentation",
      "Gifting and festive bakery collections",
    ],
    characteristics: [
      "Display-friendly window and solid-lid style possibilities",
      "Clean, refined print framing for bakery brand logos",
      "Easy-to-assemble construction designed for busy kitchens",
      "Coordinates effortlessly with printed bags and thank-you tags",
    ],
    customizationOptions: [
      {
        title: "Custom Dimensions",
        description:
          "Sized for pastries, standard celebration cakes, or taller tiers.",
      },
      {
        title: "Printing Options",
        description:
          "Custom offset and UV printed branding on lids and side panels.",
      },
      {
        title: "Material & Style Choices",
        description:
          "Discuss suitable board options and window/handle styles with our team.",
      },
      {
        title: "Brand Artwork",
        description:
          "Upload reference designs or discuss layout ideas with our specialists.",
      },
    ],
    industries: [
      "Bakeries & Cake Shops",
      "Patisseries & Dessert Studios",
      "Cafes & Cloud Kitchens",
      "Event & Celebration Caterers",
    ],
    relatedSlugs: ["food-sweet-boxes", "paper-bags", "tag-cards"],
    featuredInShowcase: true,
    showcaseTag: "Bakery & Patisserie",
  },
];

/**
 * 4 highlighted categories shown on the Home page ProductsPreview strip.
 */
export const HOME_PREVIEW_PRODUCT_SLUGS = [
  "cake-boxes",
  "food-sweet-boxes",
  "rigid-boxes",
  "paper-bags",
] as const;

export function getProductBySlug(slug: string): ProductCatalogItem | undefined {
  return PRODUCTS_CATALOG.find((item) => item.slug === slug);
}

export function getRelatedProducts(
  item: ProductCatalogItem
): ProductCatalogItem[] {
  return item.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is ProductCatalogItem => Boolean(p));
}
