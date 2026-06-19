import Script from "next/script";
import { trackingConfig } from "@/config/tracking";

function isValidGtmId(value: string): boolean {
  return /^GTM-[A-Z0-9]+$/i.test(value);
}

function isValidGtagId(value: string): boolean {
  return /^(G-[A-Z0-9]+|AW-[0-9]+)$/i.test(value);
}

export function TrackingProvider() {
  if (!trackingConfig.enabled) {
    return null;
  }

  if (trackingConfig.mode === "gtm" && isValidGtmId(trackingConfig.gtmId)) {
    return (
      <>
        <Script id="sweet-masaj-gtm-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`}
        </Script>
        <Script
          id="sweet-masaj-gtm"
          src={`https://www.googletagmanager.com/gtm.js?id=${trackingConfig.gtmId}`}
          strategy="afterInteractive"
        />
      </>
    );
  }

  const gtagId = trackingConfig.ga4Id || trackingConfig.googleAdsId;

  if (trackingConfig.mode === "gtag" && isValidGtagId(gtagId)) {
    return (
      <>
        <Script
          id="sweet-masaj-gtag-src"
          src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`}
          strategy="afterInteractive"
        />
        <Script id="sweet-masaj-gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer=window.dataLayer||[];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag=gtag;
            gtag('js', new Date());
            ${trackingConfig.ga4Id ? `gtag('config', '${trackingConfig.ga4Id}');` : ""}
            ${
              trackingConfig.googleAdsId
                ? `gtag('config', '${trackingConfig.googleAdsId.startsWith("AW-") ? trackingConfig.googleAdsId : `AW-${trackingConfig.googleAdsId}`}');`
                : ""
            }
          `}
        </Script>
      </>
    );
  }

  return null;
}
