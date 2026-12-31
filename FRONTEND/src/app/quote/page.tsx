import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  BRAND_CONTENT,
  PAGE_TITLES,
  PRODUCTS_PAGE_CONTENT,
} from "@/lib/constants/content";
import { QuotationForm } from "@/components/quote/QuotationForm";

export const metadata: Metadata = {
  title: PAGE_TITLES.quote,
  description:
    "Submit a B2B custom packaging quotation enquiry with UNIQ PRINTERS, Sivakasi.",
};

interface QuotePageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function QuotePage({ searchParams }: QuotePageProps) {
  const { category } = await searchParams;

  return (
    <section className="bg-brand-cream text-light-on-surface py-14 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="font-mono text-[12px] font-medium tracking-[0.18em] text-light-primary uppercase inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-light-primary inline-block" />
            {PRODUCTS_PAGE_CONTENT.quotation.eyebrow}
          </span>

          <h1 className="font-headline text-[38px] leading-[42px] sm:text-[48px] sm:leading-[52px] font-bold tracking-[-1.2px] text-light-on-surface text-balance">
            {PRODUCTS_PAGE_CONTENT.quotation.title}
          </h1>

          <p className="font-body text-[16px] leading-[26px] text-light-on-surface-variant max-w-md text-pretty">
            {PRODUCTS_PAGE_CONTENT.quotation.description}
          </p>

          <div className="flex flex-col gap-4 pt-5 border-t border-light-outline-variant/65 text-[14.5px] text-light-on-surface-variant font-body">
            <a
              href={BRAND_CONTENT.phoneHref}
              className="inline-flex items-center gap-3 hover:text-light-primary transition-colors tabular-nums"
            >
              <span className="w-9 h-9 rounded-full bg-light-secondary-container/70 text-light-primary flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-label font-semibold text-light-on-surface">
                {BRAND_CONTENT.phoneDisplay}
              </span>
            </a>

            <a
              href={BRAND_CONTENT.emailHref}
              className="inline-flex items-center gap-3 hover:text-light-primary transition-colors break-all"
            >
              <span className="w-9 h-9 rounded-full bg-light-secondary-container/70 text-light-primary flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </span>
              <span>{BRAND_CONTENT.email}</span>
            </a>

            <div className="inline-flex items-start gap-3">
              <span className="w-9 h-9 rounded-full bg-light-secondary-container/70 text-light-primary flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="pt-1.5">{BRAND_CONTENT.address}</span>
            </div>

            <p className="font-mono text-[11.5px] text-light-on-surface-variant pt-1">
              GSTIN: {BRAND_CONTENT.gstin}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <QuotationForm defaultCategorySlug={category} />
        </div>
      </div>
    </section>
  );
}
