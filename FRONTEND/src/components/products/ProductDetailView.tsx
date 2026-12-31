"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  getRelatedProducts,
  PRODUCT_FILTERS,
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

const SECTION_HEADING = "font-headline text-[clamp(1.65rem,3vw,2.375rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-light-on-surface";

/**
 * Reusable Product Detail template shared across all 8 UNIQ PRINTERS categories.
 * Strictly factual — displays only confirmed customization options, no invented
 * GSMs, MOQs, certifications, or consumer pricing.
 */
export function ProductDetailView({ product }: ProductDetailViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const galleryFrameRef = useRef<HTMLDivElement>(null);
  const galleryArtRef = useRef<HTMLDivElement>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const activeMedia = product.gallery[activeImageIdx] ?? {
    src: product.image,
    alt: product.imageAlt,
    label: product.name,
  };
  const relatedProducts = getRelatedProducts(product);
  const detail = PRODUCTS_PAGE_CONTENT.detail;

  useGSAP(
    () => {
      const root = rootRef.current;
      const frame = galleryFrameRef.current;
      const art = galleryArtRef.current;
      if (!root || !frame || !art) return;

      const motion = gsap.matchMedia(root);
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          art,
          { scale: 1.08, yPercent: 1.5 },
          {
            scale: 1,
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top 75%",
              end: "bottom 20%",
              scrub: 0.6,
            },
          }
        );

        const sections = gsap.utils.toArray<HTMLElement>("[data-detail-reveal]", root);
        sections.forEach((section) => {
          gsap.from(section, {
            y: 14,
            opacity: 0.78,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: section, start: "top 90%", once: true },
          });
        });
      });

      return () => motion.revert();
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="w-full overflow-x-clip bg-brand-cream">
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:pb-24">
        <Link
          href="/products"
          className="mb-7 inline-flex items-center gap-2 font-label text-sm font-semibold text-light-on-surface-variant transition-colors hover:text-light-primary sm:mb-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{detail.backLabel}</span>
        </Link>

        <div className="grid items-start gap-y-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-14">
          <div className="min-w-0 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:pt-6">
            <ul className="mb-3 flex flex-wrap gap-x-4 gap-y-1 font-label text-[13px] font-semibold text-light-primary" aria-label="Packaging types">
              {PRODUCT_FILTERS.filter(({ id }) => id !== "all" && product.filterGroups.includes(id)).map(({ id, label }) => (
                <li key={id}>{label}</li>
              ))}
            </ul>
            <h1 className="font-headline text-[clamp(2.5rem,5.2vw,4.75rem)] font-semibold leading-[0.99] tracking-[-0.055em] text-light-on-surface text-balance">
              {product.name}
            </h1>
          </div>

          <div className="flex min-w-0 flex-col gap-3 lg:col-span-6 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <figure className="flex flex-col gap-2.5">
              <div ref={galleryFrameRef} className="relative isolate aspect-[5/4] overflow-hidden rounded-[10px] border border-light-outline-variant/55 bg-light-surface-container-low">
                <div ref={galleryArtRef} className="pd-gallery-art absolute inset-0">
                  <Image
                    src={activeMedia.src}
                    alt={activeMedia.alt}
                    fill
                    loading="eager"
                    fetchPriority={activeImageIdx === 0 ? "high" : "auto"}
                    sizes="(min-width: 1280px) 588px, (min-width: 1024px) calc(50vw - 52px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                    className="object-cover"
                  />
                </div>
              </div>
              <figcaption className="font-body text-xs leading-5 text-light-on-surface-variant">
                {activeMedia.label}
              </figcaption>
            </figure>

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
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 185px, 33vw"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-6 lg:col-span-6 lg:col-start-7 lg:row-start-2">
            <p className="max-w-[43ch] font-body text-[17px] leading-[1.65] text-light-on-surface-variant text-pretty lg:text-[19px]">
              {product.overview}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                href={`/quote?category=${product.slug}`}
                className="px-8 py-3.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-[14.5px] font-semibold hover:bg-light-primary-container group"
              >
                <span>{detail.requestQuoteLabel}</span>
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

            <p className="max-w-[48ch] border-t border-light-outline-variant/65 pt-4 font-body text-sm leading-relaxed text-light-on-surface-variant">
              {detail.customNote}
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-light-outline-variant/60 bg-light-surface-container-lowest py-14 sm:py-20 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:gap-16 sm:px-6">
          <div data-detail-reveal className="grid gap-4 sm:gap-5 lg:grid-cols-[2fr_3fr]">
            <div className="rounded-[12px] border border-light-outline-variant/55 bg-brand-cream p-5 sm:p-8">
              <h2 className={SECTION_HEADING}>{detail.applicationsTitle}</h2>
              <ul role="list" className="mt-5 divide-y divide-light-outline-variant/60 border-t border-light-outline-variant/60">
                {product.applications.map((item) => (
                  <li key={item} className="flex items-baseline gap-3 py-3 font-body text-[15.5px] leading-relaxed text-light-on-surface-variant">
                    <span aria-hidden="true" className="relative -top-0.5 size-1.5 shrink-0 rounded-full bg-light-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid min-w-0 gap-5 rounded-[12px] bg-[#143b27] p-5 sm:grid-cols-[3fr_2fr] sm:gap-6 sm:p-7">
              <div className="min-w-0 self-center">
                <h2 className="font-headline text-[clamp(1.65rem,3vw,2.125rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-light-on-primary text-balance">
                  {detail.characteristicsTitle}
                </h2>
                <ul role="list" className="mt-4 divide-y divide-light-on-primary/20 border-t border-light-on-primary/20">
                  {product.characteristics.map((item) => (
                    <li key={item} className="py-2.5 font-body text-sm leading-relaxed text-light-on-primary-container">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] border border-light-on-primary/20 bg-brand-cream sm:aspect-auto">
                <Image
                  src={product.image}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 260px, (min-width: 1024px) 22vw, (min-width: 640px) 40vw, calc(100vw - 72px)"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div data-detail-reveal className="grid gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className={SECTION_HEADING}>{detail.customizationTitle}</h2>
              <p className="mt-3 max-w-[46ch] font-body text-[15px] leading-relaxed text-light-on-surface-variant">
                {detail.customizationSubtitle}
              </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-[10px] border border-light-outline-variant/60 bg-light-outline-variant/60 sm:grid-cols-2 lg:col-span-8">
              {product.customizationOptions.map((option) => (
                <div
                  key={option.title}
                  className="bg-light-surface-container-low p-4 sm:p-5 lg:p-6"
                >
                  <h3 className="font-headline text-lg font-semibold leading-tight tracking-[-0.02em] text-light-primary">
                    {option.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-light-on-surface-variant">
                    {option.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div data-detail-reveal className="grid items-center gap-4 rounded-[12px] bg-light-secondary-container/50 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8">
            <h2 className="font-headline text-[clamp(1.375rem,2.25vw,1.875rem)] font-semibold leading-tight tracking-[-0.035em] text-light-on-secondary-container lg:col-span-4">
              {detail.industriesTitle}
            </h2>
            <ul role="list" className="flex flex-wrap gap-2 lg:col-span-8">
              {product.industries.map((industry) => (
                <li key={industry} className="rounded-md border border-light-outline-variant/70 bg-light-surface/75 px-3 py-1.5 font-body text-sm leading-relaxed text-light-on-secondary-container">
                  {industry}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section data-detail-reveal className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-3 sm:mb-9">
          <h2 className={SECTION_HEADING}>{detail.relatedTitle}</h2>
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
            <ProductCard key={related.id} product={related} />
          ))}
        </div>
      </section>

      <ProductsFinalCta />
    </div>
  );
}
