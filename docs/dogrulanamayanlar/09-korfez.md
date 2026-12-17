# Parça 9: Körfez (Katar, Suudi Arabistan, BAE)

7 Aralık 2026'da eklenen Körfez okullarının (HBKU, Qatar University, KAUST, KFUPM, MBZUAI, Khalifa) doğrulanamayan maddeleri. Kaynak sırası aynı: okulun resmi kabul, program ve ücret sayfaları önce gelir; üçüncü taraf siteler yalnızca ipucudur.

> **Durum (7 Aralık 2026, üçüncü tur):** Uygulama içi tarayıcıyla yeniden bakıldı. Bu turda 4 madde daha kapandı: Qatar University (site açıldı, okul eklendi), KAUST CS ve Statistics ders yapısı (program rehberinin SmartCatalog kopyası açıldı), Khalifa tez kredisi (lisansüstü kataloğu). HBKU muafiyeti, HBKU baharı ve KFUPM başvuru dönemi yeni resmi kanıtla güçlendi ama tam kapanmadı. Diğerleri e-posta ya da yayın bekliyor.

## Katar

- [ ] **HBKU: İngilizce muafiyetinin güncel süreci**
  - Ne: Özyeğin gibi İngilizce eğitim veren bir lisanstan mezun adayın IELTS/TOEFL yerine eğitim dili yazısıyla başvurup başvuramayacağı, bunun CSE yüksek lisanslarında geçerli olup olmadığı.
  - Neden: HBKU lisansüstü kabul yönetmeliği (AC-G-01.V2, 2017) ve usul bölümünün 2018 güncellemesi (AC-G-01.V03, `www.hbku.edu.qa/sites/default/files/ph/graduate_admission.pdf`; `curl` + `pypdf` ile okundu) muafiyeti "programların çoğunda" geçerli sayıyor; dışarıda bırakılan yalnızca çeviri programları, CSE değil. Ama belge 2018 tarihli. Güncel CSE kabul sayfası muafiyetin "seçenek olduğu yerde" geçerli olduğunu yazıyor ve süreci `admissions.hbku.edu.qa`'ya bırakıyor; o adres genel kabul sayfasına yönleniyor ve muafiyeti anlatmıyor.
  - Şu an: `data/universities/qa/hbku.json` ve `data/scholarships/hbku-graduate.json` → `english.moiAccepted: true`, not "teyit et"; `data/countries/qa.json` → "Şartlar".
  - Nereden: admissions@hbku.edu.qa ya da admissions.cse.ict@hbku.edu.qa'ya e-posta; başvuru portalındaki dil belgesi adımı.
- [ ] **HBKU: bahar girişi**
  - Ne: Data Science and Engineering ve Cybersecurity yüksek lisanslarının bahar döneminde öğrenci alıp almadığı.
  - Neden: Kabul takviminde (7 Aralık 2026) yalnızca güz döngüsü var. Yönetmeliğin 2018 usul bölümü "HBKU şu an her yılın yalnızca güz dönemi için başvuru alıyor" diyor. Güncel bir "alınmaz" ifadesi yok.
  - Şu an: `hbku.json` → bahar `offered: no`, `tahmin` (7 Aralık 2026'da `unknown`'dan değiştirildi).
  - Nereden: HBKU kabul ofisine e-posta.
- [ ] **Qatar University: bahar girişi, burs ödeneği ve konut ücreti**
  - Ne: MSc Computing'in baharda öğrenci alıp almadığı; tam lisansüstü bursunun ödenek ("financial allowances") tutarı; lisansüstü konut ücreti.
  - Neden: Kabul sayfası genel kabulün güzde "ve bazı programlarda baharda" yapıldığını yazıyor ama programları saymıyor. Burs bölümü ödenekten söz ediyor ama tutar vermiyor. Konut için yalnızca Student Housing'e e-posta öneriliyor.
  - Şu an: `data/universities/qa/qatar-university.json` → bahar `offered: unknown`, `tahmin`; burs `scholarships[0]` "ödenek tutarı yayımlanmadı"; `data/scholarships/qu-graduate.json` → `stipend` boş.
  - Nereden: Graduate@qu.edu.qa; QU Student Housing; bahar takvimi yayımlanınca kabul sayfası.

## Suudi Arabistan

