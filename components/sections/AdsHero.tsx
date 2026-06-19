import Image from "next/image";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import type { AdsLandingVariant } from "@/config/ads-landing-variants";
import { siteConfig } from "@/config/site";
import { CTA } from "@/components/ui/CTA";

type AdsHeroProps = {
  variant: AdsLandingVariant;
  whatsappHref: string;
};

export function AdsHero({ variant, whatsappHref }: AdsHeroProps) {
  return (
    <section className="relative overflow-hidden" data-section="ads-hero">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-7 md:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)] md:items-center md:px-10 md:py-14 lg:px-14 lg:py-16">
        <div className="max-w-[680px]">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-sm font-semibold text-[var(--color-primary)]">
            <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
            {variant.eyebrow}
          </p>
          <h1 className="text-balance font-[family-name:var(--font-display)] text-[clamp(2.15rem,8vw,3.75rem)] font-semibold leading-[1.08] text-[var(--color-primary)] md:text-[clamp(3.4rem,5.2vw,3.9rem)]">
            {variant.title}
          </h1>
          <p className="text-pretty mt-5 max-w-[58ch] text-base leading-7 text-[var(--color-muted)] md:text-lg md:leading-8">
            {variant.description}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <CTA
              variant="primary"
              href={whatsappHref}
              label={variant.primaryCtaLabel}
              external
              icon={<MessageCircle size={19} strokeWidth={1.8} />}
              trackingEvent="whatsapp_click"
              trackingContext={{
                page: "/",
                section: "hero",
                placement: "hero",
                landingIntent: variant.intent,
                buttonLabel: variant.primaryCtaLabel,
              }}
              className="w-full bg-[var(--color-whatsapp)] hover:bg-[#115237] sm:w-auto"
            />
            <CTA
              variant="secondary"
              href={siteConfig.phoneHref}
              label={variant.secondaryCtaLabel}
              icon={<Phone size={19} strokeWidth={1.8} />}
              trackingEvent="phone_click"
              trackingContext={{
                page: "/",
                section: "hero",
                placement: "hero",
                landingIntent: variant.intent,
                buttonLabel: variant.secondaryCtaLabel,
              }}
              className="w-full sm:w-auto"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-[var(--color-muted)]">
            <span className="inline-flex items-center gap-2">
              <Clock size={16} strokeWidth={1.8} aria-hidden="true" />
              Her gün {siteConfig.openingHoursDisplay}
            </span>
            <span>{siteConfig.neighborhood}</span>
            {siteConfig.parkingAvailable ? <span>Otopark mevcut</span> : null}
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] max-h-[210px] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)] md:max-h-none">
            <Image
              src={variant.heroImage}
              alt={variant.heroImageAlt}
              width={960}
              height={720}
              priority
              unoptimized
              fetchPriority="high"
              sizes="(max-width: 767px) 92vw, (max-width: 1199px) 42vw, 500px"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
