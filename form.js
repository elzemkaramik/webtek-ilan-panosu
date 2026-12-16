import { ilanEkle } from './veri.js';

/**
 * Yeni ilan ekleme formunu başlatır, doğrulama yapar ve kayıt sonrası arayüzü günceller.
 * @param {Function} guncelleCallback - İlan eklendikten sonra listeyi yenileyecek fonksiyon
 */
export function formuBaslat(guncelleCallback) {
  const form = document.getElementById('ilan-formu');
  const mesajKutusu = document.getElementById('form-mesaj');

  if (!form || !mesajKutusu) return;

  form.addEventListener('submit', (olay) => {
    olay.preventDefault();

    const pozisyon = document.getElementById('pozisyon').value.trim();
    const sirket = document.getElementById('sirket').value.trim();
    const konum = document.getElementById('konum').value.trim();
    const ilanTuru = document.getElementById('ilan-turu').value;
    const calismaSekli = document.getElementById('calisma-sekli').value;
    const aciklama = document.getElementById('aciklama').value.trim();

    // Zorunlu alan kontrolü
    if (!pozisyon || !sirket || !konum || !ilanTuru || !calismaSekli || !aciklama) {
      mesajGoster(mesajKutusu, 'Lütfen yıldızlı (*) tüm zorunlu alanları doldurun.', 'hata');
      return;
    }

    // Minimum karakter uzunluğu kontrolü
    if (pozisyon.length < 3 || aciklama.length < 10) {
      mesajGoster(
        mesajKutusu,
        'Pozisyon adı en az 3, ilan açıklaması en az 10 karakter olmalıdır.',
        'hata'
      );
      return;
    }

    // Veriyi kaydet
    ilanEkle({
      pozisyon,
      sirket,
      konum,
      ilanTuru,
      calismaSekli,
      aciklama
    });

    // Formu sıfırla ve kullanıcıya bilgi ver
    form.reset();
    mesajGoster(mesajKutusu, 'İlan başarıyla yayınlandı ve listeye eklendi!', 'basari');

    if (typeof guncelleCallback === 'function') {
      guncelleCallback();
    }
  });
}

function mesajGoster(kutu, metin, tur) {
  kutu.textContent = metin;
  kutu.className = tur === 'basari' ? 'mesaj-basari' : 'mesaj-hata';

  setTimeout(() => {
    kutu.textContent = '';
    kutu.className = '';
  }, 4000);
}