- [ ] **KFUPM tezli MS başvuru penceresinin hangi döneme ait olduğu**
  - Ne: CGIS ana sayfasındaki "MS (Thesis-Based) and PhD: 1 Kasım – 15 Aralık 2026" penceresinin Güz 2027 için mi, Bahar 2027 için mi olduğu.
  - Neden: CGIS sayfaları dönemi yazmıyor. Başvuru portalı (`nabegh.kfupm.edu.sa`) giriş istiyor; hesap açılmadı. Yeni kanıt (7 Aralık 2026): KFUPM Today arşivinde geçen yılın aynı penceresi (23 Kasım 2025 – 10 Ocak 2026) "Fall Intake 2026/27 Graduate Admissions Are Open!" başlığıyla duyurulmuş. Bu yılın duyurusu arşivde yok. Güz 2027 olması çok olası ama yazılı değil.
  - Şu an: `data/universities/sa/kfupm.json` → okul `intakes` güz, 1 Kasım – 15 Aralık 2026, `tahmin`, not geçen yılın duyurusunu anıyor; `data/countries/sa.json` → "KFUPM başvuru dönemleri" `tahmin`.
  - Nereden: Nabegh portalında hesap açınca döngü adı; ya da d-cgs@kfupm.edu.sa'ya e-posta.
- [ ] **KFUPM proje tabanlı MS: son gün 7 mi 10 Şubat 2027 mi**
  - Ne: Artificial Intelligence ve Data Science & Analytics 2027-28 ilk döngüsünün kapanışı.
  - Neden: `ms.kfupm.edu.sa` ve ücret hesaplayıcısı 7 Şubat 2027, CGIS ana sayfası 10 Şubat 2027 diyor. Erken tarih yazıldı.
  - Şu an: `kfupm.json` → `artificial-intelligence` ve `data-science-analytics` güz turu 3 Ocak – 7 Şubat 2027, `tahmin`.
  - Nereden: Başvuru portalı açılınca (3 Ocak 2027) portalda yazan son gün.
- [ ] **KFUPM tezli MS: düşük kayıt ücreti hangi dönemden başlıyor**
  - Ne: Burssuz uluslararası tezli YL öğrencisinin dönemlik kayıt ücreti 7.500 SAR'dan (2.000 USD) 3.750 SAR'a (1.000 USD) ne zaman iner.
  - Neden: İki tablonun tutarları aynı (SAR ve USD), yalnızca kural farklı: CGIS burs sayfası 2. tez döneminden, uluslararası öğrenci sayfası 2. dönemden itibaren diyor. Tez kredilerinin kredi başına ücrete (500 SAR / 135 USD) girip girmediği yazmıyor.
  - Şu an: `kfupm.json` → `costs.tuition` `paid`, tutar boş; not "kaba toplam 34.000–41.000 SAR (tahmin)".
  - Nereden: d-cgs@kfupm.edu.sa'ya e-posta.
- [ ] **KFUPM başvuru formundaki "Scholarship" seçeneklerinin anlamı** (12 Aralık 2026)
  - Ne: Formda zorunlu alan; seçenekler Self Sponsored, Educational Sector Sponsored, Non Educational Sector Sponsored, Self Sponsored (International). KFUPM'ün tam bursu listede yok; kendi parasıyla seçeneğinin burs değerlendirmesini etkileyip etkilemediği bilinmiyor.
  - Neden: CGIS burs ve kabul sayfaları ile uluslararası ücret sayfası bu seçenekleri tanımlamıyor, burs başvurusunun nasıl yapıldığını da yazmıyor.
  - Şu an: uygulamada yazmıyor; kullanıcıya sohbette "Self Sponsored (International)" yorum olarak önerildi.
  - Nereden: d-cgs@kfupm.edu.sa'ya e-posta.
