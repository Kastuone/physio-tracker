# / TRAINING LOG.

Telefonla, gerçek bir antrenmanın ortasında kullanılmak için tasarlanmış kişisel antrenman günlüğü. Sakin yeşil tonları, güçlü tipografi ve düz bir set çizelgesi; odakta kilo, tekrar ve bir sonraki set var.

**Vanilla JavaScript · Vercel Functions · Private Vercel Blob**

## Hızlı başlangıç

Node.js 24 kullanın:

```sh
npm ci
npm run dev
```

`http://localhost:3000` adresini açın. Sunucu yalnızca arayüzü sunar; yerel çalıştırmada bulut açıkmış gibi davranmaz. Kayıtlar tarayıcıda tutulur.

Kişisel veri kullanmadan incelemek için `http://localhost:3000/?demo=1` adresini açın. Örnek görünüm kurgusal verileri ayrı **sessionStorage** anahtarlarında tutar ve buluta bağlanmaz. ZIP içindeki `preview.html` de sunucu gerektirmeyen, yalnızca örnek verili bir önizlemedir.

## Özellikler

- Üç salon antrenman günü (Salı · Perşembe · Cumartesi), 1–52 arası eklenebilir hafta, 4 aşamalı sahaya dönüş periyodizasyonu (3. Aşama: **Faz 3A Aktif** & **Faz 3B Kilitli**) ve toparlanma/fizyoterapi uyarlamaları.
- **Çift Takvim Sayacı (Post-Op vs. Program Haftası):** Ameliyat tarihi (`2026-07-30` → Post-Op Hafta) ile program başlangıcı (`startDate`, varsayılan `2026-10-19` → Program Haftası) birbirinden ayrı hesaplanır ve hafta seçicisinde, üst bantta ve Program sekmesinde birlikte gösterilir.
- **Salon vs. Dışarıda / Saha Ayrımı:** Salon kuvvet günleri kızaksız, makine/serbest ağırlık + koşu bandı odaklıdır. Çok yönlü koşular (Figure-of-8, Lateral Shuffle, 45°/90°/120° kesmeler) ve FIFA 15×12m topla driller ayrı **"Dışarıda / Saha Drilleri"** kartında bağımsız olarak işaretlenir.
- **Koşu Bandı Protokolü (%1 Eğim):** Seviye 1–5 (Seviye 5: `4 × 5 dk 8.5 km/s — 3.37 km`, `run_lvl_5` varsayılan tamamlandı destekli) ve Faz 3A vitesi (`run_3a_cont`: kesintisiz 15–18 dk 8.5 km/s, `run_3a_speed`: 4 × 4 dk 9.0–9.5 km/s / 90 sn yürüyüş).
- **LSI Kuvvet Simetrisi & Klinik Test Takibi:** Program & Aşamalar sekmesinde Tek Bacak Leg Curl, Leg Extension ve Leg Press için 8–10RM Epley tahmini 1RM (`kg × (1 + tekrar / 30)`) üzerinden Sağ/Sol LSI (%) hesaplayıcı, 6. Ay Ara (≥ %85 LSI — Faz 3B kilit açma) ve 8. Ay Final (≥ %90–95 LSI, H/Q > %60–65) kilometre taşları ve güncel Aktif Kısıtlamalar kutusu.
- **Ağırlıksız / Kutu Yüksekliği Desteği (`drop_land`):** Çift Bacak Yumuşak İniş egzersizinde birim `Kutu (cm)` olarak gösterilir ve `kg × tekrar` tonaj hacmine katılmaz; eski JSON kayıtlarındaki `kg` değerleri bozulmadan geriye dönük uyumlu okunur.
- **Sınav Haftası / Evde Sigorta Modu & Dönüş Rampa Notu:** Yoğun sınav dönemlerinde tek dokunuşla açılan 2 blokluk evde/mola bakım protokolü (Wall Sit, Tek Bacak Köprü, İzometrik Parmak Ucu Tutuşu, opsiyonel Step-Down / Split Squat). Bu günler takvimde ve Geçmiş'te "Atlandı" yerine ayrı **"Evde Bakım"** rozetiyle kaydedilir. Program sekmesinde sınav sonrası ilk salon haftası için %80–85 yük + akıcı koşu dönüş rampa notu yer alır.
- **Spora gitmedim:** her gün için görünür bir düğme. İşaretlenen gün gün sekmesinde, performans kartında ve Geçmiş'te görünür; girilmiş setler silinmez.
- **Isınma:** üç hazırlık adımı yalnızca kendi işaretlerine göre dolu görünür; eski toplu "ısınma" bayrağı artık adımları kendiliğinden işaretlemez.
- Mobil alt gezinme; masaüstünde sade seans özeti (dinlenme sayacı olmadan dikkat dağıtmayan akış).
- **Kompakt 3'lü Karşılama Paneli:**
  - *Haftalık Özet:* 3 katmanlı iç içe halka (Haftalık Set · Aktif Aşama/Faz 3A · Mart 2027 Sahaya Dönüş `Post-Op / 32 hf`), tıklanabilir `Sal · Per · Cmt` (+ `Evde`) gün çipleri ve 6. Ay İzokinetik / Mart 2027 geri sayım şeridi.
  - *Bugünkü Program:* Her hareket için geçmiş loglardan otomatik **"Son Kayıt"** (`Son: 50 kg × 8`), tek tıkla aşağı kaydırma ve **`Normal (%100)` | `Rampa (%85)` | `Evde Bakım`** mod anahtarı.
  - *Performans ve Gelişim:* **`Hacim` | `Bacak PR` | `LSI`** sekmeli özet grafiği + 3 satırlık son antrenmanlar listesi ve *"Tümünü gör →"* kısayolu.
