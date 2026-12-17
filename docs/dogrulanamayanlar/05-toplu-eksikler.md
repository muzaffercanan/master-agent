# Parça 5: Toplu veri ve çoklu okul taramaları

Tek satırda onlarca okul veya programı kapsayan, veri tamlığı (`npm run audit-data`) veya tüm atlası tarayan Soru-Cevap özetlerinden kalan işler.

## Parça 5: `audit-data` kaynaklı büyük veri boşlukları

- [ ] **Şehir düzeyinde aylık yaşam giderleri (`livingPerMonth`) ve eksik başvuru ücretleri (`applicationFee`)**
  - Neden: `costs.livingPerMonth` alanı üniversitelerde boş (`npm run audit-data` çıktısında 49 okul; ülke düzeyinde vize finansman tutarları ve Erasmus Mundus detaylarında şehir aralıkları var). Resmi üniversite yaşam maliyeti sayfaları her okul için ayrı ayrı doğrulanmadı.
  - Şu an: `npm run audit-data` (`no-living-cost`) ile izleniyor; `CostBox` yalnızca kayıtlı `applicationFee` ve `livingPerMonth` varsa gösteriyor.
  - Nereden: her üniversitenin uluslararası öğrenci yaşam maliyeti (Cost of living) sayfası.
- [ ] **Yurt dışı programlarında alan bazlı AKTS (`ects.areas`) dağılımı**
  - Neden: resmi yönetmelikte (Prüfungsordnung / Zugangsordnung) sayısal alt-alan AKTS kırılımı vermeyen veya henüz yönetmeliği tek tek taranmamış yurt dışı programlarında `ects.areas` boş; genel beklenti `ects.note` veya `requirements.note` içinde metin olarak yazılı.
  - Şu an: `npm run audit-data` (`no-ects-areas`) ile listeleniyor.
  - Nereden: ilgili bölümlerin kabul/sınav yönetmelikleri (Zulassungsordnung / FPSO).
- [ ] **Türk okullarında birleşik `"Tezli YL · Doktora"` (`["master-thesis", "phd"]`) kayıtları (32 program)**
  - Neden: enstitü sayfaları yüksek lisans ve doktora programlarını aynı başlık altında listelediği için 32 program tek kayıtta birleşik tutuluyor; doktora için ayrı ALES/GNO/dil taban puanı olan bölümlerde eşikler yüksek lisans tabanına göre girilmiş durumda.
  - Şu an: `npm run audit-data` (`combined-tr-levels`) ile izleniyor.
  - Nereden: ilgili enstitülerin (ODTÜ, İTÜ, Hacettepe, Boğaziçi, Koç, Bilkent, Sabancı, Özyeğin, TOBB ETÜ) doktora başvuru koşul tabloları.
- [ ] **Rankingler tablosunda atlasta olmayan 40 Alman okulunun yüksek lisans `uniAssist` yolu**
  - Neden: bu okullar için yalnızca uni-assist'in üye listesine ve okul detay sayfalarına bakıldı (2 Kasım 2026). Üyelik okulun bütünü içindir; yüksek lisanslar muaf olabilir (LMU ve Saarland örneği).
  - Şu an: `data/rankings/de.json` → `entries[].uniAssist`; tabloda üyeler "+?" olarak görünüyor. Üye olmayanlar "−" ve bu kesin (üye olmayan okul uni-assist kullanamaz).
  - Nereden: her okulun ilgili yüksek lisans programının başvuru sayfası.

## Parça 5: Tüm atlası kapsayan Soru-Cevap çapraz kontrolleri

