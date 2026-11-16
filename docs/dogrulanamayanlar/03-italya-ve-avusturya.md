# Parça 3: İtalya ve Avusturya

Resmi İtalya ve Avusturya üniversite sayfaları (tarayıcı gereken PoliMi/PoliTo/Sapienza dahil), DSU bölge bandoları, İtalyan yasaları (Normattiva) ve Avusturya mevzuatı/göç sayfalarından doğrulanabilecek maddeler.

> **Durum (13 Kasım 2026):** Bu parçadaki tüm açık maddeler (`0 açık`: Parça 3A Avusturya 8/8 + Parça 3B İtalya 14/14) birincil resmi kaynaklardan doğrulanarak veri dosyalarına, Soru-Cevap içeriklerine ve `08-tamamlananlar.md` kaydına işlendi. Kamuya açık olmayan PoliMi kabul erteleme koşulları ile Cloudflare engelli Trento 150 ore `Allegati 1–4` belgeleri `07-eposta-belge-ve-erisim.md` dosyasına; henüz açılmayan PoliTo 2027/28 ülke ücret tablosu ise `06-tarih-bekleyenler.md` dosyasına taşındı (Pisa `2027/28` tarihi `06-tarih-bekleyenler.md` listesinden kapatıldı).

## Parça 3: İtalya açıkları

Bu alt başlıktaki (Parça 3B) 14 İtalya maddesinin tamamı 13 Kasım 2026'da birincil resmi kaynaklardan (PoliMi DM 1648-1649/23 & International Admissions belge listesi; UniGe 2026/27 scadenze; PoliTo `DR 701/2026` Ek 2 & TOPoliTO arşiv durumu; UniBo 2026/27 azami ücret tablosu, `Bilancio Unico 2026–2028 Nota Illustrativa` s. 67 & Merit-based incentives; Sapienza `33508/33514/33515/33516/33519` çağrıları & MoveIn; Pisa `2027/28` çağrısı, `degrees-offered-in-english` & CLI `Equipollenze` 05.08.2025; 5 bölge DSU bandoları `ER.GO`/`DiSCo`/`DSU Toscana`/`EDISU Piemonte`/`UniPd-ESU`; Normattiva `D.P.R. 394/1999 md. 14/4` & INL `Nota n. 1074`; ve PoliTo/UniBo/Sapienza-DIAG/Padova/Pisa/Trento-OperaUni `150/200 ore` ilanları) doğrulanarak veri dosyalarına ve Soru-Cevap içeriklerine işlendi (`08-tamamlananlar.md`).

- [ ] **Padova Computer Science / Computer Engineering: programa özel başvuru belgeleri**
  - Ne: apply.unipd.it'te 1. tur (son gün 15 Kasım 2026 23.59 CET) için CV, niyet mektubu, transkript ve pasaport dışında programın ayrıca istediği belge (ör. referans, ders içerikleri, diploma eki) var mı.
  - Neden: 14 Kasım 2026'da apply.unipd.it ve informatica.math.unipd.it hem `curl`'de hem uygulama içi tarayıcıda zaman aşımına düştü; sayfa okunamadı.
  - Uygulamada: `data/universities/it/padova.json` → `requirements.documents` son maddesi "Programın istediği diğer belgeler" (4 Kasım 2026 kontrolü).
  - Nereden: https://apply.unipd.it/courses/course/63-computer-science ve https://apply.unipd.it/courses/course/90-computer-engineering → başvuru formundaki belge adımı.
