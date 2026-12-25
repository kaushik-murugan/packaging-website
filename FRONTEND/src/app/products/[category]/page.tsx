import type { Metadata } from "next";
import { PRODUCT_CATEGORIES } from "@/lib/constants/site";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const match = PRODUCT_CATEGORIES.find((c) => c.slug === category);
  return { title: match?.name ?? category };
}

// Placeholder for Product Category page — design will be added later
export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const match = PRODUCT_CATEGORIES.find((c) => c.slug === category);

  return (
    <section>
      <h1>{match?.name ?? category}</h1>
    </section>
  );
}
