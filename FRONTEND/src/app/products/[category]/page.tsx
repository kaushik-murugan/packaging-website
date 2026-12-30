import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PRODUCTS_CATALOG,
  getProductBySlug,
} from "@/lib/constants/products";
import { ProductDetailView } from "@/components/products/ProductDetailView";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return PRODUCTS_CATALOG.map((product) => ({
    category: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const match = getProductBySlug(category);

  if (!match) {
    return { title: "Product Not Found" };
  }

  return {
    title: match.name,
    description: match.shortDescription,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const match = getProductBySlug(category);

  if (!match) {
    notFound();
  }

  return <ProductDetailView product={match} />;
}
