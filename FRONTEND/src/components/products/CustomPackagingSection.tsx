"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PRODUCTS_PAGE_CONTENT } from "@/lib/constants/content";
import { PRODUCTS_PAGE_IMAGES } from "@/lib/constants/images";
import { MagneticButton } from "@/components/common/MagneticButton";

export function CustomPackagingSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".cp-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.fromTo(
        ".cp-img-mask",
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.05,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".cp-img-mask",
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".cp-img-parallax",
        { scale: 1.1, yPercent: -5 },
        {
          scale: 1.0,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-brand-cream text-light-on-surface py-24 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Copy + Numbered Bespoke Pillars */}
        <div className="lg:col-span-6 flex flex-col gap-7">
          <div className="flex flex-col gap-4">
            <span className="cp-stagger font-mono text-[12px] font-medium tracking-[0.18em] text-light-primary uppercase inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-light-primary inline-block" />
              {PRODUCTS_PAGE_CONTENT.custom.eyebrow}
            </span>

            <h2 className="cp-stagger font-headline text-[36px] leading-[42px] sm:text-[48px] sm:leading-[54px] font-bold tracking-[-1.2px] text-light-on-surface text-balance">
              {PRODUCTS_PAGE_CONTENT.custom.titleLines[0]}{" "}
              <span className="block text-light-primary">
                {PRODUCTS_PAGE_CONTENT.custom.titleLines[1]}
              </span>
            </h2>

            <p className="cp-stagger font-body text-[16px] leading-[26px] text-light-on-surface-variant max-w-lg text-pretty">
              {PRODUCTS_PAGE_CONTENT.custom.description}
            </p>
          </div>

          <div className="border-t border-light-outline-variant/70">
            {PRODUCTS_PAGE_CONTENT.custom.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="cp-stagger grid grid-cols-[36px_1fr] gap-4 py-5 border-b border-light-outline-variant/65 items-start"
              >
                <span className="font-mono text-[12px] font-medium text-light-primary pt-1 tabular-nums">
                  {pillar.number}
                </span>
                <div>
                  <h3 className="font-headline text-[20px] font-bold tracking-[-0.3px] text-light-on-surface mb-1">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-[14.5px] leading-[22px] text-light-on-surface-variant">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="cp-stagger pt-1">
            <MagneticButton
              href={PRODUCTS_PAGE_CONTENT.custom.ctaHref}
              className="px-7 py-3.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container group"
            >
              <span>{PRODUCTS_PAGE_CONTENT.custom.ctaLabel}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </MagneticButton>
          </div>
        </div>

        {/* Right Craftsmanship Photography */}
        <div className="lg:col-span-6">
          <div className="cp-img-mask relative aspect-[4/3] lg:aspect-[16/12] w-full overflow-hidden rounded-[10px] border border-light-outline-variant/65 bg-light-surface-container">
            <Image
              src={PRODUCTS_PAGE_IMAGES.customPackagingStudio}
              alt={PRODUCTS_PAGE_CONTENT.custom.imageAlt}
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="cp-img-parallax object-cover will-change-transform"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