- [ ] **KFUPM tam burslu yüksek lisansın aylık maaşı ve hangi YL'lere verildiği**
  - Ne: Tam burslu YL öğrencisinin aylık maaşı (bir broşürde 2.500 SAR geçiyor) ve burs verilen yüksek lisansların listesi.
  - Neden: İki resmi sayfa da "kategoriye göre maaş" diyor, tutar vermiyor; adıyla yazılmış burslu MS listesi yok. Yeni kanıt (12 Aralık 2026): resmi CGIS broşürü (tarihsiz) YL 2.500, doktora 5.000 SAR yazıyor ve bursu doktorası olmayan YL'lerle sınırlıyor; broşürün listelerinde bunlar Applied Statistics, Architectural Engineering, Architecture, Environmental Science. Güncelliği ve bu dördünün bu yıl burslu olup olmadığı teyitsiz.
  - Şu an: tutar ve liste yalnızca `kfupm.json` → `fundingSummary` içinde, broşüre atıfla; `scholarships: []`, MS CS notunda iki ifade de var; `sa.json` → "KFUPM bursu".
  - Nereden: d-cgs@kfupm.edu.sa'ya e-posta.

## Birleşik Arap Emirlikleri

- [ ] **MBZUAI: bursuz araştırma MSc ücreti**
  - Ne: Burs alamayan öğrencinin MSc AI / CS / Statistics and Data Science için ödeyeceği ücret.
  - Neden: MBZUAI yayımlamıyor; ücret sayfası ve SSS yalnızca ücretli Master in Applied AI'nin ücretini veriyor (kredi 5.000 AED, toplam 170.000 AED). 7 Aralık 2026'da yeniden arandı; üçüncü taraf sitelerdeki rakamlar (90.000 AED, yılda 45.000 USD) MAAI'ye ait ve birbirini tutmuyor.
  - Şu an: `mbzuai.json` → `costs.tuition` `varies`; arayüzde "Değişken / burslu".
  - Nereden: MBZUAI admissions ekibine e-posta.
- [ ] **MBZUAI MSc Human-Computer Interaction: tarama sınavı zorunlu mu, konuları ne** (15 Aralık 2026)
  - Ne: HCI program sayfası, profili güçlü adayın tarama sınavından çekilebileceğini yazıyor ve konuları istatistik, Python, uygulamalı YZ olarak veriyor. Diğer bütün MSc sayfaları (AI, CS, Statistics, Robotics, Computational Biology) sınavı zorunlu diyor.
  - Neden: HCI sayfasının bu bölümü Master in Applied AI'nin kalıbına benziyor; aynı sayfa programı bir yerde "MSc in Artificial Intelligence with a concentration in HCI" diye anıyor. Sayfa hatası olabilir; başka resmi kaynak yok.
  - Şu an: `mbzuai.json` → `human-computer-interaction` → `requirements.interview` sayfanın yazdığını veriyor; `unverified` alanında uyarı var.
  - Nereden: student.recruitment@mbzuai.ac.ae; başvuru portalındaki tarama sınavı bilgi makalesi.
- [ ] **Khalifa University MSc Computer Science: Güz 2027 başvuru tarihleri**
  - Ne: Yüksek lisans başvurusunun açılış ve kapanış tarihleri.
  - Neden: 7 Aralık 2026'da iki kez bakıldı: yalnızca doktora başvurusu açık (son gün 1 Şubat 2027); yüksek lisans adayları ilgi kaydı bırakabiliyor. Üçüncü taraf siteler Mart 2027 diyor; doğrulanmadı.
  - Şu an: `data/universities/ae/khalifa.json` → güz `offered: yes`, tur yok, `tahmin`. Arayüzde "Yaklaşan tarih yok".
  - Nereden: https://ku.ac.ae/postgraduate-admissions; ilgi kaydı formu.
- [ ] **MBZUAI ve Khalifa: bahar girişi**
  - Ne: Bahar döneminde yüksek lisans girişi olup olmadığı.
  - Neden: MBZUAI takviminde yalnızca güz var ("alınmaz" diye yazmıyor). Khalifa'nın 2025-2026 lisansüstü kataloğu başvuruların "ilgili dönem (Fall ya da Spring)" için yapıldığını yazıyor, yani üniversite genelinde bahar girişi var; MSc Computer Science'ın baharda alıp almadığı yazmıyor.
  - Şu an: `mbzuai.json` → bahar `offered: no`, `tahmin`; `khalifa.json` → bahar `unknown`, `tahmin`, not kataloğu anıyor.
  - Nereden: İki okulun Graduate Admissions takvimleri; Khalifa'da bahar başvurusu açılınca program listesi.

## Araştırılmayan okullar

