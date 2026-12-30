"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { INTRO_HANDOFF_EVENT } from "@/components/animations/LoadingScreen";
import { HOME_CONTENT } from "@/lib/constants/content";
import { COMMON_IMAGES } from "@/lib/constants/images";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [introReady, setIntroReady] = useState(
    () =>
      typeof document !== "undefined" &&
      document.documentElement.dataset.introReady === "true"
  );

  // Wait for LoadingScreen handoff on first load; play immediately on client navigation
  useEffect(() => {
    if (introReady) return;

    const onHandoff = () => setIntroReady(true);
    window.addEventListener(INTRO_HANDOFF_EVENT, onHandoff, { once: true });

    // Safety fallback in case LoadingScreen finishes before listener attaches
    const safety = window.setTimeout(
      () => setIntroReady(true),
      document.documentElement.dataset.introReady === "true" ? 0 : 3200
    );

    return () => {
      window.removeEventListener(INTRO_HANDOFF_EVENT, onHandoff);
      window.clearTimeout(safety);
    };
  }, [introReady]);

  useGSAP(
    () => {
      if (!introReady) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) {
        gsap.set(
          [
            ".hero-fade-shell",
            ".hero-copy-item",
            ".hero-showcase-img",
            ".hero-peacock-bg",
          ],
          { clearProps: "all", opacity: 1 }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Soft overall homepage fade-in right as the loading screen lifts
      tl.fromTo(
        ".hero-fade-shell",
        { opacity: 0 },
        { opacity: 1, duration: 0.65, ease: "power2.out" },
        0
      )
        // 2. Transparent peacock watermark blooms smoothly behind the boxes
        .fromTo(
          ".hero-peacock-bg",
          {
            opacity: 0,
            scale: 0.92,
            y: 22,
            clipPath: "inset(14% 0% 0% 18%)",
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.3,
            ease: "power2.out",
          },
          0.1
        )
        // 3. Headline, copy, and CTAs fade up with subtle stagger
        .fromTo(
          ".hero-copy-item",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 },
          0.16
        )
        // 4. Transparent packaging showcase glides softly into place
        .fromTo(
          ".hero-showcase-img",
          { y: 28, scale: 0.96, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.9 },
          0.26
        );

      // Calm ambient sway for the peacock watermark after initial bloom
      gsap.to(".hero-peacock-img", {
        y: -4,
        rotation: 0.6,
        transformOrigin: "45% 88%",
        duration: 4.8,
        delay: 1.4,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    },
    { scope: heroRef, dependencies: [introReady] }
  );

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden bg-brand-cream text-light-on-surface pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28 lg:min-h-[calc(100svh-116px)] flex items-center"
    >
      <div
        className={`hero-fade-shell relative w-full ${
          introReady ? "" : "opacity-0"
        }`}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy & CTAs */}
          <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6 text-left relative z-20">
            <h1 className="hero-copy-item opacity-0 font-headline text-[34px] leading-[40px] sm:text-[46px] sm:leading-[52px] lg:text-[52px] lg:leading-[58px] xl:text-[56px] xl:leading-[62px] font-bold tracking-[-0.75px] lg:tracking-[-1px] text-light-on-surface text-balance">
              {HOME_CONTENT.hero.headlinePrefix}{" "}
              <span className="text-light-primary">
                {HOME_CONTENT.hero.headlineHighlight}
              </span>
            </h1>

            <p className="hero-copy-item opacity-0 font-body text-[15px] leading-[24px] sm:text-[16.5px] sm:leading-[26px] lg:text-[17px] lg:leading-[26px] text-light-on-surface-variant max-w-[540px] text-pretty">
              {HOME_CONTENT.hero.descriptionSegments.map((seg, idx) =>
                seg.bold ? (
                  <strong
                    key={idx}
                    className="font-semibold text-light-on-surface"
                  >
                    {seg.text}
                  </strong>
                ) : (
                  <span key={idx}>{seg.text}</span>
                )
              )}
            </p>

            <div className="hero-copy-item opacity-0 flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
              <Link
                href={HOME_CONTENT.hero.primaryCtaHref}
                className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                {HOME_CONTENT.hero.primaryCtaLabel}
              </Link>

              <Link
                href={HOME_CONTENT.hero.secondaryCtaHref}
                className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-primary hover:text-light-primary-container transition-colors duration-150 group"
              >
                <span>{HOME_CONTENT.hero.secondaryCtaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Packaging Showcase with Transparent Peacock Locked Behind It */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[460px] sm:max-w-[540px] lg:max-w-[580px]">
              {/* Transparent Watercolor Peacock — anchored behind & beneath the box cluster */}
              <div
                aria-hidden="true"
                className="hero-peacock-bg opacity-0 pointer-events-none select-none absolute -top-[20%] sm:-top-[17%] lg:-top-[20%] -left-[18%] sm:-left-[20%] lg:-left-[22%] w-[108%] sm:w-[112%] lg:w-[114%] z-0"
              >
                <Image
                  src={COMMON_IMAGES.heroPeacockBg}
                  alt=""
                  width={924}
                  height={676}
                  priority
                  className="hero-peacock-img w-full h-auto object-contain opacity-50"
                />
              </div>

              {/* Transparent Floating Packaging Boxes */}
              <div className="hero-showcase-img opacity-0 relative z-10 w-full">
                <Image
                  src={COMMON_IMAGES.heroBoxesShowcase}
                  alt={HOME_CONTENT.hero.showcaseImageAlt}
                  width={1310}
                  height={627}
                  priority
                  className="w-full h-auto object-contain drop-shadow-[0_18px_28px_rgba(25,28,25,0.12)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
