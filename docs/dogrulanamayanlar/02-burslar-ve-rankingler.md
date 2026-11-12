# Parça 2: Burslar, geçim kanıtı, Erasmus Mundus ve Rankingler

Resmi burs kurumları, Resmî Gazete, Erasmus Mundus konsorsiyum sayfaları/çağrı PDF'leri, AB göç daireleri ve `/rankingler` kurum kataloglarından doğrulanabilecek maddeler.

## Parça 2: Burslar ve geçim kanıtı (`26 Ekim 2026` açıkları)

- [ ] **Heinrich Böll burs tutarı**
  - Neden: tutar vakfın "güncel destek" sayfasında; 26 Ekim araştırmasında doğrulanmadı.
  - Şu an: `heinrich-boell.json` → `stipendNote`, `blockedAccount: unknown`.
  - Nereden: boell.de burs/destek sayfası.
- [ ] **Avicenna son başvuru tarihi**
  - Neden: DAAD veritabanı son başvuru tarihini vermiyor; programın kendi sitesinden okunmadı.
  - Şu an: `avicenna.json` → `calls` boş, `notes`.
  - Nereden: avicenna-studienwerk.de başvuru tarihleri sayfası.
- [ ] **TEV-ŞÖLEN burs kapsamı ve tutarı**
  - Neden: 26 Ekim araştırmasında TEV'in program duyurusundan tutar ve tam kapsam bulunamadı.
  - Şu an: `tev-solen.json` → `tuition: varies`, `blockedAccount: unknown`.
  - Nereden: tev.org.tr yurt dışı burs duyuruları / TEV-ŞÖLEN sayfası.
- [ ] **YLSY aylık burs tutarları (Resmî Gazete 30 Eylül 2026 tebliği)**
  - Neden: "Resmî Burslu Öğrencilere Yapılacak Ödemeler Hakkında Tebliğ" (Resmî Gazete, 30 Eylül 2026) 26 Ekim'de okunmadı.
  - Şu an: `ylsy.json` → `tuitionNote`.
  - Nereden: resmigazete.gov.tr (30 Eylül 2026) veya yyegm.meb.gov.tr.
- [ ] **relAI yüksek lisans burs tutarı**
  - Neden: tutar yıllık çağrıda yazıyor; 26 Ekim'de ayrıca çıkarılmadı.
  - Şu an: `konrad-zuse-ai.json` → `programs[relai].stipend` yok.
  - Nereden: zuseschoolrelai.de/application/.
- [ ] **Avusturya burs veritabanı (`grants.at`)**
  - Neden: 26 Ekim oturumunda `grants.at` yüklenmedi; Avusturya için ayrı burs kaydı yok.
  - Şu an: `data/scholarships/` içinde Avusturya'ya özel burs dosyası yok (`at.json` ve `wu.json` / `tuwien.json` dışında).
  - Nereden: grants.at (tarayıcı veya API).
- [ ] **Fransa, Macaristan, Danimarka ve Birleşik Krallık'ın geçim kanıtı kuralları**
  - Neden: 26 Ekim'de burs/geçim araştırmasında incelenmedi.
  - Nereden: Campus France / service-public, Enter Hungary / NDGAP, nyidanmark.dk, gov.uk Student Visa sayfaları.

## Parça 2: Erasmus Mundus program sayfaları (`/burs/erasmus-mundus/<program>`)

Her maddede "Şu an" yeri `data/scholarships/erasmus-mundus.json` → `programs[<id>]` (`calls`, `note`, `detail.unverified`) ve programın ayrıntı sayfasındaki "Doğrulanamayanlar" kutusu.

- [ ] **EDISS: kendi finansmanı turunun kapanışı**
  - Neden: 7. alım duyurusu 15 Nisan 2027, SSS ve değerlendirme sayfası 14 Nisan 2027 yazıyor.
  - Şu an: `ediss.calls` → 14 Nisan, `tahmin`, çelişki notta.
  - Nereden: Studyinfo.fi'de tur açılınca ya da ediss@abo.fi.
- [ ] **DEAI: başvuru portalının açılışı, 2027 burs sayısı, seçim ağırlıkları**
  - Neden: portal 2 Kasım 2026'da yenileniyordu ("birkaç gün içinde dönecek"); burs sayısı ve puan ağırlıkları yayımlanmıyor.
  - Şu an: burs turu 20 Ekim 2026 – 11 Ocak 2027 `kesin`; ilk alımdaki "25 burs / ~3.000 başvuru" bilgisi.
  - Nereden: https://deai.ulb.ac.be/emundus/ ve deai_admissions@cs.ulb.ac.be.