- [ ] **American University of Sharjah (AUS) ve United Arab Emirates University (UAEU)**
  - Ne: İki okulun bilgisayar / veri bilimi yüksek lisansları (şart, tarih, ücret, burs).
  - Neden: Henüz araştırılmadı; atlasa yalnızca bilgisayar alanında en güçlü ve burslu seçenekler alındı.
  - Şu an: atlasta yok.
  - Nereden: https://www.aus.edu → Graduate programs; https://www.uaeu.ac.ae → College of IT, Graduate admissions.

## Doğrulananlar

- [x] **Qatar University bilgisayar yüksek lisansı** (7 Aralık 2026, üçüncü tur)
  - Sonuç: `qu.edu.qa` bu kez sertifika hatası vermeden açıldı. Güz 2027 için açık tek bilgisayar programı mühendislik fakültesinin MSc Computing'i (Computer Science ya da Computer Engineering odağı, tezli ya da projeli, 31 kredi, 2 yıl, İngilizce). Asgari GNO 2,80/4; IELTS 6,0 / TOEFL iBT 68 ya da İngilizce eğitim yazısı (SSS: yazı mezun olunan program için verilmeli); iki referans; fakülte mülakatı; başvuru ücreti 350 QAR. Başvuru 1 Aralık 2026 – 28 Şubat 2027, kararlar 2 Mayıs 2027, dersler 22 Ağustos 2027. Ücret kredi başına 2.200 QAR (68.200 QAR). Lisansüstü bursu: tam (ücret muafiyeti + ödenek) ve kısmi (yalnızca ücret muafiyeti), bölüm önerisiyle. THE 2027: =222.
  - Güncellenen: yeni `data/universities/qa/qatar-university.json`, yeni `data/scholarships/qu-graduate.json`, `data/countries/qa.json` (özet, "Qatar University (QU)" maddesi).
  - Kaynak: https://www.qu.edu.qa/en-us/students/admission/graduate, https://www.qu.edu.qa/en-us/Colleges/engineering/academics/computer/ms, https://www.timeshighereducation.com/world-university-rankings/qatar-university
- [x] **KAUST CS MS: tezli/tezsiz kredi dağılımı** (7 Aralık 2026, üçüncü tur)
  - Sonuç: `registrar-programguide.kaust.edu.sa` hâlâ 503 (Incapsula). Aynı 2026-2027 program rehberi KAUST kayıt ofisinin bağlantı verdiği `kaust.smartcatalogiq.ca` üzerinde açıldı. 36 kredi: 12 zorunlu (19 dersten dördü), 12 seçmeli (bir CS, bir CEMSE, iki herhangi bir KAUST dersi), 12 araştırma/bitirme, iki dönem seminer, kış programı. Tezli: en az 12 kredi CS 297; tezsiz: 6 kredi CS 299 + yaz stajı ya da iki 300'lü ders. Arama özetindeki bilgi doğruydu. Ek bulgu: MS Academic Policy tezli yolu esas sayıyor (dört dönem + bir yaz), tezsiz yol (üç dönem + bir yaz) istisnai ve onaylı; CS bölümünün SSS'sine göre tez için GNO en az 3,2. Atlasta `durationSemesters` 3'tü, 4 yapıldı.
  - Güncellenen: `kaust.json` → `computer-science` notlar, süre, kaynaklar, `unverified` boşaltıldı; `admissionsSummary`; `sa.json` özeti.
  - Kaynak: https://kaust.smartcatalogiq.ca/en/2026-2027/program-guide/division-of-computer-electrical-and-mathematical-science-and-engineering-cemse/computer-science-cs/computer-science-ms-program, https://kaust.smartcatalogiq.ca/en/2026-2027/program-guide/academic-policies/academic-policies/ms-academic-policy, https://cs.kaust.edu.sa/study/current-students
- [x] **KAUST Statistics MS: ders ve tez yapısı** (7 Aralık 2026, üçüncü tur)
  - Sonuç: 36 kredi: zorunlu STAT 220, STAT 230, STAT 240, AMCS 241; 12 kredi seçmeli (Data Science yolunda CS 229 + en az 6 kredi 200'lü CS); 12 kredi araştırma/bitirme (tezli en az 12 kredi STAT 297; tezsiz 6 kredi STAT 299 + staj ya da 200/300'lü dersler).
  - Güncellenen: `kaust.json` → `statistics` düzeyler (tezli + tezsiz), alanlar (`data`, `ai`), süre 4, notlar, kaynaklar; `unverified` boşaltıldı.
  - Kaynak: https://kaust.smartcatalogiq.ca/en/2026-2027/program-guide/division-of-computer-electrical-and-mathematical-science-and-engineering-cemse/statistics-stat/statistics-m-sc-program
