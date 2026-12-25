interface TrackQuotePageProps {
  params: Promise<{ quoteCode: string }>;
}

// Placeholder for Guest Quote Tracking page (/track/UP-2026-0001?token=...)
export default async function TrackQuotePage({ params }: TrackQuotePageProps) {
  const { quoteCode } = await params;

  return (
    <section>
      <h1>Track Quote: {quoteCode}</h1>
    </section>
  );
}