- [ ] **İtalya'ya varış masrafları: iDATA hizmet bedeli, apostil/tercüme, CIMEA ve sigorta fiyatları** (Soru-Cevap 17 Kasım 2026)
  - Ne: iDATA'nın öğrenci D vizesi hizmet bedeli (danışman sitelerinde ~2.000 TL); Türkiye'de diploma, transkript ve ISEE parificato aile belgelerinin apostil + yeminli İtalyanca tercüme maliyeti; CIMEA karşılaştırma/doğrulama belgesi ücreti; vize için ≥ 30.000 € teminatlı seyahat sağlık sigortası ve İtalya'da kabul edilen özel öğrenci sigortası fiyatları.
  - Neden: iDATA tarifesi açılmadı (yalnızca üçüncü taraf siteler); CIMEA sayfasında fiyat yok, arama sonuç vermedi; tercüme ve sigorta fiyatları araştırılmadı.
  - Şu an: `src/content/qa/2026-11-17.tsx` → `italya-nakit-akisi` "Gizli maliyet kalemleri" tablosunda bu satırlar `doğrulanamadı`; bütçe senaryoları bunları dışarıda bırakıyor.
  - Nereden: idata.com.tr İtalya ücret sayfası; cimea.it / Diplome portalı tarifesi; İstanbul'daki yeminli tercüme büroları; sigorta şirketleri.
- [ ] **İtalya'da kira piyasası: oda ortalamaları, emlakçı ücreti, depozito üst sınırı** (Soru-Cevap 17 Kasım 2026)
  - Ne: Immobiliare.it Insights oda ortalamaları (Milano 704 €, Bologna 585 €, Pisa 364 €, İtalya 575 €; Roma, Torino, Padova yok); emlakçı ücretinin genelde 1 aylık kira + %22 KDV olması; depozitonun Legge 392/1978 md. 11'e göre en fazla 3 aylık kira olması.
  - Neden: rakamlar Sky TG24 / AGI haber özetlerinden, rapor açılmadı; emlakçı ücreti rehber ve kiralama sitelerinden; yasa maddesi Brocardi/Confedilizia özetinden, Normattiva metni açılmadı.
  - Şu an: `src/content/qa/2026-11-17.tsx` → `italya-nakit-akisi` (`özet` etiketli satırlar ve senaryo hesapları).
  - Nereden: insights.immobiliare.it şehir raporları; normattiva.it (L. 392/1978 md. 11).
- [ ] **PoliMi DSU: burs adayının ödediği harcın iade zamanı; PoliTo ve Sapienza'da burs adayının harç taksitleri** (Soru-Cevap 17 Kasım 2026)
  - Ne: PoliMi 2026/27 ilanı ilk yıl burs adayının harcın iki taksitini ödeyip burs kesinleşince geri alacağını yazıyor ama iadenin ne zaman yapıldığını yazmıyor. PoliTo (EDISU) ve Sapienza (DiSCo) burs adaylarının harç taksitlerini sonuç gelene kadar ödemek zorunda olup olmadığı okunmadı.
  - Neden: ilgili okul ücret yönetmelikleri bu cevapta açılmadı.
  - Şu an: `src/content/qa/2026-11-17.tsx` → Milano senaryosunda harç "iade edilir" diye geçiyor, zamanı belirtilmedi.
  - Nereden: PoliMi "Tuition fees" ve DSU SSS sayfaları; PoliTo ücret yönetmeliği (DR 701/2026); Sapienza ücret yönetmeliği.

## Parça 3: Avusturya açıkları

Bu alt başlıktaki (Parça 3A) 8 Avusturya maddesinin tamamı 13 Kasım 2026'da birincil resmi kaynaklardan (WU Wien, JKU, ISTA, 2026–2027 Uni-KV + TU Graz/Uni Wien canlı ilanları, Parlament AuslBG, TU Wien Leitfaden, OeAD, BMI Form `029_2025` & 2026 Unterhaltsberechnung Broşürü, Stadt Wien MA 35, `oesterreich.gv.at`) doğrulanarak ilgili veri dosyalarına ve Soru-Cevap kayıtlarına işlendi (`08-tamamlananlar.md`). (JKU kayıt sonrası dönem taşıma e-posta maddesinin kaynak notu da `07-eposta-belge-ve-erisim.md`'de güncellendi.)
