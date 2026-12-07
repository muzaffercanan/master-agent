# Parça 9: Körfez (Katar, Suudi Arabistan, BAE)

7 Aralık 2026'da eklenen Körfez okullarının (HBKU, KAUST, KFUPM, MBZUAI, Khalifa) doğrulanamayan maddeleri. Kaynak sırası aynı: okulun resmi kabul, program ve ücret sayfaları önce gelir; üçüncü taraf siteler yalnızca ipucudur.

## Katar

- [ ] **Qatar University bilgisayar yüksek lisansları atlasta yok**
  - Ne: Qatar University (Doha) MSc Computing / Computer Engineering programlarının şartları, tarihleri ve ücretleri.
  - Neden: 7 Aralık 2026'da `qu.edu.qa` uygulama içi tarayıcıda sertifika hatası verdi (`ERR_CERT_AUTHORITY_INVALID`); güvenlik uyarısı atlanmadı, sayfa okunmadı.
  - Şu an: okul atlasta yok; `data/countries/qa.json` özeti yalnızca HBKU'yu anıyor.
  - Nereden: https://www.qu.edu.qa → Graduate Admissions ve College of Engineering program sayfaları (sertifika düzelince).
- [ ] **HBKU: İngilizce sınavı muafiyet koşulları**
  - Ne: İngilizce eğitim veren bir lisanstan mezun Türk adayın IELTS/TOEFL muafiyeti alıp alamayacağı.
  - Neden: Muafiyet kuralları `admissions.hbku.edu.qa` içinde; bu kontrolde o sayfa açılmadı.
  - Şu an: `data/universities/qa/hbku.json` → `requirements.english.note` "Muafiyet koşulları … bu kontrolde okunmadı"; `moiAccepted` alanı boş.
  - Nereden: https://admissions.hbku.edu.qa → English language requirements.
- [ ] **HBKU: bahar girişi**
  - Ne: Data Science and Engineering ve Cybersecurity yüksek lisanslarının bahar döneminde öğrenci alıp almadığı.
  - Neden: HBKU'nun 2027/28 takviminde yalnızca güz tarihi var; bahar için ne tarih ne de "alınmaz" ifadesi bulundu.
  - Şu an: `hbku.json` → bahar `offered: unknown`, `tahmin`.
  - Nereden: HBKU Admissions → Key dates; College of Science and Engineering program sayfaları.

## Suudi Arabistan

