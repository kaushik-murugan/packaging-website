"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, Phone } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ABOUT_CONTENT, BRAND_CONTENT } from "@/lib/constants/content";
import { PRODUCTS_PAGE_IMAGES } from "@/lib/constants/images";

export function AboutStory() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const motion = gsap.matchMedia(root);
      motion.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 1024px) and (min-height: 720px)",
        },
        ({ conditions }) => {
          if (!conditions?.motion) return;
          const desktop = conditions.desktop;
          const storyWords = gsap.utils.toArray<HTMLElement>(".about-story-word", root);

          gsap.to(".about-progress-bar", {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.25 },
          });

          gsap.timeline({ defaults: { ease: "power3.out" } })
            .from(".about-mask-line", { yPercent: 105, duration: 0.85, stagger: 0.11 })
            .from(".about-intro-fade", { y: 14, opacity: 0.72, duration: 0.55, stagger: 0.07 }, "-=0.42");

          gsap.fromTo(
            storyWords,
            { opacity: 0.66 },
            {
              opacity: 1,
              stagger: 0.065,
              ease: "none",
              scrollTrigger: {
                trigger: ".about-story-pin-wrap",
                start: desktop ? "top top" : "top 77%",
                end: desktop ? "+=62%" : "bottom 53%",
                pin: desktop,
                scrub: 0.45,
                anticipatePin: desktop ? 1 : 0,
              },
            }
          );

          gsap.to(".about-timeline-fill", {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".about-timeline-list",
              start: "top 70%",
              end: "bottom 52%",
              scrub: 0.35,
            },
          });

          const mediaFrames = gsap.utils.toArray<HTMLElement>("[data-about-media]", root);
          mediaFrames.forEach((frame) => {
            const mask = frame.querySelector("[data-about-mask]");
            const art = frame.querySelector("[data-about-art]");
            if (!mask || !art) return;

            gsap.fromTo(mask, { clipPath: "inset(0% 7% 0% 0%)" }, {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: { trigger: frame, start: "top 88%", once: true },
            });
            gsap.fromTo(art, { scale: 1.12, yPercent: -3 }, {
              scale: 1.06,
              yPercent: 2,
              ease: "none",
              scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.55 },
            });
          });

          gsap.fromTo(".about-values-band", { backgroundColor: "#1d6640" }, {
            backgroundColor: "#143b27",
            ease: "none",
            scrollTrigger: { trigger: ".about-values-band", start: "top 92%", end: "top 30%", scrub: 0.5 },
          });

          const reveals = gsap.utils.toArray<HTMLElement>("[data-about-reveal]", root);
          reveals.forEach((element) => {
            gsap.from(element, {
              y: 16,
              opacity: 0.75,
              duration: 0.58,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
            });
          });

          return () => {
            storyWords.forEach((word) => word.style.removeProperty("opacity"));
          };
        }
      );
      return () => motion.revert();
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="relative w-full overflow-x-clip bg-brand-cream">
      {/* Hairline Reading Progress Indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none motion-reduce:hidden"
      >
        <div className="about-progress-bar h-full w-full bg-brand-leaf origin-left scale-x-0" />
      </div>

      {/* =================================================================
          1. INTRODUCTION — Forest Green Editorial Banner (Reference Match)
         ================================================================= */}
      <section className="about-intro-section relative overflow-hidden bg-light-primary text-light-on-primary pt-16 pb-28 sm:pt-20 sm:pb-32 lg:pt-28 lg:pb-40">
        {/* Subtle ambient radial light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-light-primary-container/50 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Eyebrow + Oversized Masked Headline */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <span className="about-intro-fade font-mono text-[12px] sm:text-[13px] font-medium tracking-[0.18em] text-light-on-primary-container uppercase">
                {ABOUT_CONTENT.intro.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="about-intro-rule-x h-[1px] w-16 sm:w-20 bg-light-inverse-primary/70 inline-block"
              />
            </div>

            <h1 className="font-headline text-[clamp(2.625rem,5.6vw,5rem)] font-semibold leading-[1.03] tracking-[-0.055em] text-light-on-primary">
              {ABOUT_CONTENT.intro.headlineLines.map((line) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <span className="about-mask-line block">{line}</span>
                </span>
              ))}
            </h1>
          </div>

          {/* Right: Thin Divider + Reference Statement */}
          <div className="lg:col-span-6 flex items-stretch gap-6 sm:gap-8">
            <span
              aria-hidden="true"
              className="about-intro-rule-y hidden sm:block w-[1px] bg-light-on-primary/35 shrink-0"
            />
            <div className="flex flex-col gap-6 justify-center">
              <p className="about-intro-fade font-body text-[16px] leading-[26px] sm:text-[18px] sm:leading-[30px] text-light-inverse-on-surface max-w-[540px] text-pretty">
                {ABOUT_CONTENT.intro.description}
              </p>

              <a href="#our-story" className="about-intro-fade inline-flex w-fit items-center gap-2 font-mono text-[12px] tracking-[0.12em] text-light-on-primary-container uppercase hover:underline">
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
                <span>{ABOUT_CONTENT.intro.scrollHint}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Sweeping Organic Leaf Wave Transition Into Warm Cream */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="about-intro-wave pointer-events-none absolute -bottom-[1px] left-0 block w-full h-14 sm:h-20 lg:h-24"
        >
          <path
            d="M0,78 C320,130 680,10 1080,68 C1260,95 1370,74 1440,56 L1440,120 L0,120 Z"
            fill="#27754C"
            fillOpacity="0.65"
          />
          <path
            d="M0,96 C380,45 780,130 1220,82 C1340,68 1405,78 1440,86 L1440,120 L0,120 Z"
            fill="#FCF9F2"
          />
        </svg>
      </section>

      {/* =================================================================
          2. OUR STORY — Pinned Progressive Typography Reveal (Apple Style)
         ================================================================= */}
      <section id="our-story" aria-labelledby="about-story-heading" className="relative scroll-mt-24 bg-brand-cream text-light-on-surface">
        <div className="about-story-pin-wrap max-w-7xl mx-auto px-4 sm:px-6 lg:motion-safe:min-h-[78svh] flex flex-col justify-center py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-3 pt-2">
              <h2 id="about-story-heading" className="font-mono text-[12px] font-medium tracking-[0.18em] text-light-primary uppercase inline-flex items-center gap-3">
                <span className="w-6 h-[1px] bg-light-primary inline-block" />
                {ABOUT_CONTENT.story.eyebrow}
              </h2>
            </div>

            <div className="lg:col-span-9">
              <p className="font-headline text-[clamp(1.95rem,4.2vw,3.75rem)] font-semibold leading-[1.15] tracking-[-0.04em] text-balance">
                <span className="sr-only">{ABOUT_CONTENT.story.statementWords.map(({ text }) => text).join(" ")}</span>
                {ABOUT_CONTENT.story.statementWords.map((word, idx) => (
                  <span
                    key={`${word.text}-${idx}`}
                    aria-hidden="true"
                    className={`about-story-word inline-block mr-[0.26em] ${word.highlight
                      ? "text-light-primary"
                      : "text-light-on-surface"
                      }`}
                  >
                    {word.text}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>

        {/* Clean 3-Stat Proof Strip */}
        <div className="about-stats-strip border-y border-light-outline-variant/60 bg-light-surface-container-low/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8">
            {ABOUT_CONTENT.story.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-2 sm:border-l sm:first:border-l-0 sm:pl-8 sm:first:pl-0 border-light-outline-variant/70"
              >
                <span className="font-headline text-[44px] sm:text-[54px] leading-none font-bold tracking-[-1.5px] text-light-primary tabular-nums">
                  {stat.value}
                </span>
                <span className="font-label text-[14px] font-semibold text-light-on-surface-variant">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          3. OUR EXPERTISE — 01 Print / 02 Package / 03 Protect / 04 Deliver
         ================================================================= */}
      <section className="relative bg-brand-cream py-20 sm:py-28 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <div data-about-reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-16">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-[12px] font-medium tracking-[0.18em] text-light-primary uppercase inline-flex items-center gap-3">
                <span className="w-6 h-[1px] bg-light-primary inline-block" />
                {ABOUT_CONTENT.expertise.eyebrow}
              </span>
              <h2 className="font-headline text-[34px] leading-[40px] sm:text-[46px] sm:leading-[52px] font-bold tracking-[-1px] text-light-on-surface">
                {ABOUT_CONTENT.expertise.title}
              </h2>
            </div>
            <p className="font-body text-[15px] leading-[24px] sm:text-[16.5px] sm:leading-[26px] text-light-on-surface-variant max-w-md text-pretty">
              {ABOUT_CONTENT.expertise.subtitle}
            </p>
          </div>

          {/* Vertical Scrubbed Timeline + Alternating Editorial Cards */}
          <div className="about-timeline-list relative flex flex-col gap-8 sm:gap-10 lg:gap-12">
            {/* Desktop vertical track */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-[11px] top-12 bottom-12 w-[2px] bg-light-outline-variant/60"
            >
              <div className="about-timeline-fill h-full w-full bg-light-primary origin-top scale-y-0" />
            </div>

            {ABOUT_CONTENT.expertise.steps.map((step) => {
              const isTextLeft = step.align === "left";

              return (
                <div
                  key={step.number}
                  className="about-step-row relative md:pl-12"
                >
                  {/* Circular Timeline Node */}
                  <span aria-hidden="true" className="hidden md:block absolute left-[5px] top-1/2 size-3.5 -translate-y-1/2 rounded-full border-2 border-light-primary bg-brand-cream" />

                  {/* Alternating Horizontal Card Matching Reference */}
                  <article className="relative overflow-hidden rounded-[12px] bg-light-surface-container-low border border-light-outline-variant/50 grid grid-cols-1 lg:grid-cols-12 items-stretch">

                    {/* Text Block */}
                    <div
                      data-about-reveal
                      className={`relative z-10 lg:col-span-5 p-6 sm:p-10 lg:p-12 flex items-center gap-4 sm:gap-6 ${isTextLeft ? "lg:order-1" : "lg:order-2"
                        }`}
                    >
                      {/* Number Badge */}
                      <div aria-hidden="true" className="size-10 sm:size-12 rounded-md bg-light-secondary-container text-light-primary font-headline text-lg font-semibold flex items-center justify-center shrink-0 tabular-nums">
                        {step.number}
                      </div>

                      {/* Thin vertical rule */}
                      <span
                        aria-hidden="true"
                        className="w-[1px] self-stretch min-h-[72px] bg-light-outline-variant/90 shrink-0"
                      />

                      <div className="flex flex-col gap-2">
                        <h3 className="font-headline text-[26px] sm:text-[34px] leading-tight font-bold tracking-[-0.5px] text-light-primary">
                          {step.title}
                        </h3>
                        <p className="font-body text-[14.5px] sm:text-[16px] leading-[23px] sm:leading-[25px] text-light-on-surface-variant max-w-md text-pretty">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {/* Masked Parallax Image Block */}
                    <div
                      data-about-media
                      className={`relative lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[310px] overflow-hidden bg-light-surface-container ${isTextLeft ? "lg:order-2" : "lg:order-1"
                        }`}
                    >
                      <div data-about-mask className="absolute inset-0 overflow-hidden">
                        <Image
                          data-about-art
                          src={step.imageSrc}
                          alt={step.imageAlt}
                          fill
                          sizes="(max-width: 1023px) 100vw, 57vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          4. OUR VALUES — Smooth Color Shift to Deep Emerald + Sticky Title
         ================================================================= */}
      <section className="about-values-band relative bg-[#143b27] text-light-on-primary py-20 sm:py-28 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col gap-5">
            <span className="font-mono text-[12px] font-medium tracking-[0.18em] text-light-on-primary-container uppercase inline-flex items-center gap-3">
              <span className="w-6 h-[1px] bg-light-inverse-primary inline-block" />
              {ABOUT_CONTENT.values.eyebrow}
            </span>
            <h2 className="font-headline text-[38px] leading-[44px] sm:text-[50px] sm:leading-[56px] font-bold tracking-[-1.2px] text-light-on-primary text-balance">
              {ABOUT_CONTENT.values.title}
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-light-inverse-on-surface/90 max-w-sm text-pretty">
              {ABOUT_CONTENT.values.subtitle}
            </p>
          </div>

          {/* Scrolling Right Editorial Values */}
          <div className="lg:col-span-7 flex flex-col gap-12 sm:gap-16">
            {ABOUT_CONTENT.values.items.map((value) => (
              <article
                key={value.index}
                data-about-reveal
                className="flex flex-col gap-4 border-t border-light-on-primary/25 pt-5"
              >
                <h3 className="font-headline text-[26px] sm:text-[32px] font-bold tracking-[-0.5px] text-light-on-primary">
                  {value.title}
                </h3>
                <p className="font-body text-[16px] leading-[27px] text-light-inverse-on-surface/85 max-w-xl text-pretty">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="about-vision-heading" className="bg-brand-cream py-16 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[2fr_3fr] lg:gap-14">
          <div data-about-reveal className="max-w-xl">
            <span className="font-mono text-xs font-medium tracking-[0.16em] text-light-primary">{ABOUT_CONTENT.vision.eyebrow}</span>
            <h2 id="about-vision-heading" className="mt-3 font-headline text-[clamp(2.25rem,4.3vw,4rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-light-on-surface text-balance">
              {ABOUT_CONTENT.vision.title}
            </h2>
            <p className="mt-5 max-w-[45ch] font-body text-base leading-relaxed text-light-on-surface-variant sm:text-lg">
              {ABOUT_CONTENT.vision.description}
            </p>
          </div>
          <div data-about-media className="relative aspect-[5/4] overflow-hidden rounded-[12px] bg-light-surface-container sm:aspect-[16/10]">
            <div data-about-mask className="absolute inset-0 overflow-hidden">
              <Image data-about-art src={PRODUCTS_PAGE_IMAGES.customPackagingStudio} alt={ABOUT_CONTENT.vision.imageAlt} fill sizes="(min-width: 1024px) 57vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-light-surface-container-low border-t border-light-outline-variant/60 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div data-about-reveal className="flex flex-col gap-4 max-w-2xl">
            <span className="font-mono text-[12px] font-medium tracking-[0.18em] text-light-primary uppercase inline-flex items-center gap-3">
              <span className="w-6 h-[1px] bg-light-primary inline-block" />
              {ABOUT_CONTENT.cta.eyebrow}
            </span>
            <h2 className="font-headline text-[34px] leading-[40px] sm:text-[46px] sm:leading-[52px] font-bold tracking-[-1px] text-light-on-surface text-balance">
              {ABOUT_CONTENT.cta.title}
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-light-on-surface-variant max-w-xl text-pretty">
              {ABOUT_CONTENT.cta.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <Link
              href={ABOUT_CONTENT.cta.primaryCtaHref}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              {ABOUT_CONTENT.cta.primaryCtaLabel}
            </Link>

            <Link
              href={ABOUT_CONTENT.cta.secondaryCtaHref}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-primary hover:text-light-primary-container transition-colors duration-150 group"
            >
              <span>{ABOUT_CONTENT.cta.secondaryCtaLabel}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <a
              href={BRAND_CONTENT.phoneHref}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 tabular-nums"
            >
              <Phone className="w-4 h-4 text-light-primary" aria-hidden="true" />
              <span>{BRAND_CONTENT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
