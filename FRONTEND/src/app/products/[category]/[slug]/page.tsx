interface ProductDetailPageProps {
  params: Promise<{ category: string; slug: string }>;
}

// Placeholder for Product Detail page — design & Add to Quote Cart will be added later
export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { category, slug } = await params;

  return (
    <section>
      <h1>Product: {slug}</h1>
      <p>Category: {category}</p>
    </section>
  );
}
