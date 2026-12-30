"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PRODUCTS_PAGE_CONTENT } from "@/lib/constants/content";
import { PRODUCTS_PAGE_IMAGES } from "@/lib/constants/images";
import { PRODUCTS_CATALOG } from "@/lib/constants/products";

/**
 * Immersive Featured Product Showcase.
 * Smooth background shift from cream -> deep forest emerald with
 * full-width parallax banner and progressive editorial spotlights.
 */
export function FeaturedShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const featured = PRODUCTS_CATALOG.filter((p) => p.featuredInShowcase);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      // Subtle background color transition into deep emerald
      gsap.fromTo(
        sectionRef.current,
        { backgroundColor: "#FCF9F2" },
        {
          backgroundColor: "#143B27",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            end: "top 28%",
            scrub: true,
          },
        }
      );

      gsap.from(".fs-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      gsap.fromTo(
        ".fs-banner-img",
        { scale: 1.12, yPercent: -5 },
        {
          scale: 1.0,
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: ".fs-banner-frame",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ".fs-banner-frame",
        { clipPath: "inset(8% 4% 8% 4%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".fs-banner-frame",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.from(".fs-spotlight-row", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".fs-spotlight-list",
          start: "top 84%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#143B27] text-light-on-primary py-24 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-12 sm:gap-16">
        {/* Heading Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="fs-reveal font-mono text-[12px] font-medium tracking-[0.18em] text-light-on-primary-container uppercase inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-light-inverse-primary inline-block" />
              {PRODUCTS_PAGE_CONTENT.featured.eyebrow}
            </span>
            <h2 className="fs-reveal font-headline text-[36px] leading-[42px] sm:text-[48px] sm:leading-[54px] lg:text-[56px] lg:leading-[60px] font-bold tracking-[-1.2px] text-light-on-primary text-balance">
              {PRODUCTS_PAGE_CONTENT.featured.title}
            </h2>
          </div>

          <p className="fs-reveal lg:col-span-5 font-body text-[16px] leading-[26px] text-light-inverse-on-surface/85 max-w-md lg:justify-self-end text-pretty">
            {PRODUCTS_PAGE_CONTENT.featured.description}
          </p>
        </div>

        {/* Full-Width Parallax Editorial Photograph */}
        <div className="fs-banner-frame relative w-full aspect-[16/9] lg:aspect-[21/9] rounded-[10px] overflow-hidden border border-light-on-primary/15 bg-[#0F2C1D]">
          <Image
            src={PRODUCTS_PAGE_IMAGES.featuredBanner}
            alt={PRODUCTS_PAGE_CONTENT.featured.bannerAlt}
            fill
            loading="lazy"
            sizes="100vw"
            className="fs-banner-img object-cover will-change-transform"
          />
        </div>

        {/* 3 Spotlight Links */}
        <div className="fs-spotlight-list grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 border-t border-light-on-primary/20 pt-10">
          {featured.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.slug}`}
              className="fs-spotlight-row group flex flex-col justify-between gap-4 pb-6 border-b border-light-on-primary/20 md:border-b-0 md:pb-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cream rounded-sm"
            >
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-brand-leaf">
                  {item.order} · {item.showcaseTag}
                </span>
                <h3 className="font-headline text-[24px] sm:text-[26px] font-bold tracking-[-0.4px] text-light-on-primary group-hover:text-light-inverse-primary transition-colors">
                  {item.name}
                </h3>
                <p className="font-body text-[14.5px] leading-[22px] text-light-inverse-on-surface/80">
                  {item.shortDescription}
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 font-label text-[13.5px] font-semibold text-light-inverse-primary">
                <span>{PRODUCTS_PAGE_CONTENT.catalog.exploreCtaLabel}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
