"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { HOME_PRODUCTS_PREVIEW_CONTENT } from "@/lib/constants/content";
import { PRODUCTS_PAGE_IMAGES } from "@/lib/constants/images";
import {
  HOME_PREVIEW_PRODUCT_SLUGS,
  getProductBySlug,
  type ProductCatalogItem,
} from "@/lib/constants/products";
import { MagneticButton } from "@/components/common/MagneticButton";

export function ProductsPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  const previewItems: ProductCatalogItem[] = HOME_PREVIEW_PRODUCT_SLUGS.map(
    (slug) => getProductBySlug(slug)
  ).filter((item): item is ProductCatalogItem => Boolean(item));

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) {
        gsap.set(
          [".pp-copy-item", ".pp-cluster-wrap", ".pp-card-item", ".pp-cta-wrap"],
          { clearProps: "all", opacity: 1 }
        );
        return;
      }

      gsap.from(".pp-copy-item", {
        y: 26,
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
        ".pp-cluster-wrap",
        { y: 30, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 76%",
            once: true,
          },
        }
      );

      // Subtle continuous parallax drift on the cluster showcase
      gsap.fromTo(
        ".pp-cluster-img",
        { yPercent: 4 },
        {
          yPercent: -5,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.from(".pp-card-item", {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".pp-cards-grid",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from(".pp-cta-wrap", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".pp-cta-wrap",
          start: "top 92%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative overflow-hidden bg-brand-cream text-light-on-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-12 sm:gap-14">
        {/* Top Split Row: Editorial Heading + Packaging Cluster Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="pp-copy-item font-mono text-[12px] font-medium tracking-[0.18em] text-light-primary uppercase inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-light-primary inline-block" />
              {HOME_PRODUCTS_PREVIEW_CONTENT.eyebrow}
            </span>

            <h2 className="pp-copy-item font-headline text-[38px] leading-[42px] sm:text-[50px] sm:leading-[54px] lg:text-[58px] lg:leading-[62px] font-bold tracking-[-1.2px] text-light-on-surface text-balance">
              {HOME_PRODUCTS_PREVIEW_CONTENT.headlinePrefix}{" "}
              <span className="block text-light-primary">
                {HOME_PRODUCTS_PREVIEW_CONTENT.headlineHighlight}
              </span>
            </h2>

            <p className="pp-copy-item font-body text-[16px] leading-[26px] sm:text-[17px] sm:leading-[27px] text-light-on-surface-variant max-w-[500px] text-pretty">
              {HOME_PRODUCTS_PREVIEW_CONTENT.description}
            </p>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="pp-cluster-wrap relative w-full max-w-[560px] aspect-[16/9] overflow-hidden rounded-[12px] bg-brand-cream">
              <Image
                src={PRODUCTS_PAGE_IMAGES.homePreviewCluster}
                alt={HOME_PRODUCTS_PREVIEW_CONTENT.clusterImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="pp-cluster-img object-cover mix-blend-multiply scale-105"
              />
            </div>
          </div>
        </div>

        {/* 4 Highlighted Category Cards (Matching Reference Preview) */}
        <div className="pp-cards-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {previewItems.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.slug}`}
              className="pp-card-item group h-full rounded-[12px] bg-light-surface-container-lowest border border-light-outline-variant/55 overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-light-primary/60 hover:bg-light-surface-container-low/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-light-surface-container-low">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                </div>

                <div className="p-5 flex flex-col gap-2">
                  <h3 className="font-headline text-[19px] leading-[24px] font-bold tracking-[-0.3px] text-light-on-surface transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                    {item.name}
                  </h3>
                  <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                    {item.shortDescription}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2">
                <span className="inline-flex items-center gap-1.5 font-label text-[13.5px] font-semibold text-light-primary">
                  <span>{HOME_PRODUCTS_PREVIEW_CONTENT.exploreCardLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Centered Primary Action */}
        <div className="pp-cta-wrap flex justify-center pt-2">
          <MagneticButton
            href={HOME_PRODUCTS_PREVIEW_CONTENT.viewAllHref}
            className="px-8 py-3.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container group"
          >
            <span>{HOME_PRODUCTS_PREVIEW_CONTENT.viewAllLabel}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
