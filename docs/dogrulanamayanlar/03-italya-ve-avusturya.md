# Parça 3: İtalya ve Avusturya

Resmi İtalya ve Avusturya üniversite sayfaları (tarayıcı gereken PoliMi/PoliTo/Sapienza dahil), DSU bölge bandoları, İtalyan yasaları (Normattiva) ve Avusturya mevzuatı/göç sayfalarından doğrulanabilecek maddeler.

## Parça 3: İtalya açıkları

- [ ] **PoliMi Mathematical Engineering: 2026/27 kabul şartları**
  - Neden: okunan yönetmelik 2025/26 tarihli; 2026/27'den itibaren yeni sistemin (DM 96/2023) yönetmeliği geçerli ve o metin okunmadı. 60 ECTS matematik + 25 ECTS mühendislik şartı eski metinden.
  - Şu an: `polimi.json` → `mathematical-engineering.requirements.ects`.
  - Nereden: PoliMi program sayfası → "Programme Educational Regulations" (2026/27).
- [ ] **PoliMi: ders tanımı (syllabus) isteyip istemediği**
  - Neden: 28 Ekim mülakat/ek yük taramasında belgeler listesinde ders tanımı kontrol edilmedi.
  - Şu an: `polimi.json` → `requirements.documents` içinde ders tanımı yazmıyor.
  - Nereden: PoliMi International Admissions / Apply belgeleri listesi (tarayıcıyla).
- [ ] **PoliMi erteleme şartları ve Cenova'nın 45 gün kuralı**
  - Neden: PoliMi sayfasında yalnızca "2026/27 talepleri kapandı" yazıyor; Cenova (UniGe) arama özetinden.
  - Şu an: Soru-Cevap `kabul-erteleme`.
  - Nereden: PoliMi International Admissions; unige.it.
- [ ] **PoliTo: 2026/27 ve 2027/28 ülke ücret tablosu**
  - Neden: okunan yönetmelik 2025/26'dan itibaren kayıt olanlar için (Türkiye 1.544 €); 2026/27 için yeni tablo olup olmadığı görülmedi. Ücret sayfası (`tuition-fee-from-25-26`) bot isteğine 403 verdi.
  - Şu an: `polito.json` → 1.383 € + 140 € bölge vergisi.
  - Nereden: polito.it → Right to education and tuition fees (tarayıcıyla).
- [ ] **PoliTo TOPoliTO bursu: seçim ölçütleri ve 2027/28 son günü**
  - Neden: burs sayfası yalnızca "yılda 8.000 € brüt" diyor; çağrı metni bağlantısı sayfada bulunamadı. GRE'nin belirleyici olduğu bilgisi yalnızca üçüncü taraf sitelerde.
  - Şu an: `polito.json` → `scholarships` (`tahmin`).
  - Nereden: polito.it/en/education/international-students/financial-aid.
- [ ] **UniBo Quantitative Finance: azami öğrenim ücreti**
  - Neden: çağrı yalnızca "programa göre değişen azami tutar" diyor, QF'nin tutarı bulunamadı. (2027/28 tarihleri `06-tarih-bekleyenler.md` içinde.)
  - Şu an: `unibo.json` → `quantitative-finance.costs`.
  - Nereden: unibo.it/tuitionfees tablosu.
- [ ] **UniBo International Talents @Unibo bursu 2026/27 ve 2027/28**
  - Neden: resmi sayfa (2025/26) artık 404 veriyor; 2025/26'da 30 burs, GRE ile seçim, 30 yaş sınırı, son gün 30 Mayıs 2025 (arama özeti). Tutar özetlerde 4.500 € ile 6.500 € arasında çelişkili.
  - Şu an: `unibo.json` → `fundingSummary`.
  - Nereden: bandi.unibo.it; unibo.it → Study grants and subsidies.
- [ ] **UniBo "birinci yıl yüksek lisans başarı muafiyeti"**
  - Neden: ücret sayfası bu muafiyeti sayıyor ama koşulları okunmadı; yabancı diplomalılara açık olup olmadığı bilinmiyor.
  - Şu an: veride yok.
  - Nereden: unibo.it → Merit-based incentives.
- [ ] **Sapienza Computer Science: mülakat**
  - Neden: 2026/27 şart belgesi CS için mülakat yazmıyor; "bazı adaylara görüşme" bilgisi yalnızca arama özetinde. Program sayfası (`corsidilaurea.uniroma1.it`) zaman aşımına düştü.
  - Şu an: `sapienza.json` → `computer-science.requirements.interview`.
  - Nereden: corsidilaurea.uniroma1.it'teki CS çağrısı (Apply → Requirements).
- [ ] **Sapienza: ön seçimde program bazında istenen ek belgeler**
  - Neden: sayfa "çoğu program şunları ister" diye genel liste veriyor; program bazında ek belge listesi okunmadı.
  - Şu an: `sapienza.json` → `requirements.documents`.
  - Nereden: MoveIn platformu (sapienza.gomovein.com) veya ilgili program çağrıları.
- [ ] **Pisa: İngilizce asgari puanları ve MOI**
  - Neden: bölüm sayfası yalnızca "B2 sertifikası" diyor; puan tablosu ve MOI kuralı okunmadı.
  - Şu an: `pisa.json` → `requirements.english.note`.
  - Nereden: Pisa CLI sayfası, applymscenglish.unipi.it.
- [ ] **Bölgesel DSU tutarları (Lombardia dışı)**
  - Neden: ER.GO, DiSCo, DSU Toscana, EDISU ve ESU bando'ları okunmadı.
  - Şu an: `dsu-italy.json` yalnızca PoliMi tutarlarını veriyor.
  - Nereden: bölge kurumlarının 2026/27 bando'ları.
- [ ] **İtalya: öğrenci izniyle çalışma sınırı (haftada 20 saat, yılda 1.040 saat)**
  - Neden: INPS belgesi `curl` ile HTML döndü, Çalışma Müfettişliği (INL) notu indirilemedi; yalnızca arama özeti ve ikincil siteler.
  - Şu an: Soru-Cevap `master-asistanlik`, "Ülke ülke master öğrencisi işleri" tablosu (`özet`).
  - Nereden: INL notu 24.05.2022 n. 1074; D.P.R. 394/1999 md. 14/4 (normattiva.it).
- [ ] **İtalya: PoliMi dışındaki okulların öğrenci işi (collaborazioni) ücretleri**
  - Neden: `master-asistanlik` sorusu için yalnızca PoliMi 2026/27 ilanı okundu.
  - Şu an: cevapta yalnızca PoliMi örneği var.
  - Nereden: UniBo, PoliTo, Padova, Sapienza, Pisa, Trento "collaborazioni studentesche / 150 ore" ilanları.

## Parça 3: Avusturya açıkları

Bu alt başlıktaki (Parça 3A) 8 Avusturya maddesinin tamamı 13 Kasım 2026'da birincil resmi kaynaklardan (WU Wien, JKU, ISTA, 2026–2027 Uni-KV + TU Graz/Uni Wien canlı ilanları, Parlament AuslBG, TU Wien Leitfaden, OeAD, BMI Form `029_2025` & 2026 Unterhaltsberechnung Broşürü, Stadt Wien MA 35, `oesterreich.gv.at`) doğrulanarak ilgili veri dosyalarına ve Soru-Cevap kayıtlarına işlendi (`08-tamamlananlar.md`). (JKU kayıt sonrası dönem taşıma e-posta maddesinin kaynak notu da `07-eposta-belge-ve-erisim.md`'de güncellendi.)