- [ ] **CYBERSURE: sonuç tarihi, 2027 burs sayısı, uzmanlık–okul eşleşmesi**
  - Neden: kabul sayfası "en geç Mart", SSS "Nisan" diyor; 2027 burs sayısı yok (2026: en fazla 18); uzmanlıkların hangi okulda olduğu yalnızca şemadaki logo sırasından okundu.
  - Şu an: `cybersure.detail.tracks` (Aalto: Distributed Systems Security, DTU: Advanced Cyber & Software Assurance, Tartu: Cryptography, EURECOM: Big Data Security, KTH: Networks and Systems Security, TU Graz: Security Engineering).
  - Nereden: contact@cybersure-master.eu veya program sayfaları.
- [ ] **EMAI: 2027–29'da burs/ücret muafiyeti ve UPF TOEFL kodu 0208**
  - Neden: burs sayfası "5. dönemde çoğunlukla kendi finansmanlı öğrenci seçilecek" diyor, SSS bursların ilk dört dönemde verileceğini yazıyor; hiç burs olmayacağı açıkça yazmıyor. Kendi finansmanı başvuru ücreti ve şehir yaşam maliyetleri okunmadı. UPF kodu 0208 genel bir UPF belgesinin arama özetinden (EMAI'ye özgü değil).
  - Şu an: `emai.scholarships` = `unknown`; takvimde yalnızca kendi finansmanı turu (25 Kasım 2026 – 5 Haziran 2027); Soru-Cevap `toefl-ucretsiz-rapor` `özet`.
  - Nereden: EMAI SSS / başvuru portalı ve emai.eu@upf.edu.
- [ ] **AISS: Tallinn Üniversitesi'nin Türkiye'ye özel belge kuralı ve müfredat**
  - Neden: Tallinn'in ülkeye özel belge sayfası ve ÕIS müfredat sayfası açılmadı.
  - Nereden: https://aissprogram.eu/application-procedure/ içindeki bağlantılar, admissions@tlu.ee.
- [ ] **CoDaS: ders listesi, 2027 burs sayısı, CoDaS Premium aylık tutarı**
  - Neden: 2026–28 müfredatı ayrı belgede, okunmadı; 2027 sayıları yayımlanmadı (Premium 2025'te 208,33 €/ay).
  - Nereden: https://www.unite-codas-master.eu/programme.html, codas@aalto.fi.
- [ ] **IMLEX: 2027 burs sayısı, Türk notunun ECTS "C ortalaması" karşılığı**
  - Neden: sayfa yalnızca "en iyi adaylara tam burs" ve "en az C ortalaması" diyor.
  - Nereden: imlex@uef.fi veya değerlendirme kılavuzu.
- [ ] **Imaging: her yolun diploma adları, ders listesi, seçim ağırlıkları**
  - Neden: sitede yazmıyor ya da yol sayfalarına bakılmadı.
  - Nereden: https://www.emjm-imaging.eu/about-the-programme/ yol sayfaları, contact@emjm-imaging.eu.
- [ ] **MULTICOM: diploma türü ve kesin bursuz ücret**
  - Neden: ücret "tahmini 17.000 €/yıl"; ortak mı çoklu mu diploma verildiği net değil.
  - Nereden: hello@multicom-em.eu veya program belgeleri.
- [ ] **MIR: 2026 ve 2027 alımı, Erasmus Mundus bursu, Türk vatandaşının ücreti**
  - Neden: son duyuru 2025 kendi finansmanı alımı ("EM bursu yok"); sitede "No important dates". Ücret hâlâ eski program/partner ülke ayrımıyla (4.500 / 9.000 €).
  - Şu an: `mir.scholarships` = `unknown`, `calls` boş.
  - Nereden: mirmaster.eu / mir-candidate@univ-tln.fr.
- [ ] **IFROS: 2027–29 tarihleri ve fon türü, diplomayı veren üniversiteler**
  - Neden: sayfa "dates to be announced"; 2026'da EM bursu yoktu, yalnızca ücret indirimi.
  - Nereden: https://ifrosmaster.org/ifros-applicants.
- [ ] **MATHS-DISC: 2027 tarihleri, bursuz ücret, %75 CGPA şartının 4'lük sistemde hesabı**
  - Neden: ana sayfada hâlâ 30 Haziran 2026 yazıyor; ücret sitede yok; %75'in nasıl hesaplandığı yazmıyor (2,75/4 doğrudan oranla %68,75).
  - Nereden: mathsdisc.eu, Verona Üniversitesi başvuru portalı ve programın iletişim adresi.
- [ ] **CDE: çağrı belgesindeki 2027 burs sayısı ve İngilizce puanları**
  - Neden: resmi çağrı belgesi (PDF) okunmadı; sayfalarda yalnızca "B2/C1" yazıyor.
  - Nereden: https://master-cde.eu/admission/procedures-deadlines/calls/ → "Official call document", msc-cde@plus.ac.at.
- [ ] **SMACCs: 2027 başvurusunun açılışı, Türk vatandaşının ücret grubu, kalan burs sayısı**
  - Neden: sayfada yalnızca kapanış tarihleri var; ücret "program ülkesi 4.000 € / ilişkisiz üçüncü ülke 8.000 €" diye yazılmış, Türkiye ayrıca anılmıyor.
  - Şu an: `smaccs.selfFundedFee` = 4.000 €/yıl, notta "büyük olasılıkla, teyit ettir".
  - Nereden: smaccs.eu iletişim formu.
- [ ] **CyberMACS: dil ve GRE şartı, 2027 alımı, ücret ve İstanbul yılında aylık ödeme**
  - Neden: resmi site (`cybermacs.eu`) 30 Ekim ve 2 Kasım 2026'da açılmadı (HTTP 525 / SSL hatası). "2027 burslu alımı beklenmez" çıkarımı SRH Berlin proje bitiş tarihinden (30 Kasım 2028, 4 alım 2023–2026). (30 Ekim ve 2 Kasım kayıtları birleştirildi.)
  - Şu an: `cybermacs.scholarships` = `unknown`; bağlantı SRH Berlin sayfasına çevrildi; Soru-Cevap `erasmus-mundus-ielts` / `erasmus-mundus-gre`.
  - Nereden: cybermacs.eu (yeniden denenebilir) veya info@cybermacs.eu.
- [ ] **EMECS: 2027'de alım olup olmayacağı ve ücret tablosu**
  - Neden: site 2025 ve 2026'da alım olmadığını yazıyor, 2027 hakkında bilgi yok; ücret tablosu sayfada görüntülenmedi.
  - Nereden: https://emecs.eit.uni-kl.de/admission.
- [ ] **NeuroData: 2027'de burs var mı, kendi finansmanı ücreti, İngilizce eğitim muafiyeti**
  - Neden: ücretler sayfası "2027'den itibaren yalnızca kendi finansmanı", başvuru sayfası "burs başvurusu 15 Kasım 2026 – 5 Şubat 2027" diyor; ücret tablosu görsel olduğu için okunamadı; şartlar sayfası İngilizce eğitimi muafiyet sayıyor, başvuru sayfası sınavı zorunlu tutuyor.
  - Şu an: `neurodata.scholarships` = `unknown`, çelişki notta.
  - Nereden: neurodata.eu sayfaları veya neuro.data@biu.ac.il.
- [ ] **SECCLO, IPCV ai ve RE_PLAY sitelerine erişilemedi**
  - Neden: 26 Ekim'de Erasmus Mundus taramasında siteler açılmadığı için güncel durumu kontrol edilemedi.
  - Nereden: secclo.eu, ipcv.eu, replaymasters.eu (yeniden dene).
- [ ] **MIR, IMLEX, EMECS: referans mektubunu kim yüklüyor**
  - Neden: sayfalar biçimi (MIR: antetli, imzalı) veya PDF eki yazıyor; adayın mı hocanın mı yüklediği açık değil.
  - Şu an: Soru-Cevap `referans-cok-basvuru`.
  - Nereden: başvuru portalları veya program e-postaları (mir-candidate@univ-tln.fr, emecs@rptu.de).
- [ ] **Erasmus Mundus bursu ertelenebilir mi?**
  - Neden: EACEA veya konsorsiyum kuralı okunmadı.
  - Şu an: Soru-Cevap `kabul-erteleme`.
  - Nereden: EACEA EMJM kuralları / ilgili programın koordinatörü, burs sözleşmesi.

## Parça 2: Erasmus Mundus sonrası çalışma (`erasmus-mundus-sonrasi-is`)

- [ ] **Finlandiya, Hollanda, Belçika, Fransa, İsveç, İspanya, Estonya, Norveç, Danimarka iş arama izinleri**
  - Neden: yalnızca resmi göç dairesi sayfalarının arama özeti okundu.
  - Şu an: Soru-Cevap `erasmus-mundus-sonrasi-is` ülke tablosu (FI 2 yıl, NL 12 ay, BE 12 ay, FR 12 ay, SE 12 ay, ES 24 ay çalışma yok, EE 270 gün, NO 12 ay, DK 3 yıla kadar).
  - Nereden: migri.fi, ind.nl, dofi.ibz.be, service-public.gouv.fr (F17319), migrationsverket.se, inclusion.gob.es (Hoja 20), politsei.ee, udi.no, nyidanmark.dk.
- [ ] **Hollanda: Erasmus Mundus mezunu Hollanda'da okumadan "zoekjaar" alabilir mi?**
  - Neden: IND form ve işveren rehberlerinin özetinden; bir kaynak eski ("Erasmus Mundus Masters Course" diyor).
  - Nereden: ind.nl "Orientation year for highly educated persons" sayfası ve güncel form 7523.
- [ ] **Fransa: arama izni sırasında çalışma koşulu**
  - Neden: özete göre iş eğitimle ilgili ve aylık brüt 2.800,53 €'nun üstünde olmalı; bunun izin süresince mi, izin değişiminde mi arandığı net değil.
  - Nereden: service-public.gouv.fr F17319 ve F2229.
- [ ] **İtalya: TUI madde 39-bis.1 ve ortak derece**
  - Neden: yasa metni Brocardi'deki kopyadan okundu (Normattiva değil). "İtalya'da alınmış derece" şartının Erasmus Mundus ortak derecesine uygulanıp uygulanmadığı bulunamadı. Aynı soru Norveç ve İsveç için de geçerli.
  - Nereden: normattiva.it, ilgili Questura veya üniversitenin uluslararası ofisi.
- [ ] **Portekiz: mezuniyet sonrası arama izni (1 yıl?)**
  - Neden: yalnızca haber ve blog kaynakları bulundu; AIMA'nın resmi sayfası yok.
  - Nereden: aima.gov.pt, Lei 23/2007 madde 122.
- [ ] **Slovenya, Hırvatistan, Macaristan, Çekya, Yunanistan, Lüksemburg iş arama süreleri**
  - Neden: 3 Kasım oturumunda bakılmadı; yalnızca direktifin asgari 9 ay kuralı yazıldı.
  - Nereden: ilgili ülkelerin resmi göç sayfaları.
- [ ] **Hareketlilikle geçilen ülkelerde iş arama hakkı (madde 25/9)**
  - Neden: yalnızca Almanya (resmi: § 20 AufenthG, § 16c dahil) ve Belçika (özet) için bakıldı.
  - Nereden: Direktif 2016/801 uygulama sayfaları.
- [ ] **"Geri dönme zorunluluğu yok"**
  - Neden: kaynak Avrupa Komisyonu'nun bir ülke bilgilendirme sunumu (Ocak 2025); EACEA'nın burs sözleşmesi okunmadı.
  - Nereden: EACEA EMJM burs sözleşmesi / program rehberi.
- [ ] **Program tablosundaki son yıl ülkeleri**
  - Neden: uygulamanın Erasmus Mundus kayıtlarından alındı; bu soru için program siteleri yeniden açılmadı. MATHS-DISC ve EMECS'te hangi yılın Almanya'da geçtiği kayıtta yok.
  - Nereden: `erasmus-mundus.json` ve programların kendi hareketlilik sayfaları.

## Parça 2: Rankingler kurum notları (`data/rankings/{it,at,tr}.json`)

- [ ] **Tıp üniversitelerinde bilgisayar bilimi yüksek lisansı yok** (MedUni Wien, MedUni Graz, MedUni Innsbruck, Humanitas; San Raffaele "tıp ağırlıklı")
  - Neden: program katalogları açılmadı, genel bilgiye dayanıyor.
  - Şu an: Rankingler tablosunda kurum adının altında not.
  - Nereden: her okulun yüksek lisans program listesi.
- [ ] **ISTA (Avusturya) ve GSSI (İtalya) yalnızca doktora veriyor**
  - Neden: okul sayfaları açılmadı.
  - Şu an: Rankingler tablosunda not.
  - Nereden: ista.ac.at ve gssi.it "graduate school" sayfaları.
- [ ] **Bocconi özel üniversite, öğrenim ücretli**
  - Neden: ücret sayfası açılmadı; tutar yazılmadı.
  - Şu an: Rankingler tablosunda not.
  - Nereden: unibocconi.it ücret sayfası.
