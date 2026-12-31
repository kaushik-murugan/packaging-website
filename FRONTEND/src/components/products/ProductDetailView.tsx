"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, Info } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  getRelatedProducts,
  type ProductCatalogItem,
} from "@/lib/constants/products";
import { PRODUCTS_PAGE_CONTENT } from "@/lib/constants/content";
import { ProductCard } from "@/components/products/ProductCard";
import { MagneticButton } from "@/components/common/MagneticButton";
import { ProductsFinalCta } from "@/components/products/ProductsFinalCta";
import { cn } from "@/lib/utils";

interface ProductDetailViewProps {
  product: ProductCatalogItem;
}

/**
 * Reusable Product Detail template shared across all 8 UNIQ PRINTERS categories.
 * Strictly factual — displays only confirmed customization options, no invented
 * GSMs, MOQs, certifications, or consumer pricing.
 */
export function ProductDetailView({ product }: ProductDetailViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const activeMedia = product.gallery[activeImageIdx] ?? {
    src: product.image,
    alt: product.imageAlt,
    label: product.name,
  };
  const relatedProducts = getRelatedProducts(product);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".pd-hero-item", {
        y: 24,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.from(".pd-gallery-main", {
        clipPath: "inset(8% 0% 0% 0%)",
        scale: 1.04,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
      });

      gsap.from(".pd-reveal-block", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".pd-details-band",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".pd-related-card", {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".pd-related-band",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="w-full overflow-x-clip bg-brand-cream">
      {/* A & B. Product Hero + Interactive Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-20 sm:pt-14 sm:pb-24">
        <Link
          href="/products"
          className="pd-hero-item inline-flex items-center gap-2 font-label text-[13.5px] font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{PRODUCTS_PAGE_CONTENT.detail.backLabel}</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Interactive Gallery */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="pd-gallery-main relative aspect-[4/4] w-full overflow-hidden rounded-[12px] border border-light-outline-variant/65 bg-light-surface-container-low">
              <Image
                key={activeMedia.src}
                src={activeMedia.src}
                alt={activeMedia.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-opacity duration-300"
              />
              <span className="absolute bottom-4 left-4 px-3 py-1 rounded-[4px] bg-brand-cream/92 backdrop-blur-sm border border-light-outline-variant/50 font-mono text-[11px] font-medium text-light-primary">
                {activeMedia.label}
              </span>
            </div>

            {product.gallery.length > 1 && (
              <div
                className="grid grid-cols-3 gap-3 sm:gap-4"
                role="group"
                aria-label={`${product.name} image gallery`}
              >
                {product.gallery.map((thumb, idx) => {
                  const isActive = idx === activeImageIdx;
                  return (
                    <button
                      key={`${thumb.src}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-pressed={isActive}
                      aria-label={`View ${thumb.label}`}
                      className={cn(
                        "relative aspect-[4/3] overflow-hidden rounded-[8px] border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary",
                        isActive
                          ? "border-light-primary"
                          : "border-light-outline-variant/50 opacity-75 hover:opacity-100 hover:border-light-secondary"
                      )}
                    >
                      <Image
                        src={thumb.src}
                        alt={thumb.alt}
                        fill
                        sizes="180px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Product Summary & Quote CTA */}
          <div className="lg:col-span-6 flex flex-col gap-6 lg:pt-4">
            <div className="pd-hero-item flex flex-wrap items-center gap-3">
              <span className="font-mono text-[12px] font-medium tracking-[0.16em] text-light-primary uppercase">
                CATEGORY {product.order}
              </span>
              <span aria-hidden="true" className="text-light-outline-variant">
                /
              </span>
              {product.filterGroups.map((group) => (
                <span
                  key={group}
                  className="font-mono text-[11px] font-medium tracking-[0.08em] uppercase px-2.5 py-0.5 rounded-[4px] bg-light-secondary-container/70 text-light-on-secondary-container"
                >
                  {group === "food"
                    ? "Food Packaging"
                    : group === "retail"
                      ? "Retail Packaging"
                      : "Premium Packaging"}
                </span>
              ))}
            </div>

            <h1 className="pd-hero-item font-headline text-[38px] leading-[42px] sm:text-[50px] sm:leading-[54px] lg:text-[56px] lg:leading-[60px] font-bold tracking-[-1.2px] text-light-on-surface text-balance">
              {product.name}
            </h1>

            <p className="pd-hero-item font-body text-[17px] leading-[28px] text-light-on-surface-variant max-w-xl text-pretty">
              {product.overview}
            </p>

            <div className="pd-hero-item flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                href={`/quote?category=${product.slug}`}
                className="px-8 py-3.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-[14.5px] font-semibold hover:bg-light-primary-container group"
              >
                <span>{PRODUCTS_PAGE_CONTENT.detail.requestQuoteLabel}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </MagneticButton>

              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3.5 rounded-[8px] border border-light-outline-variant text-light-on-surface font-label text-[14px] font-semibold hover:border-light-primary hover:text-light-primary transition-colors"
              >
                Contact Sales
              </Link>
            </div>

            <div className="pd-hero-item mt-2 p-4 rounded-[8px] bg-light-surface-container-low border border-light-outline-variant/60 flex items-start gap-3">
              <Info
                className="w-4 h-4 text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="font-body text-[13.5px] leading-[21px] text-light-on-surface-variant">
                {PRODUCTS_PAGE_CONTENT.detail.customNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C, D & E. Overview, Characteristics, Customization & Industries */}
      <section className="pd-details-band bg-light-surface-container-lowest border-y border-light-outline-variant/60 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-16">
          {/* Applications & Characteristics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div className="pd-reveal-block flex flex-col gap-5">
              <h2 className="font-headline text-[26px] sm:text-[30px] font-bold tracking-[-0.5px] text-light-on-surface">
                {PRODUCTS_PAGE_CONTENT.detail.applicationsTitle}
              </h2>
              <ul className="flex flex-col gap-3">
                {product.applications.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-body text-[15.5px] leading-[24px] text-light-on-surface-variant"
                  >
                    <span className="w-5 h-5 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pd-reveal-block flex flex-col gap-5">
              <h2 className="font-headline text-[26px] sm:text-[30px] font-bold tracking-[-0.5px] text-light-on-surface">
                {PRODUCTS_PAGE_CONTENT.detail.characteristicsTitle}
              </h2>
              <ul className="flex flex-col gap-3">
                {product.characteristics.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-body text-[15.5px] leading-[24px] text-light-on-surface-variant"
                  >
                    <span className="w-5 h-5 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Customization Options */}
          <div className="pd-reveal-block border-t border-light-outline-variant/60 pt-14">
            <div className="flex flex-col gap-2 max-w-2xl mb-10">
              <h2 className="font-headline text-[28px] sm:text-[34px] font-bold tracking-[-0.6px] text-light-on-surface">
                {PRODUCTS_PAGE_CONTENT.detail.customizationTitle}
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                {PRODUCTS_PAGE_CONTENT.detail.customizationSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {product.customizationOptions.map((option, idx) => (
                <div
                  key={option.title}
                  className="p-6 rounded-[10px] bg-brand-cream border border-light-outline-variant/60 flex flex-col gap-2.5"
                >
                  <span className="font-mono text-[11px] font-medium text-light-primary tracking-[0.12em]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-headline text-[18px] font-bold text-light-on-surface">
                    {option.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                    {option.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Industries & Applications */}
          <div className="pd-reveal-block border-t border-light-outline-variant/60 pt-14 flex flex-col gap-6">
            <h2 className="font-headline text-[24px] sm:text-[28px] font-bold tracking-[-0.5px] text-light-on-surface">
              {PRODUCTS_PAGE_CONTENT.detail.industriesTitle}
            </h2>
            <div className="flex flex-wrap gap-3">
              {product.industries.map((industry) => (
                <span
                  key={industry}
                  className="px-4 py-2 rounded-[6px] border border-light-outline-variant/80 bg-brand-cream font-label text-[13.5px] font-semibold text-light-on-surface"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* F. Related Products */}
      <section className="pd-related-band max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
        <div className="flex items-end justify-between gap-4 mb-10">
          <h2 className="font-headline text-[30px] sm:text-[38px] font-bold tracking-[-0.8px] text-light-on-surface">
            {PRODUCTS_PAGE_CONTENT.detail.relatedTitle}
          </h2>
          <Link
            href="/products"
            className="font-label text-[14px] font-semibold text-light-primary hover:text-light-primary-container inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>View all</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedProducts.map((related) => (
            <div key={related.id} className="pd-related-card">
              <ProductCard product={related} />
            </div>
          ))}
        </div>
      </section>

      {/* G. Final Quote CTA */}
      <ProductsFinalCta />
    </div>
  );
}
