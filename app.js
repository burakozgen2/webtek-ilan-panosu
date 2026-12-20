import {
  ilanlariGetir,
  ilanlariSuz,
  favorileriGetir,
  favoriDegistir,
} from "./veri.js";

const durumEl = document.getElementById("durum");
const ilanlarEl = document.getElementById("ilanlar");
const alanSecimi = document.getElementById("alan");
const aramaKutusu = document.getElementById("arama");
const sadeceFavorilerKutusu = document.getElementById("sadece-favoriler");
const listeSayisiEl = document.getElementById("liste-sayisi");

let tumIlanlar = [];
let favoriler = favorileriGetir();

function listeSayisiniGuncelle() {
  if (listeSayisiEl) {
    listeSayisiEl.textContent = `Başvuracaklarım: ${favoriler.length}`;
  }
}

function favoriDugmesiniGuncelle(dugme, favorideMi) {
  dugme.setAttribute("aria-pressed", String(favorideMi));
  dugme.textContent = favorideMi ? "Listemden çıkar" : "Listeme ekle";
}

function ilanKartiOlustur(ilan) {
  const li = document.createElement("li");

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} • ${ilan.sehir} (${ilan.tur === "staj" ? "Staj" : "İş"})`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const sonBasvuru = document.createElement("p");
  sonBasvuru.textContent = `Son başvuru: ${ilan.sonBasvuru}`;

  const favoriDugme = document.createElement("button");
  favoriDugme.type = "button";
  favoriDugme.className = "basvur";
  favoriDugmesiniGuncelle(favoriDugme, favoriler.includes(ilan.id));

  favoriDugme.addEventListener("click", () => {
    favoriler = favoriDegistir(ilan.id);
    favoriDugmesiniGuncelle(favoriDugme, favoriler.includes(ilan.id));
    listeSayisiniGuncelle();
    if (sadeceFavorilerKutusu.checked) {
      filtreleVeCiz();
    }
  });

  li.append(baslik, firma, aciklama, sonBasvuru, favoriDugme);
  return li;
}

function filtreleVeCiz() {
  const suzulmus = ilanlariSuz(tumIlanlar, {
    alan: alanSecimi.value,
    arama: aramaKutusu.value,
    sadeceFavoriler: sadeceFavorilerKutusu.checked,
    favoriler,
  });

  ilanlarEl.innerHTML = "";

  if (suzulmus.length === 0) {
    durumEl.dataset.durum = "bos";
    durumEl.textContent = "Uygun ilan bulunamadı.";
    return;
  }

  durumEl.dataset.durum = "veri";
  durumEl.textContent = `${suzulmus.length} ilan listeleniyor.`;

  const fragment = document.createDocumentFragment();
  for (const ilan of suzulmus) {
    fragment.appendChild(ilanKartiOlustur(ilan));
  }
  ilanlarEl.appendChild(fragment);
}

async function ilanlariYukle() {
  durumEl.dataset.durum = "yukleniyor";
  durumEl.textContent = "İlanlar yükleniyor...";

  try {
    tumIlanlar = await ilanlariGetir();
    filtreleVeCiz();
  } catch (hata) {
    durumEl.dataset.durum = "hata";
    durumEl.textContent = hata.message || "İlanlar yüklenirken bir hata oluştu.";
  }
}

alanSecimi.addEventListener("change", filtreleVeCiz);
aramaKutusu.addEventListener("input", filtreleVeCiz);
sadeceFavorilerKutusu.addEventListener("change", filtreleVeCiz);

listeSayisiniGuncelle();
ilanlariYukle();
