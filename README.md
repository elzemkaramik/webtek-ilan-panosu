# Staj ve İş İlanı Panosu

Öğrenciler ve yeni mezunlar için güncel staj ve iş fırsatlarının listelenebildiği, filtrelenebildiği ve yeni ilanların eklenip yönetilebildiği modern, duyarlı (responsive) bir web uygulamasıdır.

🔗 **Canlı Demo:** [https://elzemkaramik.github.io/webtek-ilan-panosu/](https://elzemkaramik.github.io/webtek-ilan-panosu/)

## Özellikler
- **Anlık Arama ve Çoklu Filtreleme:** Pozisyon adı, şirket veya konuma göre arama yapabilme; ilan türü (*Staj, Tam Zamanlı, Yarı Zamanlı*) ve çalışma şekline (*Uzaktan, Hibrit, Ofisten*) göre dinamik filtreleme.
- **Yeni İlan Ekleme ve Doğrulama:** Zorunlu alan ve minimum karakter kontrolü yapan form aracılığıyla yeni ilan yayınlama.
- **Kalıcı Veri Yönetimi (`localStorage`):** Eklenen ve silinen ilanların tarayıcı hafızasında saklanması.
- **Erişilebilir ve Duyarlı Tasarım:** Semantik HTML5 etiketleri, ARIA canlı bölgeleri (`aria-live`) ve CSS Grid/Flexbox ile mobil, tablet ve masaüstü uyumluluğu.

## Kullanılan Teknolojiler ve Mimari
- **HTML5:** Semantik sayfa yapısı (`header`, `main`, `section`, `article`, `footer`).
- **CSS3:** CSS değişkenleri (`:root`), duyarlı ızgara düzeni (`Grid`) ve esnek kutu modeli (`Flexbox`).
- **JavaScript (ES6+ Modules):**
  - `veri.js`: Varsayılan ilan verileri ve `localStorage` okuma/ekleme/silme işlemleri.
  - `form.js`: Form doğrulama kuralları ve kullanıcı bildirim yönetimi.
  - `app.js`: DOM manipülasyonu, filtreleme mantığı ve olay delegasyonu (*event delegation*).