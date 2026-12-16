const DEPOLAMA_ANAHTARI = 'webtek_ilan_panosu_verileri';

// İlk açılışta gösterilecek örnek ilanlar
const VARSAYILAN_ILANLAR = [
  {
    id: 101,
    pozisyon: 'Frontend Geliştirici Stajyeri',
    sirket: 'Anadolu Teknoloji A.Ş.',
    konum: 'İstanbul',
    ilanTuru: 'Staj',
    calismaSekli: 'Hibrit',
    aciklama: 'HTML5, modern CSS ve JavaScript (ES6+) temellerine hakim, kullanıcı arayüzü geliştirmeye hevesli uzun dönem stajyer arıyoruz.',
    tarih: '14.12.2026'
  },
  {
    id: 102,
    pozisyon: 'Junior Backend Yazılım Uzmanı',
    sirket: 'BulutSistem Bilişim',
    konum: 'Ankara',
    ilanTuru: 'Tam Zamanlı',
    calismaSekli: 'Uzaktan',
    aciklama: 'RESTful API geliştirme, veritabanı tasarımı ve versiyon kontrol sistemleri (Git) konusunda deneyimli yeni mezun takım arkadaşları arıyoruz.',
    tarih: '15.12.2026'
  },
  {
    id: 103,
    pozisyon: 'UI/UX Tasarım ve Web Stajyeri',
    sirket: 'Kreatif Dijital Stüdyo',
    konum: 'Sakarya',
    ilanTuru: 'Yarı Zamanlı',
    calismaSekli: 'Ofisten',
    aciklama: 'Figma ile arayüz prototipleri oluşturabilecek, erişilebilir ve duyarlı (responsive) web tasarımı ilkelerini bilen öğrenci arıyoruz.',
    tarih: '16.12.2026'
  }
];

/**
 * Kayıtlı ilanları localStorage üzerinden getirir; yoksa varsayılan ilanları yükler.
 */
export function ilanlariGetir() {
  const kayitliVeri = localStorage.getItem(DEPOLAMA_ANAHTARI);
  if (!kayitliVeri) {
    localStorage.setItem(DEPOLAMA_ANAHTARI, JSON.stringify(VARSAYILAN_ILANLAR));
    return [...VARSAYILAN_ILANLAR];
  }

  try {
    return JSON.parse(kayitliVeri);
  } catch {
    return [...VARSAYILAN_ILANLAR];
  }
}

/**
 * Yeni bir ilanı listenin en başına ekler ve localStorage'ı günceller.
 */
export function ilanEkle(yeniIlan) {
  const mevcutIlanlar = ilanlariGetir();
  const olusturulanIlan = {
    id: Date.now(),
    ...yeniIlan,
    tarih: new Date().toLocaleDateString('tr-TR')
  };

  const guncelListe = [olusturulanIlan, ...mevcutIlanlar];
  localStorage.setItem(DEPOLAMA_ANAHTARI, JSON.stringify(guncelListe));
  return guncelListe;
}

/**
 * Verilen ID'ye sahip ilanı listeden siler ve localStorage'ı günceller.
 */
export function ilanSil(id) {
  const mevcutIlanlar = ilanlariGetir();
  const guncelListe = mevcutIlanlar.filter((ilan) => ilan.id !== Number(id));
  localStorage.setItem(DEPOLAMA_ANAHTARI, JSON.stringify(guncelListe));
  return guncelListe;
}