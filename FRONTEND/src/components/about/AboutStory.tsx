"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, Phone } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { ABOUT_CONTENT, BRAND_CONTENT } from "@/lib/constants/content";

export function AboutStory() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) {
        gsap.set(
          [
            ".about-mask-line",
            ".about-intro-fade",
            ".about-intro-rule-x",
            ".about-intro-rule-y",
            ".about-story-word",
            ".about-stat-item",
            ".about-step-card",
            ".about-step-img-mask",
            ".about-value-item",
            ".about-value-rule",
          ],
          { clearProps: "all", opacity: 1 }
        );
        return;
      }

      // Refresh ScrollTrigger once images/fonts settle
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

      // 0. Global top hairline scroll progress indicator
      gsap.fromTo(
        ".about-progress-bar",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        }
      );

      // 1. Introduction — Crisp editorial opening reveal (immediate on load)
      const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      introTl
        .from(".about-intro-rule-x", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.65,
        })
        .from(
          ".about-mask-line",
          {
            yPercent: 108,
            duration: 0.9,
            stagger: 0.12,
          },
          "-=0.4"
        )
        .from(
          ".about-intro-rule-y",
          {
            scaleY: 0,
            transformOrigin: "top center",
            duration: 0.75,
          },
          "-=0.65"
        )
        .from(
          ".about-intro-fade",
          {
            y: 20,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
          },
          "-=0.55"
        );

      // Subtle parallax on intro bottom wave & scroll hint
      gsap.to(".about-intro-wave", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-intro-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 2. Our Story — Apple-style word-by-word scroll illumination (+ pin on desktop)
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const storyTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".about-story-pin-wrap",
            start: "top top",
            end: "+=85%",
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
          },
        });

        storyTl.to(".about-story-word", {
          opacity: 1,
          stagger: 0.08,
          duration: 0.4,
          ease: "none",
        });
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.to(".about-story-word", {
          opacity: 1,
          stagger: 0.06,
          duration: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-story-pin-wrap",
            start: "top 75%",
            end: "bottom 55%",
            scrub: 0.4,
          },
        });
      });

      // Stats strip staggered entrance
      gsap.from(".about-stat-item", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-stats-strip",
          start: "top 82%",
          once: true,
        },
      });

      // 3. Our Expertise — Scroll-scrubbed timeline rail + node activation
      gsap.fromTo(
        ".about-timeline-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-timeline-list",
            start: "top 68%",
            end: "bottom 62%",
            scrub: 0.35,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".about-step-row").forEach((row) => {
        const card = row.querySelector(".about-step-card");
        const mask = row.querySelector(".about-step-img-mask");
        const img = row.querySelector(".about-step-img");
        const node = row.querySelector(".about-timeline-node");

        if (node) {
          ScrollTrigger.create({
            trigger: row,
            start: "top 66%",
            onEnter: () => node.classList.add("is-active"),
            onLeaveBack: () => node.classList.remove("is-active"),
          });
        }

        if (card) {
          gsap.from(card, {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 82%",
              once: true,
            },
          });
        }

        if (mask) {
          gsap.fromTo(
            mask,
            { clipPath: "inset(0% 100% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.05,
              ease: "power3.inOut",
              scrollTrigger: {
                trigger: row,
                start: "top 80%",
                once: true,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12, yPercent: -5 },
            {
              scale: 1.02,
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });

      // 4. Our Values — Elegant background color transition to deep emerald
      gsap.fromTo(
        ".about-values-band",
        { backgroundColor: "#FCF9F2" },
        {
          backgroundColor: "#143B27",
          ease: "none",
          scrollTrigger: {
            trigger: ".about-values-band",
            start: "top 85%",
            end: "top 25%",
            scrub: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".about-value-item").forEach((item) => {
        const rule = item.querySelector(".about-value-rule");
        gsap.from(item, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 82%",
            once: true,
          },
        });

        if (rule) {
          gsap.from(rule, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 82%",
              once: true,
            },
          });
        }
      });

      return () => {
        window.clearTimeout(refreshTimer);
        mm.revert();
      };
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="relative w-full overflow-x-clip bg-brand-cream">
      {/* Hairline Reading Progress Indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none"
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

            <h1 className="font-headline text-[42px] leading-[46px] sm:text-[58px] sm:leading-[62px] lg:text-[68px] lg:leading-[72px] font-bold tracking-[-1.5px] text-light-on-primary">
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

              <div className="about-intro-fade inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.12em] text-light-on-primary-container uppercase">
                <ArrowDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
                <span>{ABOUT_CONTENT.intro.scrollHint}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sweeping Organic Leaf Wave Transition Into Warm Cream */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="about-intro-wave pointer-events-none absolute bottom-0 left-0 w-full h-14 sm:h-20 lg:h-24"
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
      <section className="relative bg-brand-cream text-light-on-surface">
        <div className="about-story-pin-wrap max-w-7xl mx-auto px-4 sm:px-6 min-h-[75vh] lg:min-h-screen flex flex-col justify-center py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-3 pt-2">
              <span className="font-mono text-[12px] font-medium tracking-[0.18em] text-light-primary uppercase inline-flex items-center gap-3">
                <span className="w-6 h-[1px] bg-light-primary inline-block" />
                {ABOUT_CONTENT.story.eyebrow}
              </span>
            </div>

            <div className="lg:col-span-9">
              <p className="font-headline text-[30px] leading-[40px] sm:text-[42px] sm:leading-[52px] lg:text-[52px] lg:leading-[64px] font-bold tracking-[-1px] text-balance">
                {ABOUT_CONTENT.story.statementWords.map((word, idx) => (
                  <span
                    key={`${word.text}-${idx}`}
                    className={`about-story-word inline-block mr-[0.26em] opacity-20 transition-colors ${
                      word.highlight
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
                className="about-stat-item flex flex-col gap-2 sm:border-l sm:first:border-l-0 sm:pl-8 sm:first:pl-0 border-light-outline-variant/70"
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
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-20">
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
                  <span
                    aria-hidden="true"
                    className="about-timeline-node hidden md:block absolute left-[3px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] rounded-full border-[3px] border-light-outline-variant bg-brand-cream transition-all duration-300 [&.is-active]:border-light-primary [&.is-active]:scale-125 [&.is-active]:bg-light-secondary-container"
                  />

                  {/* Alternating Horizontal Card Matching Reference */}
                  <article className="about-step-card group relative overflow-hidden rounded-[20px] bg-light-surface-container-low border border-light-outline-variant/50 shadow-[0_8px_30px_rgba(25,28,25,0.04)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Soft sage botanical corner accent */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-16 w-72 h-72 rounded-full bg-light-secondary-container/45 blur-2xl ${
                        isTextLeft ? "right-16" : "left-16"
                      }`}
                    />

                    {/* Text Block */}
                    <div
                      className={`relative z-10 lg:col-span-6 p-7 sm:p-10 lg:p-12 flex items-center gap-5 sm:gap-7 ${
                        isTextLeft ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      {/* Number Badge */}
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-light-primary text-light-on-primary font-headline text-[16px] sm:text-[18px] font-bold flex items-center justify-center shrink-0 shadow-sm tabular-nums">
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
                      className={`relative lg:col-span-6 min-h-[240px] sm:min-h-[290px] lg:min-h-[300px] overflow-hidden ${
                        isTextLeft ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="about-step-img-mask absolute inset-0 overflow-hidden bg-light-surface-container">
                        <Image
                          src={step.imageSrc}
                          alt={step.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="about-step-img object-cover"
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
      <section className="about-values-band relative text-light-on-primary py-24 sm:py-32 lg:py-40 transition-colors">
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
                className="about-value-item flex flex-col gap-4"
              >
                <span className="about-value-rule block h-[1px] w-full bg-light-on-primary/25 mb-2" />
                <span className="font-mono text-[12px] tracking-[0.14em] text-brand-leaf font-medium">
                  {value.index}
                </span>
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

      {/* =================================================================
          5. CONTACT CTA — Cohesive Closing Section
         ================================================================= */}
      <section className="relative bg-brand-cream border-t border-light-outline-variant/60 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="flex flex-col gap-4 max-w-2xl">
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
