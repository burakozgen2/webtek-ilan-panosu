const FAVORI_ANAHTARI = "basvuracaklarim";

export async function ilanlariGetir() {
  const yanit = await fetch("ilanlar.json");
  if (!yanit.ok) {
    throw new Error(`İlanlar yüklenemedi (HTTP ${yanit.status}).`);
  }
  return yanit.json();
}

export function favorileriGetir() {
  try {
    const kayit = localStorage.getItem(FAVORI_ANAHTARI);
    const liste = kayit ? JSON.parse(kayit) : [];
    return Array.isArray(liste) ? liste : [];
  } catch {
    return [];
  }
}

export function favoriDegistir(ilanId) {
  const favoriler = favorileriGetir();
  const indeks = favoriler.indexOf(ilanId);

  if (indeks === -1) {
    favoriler.push(ilanId);
  } else {
    favoriler.splice(indeks, 1);
  }

  localStorage.setItem(FAVORI_ANAHTARI, JSON.stringify(favoriler));
  return favoriler;
}

export function ilanlariSuz(ilanlar, { alan, arama, sadeceFavoriler, favoriler }) {
  const aranan = arama.trim().toLocaleLowerCase("tr");

  return ilanlar.filter((ilan) => {
    const alanUygun = alan === "" || ilan.alan === alan;
    const aramaUygun =
      aranan === "" ||
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan);
    const favoriUygun = !sadeceFavoriler || favoriler.includes(ilan.id);

    return alanUygun && aramaUygun && favoriUygun;
  });
}
