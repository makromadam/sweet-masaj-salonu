# Sweet Masaj Salonu — Yerel SEO Anahtar Kelime Haritası (FAZ 1)

Bu belge, içeriğin hangi arama niyetlerine hizmet ettiğini ve anahtar
kelimelerin **doğal** biçimde nerede kullanılacağını tanımlar.

> **Sorumluluk reddi:** Bu harita bir sıralama (ranking), ilk sayfa, indeksleme
> hızı, tıklama maliyeti (CPC) veya arama hacmi **garantisi vermez**. Yalnızca
> içerik–niyet eşlemesini ve metin kurallarını belgeler. "İndeksleme" ile
> "sıralama performansı" farklı şeylerdir; karıştırmayın.

---

## 1. Anahtar kelime grupları

| Grup | Örnek terimler | Birincil niyet |
| --- | --- | --- |
| Marka / çekirdek | `sweet masaj salonu marmaris`, `sweet masaj` | Marka / navigasyon |
| Masaj | `marmaris masaj`, `marmaris masaj salonu` | Hizmet bilgisi |
| Hamam | `marmaris hamam`, `marmaris türk hamamı`, `marmaris hamam ve masaj` | Hizmet bilgisi |
| Spa | `marmaris spa`, `marmaris spa merkezi` | Hizmet bilgisi |
| Kese & köpük | `kese köpük`, `marmaris kese köpük masajı` | Hizmet bilgisi |
| Fiyat / rezervasyon | `marmaris masaj fiyatları`, `marmaris hamam fiyatları`, `marmaris masaj rezervasyon`, `marmaris hamam rezervasyon` | İşlem (lead) |
| Yerel / mahalle | `tepe mahallesi masaj salonu` | Yerel yakınlık |

---

## 2. Sayfa–bölüm niyet eşlemesi (mevcut FAZ 1)

| Bölüm / öğe | Anchor | Karşıladığı niyet |
| --- | --- | --- |
| `<title>` + meta description | — | Masaj + hamam + sauna + Marmaris/Tepe Mahallesi genel niyet |
| H1 (hero) | `#ana-icerik` | Birincil arama niyeti (varsayılan: "Marmaris'te Masaj, Türk Hamamı ve Sauna") |
| Hero açıklaması + CTA | `#ana-icerik` | Fiyat & müsaitlik → WhatsApp/telefon (lead) |
| Güven şeridi (TrustStrip) | — | Saat / konum / otopark / toplu taşıma (yerel sinyal) |
| Hizmet prototip kartı | `#hizmetler` | Kese & köpük hizmet bilgisi (tasarım örneği) |
| LocalBusiness JSON-LD | — | İşletme adı, adres, telefon, alan (Marmaris) |

> Gelecekteki anchor'lar hazırlandı ama FAZ 1'de tüm bölümler oluşturulmadı:
> `#hakkimizda`, `#hizmetler`, `#fiyatlar`, `#deneyim`, `#galeri`, `#sss`,
> `#iletisim`. Sitemap'e **anchor eklenmez**.

---

## 3. Title / H1 / hero / intent mantığı

Google Ads için **sunucu tarafında** seçilen, allowlist'li 5 niyet vardır
(`config/ads-landing-variants.ts`). Geçersiz/eksik `intent` → `default`.
Reklam metni fiyat içerse bile sayfada **fiyat uydurulmaz**.

| `?intent=` | Eyebrow | H1 (title alanı) | Hero odağı |
| --- | --- | --- | --- |
| `default` | Sweet Masaj Salonu • Tepe Mahallesi | Marmaris'te Masaj, Türk Hamamı ve Sauna | Genel |
| `masaj` | Marmaris • Masaj Hizmetleri | Marmaris'te Masaj İçin Fiyat ve Müsaitlik | Masaj |
| `hamam` | Marmaris • Hamam Hizmetleri | Marmaris Türk Hamamı, Kese ve Köpük | Hamam |
| `kese-kopuk` | Marmaris • Kese ve Köpük | Marmaris'te Kese ve Köpük Masajı | Kese/köpük |
| `fiyat` | Sweet Masaj Salonu • Güncel Bilgi | Marmaris Masaj ve Hamam Fiyatları | Fiyat sorma |

- **`<title>`/meta** sabittir (organik), niyetle değişmez. Canonical her zaman
  parametresiz `/`'dir. Reklam landing URL'leri (`?intent=...`, UTM, gclid)
  canonical'ı bozmaz ve sitemap'e girmez.
- Her niyetin **kendi WhatsApp mesajı** vardır (Türkçe, encode edilir).

---

## 4. Anahtar kelime kullanım kuralları (stuffing yasağı)

- **Meta keywords kullanma.** (Google kullanmaz, spam sinyali olabilir.)
- Başlıkları anahtar kelimeyle **doldurma**; bir H1 yeter, niyetle hizalı olsun.
- "Marmaris" kelimesini her cümleye ekleme. Önce kullanıcının pratik sorusunu
  yanıtla, sonra CTA ver.
- Yanlış örnek: _"Marmaris masaj, Marmaris hamam, Marmaris spa ve Marmaris kese
  köpük için en iyi Marmaris masaj salonu hizmetini hemen alın!"_
- Doğru örnek: _"Tepe Mahallesi'ndeki salonumuzda masaj, Türk hamamı, kese
  köpük ve sauna hizmetleri sunuyoruz. Güncel fiyatı ve size uygun saati
  öğrenmek için WhatsApp'tan yazabilirsiniz."_
- `alt` metni görseli **tarif eder**, anahtar kelime listesi değildir.

---

## 5. Hedeflenmeyen / kaçınılan terimler (yalnızca iç rehber)

Aşağıdaki terimler **reklam, SEO hedefi, görsel ve metinde kullanılmaz** ve
sitede **"sunmuyoruz" listesi olarak da gösterilmez** — sadece bunlardan uzak
durulur:

- "mutlu son", escort, "evde özel masöz", "eve gelen masöz" ve yetişkin
  hizmet imaları içeren her ifade.
- Üstünlük/abartı: "Marmaris'in en iyi masaj salonu", "en ucuz hamam",
  "ödüllü", "en hijyenik", "yüzlerce mutlu müşteri", "garantili memnuniyet".
- Sağlık iddiası: "ağrıyı tedavi eder", "kesin çözüm", "dolaşımı hızlandırır",
  "toksin atar", "bölgesel zayıflama garantisi", "selüliti yok eder".
  → Güvenli dil: _"rahatlama amacıyla uygulanır"_, _"sağlık sorununuz varsa
  uygulama öncesinde ilgili sağlık uzmanına danışın"_.

---

## 6. Notlar

- NAP (ad, adres, telefon) tüm yüzeylerde **birebir** aynı olmalı (bkz.
  `config/site.ts` ve lansman kontrol listesi).
- Bu belge FAZ 1 kapsamındadır; FAZ 2'de gerçek bölümler eklendikçe
  niyet–bölüm eşlemesi genişletilecektir.
