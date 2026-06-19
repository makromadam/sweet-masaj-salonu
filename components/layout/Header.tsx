import { MessageCircle, Phone } from "lucide-react";
import type { LandingIntent } from "@/config/ads-landing-variants";
import { siteConfig } from "@/config/site";
import { CTA } from "@/components/ui/CTA";

type HeaderProps = {
  landingIntent: LandingIntent;
  whatsappHref: string;
};

export function Header({ landingIntent, whatsappHref }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-surface)]/92 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-[1240px] items-center justify-between gap-4 px-5 md:min-h-[72px] md:px-10 lg:px-14">
        <a
          href="#ana-icerik"
          className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-primary)] md:text-2xl"
          aria-label="Sweet Masaj Salonu ana içeriğe git"
        >
          Sweet Masaj Salonu
        </a>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-[var(--color-muted)] md:flex">
          <a className="transition-colors hover:text-[var(--color-primary)]" href="#hizmetler">
            Hizmet Örneği
          </a>
          <span aria-label="Konum">Tepe Mahallesi, Marmaris</span>
        </nav>

        <div className="flex items-center gap-2">
          <CTA
            variant="secondary"
            href={siteConfig.phoneHref}
            label="Ara"
            ariaLabel={`${siteConfig.phoneDisplay} numarasını ara`}
            icon={<Phone size={18} strokeWidth={1.8} />}
            trackingEvent="phone_click"
            trackingContext={{
              page: "/",
              section: "header",
              placement: "header",
              landingIntent,
              buttonLabel: "Ara",
            }}
            className="min-h-11 px-3 md:hidden"
          />
          <div className="hidden items-center gap-2 md:flex">
            <CTA
              variant="secondary"
              href={siteConfig.phoneHref}
              label={siteConfig.phoneDisplay}
              icon={<Phone size={17} strokeWidth={1.8} />}
              trackingEvent="phone_click"
              trackingContext={{
                page: "/",
                section: "header",
                placement: "header",
                landingIntent,
                buttonLabel: siteConfig.phoneDisplay,
              }}
              className="px-4"
            />
            <CTA
              variant="primary"
              href={whatsappHref}
              label="WhatsApp"
              external
              icon={<MessageCircle size={17} strokeWidth={1.8} />}
              trackingEvent="whatsapp_click"
              trackingContext={{
                page: "/",
                section: "header",
                placement: "header",
                landingIntent,
                buttonLabel: "WhatsApp",
              }}
              className="bg-[var(--color-whatsapp)] px-4 hover:bg-[#115237]"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
