# Parça 9: Körfez (Katar, Suudi Arabistan, BAE)

7 Aralık 2026'da eklenen Körfez okullarının (HBKU, KAUST, KFUPM, MBZUAI, Khalifa) doğrulanamayan maddeleri. Kaynak sırası aynı: okulun resmi kabul, program ve ücret sayfaları önce gelir; üçüncü taraf siteler yalnızca ipucudur.

> **Durum (7 Aralık 2026, ikinci tur):** Uygulama içi tarayıcıyla yeniden bakıldı. 4 madde kapandı (MBZUAI maaş birimi ve süresi, KFUPM MS CS ve Khalifa MSc CS kredileri). KFUPM ücret çelişkisi ve HBKU İngilizce muafiyeti büyük ölçüde çözüldü ama birer küçük açıkla kaldı. Diğerleri açık.

## Katar

- [ ] **Qatar University bilgisayar yüksek lisansları atlasta yok**
  - Ne: Qatar University (Doha) MSc Computing / Computer Engineering programlarının şartları, tarihleri ve ücretleri.
  - Neden: `qu.edu.qa` uygulama içi tarayıcıda 7 Aralık 2026'da iki kez sertifika hatası verdi (`ERR_CERT_AUTHORITY_INVALID`); güvenlik uyarısı atlanmadı, sayfa okunmadı.
  - Şu an: okul atlasta yok; `data/countries/qa.json` özeti yalnızca HBKU'yu anıyor.
  - Nereden: https://www.qu.edu.qa → Graduate Admissions ve College of Engineering program sayfaları (sertifika düzelince ya da kullanıcının kendi Chrome'unda açılıyorsa Claude in Chrome ile).
- [ ] **HBKU: İngilizce muafiyetinin güncel süreci**
  - Ne: Özyeğin gibi İngilizce eğitim veren bir lisanstan mezun adayın IELTS/TOEFL yerine eğitim dili yazısıyla başvurup başvuramayacağı, bunun CSE yüksek lisanslarında geçerli olup olmadığı.
  - Neden: HBKU lisansüstü kabul yönetmeliği (AC-G-01.V2, Mayıs 2017; PDF `curl` + `pypdf` ile okundu) diplomanın alındığı üniversiteden "eğitim dili İngilizce" diyen resmi yazıyı muafiyet sayıyor. Ama yönetmelik 2017 tarihli; CSE kabul sayfası muafiyetin "seçenek olduğu yerde" geçerli olduğunu ve süreci `admissions.hbku.edu.qa`'nın anlattığını yazıyor. O adres artık genel kabul sayfasına yönleniyor ve muafiyet anlatılmıyor.
  - Şu an: `data/universities/qa/hbku.json` ve `data/scholarships/hbku-graduate.json` → `english.moiAccepted: true`, not "süreç teyit edilmeli"; `data/countries/qa.json` → "Şartlar".
  - Nereden: admissions@hbku.edu.qa ya da admissions.cse.ict@hbku.edu.qa'ya e-posta; başvuru portalındaki dil belgesi adımı.
- [ ] **HBKU: bahar girişi**
  - Ne: Data Science and Engineering ve Cybersecurity yüksek lisanslarının bahar döneminde öğrenci alıp almadığı.
  - Neden: HBKU'nun kabul takviminde (7 Aralık 2026) yalnızca güz döngüsü var (1 Ekim 2026 – 1 Şubat 2027); bahar için ne tarih ne de "alınmaz" ifadesi var.
  - Şu an: `hbku.json` → bahar `offered: unknown`, `tahmin`.
  - Nereden: HBKU kabul ofisine e-posta; CSE program sayfaları.

## Suudi Arabistan

