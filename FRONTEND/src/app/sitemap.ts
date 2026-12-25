import type { MetadataRoute } from "next";
import {
  MAIN_NAV_ITEMS,
  PRODUCT_CATEGORIES,
  SITE_CONFIG,
} from "@/lib/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = MAIN_NAV_ITEMS.map((item) => ({
    url: `${SITE_CONFIG.url}${item.href}`,
    lastModified: new Date(),
  }));

  const categoryRoutes = PRODUCT_CATEGORIES.map((category) => ({
    url: `${SITE_CONFIG.url}/products/${category.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...categoryRoutes];
}
