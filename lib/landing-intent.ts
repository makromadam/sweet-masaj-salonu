import {
  adsLandingVariants,
  landingIntents,
  type AdsLandingVariant,
  type LandingIntent,
} from "@/config/ads-landing-variants";

type SearchParamValue = string | string[] | undefined;

export function resolveLandingIntent(value: SearchParamValue): LandingIntent {
  const rawIntent = Array.isArray(value) ? value[0] : value;

  if (!rawIntent) {
    return "default";
  }

  return landingIntents.includes(rawIntent as LandingIntent)
    ? (rawIntent as LandingIntent)
    : "default";
}

export function getLandingVariant(value: SearchParamValue): AdsLandingVariant {
  return adsLandingVariants[resolveLandingIntent(value)];
}