- [ ] **KAUST CS MS: tezli/tezsiz kredi dağılımı**
  - Ne: Tezsiz yolda 12 kredi bitirme (bunun 6'sı yönlendirilmiş araştırma), tezli yolda en az 12 kredi tez.
  - Neden: 2026-2027 program rehberi (`registrar-programguide.kaust.edu.sa`) 7 Aralık 2026'da dört kez 503 verdi; sitenin ana sayfası da 503, yani sunucu kapalı. CS bölümünün sayfası yalnızca rehbere yönlendiriyor. Yalnızca arama özeti okundu.
  - Şu an: `data/universities/sa/kaust.json` → `computer-science.unverified`.
  - Nereden: https://registrar-programguide.kaust.edu.sa/2026-2027/program-guide/ → CEMSE → Computer Science → MS (site açılınca).
- [ ] **KAUST Statistics MS: ders ve tez yapısı**
  - Ne: Programa özel zorunlu dersler, seçmeliler ve tez/tezsiz kredi yapısı.
  - Neden: Aynı program rehberi sitesi kapalı (503).
  - Şu an: `kaust.json` → `statistics.unverified`.
  - Nereden: aynı rehber → CEMSE → Statistics.
- [ ] **KFUPM tezli MS başvuru penceresinin hangi döneme ait olduğu**
  - Ne: CGIS ana sayfasındaki "MS (Thesis-Based) and PhD: 1 Kasım – 15 Aralık 2026" penceresinin Güz 2027 için mi, Bahar 2027 için mi olduğu.
  - Neden: CGIS sayfaları dönemi yazmıyor (7 Aralık 2026'da yeniden bakıldı). Başvuru portalı (`nabegh.kfupm.edu.sa`, döngü 32) giriş istiyor; hesap açılmadı.
  - Şu an: `data/universities/sa/kfupm.json` → okul `intakes` güz, 1 Kasım – 15 Aralık 2026, `tahmin`; `data/countries/sa.json` → "KFUPM başvuru dönemleri" `tahmin`.
  - Nereden: Nabegh portalında hesap açınca döngü adı; ya da d-cgs@kfupm.edu.sa'ya e-posta.
- [ ] **KFUPM proje tabanlı MS: son gün 7 mi 10 Şubat 2027 mi**
  - Ne: Artificial Intelligence ve Data Science & Analytics 2027-28 ilk döngüsünün kapanışı.
  - Neden: `ms.kfupm.edu.sa` ve ücret hesaplayıcısı 7 Şubat 2027, CGIS ana sayfası 10 Şubat 2027 diyor (7 Aralık 2026'da CGIS'te hâlâ 10 Şubat). Erken tarih yazıldı.
  - Şu an: `kfupm.json` → `artificial-intelligence` ve `data-science-analytics` güz turu 3 Ocak – 7 Şubat 2027, `tahmin`.
  - Nereden: Başvuru portalı açılınca (3 Ocak 2027) portalda yazan son gün.
- [ ] **KFUPM tezli MS: düşük kayıt ücreti hangi dönemden başlıyor**
  - Ne: Burssuz uluslararası tezli YL öğrencisinin dönemlik kayıt ücreti 7.500 SAR'dan (2.000 USD) 3.750 SAR'a (1.000 USD) ne zaman iner.
  - Neden: 7 Aralık 2026'da iki tablo yeniden okundu: tutarlar aynı (SAR ve USD), yalnızca kural farklı. CGIS burs sayfası 2. tez döneminden, uluslararası öğrenci sayfası 2. dönemden itibaren diyor. Ayrıca tez kredilerinin kredi başına ücrete (500 SAR / 135 USD) girip girmediği yazmıyor.
  - Şu an: `kfupm.json` → `costs.tuition` `paid`, tutar boş; not "kaba toplam 34.000–41.000 SAR (tahmin)".
  - Nereden: d-cgs@kfupm.edu.sa'ya e-posta.
- [ ] **KFUPM tam burslu yüksek lisansın aylık maaşı ve hangi YL'lere verildiği**
  - Ne: Tam burslu YL öğrencisinin aylık maaşı (bir broşürde 2.500 SAR geçiyor) ve burs verilen yüksek lisansların listesi.
  - Neden: İki resmi sayfa da "kategoriye göre maaş" diyor, tutar vermiyor. Uluslararası öğrenci sayfası "bütün doktoralar ve doktora karşılığı olmayan seçili MS programları" diyor; CGIS burs sayfası ise yüksek GNO'lu seçkin adayların tam burslu MS öğrencisi olarak kabul edilebileceğini yazıyor. Liste yok.
  - Şu an: maaş veriye girilmedi; `kfupm.json` → `scholarships: []`, MS CS notunda iki ifade de var; `sa.json` → "KFUPM bursu".
  - Nereden: d-cgs@kfupm.edu.sa'ya e-posta.

## Birleşik Arap Emirlikleri

- [ ] **MBZUAI: bursuz araştırma MSc ücreti**
  - Ne: Burs alamayan öğrencinin MSc AI / CS / Statistics and Data Science için ödeyeceği ücret.
  - Neden: MBZUAI yayımlamıyor; ücret sayfası ve SSS yalnızca ücretli Master in Applied AI'nin ücretini veriyor (170.000 AED).
  - Şu an: `mbzuai.json` → `costs.tuition` `varies`; arayüzde "Değişken / burslu".
  - Nereden: MBZUAI admissions ekibine e-posta.
- [ ] **Khalifa University MSc Computer Science: Güz 2027 başvuru tarihleri**
  - Ne: Yüksek lisans başvurusunun açılış ve kapanış tarihleri.
  - Neden: 7 Aralık 2026'da yeniden bakıldı: yalnızca doktora başvurusu açık (son gün 1 Şubat 2027); yüksek lisans adayları ilgi kaydı bırakabiliyor. Üçüncü taraf siteler Mart 2027 diyor; doğrulanmadı.
  - Şu an: `data/universities/ae/khalifa.json` → güz `offered: yes`, tur yok, `tahmin`. Arayüzde "Yaklaşan tarih yok".
  - Nereden: https://ku.ac.ae/postgraduate-admissions; ilgi kaydı formu.
- [ ] **Khalifa MSc Computer Science: tez kredisi 9 mu 12 mi**
  - Ne: Programın tez kredisi ve tam zamanlı plandaki "Math Core course".
  - Neden: Program sayfası kendi içinde çelişiyor: yapı tablosu 30 kredi (12 çekirdek + 9 seçmeli + 9 tez) diyor, tez açıklaması "en az 12 kredi tez" diyor; tam zamanlı planda çekirdek listesinde olmayan bir "Math Core course" geçiyor.
  - Şu an: `khalifa.json` → `computer-science.notes` tabloya göre yazıldı, çelişki `unverified`'da.
  - Nereden: Khalifa Graduate Catalog (güncel yıl) ya da EECS bölümüne e-posta.
- [ ] **MBZUAI ve Khalifa: bahar girişi**
  - Ne: Bahar döneminde yüksek lisans girişi olup olmadığı.
  - Neden: MBZUAI takviminde yalnızca güz var ("alınmaz" diye yazmıyor); Khalifa'da bilgi bulunamadı.
  - Şu an: `mbzuai.json` → bahar `offered: no`, `tahmin`; `khalifa.json` → bahar `unknown`, `tahmin`.
  - Nereden: İki okulun Graduate Admissions takvimleri.

## Araştırılmayan okullar

- [ ] **American University of Sharjah (AUS) ve United Arab Emirates University (UAEU)**
  - Ne: İki okulun bilgisayar / veri bilimi yüksek lisansları (şart, tarih, ücret, burs).
  - Neden: Bu turda araştırılmadı; atlasa yalnızca bilgisayar alanında en güçlü ve burslu seçenekler (KAUST, KFUPM, HBKU, MBZUAI, Khalifa) alındı.
  - Şu an: atlasta yok.
  - Nereden: https://www.aus.edu → Graduate programs; https://www.uaeu.ac.ae → College of IT, Graduate admissions.

## Doğrulananlar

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
  - Sonuç: En az 30 kredi: 12 çekirdek (COSC 602, 604, 607, 608, 630, 632 arasından dört), 9 seçmeli, kredisiz ENGR 695 seminer, 9 kredi tez (COSC 699); isteğe bağlı Artificial Intelligence yoğunlaşması. Tam zamanlı plan güz + bahar + yaz. Sayfadaki 9/12 kredi tez çelişkisi yukarıda ayrı madde.
  - Güncellenen: `khalifa.json` → `computer-science.notes` ve `unverified`.
  - Kaynak: https://www.ku.ac.ae/academics/graduate-programs/master-of-science-in-computer-science/ ("Structure & Requirements" sekmesi)
