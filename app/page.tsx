import { DesktopWhatsAppButton } from "@/components/ui/DesktopWhatsAppButton";
import { MobileActionBar } from "@/components/ui/MobileActionBar";
import { Header } from "@/components/layout/Header";
import { AdsHero } from "@/components/sections/AdsHero";
import { ServicePrototype } from "@/components/sections/ServicePrototype";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { siteConfig } from "@/config/site";
import { getLandingVariant } from "@/lib/landing-intent";
import { getLocalBusinessJsonLd, stringifyJsonLd } from "@/lib/local-business";
import { createWhatsAppUrl } from "@/lib/whatsapp";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function Home({ searchParams }: PageProps) {
  const params = searchParams ? await searchParams : {};
  const variant = getLandingVariant(params.intent);
  const whatsappHref = createWhatsAppUrl(siteConfig.whatsappNumber, variant.whatsappMessage);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: stringifyJsonLd(getLocalBusinessJsonLd()),
        }}
      />
      <Header landingIntent={variant.intent} whatsappHref={whatsappHref} />
      <main id="ana-icerik">
        <AdsHero variant={variant} whatsappHref={whatsappHref} />
        <TrustStrip />
        <ServicePrototype landingIntent={variant.intent} />
      </main>
      <MobileActionBar
        landingIntent={variant.intent}
        whatsappHref={whatsappHref}
        whatsappLabel="WhatsApp"
      />
      <DesktopWhatsAppButton
        landingIntent={variant.intent}
        whatsappHref={whatsappHref}
        label="WhatsApp'tan Bilgi Al"
      />
    </>
  );
}
