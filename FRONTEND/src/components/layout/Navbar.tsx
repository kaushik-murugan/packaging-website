"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { MAIN_NAV_ITEMS } from "@/lib/constants/site";
import { BRAND_CONTENT } from "@/lib/constants/content";
import { COMMON_IMAGES } from "@/lib/constants/images";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-brand-cream/95 backdrop-blur-sm border-b border-light-outline-variant/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3 lg:gap-4">
        {/* Brand Logo & Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-2.5 shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <Image
            src={COMMON_IMAGES.logo}
            alt={BRAND_CONTENT.logoAlt}
            width={48}
            height={48}
            priority
            className="h-9 sm:h-11 lg:h-12 w-auto object-contain"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-headline text-[15px] sm:text-[17px] font-semibold text-light-on-surface tracking-tight whitespace-nowrap">
              {BRAND_CONTENT.name}
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] font-medium text-light-primary tracking-[0.06em] whitespace-nowrap">
              {BRAND_CONTENT.subTitle}
            </span>
          </div>
        </Link>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6"
        >
          {MAIN_NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-label text-[13.5px] xl:text-[14px] font-semibold whitespace-nowrap transition-colors duration-150",
                  isActive
                    ? "text-light-primary hover:text-light-primary-container"
                    : "text-light-on-surface-variant hover:text-light-primary"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Direct Phone & Primary CTA */}
        <div className="hidden sm:flex items-center gap-4 xl:gap-5 shrink-0">
          <div className="hidden xl:flex flex-col items-end leading-tight">
            <span className="font-label text-[12px] font-semibold text-light-on-surface-variant whitespace-nowrap">
              {BRAND_CONTENT.callLabel}
            </span>
            <a
              href={BRAND_CONTENT.phoneHref}
              className="font-label text-[14px] font-semibold text-light-primary hover:text-light-primary-container transition-colors duration-150 tabular-nums whitespace-nowrap flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{BRAND_CONTENT.phoneDisplay}</span>
            </a>
          </div>

          <Link
            href={BRAND_CONTENT.primaryCtaHref}
            className="inline-flex items-center justify-center px-4 lg:px-6 py-2.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-[13.5px] lg:text-[14px] font-semibold whitespace-nowrap hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
          >
            {BRAND_CONTENT.primaryCtaLabel}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center p-2 rounded-[8px] text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" aria-hidden="true" />
          ) : (
            <Menu className="w-6 h-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-brand-cream border-t border-light-outline-variant/40 px-4 sm:px-6 py-4 shadow-sm">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "font-label text-[15px] font-semibold py-2 px-2 rounded-md transition-colors",
                    isActive
                      ? "text-light-primary bg-light-secondary-container/40"
                      : "text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-light-outline-variant/40 flex flex-col gap-3">
              <a
                href={BRAND_CONTENT.phoneHref}
                className="font-label text-[14px] font-semibold text-light-primary flex items-center gap-2 tabular-nums px-2"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{BRAND_CONTENT.phoneDisplay}</span>
              </a>
              <Link
                href={BRAND_CONTENT.primaryCtaHref}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center px-6 py-3 rounded-[8px] bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container"
              >
                {BRAND_CONTENT.primaryCtaLabel}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
