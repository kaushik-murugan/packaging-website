"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PRODUCTS_PAGE_CONTENT } from "@/lib/constants/content";
import { COMMON_IMAGES } from "@/lib/constants/images";
import { PRODUCTS_CATALOG } from "@/lib/constants/products";
import { MagneticButton } from "@/components/common/MagneticButton";

const HERO_FEATURED_INDICES = [0, 7, 6, 4]; // Food & Sweet, Cake, Rigid, Paper Bags

export function ProductsHero() {
  const heroRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeProduct = PRODUCTS_CATALOG[HERO_FEATURED_INDICES[activeIdx]];

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) {
        gsap.set(
          [
            ".ph-mask-word",
            ".ph-fade",
            ".ph-rule",
            ".ph-media-frame",
            ".ph-floating-accent",
          ],
          { clearProps: "all", opacity: 1 }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".ph-rule", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.6,
      })
        .from(
          ".ph-mask-word",
          {
            yPercent: 112,
            duration: 0.85,
            stagger: 0.06,
          },
          "-=0.38"
        )
        .from(
          ".ph-fade",
          {
            y: 20,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
          },
          "-=0.45"
        )
        .from(
          ".ph-media-frame",
          {
            clipPath: "inset(12% 0% 0% 0%)",
            scale: 1.05,
            opacity: 0,
            duration: 1.05,
            ease: "power3.inOut",
          },
          0.14
        )
        .from(
          ".ph-floating-accent",
          {
            y: 28,
            opacity: 0,
            duration: 0.85,
          },
          "-=0.55"
        );

      // Scroll-triggered subtle parallax & gentle hero scale shift
      gsap.to(".ph-media-img", {
        yPercent: -8,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".ph-floating-accent", {
        yPercent: -22,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".ph-peacock", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-brand-cream text-light-on-surface pt-14 pb-20 sm:pt-18 sm:pb-24 lg:pt-20 lg:pb-28 border-b border-light-outline-variant/55"
    >
      {/* Subtle peacock watermark continuity from Home Hero */}
      <div
        aria-hidden="true"
        className="ph-peacock pointer-events-none select-none absolute -top-6 -right-14 lg:-right-6 w-[360px] sm:w-[460px] lg:w-[560px] opacity-[0.14] z-0"
      >
        <Image
          src={COMMON_IMAGES.heroPeacockBg}
          alt=""
          width={924}
          height={676}
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Asymmetric Editorial Copy */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <span className="ph-fade font-mono text-[12px] font-medium tracking-[0.18em] text-light-primary uppercase">
              {PRODUCTS_PAGE_CONTENT.hero.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="ph-rule h-[1px] w-16 bg-light-primary/60 inline-block"
            />
          </div>

          <h1 className="font-headline text-[38px] leading-[42px] sm:text-[54px] sm:leading-[58px] lg:text-[62px] lg:leading-[66px] font-bold tracking-[-1.4px] text-light-on-surface text-balance">
            {PRODUCTS_PAGE_CONTENT.hero.headlineLines.map((line, lineIdx) => (
              <span key={line} className="block overflow-hidden pb-1">
                {line.split(" ").map((word, wIdx) => (
                  <span
                    key={`${lineIdx}-${wIdx}`}
                    className={`ph-mask-word inline-block mr-[0.24em] ${
                      lineIdx === PRODUCTS_PAGE_CONTENT.hero.highlightLineIndex
                        ? "text-light-primary"
                        : ""
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="ph-fade font-body text-[16px] leading-[26px] sm:text-[17.5px] sm:leading-[28px] text-light-on-surface-variant max-w-[520px] text-pretty">
            {PRODUCTS_PAGE_CONTENT.hero.description}
          </p>

          <div className="ph-fade flex flex-wrap items-center gap-5 pt-2">
            <MagneticButton
              href={PRODUCTS_PAGE_CONTENT.hero.primaryCtaHref}
              className="px-7 py-3.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container"
            >
              <span>{PRODUCTS_PAGE_CONTENT.hero.primaryCtaLabel}</span>
            </MagneticButton>

            <a
              href={PRODUCTS_PAGE_CONTENT.hero.secondaryCtaHref}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-primary hover:text-light-primary-container transition-colors group"
            >
              <span>{PRODUCTS_PAGE_CONTENT.hero.secondaryCtaLabel}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          <a
            href="#catalog"
            className="ph-fade mt-4 inline-flex items-center gap-2 font-mono text-[11.5px] tracking-[0.14em] text-light-on-surface-variant hover:text-light-primary uppercase w-fit transition-colors"
          >
            <ArrowDown
              className="w-3.5 h-3.5 text-light-primary animate-bounce"
              aria-hidden="true"
            />
            <span>{PRODUCTS_PAGE_CONTENT.hero.scrollHint}</span>
          </a>
        </div>

        {/* Right Layered Packaging Frame with Interactive Switcher */}
        <div className="lg:col-span-6 relative">
          <div className="relative max-w-[560px] mx-auto lg:ml-auto lg:mr-0">
            {/* Primary Frame */}
            <div className="ph-media-frame relative aspect-[4/4] w-full overflow-hidden rounded-[12px] border border-light-outline-variant/65 bg-light-surface-container-low shadow-[0_24px_54px_rgba(20,59,39,0.09)]">
              <Image
                key={activeProduct.id}
                src={activeProduct.image}
                alt={activeProduct.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="ph-media-img object-cover transition-opacity duration-500"
              />
            </div>

            {/* Subtle layered secondary thumbnail plate */}
            <div
              aria-hidden="true"
              className="ph-floating-accent hidden sm:block absolute -bottom-7 -left-8 w-36 h-28 rounded-[8px] overflow-hidden border-2 border-brand-cream shadow-[0_14px_30px_rgba(20,59,39,0.14)] bg-light-surface-container"
            >
              <Image
                src={
                  PRODUCTS_CATALOG[
                    HERO_FEATURED_INDICES[(activeIdx + 1) % HERO_FEATURED_INDICES.length]
                  ].image
                }
                alt=""
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>

            {/* Caption + Category Switcher Dots (inspired by uniq_products.html) */}
            <div className="mt-4 sm:pl-32 flex items-center justify-between gap-4">
              <Link
                href={`/products/${activeProduct.slug}`}
                className="font-mono text-[12px] font-medium tracking-[0.06em] text-light-on-surface-variant hover:text-light-primary transition-colors truncate"
              >
                {activeProduct.order} — {activeProduct.name}
              </Link>

              <div
                className="flex items-center gap-2 shrink-0"
                role="group"
                aria-label="Preview featured categories"
              >
                {HERO_FEATURED_INDICES.map((catalogIndex, idx) => {
                  const p = PRODUCTS_CATALOG[catalogIndex];
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Preview ${p.name}`}
                      aria-pressed={isActive}
                      className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        isActive
                          ? "w-7 bg-light-primary"
                          : "w-2 bg-light-outline-variant hover:bg-light-secondary"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
