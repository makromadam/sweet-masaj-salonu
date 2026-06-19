import type { LandingIntent } from "@/config/ads-landing-variants";

export type ConversionEventName =
  | "whatsapp_click"
  | "phone_click"
  | "directions_click"
  | "service_whatsapp_click";

export type ConversionContext = {
  page: "/";
  section: string;
  placement: "header" | "hero" | "mobile_bar" | "desktop_floating" | "service";
  landingIntent: LandingIntent;
  buttonLabel: string;
  serviceName?: string;
};

export type TrackingMode = "gtm" | "gtag";

export const trackingConfig = {
  enabled: process.env.NEXT_PUBLIC_TRACKING_ENABLED === "true",
  mode: process.env.NEXT_PUBLIC_TRACKING_MODE === "gtag" ? "gtag" : "gtm",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "",
  whatsappLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL || "",
  phoneLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL || "",
  directionsLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_DIRECTIONS_LABEL || "",
  consentModeEnabled: process.env.NEXT_PUBLIC_CONSENT_MODE_ENABLED === "true",
} as const;

export const publicTrackingConfig = {
  enabled: process.env.NEXT_PUBLIC_TRACKING_ENABLED === "true",
  mode: process.env.NEXT_PUBLIC_TRACKING_MODE === "gtag" ? "gtag" : "gtm",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "",
  whatsappLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL || "",
  phoneLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL || "",
  directionsLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_DIRECTIONS_LABEL || "",
} as const;
