import { siteConfig } from "@/config/site";

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${siteConfig.siteUrl}/#business`,
    name: siteConfig.businessName,
    url: `${siteConfig.siteUrl}/`,
    telephone: siteConfig.phoneHref.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ulusal Egemenlik Caddesi No:22 D:7",
      addressLocality: siteConfig.district,
      addressRegion: siteConfig.city,
      postalCode: siteConfig.postalCode,
      addressCountry: "TR",
    },
    areaServed: siteConfig.serviceAreas,
    sameAs: [siteConfig.instagramUrl, siteConfig.googleBusinessProfileUrl],
  };
}

export function stringifyJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
