# Staj ve İş İlanı Panosu

**Hazırlayan:** Elzem KARAMIK  
**Canlı Site (GitHub Pages):** https://elzemkaramik.github.io/webtek-ilan-panosu/

## Adımlar
- **Adım 0:** `webtek-ilan-panosu` deposu oluşturuldu ve GitHub Pages yayına alındı.
- **Adım 1:** `index.html` dosyasında `header`, `nav`, `main`, `section` ve `footer` ile anlamsal sayfa iskeleti kuruldu.
- **Adım 2:** `#basvuru` başvuru formu, HTML5 doğrulama öznitelikleri (`required`, `pattern`, `url`) ve `form.js` ile gönderim yönetimi eklendi.
- **Adım 3:** `stil.css` içinde `--ton: 13` ve `--ana` CSS özel değişkenleriyle öğrenci numarasına özel renk teması tanımlandı.
- **Adım 4:** CSS Grid (`repeat(auto-fit, minmax(...))`) ile 375px genişlikte tek, geniş ekranda çoklu sütunlu duyarlı ilan ızgarası oluşturuldu.
- **Adım 5:** `ilanlar.json` dosyasına 2 yeni ilan (id: 9 ve 10) eklendi; `fetch` ile veri çekme ve 4 durum yönetimi (`yukleniyor`, `bos`, `hata`, `veri`) tamamlandı.
- **Adım 6:** `#alan` seçim kutusu ve `#arama` kutusu ile birlikte çalışan filtreleme ve arama eklendi.
- **Adım 7:** Kartlara `.basvur` düğmesi, `#liste-sayisi` sayacı ve `localStorage` (`basvuracaklarim`) ile kalıcı liste özelliği eklendi.
- **Adım 8:** Veri getirme fonksiyonu `veri.js` ES modülüne taşındı ve `app.js` içinde `import` edilerek `type="module"` ile bağlandı.

## Yapay Zekâ Kullanımı
Bu projede yapay zekâ aracı; ödev yönergesindeki eksik ve farklı kısımların tespit edilmesi, `ilanlar.json` / `fetch` / ES modülü yapısının güncellenmesi ve dokümantasyonun düzenlenmesi amacıyla kullanılmıştır. Genel olarak ödev süreci boyunca yapılandırmada, kodlama hatalarında, hakimiyetimin yetersiz olduğu yerlerde vs için destek alınmıştır.