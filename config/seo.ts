import { siteConfig } from "@/config/site";

export const seoConfig = {
  title: "Marmaris Masaj Salonu, Hamam ve Sauna | Sweet Masaj",
  description:
    "Marmaris Tepe Mahallesi'ndeki Sweet Masaj Salonu'nda masaj, Türk hamamı, kese köpük ve sauna hizmetleri için WhatsApp'tan fiyat ve müsaitlik bilgisi alın.",
  canonicalPath: "/",
  locale: "tr_TR",
  ogTitle: "Marmaris'te Masaj, Türk Hamamı ve Sauna | Sweet Masaj Salonu",
  ogDescription:
    "Tepe Mahallesi'nde masaj ve hamam hizmetleri için güncel fiyatı ve uygun saatleri WhatsApp'tan öğrenin.",
} as const;

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || siteConfig.siteUrl;
}

export function getCanonicalUrl(path: string = seoConfig.canonicalPath): string {
  return new URL(path, getSiteUrl()).toString();
}

export function shouldIndex(): boolean {
  const explicitIndexing = process.env.NEXT_PUBLIC_INDEXING_ENABLED !== "false";
  const isPreview = process.env.VERCEL_ENV ? process.env.VERCEL_ENV !== "production" : false;

  return explicitIndexing && process.env.NODE_ENV === "production" && !isPreview;
}