- **Harekete & Hedefe Özel Akıllı Seçiciler:** Her egzersizde yalnızca kendi hedef tekrar aralığına (`hedef ± 2`), süre egzersizlerinde saniye listesine, teknik/izometrik hareketlerde pasif `Teknik`/`İzometrik` etiketine ve ağırlıkta son kayıtlı kilonun etrafındaki 6–10 gerçekçi kademeye odaklanan mobil açılır listeler + `Özel...` klavye girişi (`Rampa %85` modunda önerilen %85 hedef kilo dahil). Eski kayıtlardaki özel değerler kaybolmadan korunur.
- **Tek Bacak Hızlı Akış Notu:** Tüm tek bacak alt gövde egzersizlerinde (Tek Bacak Leg Press, Leg Extension, Unilateral Leg Curl, Bulgarian Split Squat, Tek Bacak Kalf, Eksantrik Step-Down) sağ → sol kesintisiz geçiş ve üst gövde süperset zaman optimizasyonu notu yer alır.
- Her hareket için **Set ekle / Set çıkar**: 0–20 set. Azaltılan setlerdeki girişler silinmez; tekrar eklenince geri gelir.
- Programdaki set sayısına dönüş; seansa özel değişiklikler egzersiz reçetesini değiştirmez.
- Önceki performans **set bazlı** gösterilir (ör. `25 / 30 / 35 kg × 12 / 10 / 10 tekrar`).
- Geçmiş ve "Performans ve Gelişim" kartı gün gün listelenir: gün adı, tarih, antrenman, set ve hacim. Hareket/hafta filtreleri ve taslaklar korunur; takvimde geçmiş olup kaydı olmayan günler "Kayıt yok" olarak görünür.
- Toplam hacim açıkça `kg × tekrar` olarak etiketlidir; kuvvet veya klinik iyileşme ölçümü değildir.
- JSON yedekleme, kontrollü geri yükleme, program ve kayıt yazdırma.
- Mevcut erişim kodu, imzalı HttpOnly oturum ve özel Blob deposuyla eşitleme.
- Kaydedilemeyen/çakışan/bağlantı bekleyen kayıtlar için açık durum bildirimi.
- Geçici bağlantı hatalarında otomatik, giderek seyrekleşen yeniden deneme (4 sn → en fazla 60 sn); eşitleme sürerken girilen değişiklik bitince yeniden gönderilir.
- Klavye odağı, büyük set düğmeleri, sayısal girişler ve azaltılmış hareket desteği.
- Harici font/CDN isteği yok; Manrope ve Tabler simgeleri uygulamayla sunulur.

