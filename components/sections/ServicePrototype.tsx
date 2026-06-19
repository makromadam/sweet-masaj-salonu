import { Sparkles } from "lucide-react";
import type { LandingIntent } from "@/config/ads-landing-variants";
import { siteConfig } from "@/config/site";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { CTA } from "@/components/ui/CTA";

const service = {
  name: "Kese ve Köpük Masajı",
  description:
    "Geleneksel kese ve köpük uygulaması hakkında bilgi almak ve uygun saatleri öğrenmek için bizimle iletişime geçin.",
  duration: "Belirtilmemiş",
  price: "Güncel fiyat bilgisi için iletişime geçin.",
  ctaLabel: "Bu Hizmet İçin Bilgi Al",
  whatsappMessage:
    "Merhaba, Sweet Masaj Salonu bünyesindeki Kese ve Köpük Masajı hizmeti için bilgi ve rezervasyon almak istiyorum. Güncel fiyatları ve uygun saatleri paylaşabilir misiniz?",
};

type ServicePrototypeProps = {
  landingIntent: LandingIntent;
};

export function ServicePrototype({ landingIntent }: ServicePrototypeProps) {
  const href = createWhatsAppUrl(siteConfig.whatsappNumber, service.whatsappMessage);

  return (
    <section id="hizmetler" className="mx-auto max-w-[1240px] px-5 py-12 md:px-10 md:py-16 lg:px-14">
      <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-start">
        <div>
          <p className="mb-3 text-sm font-semibold text-[var(--color-brass)]">
            Hizmetlerimizden
          </p>
          <h2 className="text-balance font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[var(--color-primary)] md:text-4xl">
            Masaj, Türk hamamı ve kese köpük
          </h2>
          <p className="text-pretty mt-4 max-w-[54ch] text-base leading-7 text-[var(--color-muted)]">
            Salonumuzda sunduğumuz hizmetlerden biri aşağıda. Tüm hizmetler,
            güncel fiyat ve size uygun saatler için WhatsApp&rsquo;tan yazabilir
            ya da bizi arayabilirsiniz.
          </p>
        </div>

        <article className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-soft)] md:p-7">
          <div className="mb-5 flex items-start gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[rgb(182_138_82_/_0.14)] text-[var(--color-primary)]">
              <Sparkles size={20} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold leading-tight text-[var(--color-primary)]">
                {service.name}
              </h3>
              <p className="mt-2 text-base leading-7 text-[var(--color-muted)]">
                {service.description}
              </p>
            </div>
          </div>

          <dl className="grid gap-3 border-y border-[var(--color-border)] py-4 text-sm md:grid-cols-2">
            <div>
              <dt className="font-semibold text-[var(--color-primary)]">Süre</dt>
              <dd className="mt-1 text-[var(--color-muted)]">{service.duration}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--color-primary)]">Fiyat</dt>
              <dd className="mt-1 text-[var(--color-muted)]">{service.price}</dd>
            </div>
          </dl>

          <div className="mt-5">
            <CTA
              variant="primary"
              href={href}
              label={service.ctaLabel}
              external
              trackingEvent="service_whatsapp_click"
              trackingContext={{
                page: "/",
                section: "service_prototype",
                placement: "service",
                landingIntent,
                buttonLabel: service.ctaLabel,
                serviceName: service.name,
              }}
              className="w-full bg-[var(--color-whatsapp)] hover:bg-[#115237] sm:w-auto"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
