# Google Ads & Ölçüm Kurulumu (FAZ 1)

Bu belge, WhatsApp ve telefon tıklamalarının **lead (iletişim başlangıcı)**
olarak nasıl ölçüleceğini açıklar.

> **Önemli:** WhatsApp/telefon tıklaması **tamamlanmış bir rezervasyon değildir.**
> Bir _lead_'dir (iletişim başlangıcı). Sitede "Rezervasyonu Tamamla" gibi bir
> ifade veya rezervasyon formu **yoktur**; site yalnızca iletişimi başlatır.

---

## 1. Varsayılan davranış

- Ölçüm **varsayılan olarak kapalıdır** (`NEXT_PUBLIC_TRACKING_ENABLED=false`).
- ID'ler boşken **hiçbir script yüklenmez**; WhatsApp ve telefon linkleri yine de
  normal çalışır.
- Ölçüm hatası asla linki engellemez. Tek tık → tek olay.
- Bu fazda **çerez banner'ı / consent modal'ı yoktur** ve yasal sayfa eklenmez.
- **Sahte ID kullanma:** `GTM-XXXX`, `G-XXXX`, `AW-XXXX` gibi yer tutucular
  kabul edilmez. Geçersiz formatlı ID'ler `TrackingProvider` tarafından
  yok sayılır.
- GTM ve gtag aynı anda çalıştırılmaz (`NEXT_PUBLIC_TRACKING_MODE` ile seçilir).

---

## 2. Ortam değişkenleri

`.env.example` dosyasını `.env.local`'a kopyalayın. Gerçek değerleri girin;
gizli değerleri commit etmeyin.

| Değişken | Açıklama |
| --- | --- |
| `NEXT_PUBLIC_TRACKING_ENABLED` | `true` olunca ölçüm aktifleşir (varsayılan `false`). |
| `NEXT_PUBLIC_TRACKING_MODE` | `gtm` (varsayılan) **veya** `gtag`. İkisi birden değil. |
| `NEXT_PUBLIC_GTM_ID` | GTM modu: gerçek `GTM-XXXXXXX`. |
| `NEXT_PUBLIC_GA4_ID` | gtag modu: gerçek `G-XXXXXXXXXX`. |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | gtag modu: gerçek `AW-XXXXXXXXX`. |
| `NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL` | WhatsApp dönüşüm etiketi. |
| `NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL` | Telefon dönüşüm etiketi (WhatsApp'tan **ayrı**). |
| `NEXT_PUBLIC_GOOGLE_ADS_DIRECTIONS_LABEL` | Yol tarifi dönüşüm etiketi. |
| `NEXT_PUBLIC_CONSENT_MODE_ENABLED` | FAZ 2 consent entegrasyonu için ayrılmıştır. |

---

## 3. Mod 1 — Google Tag Manager (önerilen)

1. `NEXT_PUBLIC_TRACKING_ENABLED=true`
2. `NEXT_PUBLIC_TRACKING_MODE=gtm`
3. `NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX`
4. GTM içinde `dataLayer` olaylarını trigger olarak tanımlayın
   (aşağıdaki olay isimleri) ve Google Ads / GA4 etiketlerini bağlayın.

Tüm dönüşüm eşlemesi (hangi olayın hangi Ads conversion action'a gideceği)
**GTM içinde** yapılır. Kod tarafı yalnızca olayı `dataLayer`'a iter.

---

## 4. Mod 2 — gtag (doğrudan)

1. `NEXT_PUBLIC_TRACKING_ENABLED=true`
2. `NEXT_PUBLIC_TRACKING_MODE=gtag`
3. `NEXT_PUBLIC_GA4_ID` ve/veya `NEXT_PUBLIC_GOOGLE_ADS_ID` girin.
4. Ads dönüşümü için **hem** geçerli `AW-` ID'si **hem de** ilgili label
   gereklidir. WhatsApp ve telefon **ayrı label** kullanır; çift sayım olmaz.
   Label yoksa o dönüşüm gönderilmez (yalnızca GA4 event'i gider).

---

## 5. Olay isimleri ve beklenen payload

Olaylar (`config/tracking.ts` → `ConversionEventName`):

- `whatsapp_click` — `lead_channel: "whatsapp"`
- `phone_click` — `lead_channel: "phone"`
- `directions_click` — `lead_channel: "directions"`
- `service_whatsapp_click` — `lead_channel: "whatsapp"` (hizmet kartı)
- `landing_view` — opsiyonel görüntüleme; **dönüşüm değildir.**

GTM modunda `dataLayer.push` örneği:

```js
window.dataLayer.push({
  event: "whatsapp_click",
  lead_channel: "whatsapp",
  page: "/",
  section: "hero",
  placement: "hero",          // header | hero | mobile_bar | desktop_floating | service
  landing_intent: "masaj",
  button_label: "WhatsApp'tan Masaj Sor",
  service_name: undefined,    // yalnızca hizmet kartında dolu
  utm_source: "google",       // varsa
  utm_medium: "cpc",          // varsa
  utm_campaign: "marmaris-masaj", // varsa
  gclid_present: true,        // yalnızca boolean
});
```

### Gönderilenler
`event_name`, `lead_channel`, `page`, `section`, `placement`,
`landing_intent`, `button_label`, varsa `service_name`, varsa
`utm_source/medium/campaign`, ve `gclid_present` (boolean).

### Asla gönderilmez
- Tam telefon numarası
- Tam WhatsApp mesaj metni
- Kişisel veri
- Ham `gclid` değeri (özel parametre olarak)
- Tam query string

---

## 6. Lead vs gerçek dönüşüm ayrımı

- **WhatsApp tık** = sohbet başlatma niyeti, tamamlanmış randevu **değil**.
- **Telefon tık** = arama başlatma niyeti, gerçekleşmiş görüşme **değil**.
- Gerçek randevu/satış teyidi ileride **offline conversion import** ile
  yapılabilir (Ads'te lead'i gerçek müşteriyle eşleştirme). Bu FAZ 1
  kapsamı dışındadır ve harici platformlarda yapılır.

---

## 7. Tık davranışı

- Olay gerçek tıklamada gönderilir; navigasyon süresiz engellenmez.
- WhatsApp linki yeni sekmede açılabilir (`rel="noopener noreferrer"`).
- Script yüklenmemişse link anında çalışır.