## Mevcut Vercel projesini güncelleme

Bu bir altyapı geçişi değildir. Mevcut Vercel projesini, bağlı **private** Blob deposunu ve ortam değişkenlerini koruyun. Projenin aynı alan adında yayınlanması tarayıcıdaki yerel kayıtların erişilebilir kalması için önemlidir.

1. Yayındaki eski uygulamadan JSON yedeğini indirin. Telefon ve bilgisayardaki eşitlenmemiş kayıtları da yedekleyin.
2. Bu kaynak dosyalarını mevcut depoya alın. `.env.local`, `.vercel`, `node_modules` veya kişisel JSON yedeklerini Git'e eklemeyin.
3. Mevcut değişkenleri koruyun: `FITNESS_ACCESS_HASH`, `FITNESS_SESSION_SECRET`, `FITNESS_ORIGIN`, `BLOB_READ_WRITE_TOKEN`.
4. Vercel ayarları: Framework **Other**, output **public**, build command yok, Node **24.x**. `vercel.json` paketle birlikte gelir.
5. API ve arayüzü aynı deployment içinde yayınlayın. Telefon ve bilgisayarda eski sekmeleri yenileyin.
6. Giriş yapıp eşitleyin; eski kayıtların görünmesini ve iki cihazda örnek bir düzeltmenin aktarılmasını doğrulayın.

`FITNESS_ACCESS_HASH`, erişim kodunun SHA-256 hex özetidir. `FITNESS_SESSION_SECRET`, sunucudaki oturum imza anahtarıdır. Değerleri README'ye veya istemciye koymayın. Mevcut kurulumu güncellerken bunları yeniden üretmek gerekmez.

Depo konumu **`fitness/records-v1.json`** olarak kalır. İsmin korunması mevcut kayıtlara aynı yerde erişmek içindir; iç veri şeması sürüm 4'tür (v1–v3 kayıtları okunur).

## Veri koruma ve sürüm geçişi

- `upper-body-4weeks-v1` yerel kayıt anahtarı korunur.
- İlk yazmadan önce eski yerel içerik `upper-body-4weeks-v1-backup-before-v2` anahtarında korunur.
- Eski sürüm yedekleri güncel şemaya okunur. Setler, notlar, tarihler, alternatifler, bisiklet geçmişi ve uyarlamalar korunur.
- Güncel şema `setCounts`, 52 haftaya kadar `maxWeek`, isteğe bağlı `startDate` (YYYY-MM-DD), `criteria` (`run_lvl_5`, `run_3a_cont`, `run_3a_speed`, `iso_6m_lsi85`, `iso_8m_final` vb.), `runLevel` (`1`–`5`, `3a_cont`, `3a_speed`), bağımsız dışarıda/saha drili bayrakları (`field_3a_*`, `field_3b_*`), sınav haftası evde bakım bayrakları (`maintenance`, `maint_*`), `drop_land` için geriye dönük uyumlu `kg`/`cm` okuma ve `lsiTests` alanlarını destekler. Eski istemcilerin bunları kırpmasını önlemek için PUT istekleri `X-Fitness-Schema: 4` ister. `startDate` yoksa varsayılan kullanılır; eski kayıtlar bozulmaz.
- "Spora gitmedim" mevcut `skipped` alanını kullanır; yeni bir veri alanı gerekmez.
- Eski istemciye doğrudan geri dönmeyin. Geri dönüş gerekirse önce her iki cihazın ve bulutun güncel yedeğini alın; güncel şemayı destekleyen bir düzeltme yayınlayın.
- Set azaltma, fizyoterapi ve yorgunluk seçenekleri set girişlerini silmez. Plan dışında kalan kayıtlar geçmişte ve yedeklerde durur.
- Kayıt bulunan hareketin alternatif seçimi kilitlenir; böylece eski değerler başka bir harekete aitmiş gibi etiketlenmez. Girişleri boş olan harekette alternatif seçilebilir.
- İçe aktarma öncesinde mevcut içerik `upper-body-4weeks-v1-before-import` anahtarında tutulur.
- Okunamayan kayıtların üzerine yazılmaz. Depolama hatasında açık sayfadaki değerler dışa aktarılabilir; sayfayı kapatmayın.
- Başka sekme aynı günlüğü değiştirirse eski sekmenin yazması durdurulur; yedek alıp yenileyin.
- Ağ yokken **açık sayfa** yerel kayıt yapabilir. İlk yükleme veya tamamen çevrimdışı yeniden açma için service worker desteği yoktur.

