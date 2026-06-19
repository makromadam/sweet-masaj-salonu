import { MessageCircle } from "lucide-react";
import type { LandingIntent } from "@/config/ads-landing-variants";
import { CTA } from "@/components/ui/CTA";

type DesktopWhatsAppButtonProps = {
  landingIntent: LandingIntent;
  whatsappHref: string;
  label: string;
};

export function DesktopWhatsAppButton({
  landingIntent,
  whatsappHref,
  label,
}: DesktopWhatsAppButtonProps) {
  return (
    <div className="fixed bottom-6 right-6 z-30 hidden lg:block">
      <CTA
        variant="primary"
        href={whatsappHref}
        label={label}
        external
        icon={<MessageCircle size={18} strokeWidth={1.8} />}
        trackingEvent="whatsapp_click"
        trackingContext={{
          page: "/",
          section: "desktop_whatsapp",
          placement: "desktop_floating",
          landingIntent,
          buttonLabel: label,
        }}
        className="bg-[var(--color-whatsapp)] px-4 shadow-[0_10px_24px_rgb(23_107_69_/_0.18)] hover:bg-[#115237]"
      />
    </div>
  );
}
