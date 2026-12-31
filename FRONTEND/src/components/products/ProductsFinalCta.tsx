"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PRODUCTS_PAGE_CONTENT } from "@/lib/constants/content";
import { COMMON_IMAGES } from "@/lib/constants/images";
import { MagneticButton } from "@/components/common/MagneticButton";

export function ProductsFinalCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".pfc-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-light-primary text-light-on-primary py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle botanical background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-16 -right-12 w-[420px] sm:w-[520px] opacity-[0.09]"
      >
        <Image
          src={COMMON_IMAGES.heroPeacockBg}
          alt=""
          width={924}
          height={676}
          className="w-full h-auto object-contain brightness-0 invert"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div className="flex flex-col gap-4 max-w-2xl">
          <span className="pfc-reveal font-mono text-[12px] font-medium tracking-[0.18em] text-light-on-primary-container uppercase inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-light-inverse-primary inline-block" />
            {PRODUCTS_PAGE_CONTENT.finalCta.eyebrow}
          </span>

          <h2 className="pfc-reveal font-headline text-[38px] leading-[42px] sm:text-[52px] sm:leading-[56px] lg:text-[62px] lg:leading-[66px] font-bold tracking-[-1.4px] text-light-on-primary text-balance">
            {PRODUCTS_PAGE_CONTENT.finalCta.headlineLines[0]}
            <span className="block text-light-inverse-primary">
              {PRODUCTS_PAGE_CONTENT.finalCta.headlineLines[1]}
            </span>
          </h2>

          <p className="pfc-reveal font-body text-[16.5px] leading-[26px] text-light-inverse-on-surface/90 max-w-lg text-pretty">
            {PRODUCTS_PAGE_CONTENT.finalCta.description}
          </p>
        </div>

        <div className="pfc-reveal flex flex-wrap items-center gap-4 shrink-0">
          <MagneticButton
            href={PRODUCTS_PAGE_CONTENT.finalCta.primaryCtaHref}
            className="px-8 py-4 rounded-[8px] bg-brand-cream text-light-primary font-label text-[14.5px] font-semibold hover:bg-light-on-primary-container group"
          >
            <span>{PRODUCTS_PAGE_CONTENT.finalCta.primaryCtaLabel}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </MagneticButton>

          <MagneticButton
            href={PRODUCTS_PAGE_CONTENT.finalCta.secondaryCtaHref}
            className="px-8 py-4 rounded-[8px] border border-light-on-primary/45 text-light-on-primary font-label text-[14.5px] font-semibold hover:bg-light-on-primary/10"
          >
            <span>{PRODUCTS_PAGE_CONTENT.finalCta.secondaryCtaLabel}</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
