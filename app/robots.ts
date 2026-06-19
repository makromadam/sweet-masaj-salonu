import type { MetadataRoute } from "next";
import { getCanonicalUrl, shouldIndex } from "@/config/seo";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const indexingEnabled = shouldIndex();

  return {
    rules: indexingEnabled
      ? {
          userAgent: "*",
          allow: "/",
        }
      : {
          userAgent: "*",
          disallow: "/",
        },
    sitemap: getCanonicalUrl("/sitemap.xml"),
    host: siteConfig.siteUrl,
  };
}
