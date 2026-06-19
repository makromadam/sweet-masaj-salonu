import {
  publicTrackingConfig,
  type ConversionContext,
  type ConversionEventName,
} from "@/config/tracking";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

const leadChannels: Record<ConversionEventName, "whatsapp" | "phone" | "directions"> = {
  whatsapp_click: "whatsapp",
  phone_click: "phone",
  directions_click: "directions",
  service_whatsapp_click: "whatsapp",
};

function getSearchContext() {
  if (typeof window === "undefined") {
    return {};
  }

  const params = new URLSearchParams(window.location.search);

  return {
    utm_source: params.get("utm_source") || undefined,
    utm_medium: params.get("utm_medium") || undefined,
    utm_campaign: params.get("utm_campaign") || undefined,
    gclid_present: params.has("gclid"),
  };
}

function getGoogleAdsSendTo(eventName: ConversionEventName): string | null {
  const adsId = publicTrackingConfig.googleAdsId.replace(/^AW-/, "");

  if (!adsId) {
    return null;
  }

  const label =
    eventName === "phone_click"
      ? publicTrackingConfig.phoneLabel
      : eventName === "directions_click"
        ? publicTrackingConfig.directionsLabel
        : publicTrackingConfig.whatsappLabel;

  if (!label) {
    return null;
  }

  return `AW-${adsId}/${label}`;
}

export function trackConversion(
  eventName: ConversionEventName,
  context: ConversionContext,
): void {
  if (typeof window === "undefined") {
    return;
  }

  const payload = {
    event_name: eventName,
    lead_channel: leadChannels[eventName],
    page: context.page,
    section: context.section,
    placement: context.placement,
    landing_intent: context.landingIntent,
    button_label: context.buttonLabel,
    service_name: context.serviceName,
    ...getSearchContext(),
  };

  window.dispatchEvent(
    new CustomEvent("sweetmasaj:conversion", {
      detail: {
        event: eventName,
        ...payload,
      },
    }),
  );

  if (!publicTrackingConfig.enabled) {
    return;
  }

  if (publicTrackingConfig.mode === "gtm") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      ...payload,
    });
    return;
  }

  if (publicTrackingConfig.mode !== "gtag" || typeof window.gtag !== "function") {
    return;
  }

  if (publicTrackingConfig.ga4Id) {
    window.gtag("event", eventName, payload);
  }

  const sendTo = getGoogleAdsSendTo(eventName);

  if (sendTo) {
    window.gtag("event", "conversion", {
      send_to: sendTo,
      ...payload,
    });
  }
}
