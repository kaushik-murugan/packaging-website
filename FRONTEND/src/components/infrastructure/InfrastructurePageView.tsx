"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  INFRASTRUCTURE_PAGE_CONTENT,
  type InfrastructureGalleryEntry,
} from "@/lib/constants/content";
import { INFRASTRUCTURE_IMAGES } from "@/lib/constants/images";

function PlaceholderOverlay({
  label,
  dark = false,
}: {
  label: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`absolute bottom-3 left-3 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] sm:bottom-4 sm:left-4 sm:text-[10px] ${
        dark
          ? "bg-[#20231F]/85 text-[#FCF9F2]"
          : "border border-[#E8E4DA] bg-[#FCF9F2]/95 text-[#4B524C]"
      }`}
    >
      {label}
    </div>
  );
}

function GalleryFigure({
  entry,
  className,
}: {
  entry: InfrastructureGalleryEntry;
  className: string;
}) {
  const heightClass =
    entry.layout === "wide"
      ? "h-[260px] sm:h-[340px] lg:h-[380px]"
      : entry.layout === "full"
        ? "h-[280px] sm:h-[340px] lg:h-[400px]"
        : entry.layout === "half"
          ? "h-[220px] sm:h-[260px]"
          : "h-[180px] sm:h-[176px]";

  return (
    <figure className={`flex min-w-0 flex-col gap-2.5 ${className}`}>
      <div className={`relative overflow-hidden border border-[#E8E4DA] ${heightClass}`}>
        <Image
          src={entry.image}
          alt={entry.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 50vw"
          className="object-cover transition-transform duration-700 hover:scale-[1.02]"
        />
        <PlaceholderOverlay label="ILLUSTRATIVE PLACEHOLDER" />
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
        <span className="font-semibold text-[#20231F]">
          {entry.id} / {entry.title}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#4B524C] sm:text-[10px]">
          {entry.description}
        </span>
      </figcaption>
    </figure>
  );
}

export function InfrastructurePageView() {
  const rootRef = useRef<HTMLDivElement>(null);
  const content = INFRASTRUCTURE_PAGE_CONTENT;
  const [printingFloor, printingMachinery, packagingProduction, materialHandling, finishedPackaging, productionDetails] =
    content.gallery;

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduceMotion) return;

      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from("[data-infrastructure-folio]", { y: 10, opacity: 0.6, duration: 0.55 })
        .from("[data-infrastructure-headline]", { y: 18, opacity: 0.65, duration: 0.7 }, "-=0.25")
        .from("[data-infrastructure-hero]", { y: 16, opacity: 0.75, duration: 0.8 }, "-=0.45");

      gsap.utils
        .toArray<HTMLElement>("[data-infrastructure-reveal]", rootRef.current)
        .forEach((element) => {
          gsap.from(element, {
            y: 18,
            opacity: 0.72,
            duration: 0.62,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          });
        });
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      className="bg-[#FCF9F2] text-[#20231F] [font-family:var(--font-source-sans-3)]"
    >
      <section className="border-b border-[#E8E4DA] bg-[#FCF9F2] pb-16 pt-12 lg:pb-24 lg:pt-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-10">
          <div
            data-infrastructure-folio
            className="flex items-center justify-between gap-4 border-b border-[#E8E4DA] pb-5"
          >
            <div className="flex items-center gap-3">
              <span className="size-2 bg-[#1D6640]" aria-hidden="true" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#1D6640] sm:text-xs">
                {content.hero.eyebrow}
              </span>
            </div>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[#4B524C] sm:block">
              {content.hero.label}
            </span>
          </div>

          <div
            data-infrastructure-headline
            className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <h1 className="max-w-3xl font-[family-name:var(--font-lora)] text-[44px] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[58px] lg:text-[68px] lg:leading-none">
                {content.hero.titlePrefix}{" "}
                <span className="font-normal italic text-[#1D6640]">
                  {content.hero.titleEmphasis}
                </span>
              </h1>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-5 lg:border-l lg:border-[#E8E4DA] lg:pl-8">
              <p className="text-base leading-relaxed text-[#4B524C] sm:text-lg">
                {content.hero.description}
              </p>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4B524C]">
                {content.hero.locationLabel}
              </span>
            </div>
          </div>

          <div
            data-infrastructure-hero
            className="relative grid grid-cols-1 gap-0 border border-[#E8E4DA] bg-white lg:grid-cols-12"
          >
            <div className="relative min-h-[300px] overflow-hidden sm:min-h-[420px] lg:col-span-9 lg:h-[500px]">
              <Image
                src={INFRASTRUCTURE_IMAGES.heroProductionFloor}
                alt="Illustrative placeholder photograph of a commercial printing and packaging floor"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 75vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
              <PlaceholderOverlay label={content.hero.imageLabel} dark />
            </div>

            <div className="flex flex-col justify-between gap-8 bg-[#1D6640] p-6 text-white sm:p-8 lg:col-span-3">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#DDE9DF]">
                  {content.productionDiscipline.eyebrow}
                </span>
                <div className="h-px w-10 bg-white/30" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-[#DDE9DF]">
                  {content.productionDiscipline.description}
                </p>
              </div>
              <div className="flex flex-col divide-y divide-white/20 border-t border-white/20 text-xs">
                {content.productionDiscipline.capabilities.map((capability) => (
                  <div
                    key={capability.id}
                    className="flex items-center justify-between py-3"
                  >
                    <span className="font-mono uppercase tracking-[0.12em] text-[#DDE9DF]">
                      {capability.id}
                    </span>
                    <span className="font-medium text-white">{capability.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="environment"
        className="border-b border-[#E8E4DA] bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div
            data-infrastructure-reveal
            className="flex flex-col gap-3 lg:col-span-7"
          >
            <div className="relative h-[320px] overflow-hidden border border-[#E8E4DA] sm:h-[380px] lg:h-[460px]">
              <Image
                src={INFRASTRUCTURE_IMAGES.environmentMain}
                alt="Illustrative placeholder of commercial printing press operations"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
              <PlaceholderOverlay label="ILLUSTRATIVE PLACEHOLDER" dark />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#4B524C]">
                {content.environment.figureOne}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#1D6640]">
                PLACEHOLDER PHOTOGRAPHY
              </span>
            </div>
          </div>

          <div
            data-infrastructure-reveal
            className="flex flex-col justify-between gap-10 lg:col-span-5"
          >
            <div className="flex flex-col gap-4">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#1D6640]">
                {content.environment.eyebrow}
              </span>
              <h2 className="font-[family-name:var(--font-lora)] text-3xl font-semibold tracking-tight sm:text-4xl">
                {content.environment.title}
              </h2>
              <p className="text-base leading-relaxed text-[#4B524C]">
                {content.environment.description}
              </p>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#E8E4DA] pt-4">
              <div className="relative h-[210px] overflow-hidden border border-[#E8E4DA] sm:h-[208px]">
                <Image
                  src={INFRASTRUCTURE_IMAGES.environmentDetail}
                  alt="Illustrative placeholder of precision UV coating and finishing rollers"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
                <PlaceholderOverlay label="ILLUSTRATIVE PLACEHOLDER" />
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#4B524C] sm:text-[10px]">
                {content.environment.figureTwo}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        id="documentary"
        className="bg-[#FCF9F2] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E8E4DA] pb-6 md:flex-row md:items-end">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#1D6640]">
                {content.documentary.eyebrow}
              </span>
              <h2 className="font-[family-name:var(--font-lora)] text-3xl font-semibold tracking-tight sm:text-4xl">
                {content.documentary.title}
              </h2>
            </div>
            <span className="max-w-md font-mono text-[9px] uppercase tracking-[0.12em] text-[#4B524C] sm:text-[10px]">
              {content.documentary.label}
            </span>
          </div>

          <div
            data-infrastructure-reveal
            className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
          >
            <GalleryFigure
              entry={printingFloor}
              className="lg:col-span-7"
            />
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <GalleryFigure entry={printingMachinery} className="w-full" />
              <GalleryFigure entry={packagingProduction} className="w-full" />
            </div>
          </div>

          <div data-infrastructure-reveal>
            <GalleryFigure
              entry={materialHandling}
              className="border-t border-[#E8E4DA] pt-4"
            />
          </div>

          <div
            data-infrastructure-reveal
            className="grid grid-cols-1 gap-8 md:grid-cols-12"
          >
            <GalleryFigure
              entry={finishedPackaging}
              className="md:col-span-7"
            />
            <GalleryFigure
              entry={productionDetails}
              className="md:col-span-5"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#1D6640] py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 sm:px-6 lg:px-10">
          <div
            data-infrastructure-reveal
            className="grid grid-cols-1 items-end gap-8 border-b border-white/20 pb-10 lg:grid-cols-12"
          >
            <div className="flex flex-col gap-3 lg:col-span-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#DDE9DF]">
                {content.quality.eyebrow}
              </span>
              <h2 className="font-[family-name:var(--font-lora)] text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {content.quality.title}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-[#DDE9DF] sm:text-lg">
                {content.quality.description}
              </p>
            </div>
          </div>

          <div
            data-infrastructure-reveal
            className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10"
          >
            {content.qualityPrinciples.map((principle) => (
              <div
                key={principle.id}
                className="flex flex-col gap-2.5 border-l border-white/25 pl-6"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#DDE9DF]">
                  {principle.id}
                </span>
                <h3 className="font-[family-name:var(--font-lora)] text-2xl font-semibold text-white">
                  {principle.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#DDE9DF]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#E8E4DA] bg-[#FCF9F2] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="flex flex-col gap-4 lg:col-span-8">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#1D6640]">
              {content.closingCta.eyebrow}
            </span>
            <h2 className="font-[family-name:var(--font-lora)] text-4xl font-semibold tracking-tight text-[#20231F] sm:text-5xl">
              {content.closingCta.title}
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[#4B524C] sm:text-lg">
              {content.closingCta.description}
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href={content.closingCta.href}
              className="inline-flex items-center gap-3 bg-[#1D6640] px-8 py-4 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#154D30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6640] focus-visible:ring-offset-2"
            >
              <span>{content.closingCta.label}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
