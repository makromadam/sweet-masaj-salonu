import { Car, Clock, MapPinned, TramFront } from "lucide-react";
import { siteConfig } from "@/config/site";

type TrustItem = {
  label: string;
  icon: typeof Clock;
  enabled?: boolean;
};

const items: TrustItem[] = [
  {
    label: `Her gün ${siteConfig.openingHoursDisplay}`,
    icon: Clock,
  },
  {
    label: `${siteConfig.neighborhood}, ${siteConfig.district}`,
    icon: MapPinned,
  },
  {
    label: "Otopark mevcut",
    icon: Car,
    enabled: siteConfig.parkingAvailable,
  },
  {
    label: "Toplu taşıma erişimi",
    icon: TramFront,
    enabled: siteConfig.publicTransportAvailable,
  },
];

export function TrustStrip() {
  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto grid max-w-[1240px] gap-3 px-5 py-4 md:grid-cols-4 md:px-10 lg:px-14">
        {items
          .filter((item) => item.enabled !== false)
          .map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex items-center gap-3 text-sm font-semibold text-[var(--color-primary)]"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[rgb(182_138_82_/_0.12)] text-[var(--color-primary)]">
                  <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span>{item.label}</span>
              </div>
            );
          })}
      </div>
    </section>
  );
}