- [ ] **KAUST CS MS: tezli/tezsiz kredi dağılımı**
  - Ne: Tezsiz yolda 12 kredi bitirme (bunun 6'sı yönlendirilmiş araştırma), tezli yolda en az 12 kredi tez.
  - Neden: 2026-2027 program rehberi 7 Aralık 2026'da iki kez 503 verdi; yalnızca arama özeti okundu.
  - Şu an: `data/universities/sa/kaust.json` → `computer-science.unverified`.
  - Nereden: https://cemse.kaust.edu.sa → Computer Science → Program guide (2026-2027 PDF).
- [ ] **KAUST Statistics MS: ders ve tez yapısı**
  - Ne: Programa özel zorunlu dersler, seçmeliler ve tez/tezsiz kredi yapısı.
  - Neden: Program rehberi açılmadı (aynı 503); yalnızca KAUST'un genel MS kuralı yazıldı.
  - Şu an: `kaust.json` → `statistics.unverified`.
  - Nereden: https://cemse.kaust.edu.sa → Statistics → Program guide.
- [ ] **KFUPM tezli MS başvuru penceresinin hangi döneme ait olduğu**
  - Ne: CGIS sayfasındaki "MS (Thesis-Based) and PhD: 1 Kasım – 15 Aralık 2026" penceresinin Güz 2027 için mi, Bahar 2027 için mi olduğu.
  - Neden: Sayfa dönemi yazmıyor; Güz 2027 varsayıldı.
  - Şu an: `data/universities/sa/kfupm.json` → okul `intakes` güz, 1 Kasım – 15 Aralık 2026, `tahmin`; `data/countries/sa.json` → "KFUPM başvuru dönemleri" `tahmin`.
  - Nereden: https://cgis.kfupm.edu.sa → Admissions; gerekirse CGIS'e e-posta.
- [ ] **KFUPM proje tabanlı MS: son gün 7 mi 10 Şubat 2027 mi**
  - Ne: Artificial Intelligence ve Data Science & Analytics 2027-28 ilk döngüsünün kapanışı.
  - Neden: `ms.kfupm.edu.sa` ve ücret hesaplayıcısı 7 Şubat 2027, CGIS ana sayfası 10 Şubat 2027 diyor. Erken tarih yazıldı.
  - Şu an: `kfupm.json` → `artificial-intelligence` ve `data-science-analytics` güz turu 3 Ocak – 7 Şubat 2027, `tahmin`.
  - Nereden: https://ms.kfupm.edu.sa → Admission; başvuru portalı açılınca (3 Ocak 2027) portalda yazan son gün.
- [ ] **KFUPM tezli MS: burssuz öğrencinin ücreti**
  - Ne: Suudi olmayan, kendi parasıyla okuyan tezli YL öğrencisinin ödeyeceği tutar.
  - Neden: İki resmi tablo çelişiyor: CGIS sayfası dönem başına 7.500 SAR kayıt ücreti + kredi başına 500 SAR; uluslararası öğrenci sayfası ilk dönem 2.000 USD ve farklı kalemler.
  - Şu an: `kfupm.json` → `costs.tuition` `paid`, tutar yok; not iki tabloyu da anlatıyor. Arayüzde ücret "Bilinmiyor".
  - Nereden: KFUPM CGIS → Tuition fees; Deanship of Admissions → International students; gerekirse e-posta.
- [ ] **KFUPM MS CS: toplam kredi ve süre**
  - Ne: Tezli MS CS'nin toplam kredisi ve normal süresi.
  - Neden: KFUPM Bulletin'in "Degree Plan" sekmesi metin olarak okunmadı.
  - Şu an: `kfupm.json` → `computer-science.unverified`; `durationSemesters` boş.
  - Nereden: https://bulletin.kfupm.edu.sa/program?program_id=142 → Degree Plan.
- [ ] **KFUPM tam burslu yüksek lisansın aylık maaşı ve hangi YL'lere verildiği**
  - Ne: Tam burslu YL öğrencisinin aylık maaşı (bir broşürde 2.500 SAR geçiyor) ve "doktorası olmayan bazı yüksek lisanslar"ın listesi. MS CS'nin bu listede olup olmadığı.
  - Neden: Maaş yalnızca resmi olmayan bir broşürde görüldü; resmi sayfa "kategoriye göre maaş" diyor, tutar vermiyor. Program listesi bulunamadı.
  - Şu an: maaş veriye girilmedi; `kfupm.json` → `scholarships: []`, `fundingSummary` üç programın da bursla görünmediğini yazıyor; `sa.json` → "KFUPM bursu" kesin ama tutarsız.
  - Nereden: KFUPM CGIS → Scholarships; Deanship of Graduate Studies'e e-posta.

## Birleşik Arap Emirlikleri

- [ ] **MBZUAI burs maaşının birimi (15.500 AED)**
  - Ne: Uluslararası MSc öğrencisine 15.500 AED'nin aylık olup olmadığı.
  - Neden: Maaş tablosu birimi yazmıyor; tutar "aylık maaş" başlığının altında duruyor. Aylık varsayıldı.
  - Şu an: `data/universities/ae/mbzuai.json` → `scholarships[0]` 15.500 AED/ay, `tahmin`; `data/countries/ae.json` → "MBZUAI bursu" notu.
  - Nereden: https://mbzuai.ac.ae → Admissions → Scholarship / Stipend; ya da kabul mektubundaki burs teklifi.
- [ ] **MBZUAI: bursuz araştırma MSc ücreti**
  - Ne: Burs alamayan öğrencinin MSc AI / CS / Statistics and Data Science için ödeyeceği ücret.
  - Neden: MBZUAI yayımlamıyor; yalnızca ücretli Master in Applied AI'nin ücreti var (170.000 AED).
  - Şu an: `mbzuai.json` → `costs.tuition` `varies`; arayüzde "Değişken / burslu".
  - Nereden: MBZUAI Admissions SSS; admissions ekibine e-posta.
- [ ] **MBZUAI: MSc süresi 2 yıl**
  - Ne: Üç MSc programının normal süresinin 2 yıl (4 dönem) olduğu.
  - Neden: Program sayfası açıldı ama süre bilgisi kısmen arama özetinden (mbzuai.ac.ae) alındı.
  - Şu an: `mbzuai.json` → üç programda `durationSemesters: 4`.
  - Nereden: https://mbzuai.ac.ae/study/master-program/ → her programın "Program duration" satırı.
- [ ] **Khalifa University MSc Computer Science: Güz 2027 başvuru tarihleri**
  - Ne: Yüksek lisans başvurusunun açılış ve kapanış tarihleri.
  - Neden: 7 Aralık 2026'da yalnızca doktora başvurusu açıktı (son gün 1 Şubat 2027); yüksek lisans "yakında" diye geçiyor. Üçüncü taraf siteler Mart 2027 diyor; doğrulanmadı.
  - Şu an: `data/universities/ae/khalifa.json` → güz `offered: yes`, tur yok, `tahmin`. Arayüzde "Yaklaşan tarih yok".
  - Nereden: https://www.ku.ac.ae → Graduate Admissions → Key dates; ilgi kaydı formu.
- [ ] **Khalifa MSc Computer Science: kredi sayısı ve ders yapısı**
  - Ne: Toplam kredi, tez/tezsiz seçenek ve normal süre (üniversite "1 yıl" diyor).
  - Neden: Program sayfasının "Structure & Requirements" sekmesi metin olarak gelmedi.
  - Şu an: `khalifa.json` → `computer-science.unverified`; `durationSemesters: 2`.
  - Nereden: Khalifa program sayfası → Structure & Requirements; Graduate Catalog PDF.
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
