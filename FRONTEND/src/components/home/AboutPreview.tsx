"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { ABOUT_PREVIEW_CONTENT } from "@/lib/constants/content";

export function AboutPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) {
        gsap.set(
          [
            ".home-about-mask-line",
            ".home-about-fade",
            ".home-about-rule-x",
            ".home-about-rule-y",
          ],
          { clearProps: "all", opacity: 1 }
        );
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      tl.from(".home-about-rule-x", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.65,
      })
        .from(
          ".home-about-mask-line",
          {
            yPercent: 108,
            duration: 0.85,
            stagger: 0.12,
          },
          "-=0.4"
        )
        .from(
          ".home-about-rule-y",
          {
            scaleY: 0,
            transformOrigin: "top center",
            duration: 0.7,
          },
          "-=0.6"
        )
        .from(
          ".home-about-fade",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
          },
          "-=0.5"
        );

      gsap.to(".home-about-wave", {
        yPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      return () => {
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === sectionRef.current) st.kill();
        });
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-light-primary text-light-on-primary pt-20 pb-28 sm:pt-24 sm:pb-32 lg:pt-28 lg:pb-36"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-light-primary-container/50 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Eyebrow + Oversized Masked Headline */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <span className="home-about-fade font-mono text-[12px] sm:text-[13px] font-medium tracking-[0.18em] text-light-on-primary-container uppercase">
              {ABOUT_PREVIEW_CONTENT.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="home-about-rule-x h-[1px] w-16 sm:w-20 bg-light-inverse-primary/70 inline-block"
            />
          </div>

          <h2 className="font-headline text-[38px] leading-[42px] sm:text-[52px] sm:leading-[58px] lg:text-[60px] lg:leading-[64px] font-bold tracking-[-1.2px] text-light-on-primary">
            {ABOUT_PREVIEW_CONTENT.headlineLines.map((line) => (
              <span key={line} className="block overflow-hidden pb-1">
                <span className="home-about-mask-line block">{line}</span>
              </span>
            ))}
          </h2>
        </div>

        {/* Right: Thin Divider + Description + Learn More CTA */}
        <div className="lg:col-span-6 flex items-stretch gap-6 sm:gap-8">
          <span
            aria-hidden="true"
            className="home-about-rule-y hidden sm:block w-[1px] bg-light-on-primary/35 shrink-0"
          />
          <div className="flex flex-col gap-7 justify-center items-start">
            <p className="home-about-fade font-body text-[16px] leading-[26px] sm:text-[18px] sm:leading-[30px] text-light-inverse-on-surface max-w-[540px] text-pretty">
              {ABOUT_PREVIEW_CONTENT.description}
            </p>

            <Link
              href={ABOUT_PREVIEW_CONTENT.learnMoreHref}
              className="home-about-fade inline-flex items-center gap-2 px-7 py-3.5 rounded-[8px] bg-brand-cream text-light-primary font-label text-[14px] font-semibold hover:bg-light-on-primary-container transition-colors duration-150 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cream focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary"
            >
              <span>{ABOUT_PREVIEW_CONTENT.learnMoreLabel}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Sweeping Organic Leaf Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="home-about-wave pointer-events-none absolute bottom-0 left-0 w-full h-14 sm:h-20 lg:h-24"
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
  );
}
