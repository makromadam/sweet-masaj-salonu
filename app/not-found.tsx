import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-2xl flex-col items-start justify-center px-5 py-16 text-[var(--color-ink)]">
      <p className="mb-3 text-sm font-semibold text-[var(--color-brass)]">Sayfa bulunamadı</p>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight text-[var(--color-primary)]">
        Aradığınız sayfa taşınmış veya mevcut değil.
      </h1>
      <p className="mt-5 max-w-[58ch] text-base leading-7 text-[var(--color-muted)]">
        Sweet Masaj Salonu için hizmet, fiyat ve müsaitlik bilgisi almak isterseniz ana
        sayfadan WhatsApp veya telefonla iletişime geçebilirsiniz.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-button)] bg-[var(--color-primary)] px-5 text-sm font-semibold text-white"
        >
          Ana Sayfaya Dön
        </Link>
        <a
          href={siteConfig.phoneHref}
          className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 text-sm font-semibold text-[var(--color-primary)]"
        >
          {siteConfig.phoneDisplay}
        </a>
      </div>
    </main>
  );
}
