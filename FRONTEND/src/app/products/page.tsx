import type { Metadata } from "next";
import { BRAND_CONTENT, PAGE_TITLES } from "@/lib/constants/content";
import { ProductsPageView } from "@/components/products/ProductsPageView";

export const metadata: Metadata = {
  title: PAGE_TITLES.products,
  description: `Explore all 8 custom packaging categories from ${BRAND_CONTENT.name}, Sivakasi — Food & Sweet Boxes, Micro-Flute Boxes, Ice Cream Boxes, Mono Cartons, Paper Bags, Tag Cards, Rigid Boxes, and Cake Boxes.`,
};

export default function ProductsPage() {
  return <ProductsPageView />;
}
