import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCT_CATEGORIES } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Products",
};

// Placeholder for Products page — design will be added later
export default function ProductsPage() {
  return (
    <section>
      <h1>Products</h1>
      <ul>
        {PRODUCT_CATEGORIES.map((category) => (
          <li key={category.id}>
            <Link href={`/products/${category.slug}`}>{category.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
