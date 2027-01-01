import type { Category } from "@/types";

export interface NavItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  name: "Unique Printers",
  description: "B2B Custom Food & Packaging Box Printing — Quotation Based",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
} as const;

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Certificate", href: "/certificate" },
  { label: "Contact", href: "/#home-contact" },
];

export const PRODUCT_CATEGORIES: Category[] = [
  {
    id: "cat-1",
    name: "Food & Sweet Boxes",
    slug: "food-sweet-boxes",
    shortDescription: "",
    sortOrder: 1,
    isActive: true,
  },
  {
    id: "cat-2",
    name: "Micro-Flute Boxes",
    slug: "micro-flute-boxes",
    shortDescription: "",
    sortOrder: 2,
    isActive: true,
  },
  {
    id: "cat-3",
    name: "Ice Cream Boxes",
    slug: "ice-cream-boxes",
    shortDescription: "",
    sortOrder: 3,
    isActive: true,
  },
  {
    id: "cat-4",
    name: "Mono Cartons",
    slug: "mono-cartons",
    shortDescription: "",
    sortOrder: 4,
    isActive: true,
  },
  {
    id: "cat-5",
    name: "Paper Bags",
    slug: "paper-bags",
    shortDescription: "",
    sortOrder: 5,
    isActive: true,
  },
  {
    id: "cat-6",
    name: "Tag Cards",
    slug: "tag-cards",
    shortDescription: "",
    sortOrder: 6,
    isActive: true,
  },
  {
    id: "cat-7",
    name: "Rigid Boxes",
    slug: "rigid-boxes",
    shortDescription: "",
    sortOrder: 7,
    isActive: true,
  },
  {
    id: "cat-8",
    name: "Cake Boxes",
    slug: "cake-boxes",
    shortDescription: "",
    sortOrder: 8,
    isActive: true,
  },
];