- [ ] **Özyeğin, Galatasaray, diğer Alman okulları, İtalya ve Avusturya programlarının referans şartı**
  - Neden: okul kayıtlarında referans bilgisi yok; sayfalar açılmadı. (10 Kasım 2026: Özyeğin bahar 2026-27 ilan sayfası okundu; referanstan söz etmiyor ama başvuru sistemi açılmadığı için açık kaldı. RPTU, Konstanz, PoliTo, Sapienza ve WU'nun kayıtlardaki referans şartları Soru-Cevap tablosuna eklendi. 13 Kasım 2026: Boğaziçi resmi sayfadan doğrulanarak kapatıldı.)
  - Şu an: Soru-Cevap `referans-mektubu` tablosunda "kayıtta referans şartı yok; bakılmadı".
  - Nereden: her programın resmi başvuru sayfası.
- [ ] **TOEFL/IELTS bölüm alt sınırı olmadığı yalnızca kayıtların sessizliğinden çıkarılan okullar**
  - Neden: Mannheim, Passau, Freiburg, TU Darmstadt, Stuttgart INFOTECH, FU Berlin, FAU IIS, Bochum, Hannover, Heidelberg DCS/MMLDS, İtalyan ve Türk okulları `bolum-esikleri` sorusu için yeniden açılmadı.
  - Şu an: Soru-Cevap `bolum-esikleri`.
  - Nereden: her programın dil şartı sayfası.
- [ ] **Alman okullarının erteleme ve geç geliş kuralları (18 okul)**
  - Neden: Mannheim, Saarland, TU Berlin, RWTH, Stuttgart, Passau, Freiburg, LMU, Hannover, Würzburg, Bonn, Heidelberg, Braunschweig, Tübingen, FU Berlin, Bochum, Goethe ve Deggendorf'un sayfalarında yazılı bir kural bulunamadı. (KIT için SSS kuralı ve Frankfurt UAS için resmi geç geliş sayfası 13 Kasım 2026'da kapatıldı.)
  - Şu an: Soru-Cevap `kabul-erteleme` tablosunda "bulunamadı".
  - **14 Aralık 2026:** TU Darmstadt doğrulandı (bölümün başvuru rehberi): kabul yalnızca o dönem için geçerli, uzatılmıyor; vize gecikirse geç geliş mümkün.
  - Nereden: her okulun uluslararası ofisi veya program koordinatörü; RWTH için "latecomer" sayfası (AStA sayfası rwth-aachen.de/latecomer'a bağlanıyor, adres 404 verdi).
- [ ] **İlk dönemde izin (`Urlaubssemester`)**
  - Neden: `kabul-erteleme` sorusu için hiçbir okulun kuralı okunmadı.
  - Şu an: Soru-Cevap `kabul-erteleme`.
  - Nereden: okulların Immatrikulationsordnung belgeleri.
- [ ] **Çoğu Alman ve Erasmus Mundus programında IELTS Online ve One Skill Retake**
  - Neden: KIT, Bonn, Tübingen, TU Dresden, Mannheim, CYBERSURE, Imaging, NeuroData, MULTICOM, DEAI sayfaları bu sürümler hakkında bir şey yazmıyor; "riskli" değerlendirmesi bu sessizliğe dayanıyor.
  - Şu an: Soru-Cevap `ielts-turu`.
  - Nereden: program sayfaları veya sınava girmeden önce e-postayla teyit.
- [ ] **TOEFL Home Edition hakkında yazmayan programlar**
  - Neden: KIT, Bonn, Saarland, Tübingen, TU Dresden, RWTH, Mannheim, UniBo AI sayfalarında Home Edition açıkça geçmiyor; EMAI dışındaki Erasmus Mundus programlarına `toefl-mi` oturumunda bakılmadı.
  - Şu an: Soru-Cevap `toefl-mi`.
  - Nereden: programların dil şartı / SSS sayfaları.
- [ ] **TOEFL kuralına hiç bakılmayan programlar**
  - Neden: Würzburg CS (sayfada eşik yok, örnek olarak yalnızca IELTS), Heidelberg DCS ve Scientific Computing, Stuttgart CS, LMU, FAU, TH Deggendorf, Frankfurt UAS, TU Dresden CMS, Goethe MSQ, Mannheim Social Data Science, CDE, CyberMACS, CYBERUS, EMECS.
  - Şu an: Soru-Cevap `toefl-mi`.
  - Nereden: ilgili programların dil şartı sayfaları.