- [x] **Khalifa MSc Computer Science: tez kredisi 9 mu 12 mi** (7 Aralık 2026, üçüncü tur)
  - Sonuç: 2025-2026 lisansüstü kataloğu (`ku-ae.smartcatalogiq.com`) 30 kredi: 12 çekirdek + 9 seçmeli + en az 9 kredi tez diyor; çalışma planında "Math Core course" yok (güz: seminer + 4 çekirdek; bahar: 3 seçmeli + tez; yaz: tez). Program sayfasındaki "en az 12 kredi tez" eski görünüyor. 2026-2027 kataloğu henüz yok; bu not `khalifa.json` → `unverified`'da kısaca duruyor.
  - Güncellenen: `khalifa.json` → `computer-science` notlar ve kaynaklar.
  - Kaynak: https://ku-ae.smartcatalogiq.com/en/2025-2026/graduate-catalog/college-of-computing-and-mathematical-sciences/master-of-science-in-computer-science/program-structure-and-requirements
- [x] **MBZUAI burs maaşının birimi (15.500 AED)** (7 Aralık 2026)
  - Sonuç: Aylık. MBZUAI'nin "Fees, funding and scholarships" sayfasının Graduate sekmesi tabloyu "Monthly stipend" başlığıyla veriyor (MSc: uluslararası 15.500 AED, BAE vatandaşı 37.500 AED); SSS'de "How much is the monthly stipend?" sorusunun cevabı aynı. SSS ayrıca ayrı burs başvurusu olmadığını, fon kararının kabul kararıyla geldiğini yazıyor.
  - Güncellenen: `mbzuai.json` → `scholarships[0]` `kesin`; `ae.json` → "MBZUAI bursu" `kesin`; `data/scholarships/mbzuai-msc.json`.
  - Kaynak: https://mbzuai.ac.ae/admissions/fees-funding-and-scholarships, https://mbzuai.ac.ae/admissions/fees-funding-and-scholarships/faqs
- [x] **MBZUAI: MSc süresi 2 yıl** (7 Aralık 2026)
  - Sonuç: Doğru. MSc AI, Computer Science ve Statistics and Data Science sayfalarının "Study plan" bölümü ilk yıl ders, ikinci yıl araştırma ve tez diyor; üçü de 36 kredi.
  - Güncellenen: değişiklik gerekmedi (`durationSemesters: 4`).
  - Kaynak: https://mbzuai.ac.ae/academics/msc-programs/masters-in-computer-science (ve AI, Statistics and Data Science sayfaları)
- [x] **KFUPM MS CS: toplam kredi ve süre** (7 Aralık 2026)
  - Sonuç: 30 kredi, 2 yıl (4 dönem). Bulletin'in "Degree Plan" sekmesi: ICS 553, ICS 535, ICS 500, iki alan seçmelisi, üç genel seçmeli (24 kredi), kredisiz ICS 599 seminer ve 6 kredi tez (ICS 610).
  - Güncellenen: `kfupm.json` → `computer-science.durationSemesters: 4`, notlar; `unverified` boşaltıldı.
  - Kaynak: https://bulletin.kfupm.edu.sa/program?program_id=142&title=master-of-science-in-computer-science
- [x] **Khalifa MSc Computer Science: kredi sayısı ve ders yapısı** (7 Aralık 2026)
  - Sonuç: En az 30 kredi: 12 çekirdek (COSC 602, 604, 607, 608, 630, 632 arasından dört), 9 seçmeli, kredisiz seminer, tez (COSC 699); isteğe bağlı Artificial Intelligence yoğunlaşması. Tez kredisi için yukarıdaki üçüncü tur maddesine bak.
  - Güncellenen: `khalifa.json` → `computer-science.notes`.
  - Kaynak: https://www.ku.ac.ae/academics/graduate-programs/master-of-science-in-computer-science/ ("Structure & Requirements" sekmesi)
