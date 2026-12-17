import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";
const DEPOLAMA_ANAHTARI = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = {
  "on-yuz": "Ön yüz",
  "arka-uc": "Arka uç",
  veri: "Veri",
  sistem: "Sistem"
};

let ilanlar = [];
let basvuracaklarim = listeyiOku();

function listeyiOku() {
  try {
    const ham = localStorage.getItem(DEPOLAMA_ANAHTARI);
    const dizi = JSON.parse(ham);
    return Array.isArray(dizi) ? dizi.map(Number) : [];
  } catch {
    return [];
  }
}

function listeyiKaydet() {
  localStorage.setItem(DEPOLAMA_ANAHTARI, JSON.stringify(basvuracaklarim));
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const ust = document.createElement("div");

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent =
    `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  ust.append(baslik, firma, bilgi, aciklama);

  const listedeMi = basvuracaklarim.includes(Number(ilan.id));
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.dataset.id = ilan.id;
  dugme.setAttribute("aria-pressed", String(listedeMi));
  dugme.textContent = listedeMi ? "Listemden çıkar" : "Listeme ekle";

  li.append(ust, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

function suzVeCiz() {
  const seciliAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr-TR");

  const filtrelenmis = ilanlar.filter((ilan) => {
    const alanUygun = !seciliAlan || ilan.alan === seciliAlan;
    const metinUygun =
      !aranan ||
      ilan.pozisyon.toLocaleLowerCase("tr-TR").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr-TR").includes(aranan);
    return alanUygun && metinUygun;
  });

  ciz(filtrelenmis);
}

$("#alan").addEventListener("change", suzVeCiz);
$("#arama").addEventListener("input", suzVeCiz);

$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest("button.basvur");
  if (!dugme) return;

  const id = Number(dugme.dataset.id);
  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((item) => item !== id);
  } else {
    basvuracaklarim.push(id);
  }

  listeyiKaydet();
  sayaciGuncelle();
  suzVeCiz();
});

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    ilanlar = await ilanlariGetir(ADRES);
    suzVeCiz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();