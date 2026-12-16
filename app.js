import { ilanlariGetir, ilanSil } from './veri.js';
import { formuBaslat } from './form.js';

const aramaKutusu = document.getElementById('arama-kutusu');
const turFiltre = document.getElementById('tur-filtre');
const calismaFiltre = document.getElementById('calisma-filtre');
const ilanListesi = document.getElementById('ilan-listesi');
const ilanSayaci = document.getElementById('ilan-sayaci');

/**
 * Aktif arama ve seçim filtrelerine göre ilanları süzer ve ekrana çizer.
 */
function ekraniGuncelle() {
  const tumIlanlar = ilanlariGetir();

  const arananKelime = aramaKutusu.value.trim().toLocaleLowerCase('tr-TR');
  const seciliTur = turFiltre.value;
  const seciliCalisma = calismaFiltre.value;

  const filtrelenmisIlanlar = tumIlanlar.filter((ilan) => {
    const metinEslesmesi =
      ilan.pozisyon.toLocaleLowerCase('tr-TR').includes(arananKelime) ||
      ilan.sirket.toLocaleLowerCase('tr-TR').includes(arananKelime) ||
      ilan.konum.toLocaleLowerCase('tr-TR').includes(arananKelime);

    const turEslesmesi = seciliTur === 'tumu' || ilan.ilanTuru === seciliTur;
    const calismaEslesmesi =
      seciliCalisma === 'tumu' || ilan.calismaSekli === seciliCalisma;

    return metinEslesmesi && turEslesmesi && calismaEslesmesi;
  });

  kartlariOlustur(filtrelenmisIlanlar);
}

/**
 * Verilen ilan dizisini güvenli DOM elemanları olarak arayüze ekler.
 */
function kartlariOlustur(ilanlar) {
  ilanListesi.innerHTML = '';
  ilanSayaci.textContent = `${ilanlar.length} ilan listeleniyor`;

  if (ilanlar.length === 0) {
    const bosMesaj = document.createElement('div');
    bosMesaj.className = 'bos-durum';
    bosMesaj.textContent = 'Arama kriterlerinize uygun aktif ilan bulunamadı.';
    ilanListesi.appendChild(bosMesaj);
    return;
  }

  ilanlar.forEach((ilan) => {
    const kart = document.createElement('article');
    kart.className = 'ilan-karti';

    const ustBolum = document.createElement('div');
    ustBolum.className = 'kart-ust';

    const baslik = document.createElement('h3');
    baslik.textContent = ilan.pozisyon;

    const sirket = document.createElement('p');
    sirket.className = 'sirket-bilgi';
    sirket.textContent = ilan.sirket;

    const etiketler = document.createElement('div');
    etiketler.className = 'etiketler';

    const konumEtiketi = document.createElement('span');
    konumEtiketi.className = 'etiket etiket-konum';
    konumEtiketi.textContent = ilan.konum;

    const turEtiketi = document.createElement('span');
    turEtiketi.className = 'etiket';
    turEtiketi.textContent = ilan.ilanTuru;

    const calismaEtiketi = document.createElement('span');
    calismaEtiketi.className = 'etiket';
    calismaEtiketi.textContent = ilan.calismaSekli;

    etiketler.append(konumEtiketi, turEtiketi, calismaEtiketi);

    const aciklama = document.createElement('p');
    aciklama.className = 'kart-aciklama';
    aciklama.textContent = ilan.aciklama;

    ustBolum.append(baslik, sirket, etiketler, aciklama);

    const altBolum = document.createElement('div');
    altBolum.className = 'kart-alt';

    const tarih = document.createElement('span');
    tarih.className = 'ilan-tarih';
    tarih.textContent = `Yayın: ${ilan.tarih}`;

    const silButonu = document.createElement('button');
    silButonu.type = 'button';
    silButonu.className = 'btn-sil';
    silButonu.dataset.id = ilan.id;
    silButonu.textContent = 'İlanı Sil';

    altBolum.append(tarih, silButonu);
    kart.append(ustBolum, altBolum);
    ilanListesi.appendChild(kart);
  });
}

// Filtre olay dinleyicileri
aramaKutusu.addEventListener('input', ekraniGuncelle);
turFiltre.addEventListener('change', ekraniGuncelle);
calismaFiltre.addEventListener('change', ekraniGuncelle);

// İlan silme (Event Delegation)
ilanListesi.addEventListener('click', (olay) => {
  const hedef = olay.target;
  if (hedef.classList.contains('btn-sil')) {
    const silinecekId = hedef.dataset.id;
    ilanSil(silinecekId);
    ekraniGuncelle();
  }
});

// Uygulama başlangıcı
formuBaslat(ekraniGuncelle);
ekraniGuncelle();