"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Info } from "lucide-react";
import { Flip, gsap, useGSAP } from "@/lib/gsap";
import {
  PRODUCTS_CATALOG,
  PRODUCT_FILTERS,
  type ProductFilterGroup,
} from "@/lib/constants/products";
import { PRODUCTS_PAGE_CONTENT } from "@/lib/constants/content";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";

/**
 * Interactive 8-category B2B catalog with GSAP Flip layout transitions.
 * Supports multi-category tags and an asymmetric editorial 3-column desktop grid.
 */
export function ProductsCatalog() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProductFilterGroup>("all");

  const visibleProducts =
    activeFilter === "all"
      ? PRODUCTS_CATALOG
      : PRODUCTS_CATALOG.filter((product) =>
          product.filterGroups.includes(activeFilter)
        );

  function handleFilterChange(nextFilter: ProductFilterGroup) {
    if (nextFilter === activeFilter) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReduced && gridRef.current) {
      const cards = gridRef.current.querySelectorAll(".product-catalog-card");
      flipStateRef.current = Flip.getState(cards);
    } else {
      flipStateRef.current = null;
    }

    setActiveFilter(nextFilter);
  }

  // Execute GSAP Flip right after React commits filtered DOM nodes
  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state || !gridRef.current) return;
    flipStateRef.current = null;

    Flip.from(state, {
      duration: 0.58,
      ease: "power3.inOut",
      absolute: true,
      nested: true,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.94, y: 18 },
          { opacity: 1, scale: 1, y: 0, duration: 0.48, ease: "power3.out" }
        ),
      onLeave: (elements) =>
        gsap.to(elements, {
          opacity: 0,
          scale: 0.95,
          duration: 0.3,
          ease: "power2.in",
        }),
    });
  }, [activeFilter]);

  // Initial scroll-triggered reveal
  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".catalog-intro-item", {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".product-catalog-card", {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 86%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  // Subtle asymmetric editorial layout on desktop when showing All 8 categories:
  // Row 1: [Wide 2 cols] [Standard 1 col]  -> 3 cols (2 items)
  // Row 2: [Standard] [Standard] [Standard] -> 3 cols (3 items)
  // Row 3: [Standard] [Standard] [Standard] -> 3 cols (3 items)
  function getLayoutProps(index: number) {
    if (activeFilter !== "all") {
      return { variant: "standard" as const, spanClass: "" };
    }
    if (index === 0) {
      return {
        variant: "wide" as const,
        spanClass: "lg:col-span-2",
      };
    }
    return { variant: "standard" as const, spanClass: "" };
  }

  return (
    <section
      id="catalog"
      ref={sectionRef}
      className="relative bg-brand-cream text-light-on-surface py-20 sm:py-24 lg:py-28 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="catalog-intro-item font-mono text-[12px] font-medium tracking-[0.18em] text-light-primary uppercase inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-light-primary inline-block" />
              {PRODUCTS_PAGE_CONTENT.catalog.eyebrow}
            </span>
            <h2 className="catalog-intro-item font-headline text-[34px] leading-[40px] sm:text-[46px] sm:leading-[52px] lg:text-[54px] lg:leading-[58px] font-bold tracking-[-1.2px] text-light-on-surface text-balance">
              {PRODUCTS_PAGE_CONTENT.catalog.title}
            </h2>
          </div>

          <p className="catalog-intro-item lg:col-span-5 font-body text-[15.5px] leading-[25px] text-light-on-surface-variant max-w-md lg:justify-self-end text-pretty">
            {PRODUCTS_PAGE_CONTENT.catalog.subtitle}
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="catalog-intro-item flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 mb-10 border-y border-light-outline-variant/65">
          <div
            role="group"
            aria-label="Filter product categories"
            className="flex flex-wrap items-center gap-2"
          >
            {PRODUCT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleFilterChange(filter.id)}
                  className={cn(
                    "px-4 py-2 rounded-[6px] font-label text-[13.5px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary",
                    isActive
                      ? "bg-light-primary text-light-on-primary"
                      : "bg-transparent text-light-on-surface-variant border border-light-outline-variant/60 hover:border-light-primary/60 hover:text-light-primary"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <span
            aria-live="polite"
            className="font-mono text-[12px] font-medium tracking-[0.08em] text-light-on-surface-variant tabular-nums whitespace-nowrap"
          >
            {String(visibleProducts.length).padStart(2, "0")}{" "}
            {visibleProducts.length === 1 ? "CATEGORY" : "CATEGORIES"}
          </span>
        </div>

        {/* Asymmetric 3-Column Editorial Grid */}
        <div
          ref={gridRef}
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch"
        >
          {visibleProducts.map((product, index) => {
            const { variant, spanClass } = getLayoutProps(index);
            return (
              <ProductCard
                key={product.id}
                product={product}
                layoutVariant={variant}
                className={spanClass}
              />
            );
          })}
        </div>

        {/* Made-To-Order B2B Notice */}
        <div className="mt-10 flex items-center justify-center gap-2 text-[13.5px] text-light-on-surface-variant font-body text-center">
          <Info
            className="w-4 h-4 text-light-primary shrink-0"
            aria-hidden="true"
          />
          <span>{PRODUCTS_PAGE_CONTENT.catalog.madeToOrderNote}</span>
        </div>
      </div>
    </section>
  );
}
