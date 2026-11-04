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

- Üç antrenman günü (Salı · Perşembe · Cumartesi), 1–52 arası eklenebilir hafta, 4 aşamalı program ve toparlanma/fizyoterapi uyarlamaları.
- **Takvim tarihleri:** hafta listesinde ("1. hafta · 19–25 Ekim") ve gün sekmelerinde ("Salı · 20 Eki") gerçek tarihler görünür. Program başlangıcı Program sekmesindeki "Takvim: program başlangıcı" alanından değiştirilir ve buluta eşitlenir (varsayılan: 19 Ekim 2026).
- **Spora gitmedim:** her gün için görünür bir düğme. İşaretlenen gün gün sekmesinde, performans kartında ve Geçmiş'te görünür; girilmiş setler silinmez.
- **Isınma:** üç hazırlık adımı yalnızca kendi işaretlerine göre dolu görünür; eski toplu "ısınma" bayrağı artık adımları kendiliğinden işaretlemez.
- Mobil alt gezinme; masaüstünde seans özeti ve dinlenme sayacı.
- Ağırlık, tekrar, RIR ve set tamamlama; anında yerel kayıt.
- Her hareket için **Set ekle / Set çıkar**: 0–20 set. Azaltılan setlerdeki girişler silinmez; tekrar eklenince geri gelir.
- Programdaki set sayısına dönüş; seansa özel değişiklikler egzersiz reçetesini değiştirmez.
- Önceki performans **set bazlı** gösterilir (ör. `25 / 30 / 35 kg × 12 / 10 / 10 tekrar`).
- Geçmiş ve "Performans ve Gelişim" kartı gün gün listelenir: gün adı, tarih, antrenman, set ve hacim. Hareket/hafta filtreleri ve taslaklar korunur; takvimde geçmiş olup kaydı olmayan günler "Kayıt yok" olarak görünür.
- Toplam hacim açıkça `kg × tekrar` olarak etiketlidir; kuvvet veya klinik iyileşme ölçümü değildir.
- Süresi sayfa değişiminde kaybolmayan dinlenme sayacı.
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
- Güncel şema `setCounts`, 52 haftaya kadar `maxWeek` ve isteğe bağlı `startDate` (YYYY-MM-DD) alanlarını destekler. Eski istemcilerin bunları kırpmasını önlemek için PUT istekleri `X-Fitness-Schema: 4` ister. `startDate` yoksa varsayılan kullanılır; eski kayıtlar bozulmaz.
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

Otomatik testler (30) kurgusal veri kullanır. Kayıt biçimi geçişi, program dozları, ek setlerin korunması, giriş/düzeltme/geçmiş akışı, ısınma adımları, set bazlı son performans, takvim tarihleri, "spora gitmedim", gün gün performans kartı, depolama hatası, demo izolasyonu, kimlik doğrulama, ETag güvenliği, ağ isteği sürerken yapılan değişiklikler ve otomatik yeniden deneme kapsanır.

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
