"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import type { ProductCatalogItem } from "@/lib/constants/products";
import { PRODUCTS_PAGE_CONTENT } from "@/lib/constants/content";

interface ProductCardProps {
  product: ProductCatalogItem;
  compact?: boolean;
}

/**
 * Reusable editorial B2B ProductCard.
 * Features subtle GSAP cursor-tracking image parallax, smooth upward title shift,
 * diagonal arrow motion, and direct Explore + Request Quote actions.
 */
export function ProductCard({
  product,
  compact = false,
}: ProductCardProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  function handleMouseMove(event: React.MouseEvent<HTMLElement>) {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !finePointer || !imageRef.current) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(imageRef.current, {
      x: relX * -14,
      y: relY * -12,
      scale: 1.07,
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });
  }

  function handleMouseEnter() {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    if (titleRef.current) {
      gsap.to(titleRef.current, {
        y: -4,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        x: 3,
        y: -3,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  }

  function handleMouseLeave() {
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (titleRef.current) {
      gsap.to(titleRef.current, {
        y: 0,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        x: 0,
        y: 0,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  }

  return (
    <article
      data-flip-id={product.id}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="product-catalog-card group relative flex flex-col justify-between rounded-[10px] border border-light-outline-variant/65 bg-light-surface-container-lowest overflow-hidden transition-colors duration-300 hover:bg-light-surface-container-low/55 hover:border-light-primary/50"
    >
      {/* Image Link Area */}
      <div>
        <Link
          href={`/products/${product.slug}`}
          className={cn(
            "relative block w-full overflow-hidden bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary",
            compact ? "aspect-[5/4]" : "aspect-[4/3] lg:aspect-[5/4]"
          )}
          aria-label={`Explore ${product.name}`}
        >
          <Image
            ref={imageRef}
            src={product.image}
            alt={product.imageAlt}
            fill
            loading="lazy"
            sizes={
              compact
                ? "(min-width: 1280px) 290px, (min-width: 1152px) calc(25vw - 30px), (min-width: 1024px) calc((100vw - 96px) / 3), (min-width: 640px) calc(50vw - 34px), calc(100vw - 32px)"
                : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
            className="object-cover will-change-transform"
          />

          {/* Subtle index stamp */}
          <span className={cn(
            "absolute px-2.5 py-1 rounded-[4px] bg-brand-cream/90 backdrop-blur-sm border border-light-outline-variant/50 font-mono text-[11px] font-medium tracking-[0.12em] text-light-primary tabular-nums",
            compact ? "top-3 left-3" : "top-4 left-4"
          )}>
            {product.order}
          </span>
        </Link>

        {/* Copy Area */}
        <div className={cn("flex flex-col", compact ? "gap-2 p-4" : "gap-3 p-6 pb-4")}>
          <div className="flex flex-wrap items-center gap-2">
            {product.filterGroups.map((group) => (
              <span
                key={group}
                className="font-mono text-[10.5px] font-medium tracking-[0.1em] uppercase text-light-secondary"
              >
                {group === "food"
                  ? "Food"
                  : group === "retail"
                    ? "Retail"
                    : "Premium"}
              </span>
            ))}
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          >
            <h3
              ref={titleRef}
              className={cn(
                "font-headline font-bold tracking-[-0.5px] text-light-on-surface will-change-transform",
                compact ? "text-[22px] leading-[26px]" : "text-[23px] sm:text-[26px] leading-[30px]"
              )}
            >
              {product.name}
            </h3>
          </Link>

          <p className={cn(
            "font-body text-light-on-surface-variant max-w-md text-pretty",
            compact ? "text-[14px] leading-[20px]" : "text-[14.5px] leading-[22px]"
          )}>
            {product.shortDescription}
          </p>
        </div>
      </div>

      {/* Bottom Action Bar — B2B Only (No Cart / No Pricing) */}
      <div className={cn(
        "border-t border-light-outline-variant/45 flex items-center justify-between",
        compact ? "mt-1 flex-wrap gap-2 px-3 py-3 text-[12px]" : "mt-2 gap-4 px-6 py-4 text-[13.5px]"
      )}>
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center gap-1.5 font-label font-semibold text-light-on-surface group-hover:text-light-primary transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
        >
          <span>{PRODUCTS_PAGE_CONTENT.catalog.exploreCtaLabel}</span>
          <span
            ref={arrowRef}
            className={cn(
              "inline-flex shrink-0 items-center justify-center rounded-full border border-light-outline-variant/70 text-light-primary group-hover:bg-light-primary group-hover:border-light-primary group-hover:text-light-on-primary transition-colors duration-200 will-change-transform",
              compact ? "size-5" : "size-6"
            )}
            aria-hidden="true"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        <Link
          href={`/quote?category=${product.slug}`}
          className={cn(
            "font-label font-semibold text-light-primary hover:text-light-primary-container underline underline-offset-4 decoration-light-primary/40 hover:decoration-light-primary transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm",
            !compact && "text-[13px]"
          )}
        >
          {PRODUCTS_PAGE_CONTENT.catalog.quoteCtaLabel}
        </Link>
      </div>
    </article>
  );
}
