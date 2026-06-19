export type LandingIntent = "default" | "masaj" | "hamam" | "kese-kopuk" | "fiyat";

export type AdsLandingVariant = {
  intent: LandingIntent;
  eyebrow: string;
  title: string;
  description: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  whatsappMessage: string;
  heroImage: string;
  heroImageAlt: string;
};

export const landingIntents = ["default", "masaj", "hamam", "kese-kopuk", "fiyat"] as const;

export const adsLandingVariants: Record<LandingIntent, AdsLandingVariant> = {
  default: {
    intent: "default",
    eyebrow: "Sweet Masaj Salonu • Tepe Mahallesi",
    title: "Marmaris'te Masaj, Türk Hamamı ve Sauna",
    description:
      "Tepe Mahallesi'nde masaj, hamam, kese köpük ve sauna için güncel fiyatı ve uygun saatleri WhatsApp'tan öğrenin.",
    primaryCtaLabel: "WhatsApp'tan Müsaitlik Sor",
    secondaryCtaLabel: "Hemen Ara",
    whatsappMessage:
      "Merhaba, Sweet Masaj Salonu için hizmet, fiyat ve müsaitlik bilgisi almak istiyorum. Uygun gün ve saatleri paylaşabilir misiniz?",
    heroImage: "/images/hero-masseuse.webp",
    heroImageAlt:
      "Aydınlık spa ortamında profesyonel masaj hizmetini temsil eden yetişkin kadın terapist",
  },
  masaj: {
    intent: "masaj",
    eyebrow: "Marmaris • Masaj Hizmetleri",
    title: "Marmaris'te Masaj İçin Fiyat ve Müsaitlik",
    description:
      "Masaj seçeneklerini, güncel fiyatı ve uygun saatleri WhatsApp'tan öğrenin veya bizi doğrudan arayın.",
    primaryCtaLabel: "WhatsApp'tan Masaj Sor",
    secondaryCtaLabel: "Hemen Ara",
    whatsappMessage:
      "Merhaba, Sweet Masaj Salonu masaj hizmetleri hakkında bilgi ve rezervasyon almak istiyorum. Güncel fiyatları ve uygun saatleri paylaşabilir misiniz?",
    heroImage: "/images/hero-masseuse.webp",
    heroImageAlt:
      "Marmaris'te profesyonel masaj hizmetini temsil eden yetişkin kadın terapist",
  },
  hamam: {
    intent: "hamam",
    eyebrow: "Marmaris • Hamam Hizmetleri",
    title: "Marmaris Türk Hamamı, Kese ve Köpük",
    description:
      "Türk hamamı, kese ve köpük hizmetleri için güncel fiyatı ve uygun saatleri WhatsApp'tan öğrenin.",
    primaryCtaLabel: "WhatsApp'tan Hamam Sor",
    secondaryCtaLabel: "Hemen Ara",
    whatsappMessage:
      "Merhaba, Sweet Masaj Salonu hamam hizmetleri hakkında bilgi ve rezervasyon almak istiyorum. Güncel fiyatları ve uygun saatleri paylaşabilir misiniz?",
    heroImage: "/images/hero-hamam.webp",
    heroImageAlt: "Marmaris'te hamam hizmetini temsil eden sıcak taş ve bakım ortamı",
  },
  "kese-kopuk": {
    intent: "kese-kopuk",
    eyebrow: "Marmaris • Kese ve Köpük",
    title: "Marmaris'te Kese ve Köpük Masajı",
    description:
      "Kese ve köpük hizmeti için güncel fiyatı ve uygun saatleri WhatsApp'tan öğrenin veya bizi arayın.",
    primaryCtaLabel: "WhatsApp'tan Bilgi Al",
    secondaryCtaLabel: "Hemen Ara",
    whatsappMessage:
      "Merhaba, Sweet Masaj Salonu bünyesindeki kese ve köpük masajı hizmeti için bilgi ve rezervasyon almak istiyorum. Güncel fiyatları ve uygun saatleri paylaşabilir misiniz?",
    heroImage: "/images/hero-hamam.webp",
    heroImageAlt: "Geleneksel kese ve köpük hizmetini temsil eden profesyonel bakım ortamı",
  },
  fiyat: {
    intent: "fiyat",
    eyebrow: "Sweet Masaj Salonu • Güncel Bilgi",
    title: "Marmaris Masaj ve Hamam Fiyatları",
    description:
      "Masaj ve hamam hizmetlerinin güncel fiyatlarını ve uygun saatlerini WhatsApp'tan sorun veya bizi arayın.",
    primaryCtaLabel: "WhatsApp'tan Fiyat Sor",
    secondaryCtaLabel: "Hemen Ara",
    whatsappMessage:
      "Merhaba, Sweet Masaj Salonu güncel masaj ve hamam hizmetleri ile fiyatları hakkında bilgi almak istiyorum. Uygun saatleri de paylaşabilir misiniz?",
    heroImage: "/images/hero-masseuse.webp",
    heroImageAlt:
      "Sweet Masaj Salonu hizmetlerini temsil eden profesyonel yetişkin kadın terapist",
  },
};
