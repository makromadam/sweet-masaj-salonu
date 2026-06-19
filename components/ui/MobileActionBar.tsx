import { MessageCircle, Phone } from "lucide-react";
import type { LandingIntent } from "@/config/ads-landing-variants";
import { siteConfig } from "@/config/site";
import { CTA } from "@/components/ui/CTA";

type MobileActionBarProps = {
  landingIntent: LandingIntent;
  whatsappHref: string;
  whatsappLabel: string;
};

export function MobileActionBar({
  landingIntent,
  whatsappHref,
  whatsappLabel,
}: MobileActionBarProps) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-[var(--color-surface)]/96 px-4 py-3 shadow-[0_-10px_28px_rgb(63_48_31_/_0.1)] backdrop-blur md:hidden"
      data-testid="mobile-action-bar"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3 pb-[env(safe-area-inset-bottom)]">
        <CTA
          variant="primary"
          href={whatsappHref}
          label={whatsappLabel}
          external
          icon={<MessageCircle size={18} strokeWidth={1.8} />}
          trackingEvent="whatsapp_click"
          trackingContext={{
            page: "/",
            section: "mobile_action_bar",
            placement: "mobile_bar",
            landingIntent,
            buttonLabel: whatsappLabel,
          }}
          className="bg-[var(--color-whatsapp)] hover:bg-[#115237]"
        />
        <CTA
          variant="secondary"
          href={siteConfig.phoneHref}
          label="Hemen Ara"
          icon={<Phone size={18} strokeWidth={1.8} />}
          trackingEvent="phone_click"
          trackingContext={{
            page: "/",
            section: "mobile_action_bar",
            placement: "mobile_bar",
            landingIntent,
            buttonLabel: "Hemen Ara",
          }}
        />
      </div>
    </div>
  );
}
