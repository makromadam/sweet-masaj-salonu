# Yerel SEO Lansman Kontrol Listesi (FAZ 1)

> **Sorumluluk reddi:** Bu liste teknik bir temeldir; sıralama, ilk sayfa veya
> indeksleme hızı **garanti etmez**. "SEO başarılı" ifadesi veri olmadan
> kullanılmaz. Indeksleme ≠ sıralama performansı.

---

## A. NAP tutarlılığı ve doğrulama

Tüm yüzeylerde **birebir aynı** olmalı (kaynak: `config/site.ts`):

- [ ] İşletme adı: **Sweet Masaj Salonu** (resmi NAP adı; "Sweet Spa" yalnızca
      ikincil stilistik ifade olarak kullanılabilir, NAP'ta değil).
- [ ] Adres: Tepe Mahallesi Ulusal Egemenlik Caddesi No:22 D:7 Marmaris - MUĞLA
- [ ] Telefon: **+90 544 485 48 40** (`tel:+905444854840`)
- [ ] Posta kodu: 48700 · İlçe: Marmaris · İl: Muğla
- [ ] WhatsApp numarası: `905444854840` (boşluksuz, `+` yok)

---

## B. Çalışma saatleri doğrulaması ⚠️

- [ ] Brief'te saat **10:00 – 00:00** olarak verildi, ancak harici sinyaller
      (Google Business Profile vb.) farklı olabilir. **Yayından önce işletmeyle
      teyit edin** ve gerekirse `siteConfig.openingHoursDisplay` güncelleyin.
      (`openingHoursVerificationRequired: true` bilinçli olarak işaretlidir.)
- [ ] Üçüncü taraf verisi (rehber siteleri vb.) doğrulanmış işletme verisi
      olarak kullanılmadı.

---

## C. Teknik SEO

- [ ] `<title>` ve meta description sabit, sunucu tarafında (client effect ile
      değişmiyor).
- [ ] Canonical her zaman parametresiz `/`. UTM/gclid/gbraid/wbraid canonical'a
      eklenmiyor ve redirect ile **strip edilmiyor**.
- [ ] Tek H1 var.
- [ ] Open Graph locale `tr_TR`, `<html lang="tr">`.
- [ ] `app/robots.ts`: production'da `index, follow`; geliştirme/preview'da
      `noindex`. Ana sayfa ve `_next/static` engellenmiyor.
- [ ] `app/sitemap.ts`: yalnızca canonical `/`. Anchor/intent/UTM URL'leri yok.
- [ ] LocalBusiness JSON-LD (`HealthAndBeautyBusiness`) yalnızca **doğrulanmış**
      veri içeriyor: sahte rating/review/koordinat/fiyat/hizmet yok.
- [ ] Ana içerik ve NAP ilk HTML'de mevcut (gizli SEO metni yok).
- [ ] Bilinmeyen URL'ler gerçek 404 döner (her şey `/`'e yönlenmez).

### Production vs preview indeksleme
- Production ana domain: `index, follow`
- Geliştirme/preview: `noindex` (otomatik: `NODE_ENV !== production` veya Vercel
  preview). Gerekirse `NEXT_PUBLIC_INDEXING_ENABLED=false` ile zorla noindex.

---

## D. Görseller ⚠️ (yayından önce sağlanmalı)

- [ ] `public/images/hero-masseuse.webp` ve `public/images/hero-hamam.webp`
      şu an **geçici, marka renkli yer tutucu** görsellerdir (kişi içermez).
      **Yayından önce lisanslı / işletmeye ait gerçek fotoğraflarla**
      (aynı dosya yolu, `.webp`) değiştirin.
- [ ] Gerçek görsel kuralları: profesyonel, cinsel olmayan, net hizmet
      bağlamı; nudity/iç çamaşırı/şeffaf kıyafet/yetişkin mekan estetiği yok;
      reşit görünmeyen model yok. Üçüncü taraf görseli hotlink edilmez.
- [ ] Görsel teknik: `next/image`, `priority`/`fetchPriority`, `sizes`,
      gerçek genişlik/yükseklik. Mobil hero görseli ideal < 120KB,
      masaüstü < 220KB; AVIF/WebP. Hero lazy-load edilmez.
