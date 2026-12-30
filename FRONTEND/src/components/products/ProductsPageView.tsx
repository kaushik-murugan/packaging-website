"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { ProductsHero } from "@/components/products/ProductsHero";
import { ProductsCatalog } from "@/components/products/ProductsCatalog";
import { FeaturedShowcase } from "@/components/products/FeaturedShowcase";
import { CustomPackagingSection } from "@/components/products/CustomPackagingSection";
import { QuotationForm } from "@/components/quote/QuotationForm";
import { ProductsFinalCta } from "@/components/products/ProductsFinalCta";
import { BRAND_CONTENT, PRODUCTS_PAGE_CONTENT } from "@/lib/constants/content";

export function ProductsPageView() {
  return (
    <div className="w-full overflow-x-clip bg-brand-cream">
      {/* 1. Editorial Hero */}
      <ProductsHero />

      {/* 2. Interactive 8-Category Catalog (GSAP Flip Filtering) */}
      <ProductsCatalog />

      {/* 3. Immersive Featured Packaging Showcase */}
      <FeaturedShowcase />

      {/* 4. Bespoke / Custom Packaging Section */}
      <CustomPackagingSection />

      {/* 5. B2B Quotation Enquiry Section */}
      <section
        id="quotation"
        className="relative bg-light-surface-container-low border-t border-light-outline-variant/60 py-20 sm:py-24 lg:py-28 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-mono text-[12px] font-medium tracking-[0.18em] text-light-primary uppercase inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-light-primary inline-block" />
              {PRODUCTS_PAGE_CONTENT.quotation.eyebrow}
            </span>

            <h2 className="font-headline text-[34px] leading-[40px] sm:text-[44px] sm:leading-[50px] font-bold tracking-[-1px] text-light-on-surface text-balance">
              {PRODUCTS_PAGE_CONTENT.quotation.title}
            </h2>

            <p className="font-body text-[15.5px] leading-[25px] text-light-on-surface-variant max-w-md text-pretty">
              {PRODUCTS_PAGE_CONTENT.quotation.description}
            </p>

            <div className="flex flex-col gap-4 pt-4 border-t border-light-outline-variant/60 text-[14.5px] text-light-on-surface-variant font-body">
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
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuotationForm compact />
          </div>
        </div>
      </section>

      {/* 6. Memorable Closing CTA */}
      <ProductsFinalCta />
    </div>
  );
}