Eşitleme mevcut alan bazlı üç yönlü birleştirmeyi ve ETag koşullu yazmayı kullanır. Aynı alan iki cihazda değişirse seçim istenir. Sunucuya yazma tamamlanmadan başarı gösterilmez. İstek sürerken girilen yeni değerler bir sonraki eşitlemeye korunur ve eşitleme bitince otomatik gönderilir. Bağlantı/sunucu hatasında yeniden deneme otomatiktir; oturum bittiğinde durum "Giriş gerekli" olur. Sunucu yalnızca `FITNESS_ORIGIN` adresinden gelen yazma isteklerini kabul eder: siteyi başka bir adresle açarsanız kayıt gitmez.

## Programın korunması

Egzersizler, aşamalar ve set/tekrar planı `public/program.js` içindedir; ayrıntılar `docs/REHAB-NOTES.md` dosyasındadır. Önceki blok kayıtları (`H1-0` … `H4-1`) arşiv olarak korunur ve "son seans" referansı olarak kullanılır.

## Doğrulama

```sh
npm run check
npm test
```

Otomatik testler (38) kurgusal veri kullanır. Kayıt biçimi geçişi, program dozları, Faz 3A/3B ayrımı ve 6. ay izokinetik kilit açma akışı, Post-Op vs. Program haftası takvim hesapları, kızaksız salon & bağımsız dışarıda/saha drilleri, `drop_land` `Kutu (cm)` geriye dönük uyumluluğu, LSI Epley 1RM hesaplayıcı, dinlenme sayacının tamamen kaldırılması, Sınav Haftası Evde Bakım modu ve Dönüş Rampa notu, tek bacak hızlı akış notları, kompakt 3'lü karşılama paneli (3'lü iç içe halka, gün çipleri, Son Kayıt + Rampa %85 + Evde Bakım anahtarı, sekmeli Hacim/Bacak PR/LSI grafiği), harekete özel akıllı seçiciler + "Özel..." girişi ve eski özel değer uyumluluğu, ek setlerin korunması, giriş/düzeltme/geçmiş akışı, ısınma adımları, set bazlı son performans, "spora gitmedim", gün gün performans kartı, depolama hatası, demo izolasyonu, kimlik doğrulama, ETag güvenliği, ağ isteği sürerken yapılan değişiklikler ve otomatik yeniden deneme kapsanır.

**Test sınırı:** Arayüz davranış testleri jsdom ile çalışır; son arayüz değişikliklerinin görünümü ayrıca masaüstü Chromium'da demo verisiyle 390 px genişlikte kontrol edildi. Gerçek iPhone/Android tarayıcısı, gerçek klavye ve canlı iki cihaz eşitlemesi otomatik doğrulanmadı; bunlar elle kontrol edilmelidir.

`docs/VERIFICATION.md` kalan tarayıcı kontrollerini listeler. GitHub için ekran görüntülerini yalnızca `?demo=1` üzerinden alın; gerçek kayıtlarınızı paylaşmayın. Gerçek görüntüler elde edilmeden README'ye tasarım maketi eklenmedi.

## Dosya yapısı

```text
public/          Arayüz, program, eşitleme, fontlar ve simgeler
api/             Mevcut Vercel oturum ve kayıt uçları
lib/             İmzalı oturum, origin kontrolü ve koşullu Blob yazımı
scripts/dev.mjs  Yerel statik önizleme sunucusu
scripts/preview.mjs  Taşınabilir örnek HTML üretimi
tests/           Veri koruma, uygulama akışı ve eşitleme testleri
docs/            Tasarım profili, doğrulama raporu, üçüncü taraf lisansları
```

Font: Manrope (SIL Open Font License). Simgeler: Tabler (MIT). Lisans metinleri `docs/` dizinindedir.
