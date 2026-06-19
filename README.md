# Sweet Masaj Salonu

Marmaris, Tepe Mahallesi'ndeki **Sweet Masaj Salonu** için Google Ads odaklı,
Türkçe, mobil öncelikli tek sayfa landing temeli (Next.js App Router).

Birincil dönüşüm kanalı **WhatsApp**, ikincil kanal **telefon**'dur. Site
yalnızca iletişimi başlatır; rezervasyon formu / online ödeme yoktur.

## Stack

- Next.js 15 (App Router, Server Components) · React 19 · TypeScript
- Tailwind CSS v4 · `next/font` (Lora + Manrope) · `lucide-react`

## Geliştirme

```bash
npm install
cp .env.example .env.local   # gerekirse değerleri doldurun (varsayılan: ölçüm kapalı)
npm run dev                  # http://localhost:3000
npm run build && npm run start
npm run lint
npm run typecheck
```

## Yapı

```
app/        layout, page (intent'e göre sunucu tarafı hero), robots, sitemap, not-found, globals.css, icon
components/ layout/Header · sections/{AdsHero,TrustStrip,ServicePrototype} · ui/{CTA,MobileActionBar,DesktopWhatsAppButton} · tracking/TrackingProvider
config/     site · seo · ads-landing-variants · tracking
lib/        landing-intent · whatsapp · tracking · local-business
public/images/  hero-masseuse.webp · hero-hamam.webp  (geçici yer tutucu — bkz. kontrol listesi)
```

İşletme verisi tek kaynaktan gelir: `config/site.ts`. Telefon/WhatsApp/adres/saat
bileşenlerde elle tekrarlanmaz.

## Ads landing intent'leri

`/`, `/?intent=masaj`, `/?intent=hamam`, `/?intent=kese-kopuk`, `/?intent=fiyat`.
Geçersiz/eksik intent → `default`. Sadece allowlist'li varyantlar render edilir.

## Belgeler

- [`GOOGLE_ADS_SETUP.md`](./GOOGLE_ADS_SETUP.md) — ölçüm/dönüşüm kurulumu
- [`LOCAL_SEO_KEYWORD_MAP.md`](./LOCAL_SEO_KEYWORD_MAP.md) — anahtar kelime/niyet haritası
- [`LOCAL_SEO_LAUNCH_CHECKLIST.md`](./LOCAL_SEO_LAUNCH_CHECKLIST.md) — lansman kontrol listesi

## Yayından önce gereken gerçek varlıklar

- Lisanslı / işletmeye ait gerçek hero fotoğrafları (mevcut `.webp` dosyaları
  geçici yer tutucudur).
- Çalışma saatleri (10:00–00:00) işletme teyidi.
- Gerçek ölçüm ID'leri (GTM / GA4 / Google Ads) ve dönüşüm etiketleri.

## Kapsam

Bu depo **FAZ 1**'dir (Ads odaklı tasarım prototipi + teknik yerel SEO temeli +
ölçüm altyapısı). Tam hizmet listesi, fiyat bölümü, galeri, SSS, harita/iletişim
bölümü, footer, blog, çok dillilik, rezervasyon formu vb. **FAZ 2** kapsamındadır.
