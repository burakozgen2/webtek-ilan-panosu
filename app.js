const durumEl = document.getElementById("durum");
const ilanlarEl = document.getElementById("ilanlar");
const alanSecimi = document.getElementById("alan");
const aramaKutusu = document.getElementById("arama");

let tumIlanlar = [];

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

  li.append(baslik, firma, aciklama, sonBasvuru);
  return li;
}

function filtreleVeCiz() {
  const secilenAlan = alanSecimi.value;
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

  const suzulmus = tumIlanlar.filter((ilan) => {
    const alanUygun = secilenAlan === "" || ilan.alan === secilenAlan;
    const aramaUygun =
      aranan === "" ||
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan);
    return alanUygun && aramaUygun;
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
    const yanit = await fetch("ilanlar.json");
    if (!yanit.ok) {
      throw new Error(`İlanlar yüklenemedi (HTTP ${yanit.status}).`);
    }
    tumIlanlar = await yanit.json();
    filtreleVeCiz();
  } catch (hata) {
    durumEl.dataset.durum = "hata";
    durumEl.textContent = hata.message || "İlanlar yüklenirken bir hata oluştu.";
  }
}

alanSecimi.addEventListener("change", filtreleVeCiz);
aramaKutusu.addEventListener("input", filtreleVeCiz);

ilanlariYukle();