- [ ] Gerçek fotoğraf eklendiğinde `heroImageAlt` metinlerinin görseli doğru
      tarif ettiğini kontrol edin (`config/ads-landing-variants.ts`).

---

## E. Eski URL yönlendirme envanteri

`next.config.ts` içinde 308 (kalıcı) olarak tanımlandı. Tek atlama (chain yok);
`skipTrailingSlashRedirect` ile hem `/x/` hem `/x` formu doğrudan eşlenir.

| Eski URL | FAZ 1 hedefi | FAZ 2 önerilen hedef (bölümler oluşunca) |
| --- | --- | --- |
| `/hakkimizda/` | `/` | `/#hakkimizda` |
| `/iletisim/` | `/` | `/#iletisim` |
| `/antistres-masaji/` | `/#hizmetler` | `/#masaj-hizmetleri` |
| `/aromaterapi-masaji/` | `/#hizmetler` | `/#masaj-hizmetleri` |
| `/spor-masaji/` | `/#hizmetler` | `/#masaj-hizmetleri` |
| `/el-ayak-masaji/` | `/#hizmetler` | `/#masaj-hizmetleri` |
| `/bolgesel-masajlar/` | `/#hizmetler` | `/#masaj-hizmetleri` |
| `/g7-masaji/` | `/` | `/#hamam` *(yalnızca eski sayfa niyeti doğrulanınca)* |

- [ ] FAZ 2'de ilgili bölümler eklendiğinde hedefleri yukarıdaki sütuna göre
      güncelleyin. Redirect zinciri/loop oluşturmayın.

---

## F. Google Business Profile (harici — Claude değiştirmez)

- [ ] İşletme adı NAP ile aynı: Sweet Masaj Salonu
- [ ] Adres ve harita pin'i doğru
- [ ] Kategori(ler): masaj/spa/hamam ile uyumlu
- [ ] Hizmetler listelendi (sahte/abartı iddia yok)
- [ ] Gerçek, lisanslı fotoğraflar yüklendi
- [ ] Telefon ve çalışma saatleri NAP ile aynı
- [ ] `googleBusinessProfileUrl` ve Instagram, JSON-LD `sameAs` ile tutarlı

---

## G. Google Search Console

- [ ] **Domain property** kuruldu (alt alanlar dahil).
- [ ] Doğrulama: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` ile HTML-tag tokenı
      girilebilir (veya DNS doğrulaması).
- [ ] `sitemap.xml` gönderildi.
- [ ] Yayın sonrası ana URL için **URL Inspection** yapıldı.
- [ ] **Tekrar tekrar indeksleme isteği gönderilmez** (rate-limit / faydasız).

---

## H. Test araçları

- [ ] **Rich Results Test** ile LocalBusiness JSON-LD doğrulandı (hata yok).
- [ ] **Lighthouse / PageSpeed Insights** mobil ölçüldü. Hedefler (garanti
      değil): Performans 90+, LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms,
      yatay taşma yok, ilk CTA hydration beklemez.

---

## I. İzleme takvimi (hedef, garanti değil)

- [ ] **7. gün:** indeksleme durumu, temel teknik hatalar, Ads tık akışı.
- [ ] **28. gün:** sorgu/gösterim eğilimi, GBP etkileşimi.
- [ ] **56. gün:** dönüşüm (lead) eğilimi, landing performansı.
- [ ] **90. gün:** genel değerlendirme; içerik/FAZ 2 kararları.

---

## J. Ads landing URL vs organik canonical

- Organik canonical her zaman parametresiz `/`.
- Google Ads, landing olarak `/?intent=...` (+ UTM/gclid) kullanabilir; bu
  sayfayı bozmaz, canonical yine `/`'dir ve bu URL'ler sitemap'e girmez.
- AdsBot/referrer/user-agent/cihaza göre **cloaking yapılmaz** (içerik herkese
  aynı sunulur).

---

## K. Notlar

- Claude Code **harici platformları değiştirmez** (Google Business Profile,
  Search Console, Ads hesabı, sosyal medya). Bu adımlar işletme tarafından
  yapılır.
- Bu fazda yasal sayfalar (gizlilik, KVKK, çerez) **eklenmedi**; footer'da
  sahte/boş yasal link yoktur. Yasal metin yazımı bu görevin kapsamı dışındadır.
