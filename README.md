# Staj ve İş İlanı Panosu

**Hazırlayan:** Burak ÖZGEN  
**GitHub Deposu:** https://github.com/burakozgen2webtek-ilan-panosu
**Canlı Site (GitHub Pages):** https://burakozgen2.github.io/webtek-ilan-panosu/  
**Kullanılan Renk Tonu (`--ton`):** 55

\---

## Proje Hakkında ve Yapılan Adımlar

Bu proje, ISE-201 Web Teknolojileri dersi kapsamında bölüm öğrencilerine yönelik staj ve iş ilanlarını listeleyen, filtreleyen ve başvuru alınmasını sağlayan statik bir web uygulamasıdır.

* **Adım 0 (Depo ve Yayın):** Herkese açık bir GitHub deposu oluşturuldu, temel `index.html` eklendi ve GitHub Pages üzerinden canlı yayına alındı.
* **Adım 1 (Anlamsal İskelet):** Sayfa yapısı `<header>`, `<nav>`, `<main>`, `<section>` ve `<footer>` gibi anlamsal HTML5 etiketleriyle kuruldu ve dinamik içerikler için gerekli alanlar tanımlandı.
* **Adım 2 (Başvuru Formu):** İstenen doğrulama kurallarına (regex desenleri, zorunlu alanlar) uygun başvuru formu oluşturuldu. `form.js` dosyası ile sayfa yenilenmeden form gönderimi ve bilgilendirme mesajı sağlandı.
* **Adım 3 (Tema):** `stil.css` dosyası oluşturularak `:root` üzerinde tanımlanan özel renk tonu (`--ton: 55`) ve CSS değişkenleri (`--ana`) ile sayfanın görsel teması tasarlandı.
* **Adım 4 (Duyarlı İlan Izgarası):** İlan kartlarının mobil cihazlarda tek sütun, geniş ekranlarda ise çok sütunlu dizilmesi için CSS Grid ile duyarlı (responsive) yerleşim uygulandı.
* **Adım 5 (İlanları Veriden Üretmek):** `ilanlar.json` dosyasına iki yeni hayali ilan eklendi ve `app.js` içerisindeki `fetch` yapısı tamamlanarak verilerin ekrana basılması ve hata/yüklenme durumlarının yönetilmesi sağlandı.
* **Adım 6 (Süzgeç ve Arama):** İlanların alana göre filtrelenmesi ve pozisyon/firma adına göre büyük-küçük harf duyarsız aranabilmesi için etkileşimli süzgeçler eklendi.
* **Adım 7 (Başvuracaklarım):** Kullanıcıların ilgilendikleri ilanları listeye ekleyip çıkarabilmeleri ve bu listenin sayfa yenilense dahi `localStorage` üzerinde korunması sağlandı.
* **Adım 8 (Modüllere Bölmek):** Veri çekme işlemleri `veri.js` dosyasına taşınarak proje ES Modülleri (`import`/`export` ve `type="module"`) yapısına geçirildi.

\---

## Yapay Zekâ Kullanımı

Bu ödevin geliştirme sürecinde dokümantasyon düzeni, Git komutlarının doğrulanması ve karşılaşılan bazı JavaScript/CSS hatalarının mantığını kavramak amacıyla yapay zekâ araçlarından destek alınmıştır. Oluşturulan tüm kodlar ve tarayıcı geliştirici araçları (DevTools) çıktıları tarafımca test edilip anlaşılarak projeye dahil edilmiştir.

