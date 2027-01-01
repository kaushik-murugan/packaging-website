import Link from "next/link";
import Image from "next/image";
import { Camera, Mail, MapPin, Phone } from "lucide-react";
import { MAIN_NAV_ITEMS } from "@/lib/constants/site";
import { BRAND_CONTENT, FOOTER_CONTENT } from "@/lib/constants/content";
import { COMMON_IMAGES } from "@/lib/constants/images";
import { PRODUCTS_CATALOG } from "@/lib/constants/products";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="home-contact"
      className="scroll-mt-28 bg-light-surface-container-low border-t border-light-outline-variant/60 text-light-on-surface"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 gap-x-5 gap-y-7 px-4 py-9 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-8">
        {/* Brand Column */}
        <div className="col-span-2 flex flex-col items-center gap-3 border-b border-light-outline-variant/50 pb-6 text-center sm:col-span-1 sm:items-start sm:gap-4 sm:border-0 sm:pb-0 sm:text-left lg:col-span-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 w-fit rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Image
              src={COMMON_IMAGES.logo}
              alt={BRAND_CONTENT.logoAlt}
              width={44}
              height={44}
              className="h-11 w-auto object-contain"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-headline text-[16px] font-semibold text-light-on-surface tracking-tight">
                {BRAND_CONTENT.name}
              </span>
              <span className="font-mono text-[10px] font-medium text-light-primary tracking-[0.06em]">
                {BRAND_CONTENT.subTitle}
              </span>
            </div>
          </Link>

          <p className="font-body text-[14.5px] leading-[23px] text-light-on-surface-variant max-w-xs">
            {FOOTER_CONTENT.blurb}
          </p>

          <p className="font-mono text-[11.5px] font-medium text-light-on-surface-variant tracking-[0.04em]">
            {FOOTER_CONTENT.gstinLabel}: {BRAND_CONTENT.gstin}
          </p>

          {BRAND_CONTENT.instagramHref && (
            <a
              href={BRAND_CONTENT.instagramHref}
              className="inline-flex w-fit items-center gap-2 rounded-md border border-light-outline-variant/65 px-3 py-2 font-body text-[13px] text-light-primary transition-colors hover:bg-light-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <Camera className="size-4" aria-hidden="true" />
              Instagram
            </a>
          )}
        </div>

        {/* Navigation Links */}
        <div className="flex min-w-0 flex-col gap-3 lg:col-span-2">
          <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-light-primary">
            {FOOTER_CONTENT.quickLinksTitle}
          </h3>
          <ul className="flex flex-col gap-2">
            {MAIN_NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block font-body text-[13px] leading-5 text-light-on-surface-variant transition-colors hover:text-light-primary sm:text-[14px] sm:leading-6"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 8 Product Categories */}
        <div className="flex min-w-0 flex-col gap-3 lg:col-span-3">
          <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-light-primary">
            {FOOTER_CONTENT.productsTitle}
          </h3>
          <ul className="flex flex-col gap-2">
            {PRODUCTS_CATALOG.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/products/${product.slug}`}
                  className="block font-body text-[13px] leading-5 text-light-on-surface-variant transition-colors hover:text-light-primary sm:text-[14px] sm:leading-6"
                >
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="col-span-2 flex min-w-0 flex-col gap-3 border-t border-light-outline-variant/50 pt-5 sm:col-span-1 sm:border-0 sm:pt-0 lg:col-span-3">
          <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-light-primary">
            {FOOTER_CONTENT.contactTitle}
          </h3>
          <ul className="flex flex-wrap gap-x-5 gap-y-3 font-body text-[13px] text-light-on-surface-variant sm:flex-col sm:text-[14px]">
            <li className="flex w-full items-start gap-2.5">
              <MapPin
                className="w-4 h-4 text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{BRAND_CONTENT.address}</span>
            </li>
            <li>
              <a
                href={BRAND_CONTENT.phoneHref}
                className="flex items-center gap-2.5 hover:text-light-primary transition-colors tabular-nums"
              >
                <Phone
                  className="w-4 h-4 text-light-primary shrink-0"
                  aria-hidden="true"
                />
                <span>{BRAND_CONTENT.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={BRAND_CONTENT.emailHref}
                className="flex items-center gap-2.5 break-words transition-colors hover:text-light-primary"
              >
                <Mail
                  className="w-4 h-4 text-light-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="min-w-0">{BRAND_CONTENT.email}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-light-outline-variant/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center text-[13px] text-light-on-surface-variant sm:text-left">
          <span>
            © {year} {BRAND_CONTENT.name}. {FOOTER_CONTENT.copyrightSuffix}
          </span>
          <span className="font-mono text-[11.5px] text-light-primary">
            {BRAND_CONTENT.tagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
