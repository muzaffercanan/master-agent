# Doğrulanamayanlar

Resmi kaynaktan teyit edilemeyen her bilgi burada durur; sonra birlikte doğrulamak için.

**Nasıl kullanılır**

- Her madde bir onay kutusudur. Doğrulayınca `[x]` yap, tarihi ve sonucu yaz, ilgili veri veya Soru-Cevap kaydını güncelle.
- Her maddede şunlar var:
  - **Ne:** doğrulanamayan bilgi.
  - **Neden:** sayfa açılmadı mı, yalnızca arama özeti mi okundu, üçüncü taraf mı, henüz yayımlanmadı mı?
  - **Şu an:** uygulamada ne yazıyor, nerede yazıyor.
  - **Nereden:** doğrulamak için bakılacak yer.
- "Arama özeti" şu demek: resmi sayfanın kendisi açılmadı, ama arama motorunun o sayfadan aktardığı metin okundu. Büyük olasılıkla doğrudur ama tam metinle teyit edilmedi.

---

## 12 Kasım 2026: TOEFL ücretsiz skor raporları (Soru-Cevap `toefl-ucretsiz-rapor`)

- [ ] **Koç'un TOEFL kodu (0163 mü 0668 mi) ve ETS raporu şartı**
  - Neden: Fen Bilimleri Enstitüsü şart sayfası kod ve gönderim yöntemi yazmıyor; iki kod ve "öğrenci kopyası geçersiz" ifadesi Koç sayfalarının arama özetinden.
  - Şu an: Soru-Cevap rapor tablosunda `özet`; `koc.json` → `english.note` iki kodu da anıyor.
  - Nereden: Koç Fen Bilimleri Enstitüsü (e-posta) veya ETS hesabında okul adıyla arama.
- [ ] **ODTÜ'nün lisansüstü başvuruda ETS raporunu zorunlu tutup tutmadığı**
  - Neden: YDYO TOEFL sayfası yalnızca kodu (0692) ve ETS çevrimiçi doğrulamasını yazıyor.
  - Şu an: `odtu.json` notları ve Soru-Cevap "kod var, ETS'ye bakıyor".
  - Nereden: ODTÜ bahar 2026-27 lisansüstü ilanı (Aralık).
- [ ] **RWTH: kod 8504 ve "asıl rapor ETS'den gelmeli"**
  - Neden: eski bir RWTH rehberinin ve Bonn b-it SSS'sinin arama özeti; Bonn sayfası 404 verdi, RWTH'nin güncel dil sayfası kod yazmıyor.
  - Şu an: Soru-Cevap rapor tablosu, `özet`.
  - Nereden: RWTH International Office → language requirements / enrolment.
- [ ] **UPF (EMAI) kodu 0208**
  - Neden: UPF'nin genel bir belgesi, arama özeti; EMAI'ye özgü değil.
  - Şu an: Soru-Cevap rapor tablosu, `özet`.
  - Nereden: EMAI SSS veya başvuru portalı.
- [ ] **Yurt dışı programların ETS raporu isteyip istemediği**
  - Neden: TU Wien, JKU, WU, Padova, Sapienza, UniBo, Pisa, TU Dresden, Tübingen ve EMAI dışındaki Erasmus Mundus programlarının sayfalarına bu soru için bakılmadı.
  - Şu an: Soru-Cevap "Diğerleri" satırı, `doğrulanamadı`.
  - Nereden: her programın başvuru sayfası ("official score report", "ETS code").
- [ ] **Hacettepe, GSÜ ve TOBB ETÜ'nün TOEFL belgesini nasıl istediği**
  - Neden: bu soru için sayfaları açılmadı.
  - Şu an: liste tablosunda yalnızca eşikler (atlas kaydı).
  - Nereden: ilgili enstitülerin bahar 2026-27 ilanları.

## 11 Kasım 2026: ABD'de doğrudan doktora ve bloke hesapsız yollar (Soru-Cevap `abd-dogrudan-doktora`, `bloke-hesapsiz-yollar`)

- [ ] **Son iki yıl not ortalaması (2,30–2,59)**
  - Neden: `profil/transkript.json`'dan benim hesabım; ABD okulları ve WES farklı hesaplayabilir.
  - Şu an: Soru-Cevap `abd-dogrudan-doktora`, not tablosu (`hesap`).
  - Nereden: hedef okulun kendi GPA hesap kuralı veya WES değerlendirmesi.
- [ ] **Purdue CS son günü (1 Aralık)**
  - Neden: resmi SSS sayfası tarihsiz, yalnızca arama özeti.
  - Şu an: takvim tablosunda `özet`.
  - Nereden: cs.purdue.edu → graduate admission FAQ.
- [ ] **I-20'de asistanlık mektubunun yeterliliği**
  - Neden: Minnesota, Buffalo, Portland State sayfaları yalnızca arama özetinden.
  - Şu an: "Yakının söylediği doğru mu?" bölümü, `özet`.
  - Nereden: kabul alınan okulun uluslararası öğrenci ofisi (ISSS) sayfası.
- [ ] **ABD'de Güz 2026 doktora kabullerinde %15 düşüş (AAU)**
  - Neden: AAU sayfası 403 verdi; Washington Post ve arama özeti üzerinden.
  - Şu an: "2026'daki ortam", `özet`.
  - Nereden: aau.edu newsroom.
- [ ] **ABD giriş kısıtlamaları listesinde Türkiye'nin olmaması**
  - Neden: kaynak Aralık 2025 tarihli bir üniversite sayfası; Kasım 2026'da değişmiş olabilir.
  - Şu an: "2026'daki ortam", `özet`.
  - Nereden: travel.state.gov, Federal Register.
- [ ] **ABD F-1 vize randevusu bekleme süreleri (Ankara, İstanbul)**
  - Neden: güncel resmi veri bulunamadı.
  - Şu an: cevapta "bulamadım" yazıyor.
  - Nereden: travel.state.gov → Visa Appointment Wait Times.
- [ ] **Fulbright Türkiye 2027–28 son günü (Nisan 2026)**
  - Neden: bir üniversitenin sunumundan; fulbright.org.tr okunmadı.
  - Şu an: takvim bölümünde `özet`.
  - Nereden: fulbright.org.tr.
- [ ] **ISTA doktora maaşı ve iş sözleşmesi**
  - Neden: resmi başvuru sayfası maaşı yazmıyor; iş sözleşmesi bilgisi üçüncü taraf ilanlardan.
  - Şu an: cevapta yalnızca "tam fonlu" yazıyor.
  - Nereden: phd.ista.ac.at, ISTA iş ilanları.
- [ ] **Saarbrücken Graduate School başvuru tarihleri ve bursun vizede geçerliliği**
  - Neden: tarihler arama özetinden; mali sayfa 2022 tarihli; bursun geçim kanıtı sayılıp sayılmadığı yazmıyor.
  - Şu an: tabloda burs `resmi`, tarih `özet`.
  - Nereden: graduateschool-computerscience.de → Admission; okulun kabul ofisi.
- [ ] **Avusturya kefalet beyanı (Haftungserklärung): Almanya'da yaşayan kefil ve onay yeri**
  - Neden: OeAD "AB'de yaşayan biri" diyor, oesterreich.gv.at ikamet şartı yazmıyor; belgenin Almanya'daki Avusturya temsilciliğinde onaylatılıp onaylatılamayacağı ve gereken gelir bulunamadı.
  - Şu an: Soru-Cevap `bloke-hesapsiz-yollar`, "Babanın Almanya'daki geliri".
  - Nereden: migration.gv.at; Viyana MA 35; BMI Haftungserklärung formu.
- [ ] **Mavi Kart 2026 maaş sınırları (50.700 € ve 45.934,20 €)**
  - Neden: make-it-in-germany.com bot engeli verdi; danışmanlık siteleri ve arama özeti.
  - Şu an: `bloke-hesapsiz-yollar` tablosu, `özet`.
  - Nereden: make-it-in-germany.com (tarayıcıda), BMI duyurusu.
- [ ] **Mavi Kartla yüksek lisans okumak ve Erasmus+ değişiminde vize para kanıtı**
  - Neden: incelenmedi.
  - Şu an: cevapta "bakmadım" yazıyor.
  - Nereden: § 18g AufenthG; Türkiye'deki Alman temsilciliklerinin değişim öğrencisi sayfası.
- [ ] **2026-ALES/3 tarihi (29 Kasım 2026)**
  - Neden: haber sitelerinden; ÖSYM takvimi okunmadı.
  - Şu an: iki cevapta da geçiyor.
  - Nereden: osym.gov.tr sınav takvimi.

## 11 Kasım 2026: Master'da asistanlık ve bloke hesap (Soru-Cevap `master-asistanlik`)

- [ ] **İtalya: öğrenci izniyle çalışma sınırı (haftada 20 saat, yılda 1.040 saat)**
  - Neden: INPS belgesi `curl` ile HTML döndü, Çalışma Müfettişliği (INL) notu indirilemedi; yalnızca arama özeti ve ikincil siteler.
  - Şu an: Soru-Cevap `master-asistanlik`, "Ülke ülke master öğrencisi işleri" tablosu, `özet` etiketiyle.
  - Nereden: INL notu 24.05.2022 n. 1074; D.P.R. 394/1999 md. 14/4 (normattiva.it).
- [ ] **İtalya: PoliMi dışındaki okulların öğrenci işi (collaborazioni) ücretleri**
  - Neden: bu soru için yalnızca PoliMi 2026/27 ilanı okundu.
  - Şu an: cevapta yalnızca PoliMi örneği var.
  - Nereden: UniBo, PoliTo, Padova, Sapienza, Pisa, Trento "collaborazioni studentesche / 150 ore" ilanları.
- [ ] **Avusturya: üniversitedeki öğrenci işi için AMS çalışma izni gerekir mi?**
  - Neden: OeAD genel olarak haftada 20 saate kadar izin gerektiğini yazıyor; AuslBG'deki bilim/araştırma istisnasının öğrenci çalışanlarını kapsayıp kapsamadığı incelenmedi.
  - Şu an: cevap "işveren AMS'ten izin alıyor" diyor.
  - Nereden: AuslBG § 1 Abs. 2 (ris.bka.gv.at), TU Wien personel birimi.
- [ ] **Avusturya: oturum izni uzatılırken geçim kanıtı yeniden isteniyor mu?**
  - Neden: OeAD sayfasının uzatma bölümü para şartını yazmıyor.
  - Şu an: cevapta yalnızca ilk başvuru için iş gelirinin kabul edildiği yazıyor.
  - Nereden: Viyana MA 35 sayfası.
- [ ] **Avusturya: studentische Mitarbeiter ücreti (haftada 10 saat 689,80 €)**
  - Neden: tutar toplu sözleşmenin § 49 Abs. 5 kuralından (IIIa'nın yarısı) ve Innsbruck Tıp Üniversitesi personel temsilciliğinin 2026 tablosundan (IIIa giriş 2.759,20 €) hesaplandı; TU Wien'in bir ilanının arama özeti aynı tutarı veriyor, açık bir TU Wien ilanı okunamadı (ilanlar kapalıydı).
  - Şu an: Soru-Cevap tablosunda `resmi` (sözleşme metni + tablo).
  - Nereden: jobs.tuwien.ac.at → açık "Studentische Mitarbeiter_in" ilanı.
- [ ] **Almanya: Berlin dışındaki yabancılar dairelerinde uzatmada iş sözleşmesi**
  - Neden: Berlin açıkça "Arbeitsvertrag über Nebenjob" sayıyor; Münster ve Karlsruhe saymıyor ama listeleri "örneğin" diye başlıyor; Münih'in öğrenci uzatma sayfası okunmadı.
  - Şu an: cevap "şehrin yabancılar dairesine önceden sor" diyor.
  - Nereden: hedef şehirlerin (Münih, Karlsruhe, Dresden, Darmstadt…) yabancılar dairesi sayfaları.
- [ ] **Almanya: 2027 bloke hesap tutarı**
  - Neden: BAföG reformu 12 Ağustos 2026'da kabineden geçti (kira payı 1 Nisan 2027'de 440 €, temel ihtiyaç kış 2027/28'de 503 €), Meclis'te; yasa çıkmadı. ≈ 1.052 € ve ≈ 1.080 €/ay benim hesabım (sigorta payları değişmez varsayımıyla).
  - Şu an: `de.json` → `proofOfFunds.note`, Soru-Cevap `master-asistanlik`; uygulamada tutar hâlâ 992 €/ay (doğru, 2026 için).
  - Nereden: BAföG değişiklik yasasının Federal Resmî Gazete'deki metni; Auswärtiges Amt / digital.diplo.de tutar sayfası.
- [ ] **Almanya: Werkstudent ücretlerinin HiWi'den yüksek olduğu ve HiWi ilanlarının kayıttan sonra açıldığı**
  - Neden: genel gözlem, kaynakla teyit edilmedi.
  - Şu an: Soru-Cevap `master-asistanlik`.
  - Nereden: Bundesagentur für Arbeit Entgeltatlas; üniversitelerin HiWi ilan sayfaları.

## 10 Kasım 2026: tarihe bağlı veri işleri (bahar ilanları, dönem ücretleri)

- [ ] **JKU Artificial Intelligence: yabancı diplomayla 2027 yazı için son başvuru günü**
  - Neden: JKU'nun tarihler sayfası yüksek lisans genel kayıt dönemini 7 Ocak – 31 Mart 2027 veriyor ama "eğitim geçmişine göre özel son günler olabilir" diyor; ayrıntı sayfası (register-to-enroll) içeriğini betikle yüklüyor, `curl` ile boş geldi, uygulama içi tarayıcı jku.at'a gidemedi. Üçüncü taraflar 31 Ekim ve 30 Kasım 2026 diyor.
  - Şu an: `jku.json` → yaz 2027 turu 2026-10-31, `tahmin`; not güncellendi.
  - Nereden: JKU Admissions Office (kabul ofisine e-posta) ya da register-to-enroll sayfası elle açılarak.
- [ ] **ODTÜ, Hacettepe ve Galatasaray bahar 2026-27 başvuru tarihleri**
  - Neden: henüz yayımlanmadı. ODTÜ FBE duyuruları ve Enformatik Enstitüsü sayfası (hâlâ güz afişi), Hacettepe FBE ve Bilişim Enstitüsü ana sayfaları, GSÜ FBE duyuruları 10 Kasım'da okundu.
  - Şu an: ODTÜ 24 Kasım – 19 Aralık 2026 ve Hacettepe 4–25 Ocak 2027 `tahmin` (geçen yılın takvimi); GSÜ'de tur yok, alım `unknown`.
  - Nereden: aynı sayfalar; ODTÜ için Kasım'ın ikinci yarısı.
- [ ] **HU Berlin dönem katkı payı**
  - Neden: resmi ücret tablosu (PDF) Anubis bot korumasının arkasında; arama özetinde 2026/27 kışı toplamı 234,80 € görünüyor, belge okunamadı.
  - Şu an: `hu-berlin.json` → `costs.note`, tutar boş.
  - Nereden: hu-berlin.de → Semesterbeiträge und -gebühren 2026 WiSe (tarayıcıda elle).
- [ ] **RPTU dönem katkı payı**
  - Neden: resmi sayfa bulunamadı (denenen adresler 404); üçüncü taraf 2026/27 kışı için 381,80 € yazıyor.
  - Şu an: `rptu.json` → Actuarial and Financial Mathematics'te `semesterFee` yok.
  - Nereden: rptu.de Semesterbeitrag / Rückmeldung sayfası.
- [ ] **Bonn 2027/28 kışı başvuru tarihleri**
  - Neden: bölüm sayfası "daha sonra duyurulacak" diyor (10 Kasım 2026).
  - Şu an: `bonn.json` → üç programda kış 2027-28 turu boş, `tahmin`; bu yüzden AI programında yaklaşan tarih görünmüyor.
  - Nereden: informatik.uni-bonn.de → Deadlines at a glance.
- [ ] **ODTÜ: program bazlı EPE eşikleri**
  - Neden: FBE program sayfalarında Bilgisayar Müh. ve Yöneylem Araştırması tablosu dolu (EPE 65), ama Yazılım Müh., Yapay Zekâ Müh., Veri ve Karar Bilimi ve Robotik tabloları 10 Kasım 2026'da boştu. Enformatik Enstitüsü sayfası program eşiği yazmıyor, Uygulamalı Matematik Enstitüsü'ne bakılmadı.
  - Şu an: `odtu.json` → okul düzeyinde TOEFL 79 (ÖİDB tablosundaki lisansüstü asgari eşik, EPE 65 karşılığı); program yükseltmiş olabilir.
  - Nereden: bahar başvuruları açılınca fbe.metu.edu.tr program sayfaları; ii.metu.edu.tr ve iam.metu.edu.tr ilanları.
- [ ] **İTÜ: Bilgisayar dışındaki programların dil eşikleri**
  - Neden: SİS kontenjan ve şart sayfaları (`sis.itu.edu.tr/onkayitlar`) bağlantı kurmuyor (10 Kasım 2026).
  - Şu an: `itu.json` → sekiz programda sayısal İngilizce şartı yok; üç bilgisayar programında YDS 65 / TOEFL 78.
  - Nereden: 30 Kasım 2026'da başvuru açılınca SİS program tabloları.
- [ ] **TOBB ETÜ Bilgi Güvenliği ve diğer programların taban puanları**
  - Neden: FBE sayfasındaki taban puan tablosundan yalnızca Bilgisayar Mühendisliği okundu ve işlendi; Bilgi Güvenliği için ayrı tablo görülmedi.
  - Şu an: `tobb.json` → iki programda şart kaydı yok.
  - Nereden: etu.edu.tr → Fen Bilimleri Enstitüsü → Başvuru Bilgileri.
- [ ] **Hacettepe Bilgisayar Mühendisliği: bahar 2026-27 ölçütleri**
  - Neden: işlenen eşikler (GNO 2,8; ALES 60; YDS 70 / TOEFL 84) 2026-27 güz koşullar belgesinden; bahar belgesi henüz yok.
  - Şu an: `hacettepe.json` → `bilgisayar-muhendisligi.requirements`.
  - Nereden: FBE başvuru işlemleri sayfası, bahar ilanı.
- [ ] **Konstanz dönem katkı payı (toplam)**
  - Neden: resmi sayfalardan yalnızca öğrenci birliği payı (14 €) okundu; Seezeit ve idari pay sayfası bulunamadı.
  - Şu an: `konstanz.json` → tutar boş. (Aşağıdaki 5 Kasım maddesiyle aynı konu.)
  - Nereden: uni-konstanz.de Rückmeldung sayfası.
- [ ] **PoliTo ve Sapienza 2027/28 çağrıları**
  - Neden: PoliTo'nun yabancı diploma sayfası 10 Kasım 2026'da hâlâ 2026/27 takvimini gösteriyor; Sapienza'nın sayfası `curl`'e 403 döndü, bakılamadı.
  - Şu an: `polito.json` 1. çağrı 19 Aralık 2026 – 29 Ocak 2027 ve `sapienza.json` 22 Aralık 2026'dan itibaren, ikisi de `tahmin`.
  - Nereden: polito.it → applicants with a non-Italian qualification; uniroma1.it uluslararası kabul sayfası (tarayıcıyla).
- [ ] **Erasmus Mundus: tarihi olmayan altı program**
  - Neden: 10 Kasım 2026'da siteler okundu. IFROS "2027–2029 başvuruları henüz açılmadı" diyor; CYBERUS 2026'da alımı durdurdu, 2027'de başka adla döneceğini yazıyor; EMECS son olarak 2024/25 tarihini gösteriyor; MIR, MATHS-DISC ve CyberMACS sayfalarında 2027 tarihi yok.
  - Şu an: `erasmus-mundus.json` → bu programlarda `calls` boş.
  - Nereden: program siteleri, Kasım sonu – Aralık 2026.
- [ ] **UniBo AI 2027/28 çağrısı**
  - Neden: kayıt sayfası 10 Kasım 2026'da hâlâ 2026/27 çağrısını gösteriyor.
  - Şu an: `unibo.json` → 1. tur 27 Kasım 2026 – 14 Ocak 2027, `tahmin`. PoliTo ve Sapienza 2027/28 çağrılarına bu turda bakılmadı.
  - Nereden: corsi.unibo.it → Artificial Intelligence → How to enrol (çağrı PDF'i).
- [ ] **Şehir düzeyinde aylık yaşam giderleri (`livingPerMonth`) ve eksik başvuru ücretleri (`applicationFee`)**
  - Neden: `costs.livingPerMonth` alanı 39 okul kaydında boş; yalnızca ülke düzeyinde vize finansman tutarları (`de`: 992 €/ay, `at`: 778,51 / 1.430,12 €/ay, `it`: 500,52 €/ay) ve Erasmus Mundus program detaylarında tahmini şehir aralıkları var. Resmi üniversite yaşam maliyeti sayfaları her okul için ayrı ayrı doğrulanmadı.
  - Şu an: `npm run audit-data` (`no-living-cost`) ile izleniyor; `CostBox` yalnızca kayıtlı `applicationFee` ve `livingPerMonth` varsa gösteriyor.
  - Nereden: her üniversitenin uluslararası öğrenci yaşam maliyeti (Cost of living) sayfası.
- [ ] **Yurt dışı 41 programda alan bazlı AKTS (`ects.areas`) dağılımı**
  - Neden: resmi yönetmelikte (Prüfungsordnung / Zugangsordnung) sayısal alt-alan AKTS kırılımı vermeyen veya henüz yönetmeliği tek tek taranmamış 41 yurt dışı programında `ects.areas` boş; genel beklenti `ects.note` veya `requirements.note` içinde metin olarak yazılı.
  - Şu an: `npm run audit-data` (`no-ects-areas`) ile listeleniyor.
  - Nereden: ilgili bölümlerin kabul/sınav yönetmelikleri (Zulassungsordnung / FPSO).
- [ ] **Türk okullarında birleşik `"Tezli YL · Doktora"` (`["master-thesis", "phd"]`) kayıtları (32 program)**
  - Neden: enstitü sayfaları yüksek lisans ve doktora programlarını aynı başlık altında listelediği için 32 program tek kayıtta birleşik tutuluyor; doktora için ayrı ALES/GNO/dil taban puanı olan bölümlerde eşikler yüksek lisans tabanına göre girilmiş durumda.
  - Şu an: `npm run audit-data` (`combined-tr-levels`) ile izleniyor.
  - Nereden: ilgili enstitülerin (ODTÜ, İTÜ, Hacettepe, Boğaziçi, Koç, Bilkent, Sabancı, Özyeğin, TOBB ETÜ) doktora başvuru koşul tabloları.

## 5 Kasım 2026: Transkript (`profil/transkript.json`, `profil/transkript.md`)

Transkript PDF'i ders ders metne çevrildi. Kredi toplamı (240), ortalamaya katılan kredi (227), puan (625,30) ve GNO (2,75) transkriptin son satırıyla aynı çıktı. "Şu an" yeri: `profil/` (git dışı, yalnızca Claude okur).

- [x] **Transkriptteki "Kredi" sütununun AKTS olduğu**
  - 5 Kasım 2026: kullanıcı Özyeğin kredilerinin AKTS olduğunu teyit etti (resmi belgeyle değil, kendi bilgisiyle). AKTS kabul edildi.
  - Neden: transkript birimi yazmıyor. Özyeğin'in kendi PDF'leri yalnızca CS 201, CS 202 ve CS 440 için aynı sayıyı (6) AKTS olarak veriyor; toplamın 240 olması da uyumlu. Diğer dersler tek tek teyit edilmedi.
  - Nereden: Özyeğin Bilgisayar Mühendisliği müfredat sayfası veya öğrenci işlerinden İngilizce transkript / Diploma Supplement (AKTS'yi açıkça yazar).
- [ ] **Derslerin İngilizce adları**
  - Neden: 10 dersin adı Özyeğin PDF'lerinden alındı (`nameEnOfficial: true`); geri kalanı Claude çevirisi.
  - Nereden: resmi İngilizce transkript. Başvuruda programlar bu adları görecek.
  - 5 Kasım 2026: Özyeğin AKTS ders kataloğundan (sis.ozyegin.edu.tr) 17 ders daha teyit edildi; MATH 103/104'ün adı "Calculus for Engineering I/II", CS 401/402'ninki "Computer Science Senior Project I/II" olarak düzeltildi. Açık kalan 8 ders: ENG 101, ENG 102, ENG 303, CS 300, CS 400, CS 394, CS 395, BUS 102. CS 394 ve CS 395 katalogda yok.
- [ ] **Ders tanımlarının alındığı yıl**
  - Neden: katalog bugünkü tanımı gösteriyor; dersin alındığı yıldaki (2021–2026) tanım farklı olabilir.
  - Şu an: `profil/ders-tanimlari.md`.
  - Nereden: başvuru için Özyeğin öğrenci işlerinden onaylı ders içerikleri (syllabus) istenebilir.
- [ ] **Takım bitirme projesinin "bitirme tezi" sayılması**
  - Neden: CS 401/402 katalogda takım projesi; Bonn (12 AKTS, bilimsel tez), Würzburg (10 AKTS), Heidelberg DCS ve KIT CDS tez istiyor. Programların bunu nasıl değerlendirdiği yazılı değil.
  - Şu an: `profil/ders-uyumu.md`.
  - Nereden: programların kabul yönetmeliği veya program koordinatörüne e-posta.

## 5 Kasım 2026: Finans / quant programları (Kiel, Ulm, Konstanz, HU Berlin, FIM, Goethe MSQ, RPTU, WU, PoliMi, UniBo)

İlk ön taramadaki maddeler aynı gün resmi sayfalardan araştırıldı ve atlasa eklendi. Resmi sayfadan okunanlar: Kiel program sayfası ve İngilizce sınav yönetmeliği (FPO 2021/2025), Ulm başvuru sayfası + kabul ofisi sayfası + Zulassungssatzung 2022, Konstanz program sayfası, stat.de kabul/SSS/uzmanlık sayfaları ve 2026 sunumu, HU uluslararası başvuru sayfası, TUM FIM program ve başvuru sayfaları, GSEFM başvuru/son gün/ücret sayfaları, RPTU AFM ve Graduate School sayfaları, WU genel bakış/şartlar/son günler/ücret sayfaları, PoliMi program sayfası ve 2025/26 öğretim yönetmeliği, UniBo QF başvuru sayfası ve 2026/27 kabul çağrısı, Avrupa Konseyi antlaşma tablosu (Lizbon Sözleşmesi). "Şu an" yeri: `data/universities/de/{kiel,ulm,konstanz,hu-berlin,tum,goethe,rptu}.json`, `data/universities/at/wu.json`, `data/universities/it/{polimi,unibo}.json`.

- [x] **Kiel Quantitative Finance: kabul şartı ve başvuru yolu**
  - 5 Kasım 2026: program sayfası ve FPO §6 okundu. İngilizce; not ≤ 2,5; 35 ECTS iktisat + nicel temel, bunun en az 20'si nicel. Yurt dışı lisansla uni-assist; kış 1 Nisan – 31 Mayıs, yaz 1 Ekim – 30 Kasım. DAAD'daki 15 Ocak tarihi resmi sayfayla çelişiyor; erken tarih (30 Kasım) yazıldı.
- [x] **Kiel dönem katkı payı**
  - 10 Kasım 2026: AStA Kiel'in Semesterbeitrag sayfası okundu. 2026/27 kışı 403 € (226,80 € bilet + 89 € Studierendenwerk + 60 € idari + 22,10 € öğrenci birliği + 3,20 € + 1,90 €). `kiel.json` → `costs.semesterFee`.
- [x] **Ulm M.Sc. Finance: AB dışı ücret ve kabul şartı**
  - 5 Kasım 2026: Zulassungssatzung ve kabul ofisi sayfası okundu. Yalnızca kış, yasal son gün 15 Mart; uni-assist; TOEFL 72 / IELTS 5,5, İngilizce lisans muaf; CS lisansı "genelde uygun". AB dışı 1.500 €/dönem Baden-Württemberg kuralı (ülke dosyasında `kesin`).
- [ ] **Ulm not eşiği: 0–5 ölçeğinden Alman notuna eşleme**
  - Neden: yönetmelik "0 (mangelhaft) – 5 (sehr gut) ölçeğinde en az 3,5" diyor ama eşleme yöntemini yazmıyor. Doğrusal varsayımla ≈ Alman 2,2 (Claude hesabı).
  - Şu an: `ulm.json` → `finance.requirements.gpa.note`.
  - Nereden: mscfinance@uni-ulm.de'ye transkriptle ön kontrol isteği.
- [x] **Ulm toplam dönem katkı payı**
  - 10 Kasım 2026: üniversitenin ücret sayfası okundu. 2027 yazı için 192 € (80 € idari + 92 € Studierendenwerk + 20 € öğrenci birliği). `ulm.json` → `costs.semesterFee`.
- [ ] **Ulm başvuru açılış günü**
  - Neden: kabul ofisi 4 Şubat, program sayfası "1 Şubat'tan itibaren bekleniyor" diyor.
  - Şu an: `ulm.json` → kış turu açılışı 2027-02-04.
  - Nereden: Şubat 2027'de başvuru portalı.
- [x] **Konstanz M.Sc. Mathematical Finance: dil ve kabul şartı**
  - 5 Kasım 2026: program sayfası okundu. Dersler hocaya göre Almanca veya İngilizce; not ≤ 3,0; matematik (50,5 ECTS) ve iktisat/finans (50 ECTS) denkliği; matematik telafisi gerekirse Almanca belgesi şart. Yaz 25 Kasım – 15 Mart, kış 7 Mayıs – 15 Eylül. Türkiye Lizbon Sözleşmesi'ne 2007'den beri taraf (Avrupa Konseyi tablosu: imza 01.12.2004, onay 08.01.2007, yürürlük 01.03.2007), bu yüzden GRE gerekmiyor.
- [ ] **Konstanz dönem katkı payı**
  - Neden: yalnızca Seezeit payı (115 €) arama özetinden.
  - Şu an: `konstanz.json` → `costs.note`, tutar boş.
  - Nereden: uni-konstanz.de semester fee sayfası.
- [x] **HU Berlin M.Sc. Statistics: öğretim dili ve finans uzmanlığı**
  - 5 Kasım 2026: stat.de okundu. Almanca B1 ve İngilizce B1 zorunlu; derslerin çoğu İngilizce, Stochastik I Almanca. NC: 2024/25'te birleşik not 1,88'den iyi olmalıydı. Yalnızca kış girişi.
- [ ] **HU Statistics 2027/28 başvuru tarihleri (uluslararası)**
  - Neden: 2026/27 penceresi (18 Mayıs – 14 Haziran) bir yıl kaydırıldı (`tahmin`); uni-assist ile başvuranların son günü ayrıca okunmadı. HU dönem katkı payı okunmadı (sayfa bot kontrolünde).
  - Şu an: `hu-berlin.json` → `statistics.intakes`.
  - Nereden: HU "Termine & Fristen" sayfası (Mart–Nisan 2027).
- [x] **FIM (Finance & Information Management): GMAT, ücret, yer**
  - 5 Kasım 2026: TUM program ve başvuru sayfası okundu. Kabul ve kayıt TUM'da, eğitim Münih'te; AB dışı 6.000 €/dönem (2027/28 kışından itibaren bu kademe 6.800 €). GMAT Türkiye diploması için isteğe bağlı; GRE kabul edilmiyor. Bireysel yazı örneği şart. Atlasa `tum.json` altına eklendi.
- [ ] **Goethe Money, Macro and Finance: GRE/GMAT ve TOEFL**
  - Neden: üçüncü taraf (Mastersportal: TOEFL 95; StudyQA: TOEFL 100). Öneri dışı bırakıldığı için araştırılmadı, atlasa eklenmedi.
  - Nereden: uni-frankfurt.de "money-macro-and-finance-master".
- [ ] **KIT HECTOR Financial Engineering ve RPTU Financial Engineering (uzaktan) ücretleri**
  - Neden: HECTOR'un 36.000 € toplamı resmi SSS'den arama özeti; RPTU uzaktan programın 1.990–2.300 €/dönem ücreti üçüncü taraf. Öneri dışı bırakıldığı için araştırılmadı, atlasa eklenmedi.
  - Nereden: hectorschool.kit.edu "tuition and fees"; rptu.de Fernstudium Financial Engineering.
- [x] **WU Wien Quantitative Finance, PoliMi Mathematical Engineering, UniBo Quantitative Finance**
  - 5 Kasım 2026: üçü de resmi sayfalardan okundu ve atlasa eklendi.
- [ ] **WU kabul depozitosu tutarı**
  - Neden: son günler sayfası depozitoyu anıyor ama tutarı yazmıyor.
  - Şu an: `wu.json` → `costs.note`.
  - Nereden: WU "Application guide" veya kabul teklifi e-postası.
- [ ] **PoliMi Mathematical Engineering 2026/27 kabul şartları**
  - Neden: okunan yönetmelik 2025/26 tarihli; 2026/27'den itibaren yeni sistemin (DM 96/2023) yönetmeliği geçerli ve o metin okunmadı. 60 ECTS matematik + 25 ECTS mühendislik şartı eski metinden.
  - Şu an: `polimi.json` → `mathematical-engineering.requirements.ects`.
  - Nereden: PoliMi program sayfası → "Programme Educational Regulations" (2026/27).
- [ ] **UniBo Quantitative Finance azami öğrenim ücreti ve 2027/28 tarihleri**
  - Neden: çağrı yalnızca "programa göre değişen azami tutar" diyor, QF'nin tutarı bulunamadı. 2027/28 tarihleri 2026/27 çağrısından kaydırıldı (`tahmin`).
  - Şu an: `unibo.json` → `quantitative-finance.costs` ve `intakes`.
  - Nereden: unibo.it/tuitionfees tablosu; 2027/28 kabul çağrısı (Şubat 2027 civarı).

## 5 Kasım 2026: TOEFL/IELTS bölüm alt sınırları (Soru-Cevap `bolum-esikleri`)

Resmi sayfadan okunanlar: TU Dresden CS, RWTH dil şartları PDF'i, TU Berlin Fak. IV tablosu, Bonn, Saarland (SIC), Tübingen ML, TU Wien, Heidelberg Scientific Computing, Boğaziçi YADYOK. "Şu an" yeri: `src/content/qa/2026-11-05.tsx`; RWTH, Heidelberg ve TU Dresden notları `data/universities/de/`.

- [ ] **JKU bölüm şartları**
  - Neden: sayfa özetleyicisinden; jku.at uygulama içi tarayıcıda açılmıyor.
  - Şu an: eski 88 / her bölüm 22; yeni 4,5 (konuşma ≥ 4); IELTS her bölüm 6,5.
  - Nereden: jku.at → Language Proficiency in English.
- [ ] **TU Braunschweig DS TOEFL bölüm puanları (24/22/25/24)**
  - Neden: yalnızca DAAD kaydında; programın özel kabul yönetmeliği bulunamadı.
  - Nereden: TU Braunschweig Data Science "Admission Regulations" (Besondere Zulassungsordnung).
- [ ] **Boğaziçi yüksek lisans dil eşikleri (TOEFL 79 / yazma 22; IELTS 6,5 / yazma 6,5)**
  - Neden: bulunan resmi belge 2017 tarihli; YADYOK'un 12 Haziran 2026 kuralı (her bölüm 4,5) lisans için.
  - Nereden: Boğaziçi enstitü ilanı (bir sonraki dönem).
- [ ] **RWTH Media Informatics ve HCIS'in dil kuralı**
  - Neden: RWTH dil PDF'indeki tablo düzeni yüzünden satırları okunamadı; § 3 Abs. 9 (TOEFL 90 / 4,5, IELTS 6,0) varsayıldı.
  - Şu an: `rwth.json` → `english.ielts: 6, toefl: 90` ve notta bu varsayım yazıyor.
  - Nereden: sc.informatik.rwth-aachen.de veya programın sınav yönetmeliği.
- [ ] **Bölüm şartı olmadığı yalnızca kayıtların sessizliğinden çıkarılan okullar**
  - Neden: Mannheim, Passau, Freiburg, TU Darmstadt, Stuttgart INFOTECH, FU Berlin, FAU IIS, Bochum, Hannover, Heidelberg DCS/MMLDS, İtalyan ve Türk okulları bu soru için yeniden açılmadı.
  - Nereden: her programın dil şartı sayfası.
- [ ] **EMAI ve TU Braunschweig'ın eski ölçekteki bölüm şartlarının yeni ölçek karşılığı**
  - Neden: programlar yazmıyor.
  - Nereden: program koordinatörleri.

## 4 Kasım 2026: Rankingler, İtalya / Avusturya / Türkiye tabloları (`data/rankings/{it,at,tr}.json`)

Sıraların hepsi yayıncının kendi verisinden okundu: THE ve THE CS veri dosyası (THE CS canlı sayfayla tekrar kontrol edildi), QS ve U.S. News'in sitedeki veri servisi, ShanghaiRanking API'si, CSRankings sayfası. Tarayıcıdan aktarılan 15 liste kaynakla bayt bayt karşılaştırıldı. Aşağıdakiler kurum notlarıdır; bu oturumda resmi sayfadan okunmadı, genel bilgiye dayanıyor.

- [ ] **Tıp üniversitelerinde bilgisayar bilimi yüksek lisansı yok** (MedUni Wien, MedUni Graz, MedUni Innsbruck, Humanitas; San Raffaele "tıp ağırlıklı")
  - Neden: program katalogları açılmadı.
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

## 4 Kasım 2026: Babanın garantörlüğü (taahhütname) ve kısmi bloke hesap (Soru-Cevap `garantor-baba`)

Resmi sayfadan okunanlar: Leipzig Yabancılar Dairesi bilgi notu (Ocak 2026), Münih ve Berlin'in taahhütname sayfaları, 2026 haciz tablosu (BGBl. 2026 I Nr. 80), Dışişleri bloke hesap sayfası, Managua temsilciliği. "Şu an" yeri: `src/content/qa/2026-11-04.tsx`.

- [ ] **Gereken net maaş tablosu (3.010 / 4.170 / 4.925 / 5.260 / 5.525 €)**
  - Neden: benim hesabım (Münih'in 992 € kuralı + 2026 haciz tablosu). Diğer şehirler farklı yöntem kullanabilir; Berlin'in Merkblatt LEA 5010'u bot engeli (429) yüzünden açılamadı.
  - Nereden: babanın şehrinin yabancılar dairesi; berlin.de/einwanderung Merkblatt 5010.
- [ ] **Taahhütnamenin konusu olan çocuk, babanın "bakmakla yükümlü olduğu kişi" sayılıyor mu?**
  - Neden: hiçbir kaynakta yok. Leipzig 25 yaş altı yetişkin çocukları sayıyor.
  - Nereden: babanın yabancılar dairesi.
- [ ] **Kısmi bloke hesap + taahhütname**
  - Neden: Dışişleri sayfası ("ek olarak başka finansman kanıtları sunulmadıkça") ve Managua (burs farkı) kombinasyona izin veriyor gibi; ama taahhütnamede kısmi bonite kabul edilip edilmediği yazmıyor. Forumlarda (deutschstudent 2019/2022/2024) somut örnek yok; Reddit taranamadı (uygulama içi tarayıcı izin vermedi).
  - Nereden: Ankara Büyükelçiliği / İstanbul Başkonsolosluğu'na yazılı soru.
- [ ] **Türkiye'deki temsilciliklerin taahhütname koşulları**
  - Neden: Türkçe sayfada yalnızca "Almanya'dan alınan taahhütname" ifadesi var; resmi olmayan taahhüt mektubunu veya belgenin yaşını kabul edip etmedikleri okunmadı.
  - Nereden: tuerkei.diplo.de, temsilcilik.
- [ ] **Anne ve babanın ortak taahhütnamesi**
  - Neden: yalnızca Leipzig (paylaşılamaz) ve Münih (iki imzacı mümkün) okundu.
  - Nereden: babanın yabancılar dairesi.
- [ ] **Ebeveyn gelir belgeleriyle geçim kanıtı (taahhütname olmadan)**
  - Neden: Dışişleri SSS'si sayıyor, Türkiye sayfası saymıyor.
  - Nereden: temsilcilik.

## 4 Kasım 2026: Kabul erteleme, geç geliş, eksik bloke hesap (Soru-Cevap `kabul-erteleme`)

Resmi sayfadan okunanlar: FAU Yapay Zekâ SSS'si ve geç geliş duyurusu, TU Dresden CS/CMS karşılama sunumu (WS 2026/27), uni-assist VPD sayfası, Konsolosluk Hizmet Portalı (ayda 992 €), TU Wien kayıt son günleri, PoliMi başvuru durumu sayfası. "Şu an" yeri: `src/content/qa/2026-11-04.tsx`; FAU AI ve TU Dresden notları `data/universities/de/{fau,tu-dresden}.json`.

- [ ] **Alman okullarının erteleme ve geç geliş kuralları**
  - Neden: Mannheim, Saarland, KIT, TU Berlin, TU Darmstadt, RWTH, Stuttgart, Passau, Freiburg, LMU, Hannover, Würzburg, Bonn, Heidelberg, Braunschweig, Tübingen, FU Berlin, Bochum, Goethe ve Deggendorf'un sayfalarında yazılı bir kural bulunamadı.
  - Şu an: tabloda "bulunamadı".
  - Nereden: her okulun uluslararası ofisi veya program koordinatörü; RWTH için "latecomer" sayfası (AStA sayfası rwth-aachen.de/latecomer'a bağlanıyor, adres 404 verdi).
- [ ] **Frankfurt UAS: "erteleme mümkün değil"**
  - Neden: yalnızca arama özeti; geç geliş sayfası site taşınması yüzünden 404 (taşınma Aralık 2026'ya kadar sürüyor).
  - Nereden: frankfurt-university.de yeni sitesi, "Late arrival / Verspätete Einreise".
- [ ] **Kısmi bloke hesap + kısmi taahhütname birleştirilebilir mi?**
  - Neden: Dışişleri SSS'si yolları "veya" ile sayıyor; birleştirmeden söz etmiyor.
  - Nereden: Ankara Büyükelçiliği veya İstanbul/İzmir Başkonsolosluğu.
- [ ] **Türkiye'de öğrenci vizesi işlem süresi**
  - Neden: resmi süre bulunamadı; üçüncü taraf 1–3 ay diyor.
  - Nereden: tuerkei.diplo.de, digital.diplo.de SSS.
- [ ] **İlk dönemde izin (Urlaubssemester)**
  - Neden: hiçbir okulun kuralı okunmadı.
  - Nereden: okulların Immatrikulationsordnung'u.
- [ ] **Bekleyen vize başvurusu yeni dönemin kabul mektubuyla güncellenebilir mi?**
  - Neden: hiçbir kaynakta yok.
  - Nereden: temsilcilik.
- [ ] **TU Wien ve JKU: kayıt son gününden sonra kabul taşınıyor mu?**
  - Neden: TU Wien sayfası yalnızca 31 Ekim / 31 Mart son günlerini veriyor; JKU yalnızca arama özetinden.
  - Nereden: TU Wien Admission Office, admission@jku.at.
- [ ] **PoliMi erteleme şartları ve Cenova'nın 45 gün kuralı**
  - Neden: PoliMi sayfasında yalnızca "2026/27 talepleri kapandı" yazıyor; Cenova arama özetinden.
  - Nereden: PoliMi International Admissions; unige.it.
- [ ] **Erasmus Mundus bursu ertelenebilir mi?**
  - Neden: EACEA veya konsorsiyum kuralı okunmadı.
  - Nereden: ilgili programın koordinatörü, burs sözleşmesi.

## 3 Kasım 2026: GRE Verbal şartları (Soru-Cevap `gre-verbal`)

Resmi sayfadan okunanlar: Mannheim Data Science, RWTH'nin beş programı, ETS (sınav yapısı, puanlama, 2026-27 yüzdelik tablosu, bülten), ODTÜ ALES–GRE tablosu. "Şu an" yeri: `src/content/qa/2026-11-03.tsx` ve `data/universities/de/{rwth,mannheim}.json` → `gre`.

- [ ] **Türk okullarının GRE Quant eşikleri bu soru için yeniden açılmadı**
  - Neden: uygulamadaki okul kayıtlarından alındı.
  - Şu an: Boğaziçi, Sabancı, Galatasaray 153; Koç 155–156; İTÜ 156 (GNO ≥ 2,75) / 158; Bilkent 157 (yalnızca yurt dışında yaşayan veya yabancı).
  - Nereden: her okulun enstitü ilanı (bkz. okul kayıtlarındaki bağlantılar).
- [ ] **ÖSYM/YÖK'ün resmi GRE–ALES eşdeğerlik tablosu**
  - Neden: resmi tablo bulunamadı; arama yalnızca blog ve üniversite dosyaları verdi. ALES SAY için yalnızca Quant kullanıldığı, okul sayfalarından ve ODTÜ tablosundan çıkarıldı.
  - Nereden: osym.gov.tr, YÖK Lisansüstü Eğitim ve Öğretim Yönetmeliği.
- [ ] **Verbal'ı boş (NS) GRE raporunu Türk okulları kabul ediyor mu?**
  - Neden: hiçbir okulda kontrol edilmedi.
  - Nereden: enstitü öğrenci işleri.
- [ ] **RWTH'nin yüzdelik eşiği hangi ETS tablosuna göre?**
  - Neden: sayfa yalnızca "75. yüzdelik üstü" ve "15. yüzdelik üstü" diyor. 168 ve 143, ETS 2026-27 tablosundan benim hesabım; 167 tam 75. yüzdelik.
  - Şu an: `rwth.json` → `minQuant: 168`, `minVerbal: 143`, `minWriting: 3.5` (Media Informatics'te AW yok).
  - Nereden: sc.informatik.rwth-aachen.de veya Studiencenter'a e-posta.
- [ ] **Mannheim Data Science'ta AW kullanılıyor mu?**
  - Neden: sayfa AW'den söz etmiyor; seçim ölçütü olarak yalnızca Quant ve Verbal yazıyor.
  - Nereden: Mannheim seçim yönetmeliği (Auswahlsatzung).
- [ ] **KIT, Saarland, FAU, Goethe, TU Dresden, Freiburg, Tübingen, EMECS, CYBERSURE GRE satırları**
  - Neden: uygulamanın kayıtlarından alındı, bu soru için yeniden açılmadı. Goethe'nin "üst %20–25" ifadesinin yaklaşık 167–168'e karşılığı benim hesabım.
  - Nereden: program sayfaları (okul kayıtlarındaki bağlantılar).

## 3 Kasım 2026: Erasmus Mundus sonrası çalışma (Soru-Cevap `erasmus-mundus-sonrasi-is`)

Resmi metinden okunanlar: AB Direktifi 2016/801 (madde 25, 31), § 20 ve § 4a AufenthG, migration.gv.at (Avusturya). Aşağıdakiler doğrulanamadı. "Şu an" yeri: `src/content/qa/2026-11-03.tsx`, ülke tablosu.

- [ ] **Finlandiya, Hollanda, Belçika, Fransa, İsveç, İspanya, Estonya, Norveç, Danimarka iş arama izinleri**
  - Neden: yalnızca resmi göç dairesi sayfalarının arama özeti okundu.
  - Şu an: FI 2 yıl, NL 12 ay, BE 12 ay, FR 12 ay, SE 12 ay, ES 24 ay (çalışma yok), EE 270 gün, NO 12 ay, DK 3 yıla kadar.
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
- [ ] **Avusturya: 12 aylık arama süresinde çalışma hakkı**
  - Neden: migration.gv.at sayfasında yazmıyor.
- [ ] **Portekiz: mezuniyet sonrası arama izni (1 yıl?)**
  - Neden: yalnızca haber ve blog kaynakları bulundu; AIMA'nın resmi sayfası yok.
  - Nereden: aima.gov.pt, Lei 23/2007 madde 122.
- [ ] **Slovenya, Hırvatistan, Macaristan, Çekya, Yunanistan, Lüksemburg**
  - Neden: bu oturumda bakılmadı; yalnızca direktifin asgari 9 ay kuralı yazıldı.
- [ ] **Hareketlilikle geçilen ülkelerde iş arama hakkı (madde 25/9)**
  - Neden: yalnızca Almanya (resmi: § 20 AufenthG, § 16c dahil) ve Belçika (özet) için bakıldı.
- [ ] **Almanya Mavi Kart 2026 maaş eşikleri (50.700 € / 45.934,20 €)**
  - Neden: üçüncü taraf kaynaklar; make-it-in-germany CAPTCHA istiyor, BAMF sayfası okunmadı.
  - Nereden: § 18g AufenthG ve BMI'nin 2026 eşik duyurusu.
- [ ] **"Geri dönme zorunluluğu yok"**
  - Neden: kaynak, Avrupa Komisyonu'nun bir ülke bilgilendirme sunumu (Ocak 2025); EACEA'nın burs sözleşmesi okunmadı.
- [ ] **Program tablosundaki son yıl ülkeleri**
  - Neden: uygulamanın Erasmus Mundus kayıtlarından alındı; bu soru için program siteleri yeniden açılmadı. MATHS-DISC ve EMECS'te hangi yılın Almanya'da geçtiği kayıtta yok.

---

## 2 Kasım 2026: Erasmus Mundus program sayfaları (`/burs/erasmus-mundus/<program>`)

18 programın resmi siteleri okundu (curl ile ham sayfa; JavaScript ile açılan bölümler uygulama içi tarayıcıyla). Her maddede "Şu an" yeri `data/scholarships/erasmus-mundus.json` → `programs[<id>]` (`calls`, `note`, `detail.unverified`) ve uygulamada programın ayrıntı sayfasındaki "Doğrulanamayanlar" kutusu.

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
  - Nereden: contact@cybersure-master.eu.

- [ ] **EMAI: 2027–29'da burs veya ücret muafiyeti olacak mı?**
  - Neden: burs sayfası "5. dönemde çoğunlukla kendi finansmanlı öğrenci seçilecek" diyor, SSS bursların ilk dört dönemde verileceğini yazıyor; hiç burs olmayacağı açıkça yazmıyor. Kendi finansmanı başvuru ücreti ve şehir yaşam maliyetleri de okunmadı.
  - Şu an: `emai.scholarships` = `unknown`; takvimde yalnızca kendi finansmanı turu (25 Kasım 2026 – 5 Haziran 2027).
  - Nereden: emai.eu@upf.edu.

- [ ] **AISS: Tallinn Üniversitesi'nin Türkiye'ye özel belge kuralı ve müfredat**
  - Neden: Tallinn'in ülkeye özel belge sayfası ve ÕIS müfredat sayfası açılmadı.
  - Nereden: https://aissprogram.eu/application-procedure/ içindeki bağlantılar, admissions@tlu.ee.

- [ ] **CoDaS: ders listesi, 2027 burs sayısı, CoDaS Premium aylık tutarı**
  - Neden: 2026–28 müfredatı ayrı belgede, okunmadı; 2027 sayıları yayımlanmadı (Premium 2025'te 208,33 €/ay).
  - Nereden: https://www.unite-codas-master.eu/programme.html, codas@aalto.fi.

- [ ] **IMLEX: 2027 burs sayısı, Türk notunun ECTS "C ortalaması" karşılığı**
  - Neden: sayfa yalnızca "en iyi adaylara tam burs" ve "en az C ortalaması" diyor.
  - Nereden: imlex@uef.fi.

- [ ] **Imaging: her yolun diploma adları, ders listesi, seçim ağırlıkları**
  - Neden: sitede yazmıyor ya da yol sayfalarına bakılmadı.
  - Nereden: https://www.emjm-imaging.eu/about-the-programme/ yol sayfaları, contact@emjm-imaging.eu.

- [ ] **MULTICOM: diploma türü ve kesin bursuz ücret**
  - Neden: ücret "tahmini 17.000 €/yıl"; ortak mı çoklu mu diploma verildiği net değil.
  - Nereden: hello@multicom-em.eu.

- [ ] **MIR: 2026 ve 2027 alımı, Erasmus Mundus bursu, Türk vatandaşının ücreti**
  - Neden: son duyuru 2025 kendi finansmanı alımı ("EM bursu yok"); sitede "No important dates". Ücret hâlâ eski program/partner ülke ayrımıyla (4.500 / 9.000 €).
  - Şu an: `mir.scholarships` = `unknown`, `calls` boş.
  - Nereden: mir-candidate@univ-tln.fr.

- [ ] **IFROS: 2027–29 tarihleri ve fon türü, diplomayı veren üniversiteler**
  - Neden: sayfa "dates to be announced"; 2026'da EM bursu yoktu, yalnızca ücret indirimi.
  - Nereden: https://ifrosmaster.org/ifros-applicants.

- [ ] **MATHS-DISC: 2027 tarihleri, bursuz ücret, %75 CGPA şartının 4'lük sistemde hesabı**
  - Neden: ana sayfada hâlâ 30 Haziran 2026 yazıyor; ücret sitede yok; %75'in nasıl hesaplandığı yazmıyor (2,75/4 doğrudan oranla %68,75).
  - Nereden: Verona Üniversitesi başvuru portalı ve programın iletişim adresi.

- [ ] **CDE: çağrı belgesindeki 2027 burs sayısı ve İngilizce puanları**
  - Neden: resmi çağrı belgesi (PDF) okunmadı; sayfalarda yalnızca "B2/C1" yazıyor.
  - Nereden: https://master-cde.eu/admission/procedures-deadlines/calls/ → "Official call document", msc-cde@plus.ac.at.

- [ ] **SMACCs: 2027 başvurusunun açılışı, Türk vatandaşının ücret grubu, kalan burs sayısı**
  - Neden: sayfada yalnızca kapanış tarihleri var; ücret "program ülkesi 4.000 € / ilişkisiz üçüncü ülke 8.000 €" diye yazılmış, Türkiye ayrıca anılmıyor.
  - Şu an: `smaccs.selfFundedFee` = 4.000 €/yıl, notta "büyük olasılıkla, teyit ettir".
  - Nereden: smaccs.eu iletişim formu.

- [ ] **CyberMACS: 2027 alımı, şartlar, ücret; İstanbul yılında aylık ödenip ödenmediği**
  - Neden: resmi site 2 Kasım 2026'da da açılmadı (SSL hatası). "2027 burslu alımı beklenmez" bir çıkarım: SRH Berlin sayfasına göre AB projesi 30 Kasım 2028'de bitiyor ve dört alım (2023–2026) yapıldı.
  - Şu an: `cybermacs.scholarships` = `unknown`; bağlantı SRH Berlin sayfasına çevrildi.
  - Nereden: info@cybermacs.eu.

- [ ] **CYBERUS: 2027 programının adı, içeriği, tarihleri, bursları**
  - Neden: site yalnızca "2027'de yeni adla açılacak" diyor; ayrıntılar 2025 alımına ait.
  - Nereden: https://master-cyberus.eu/.

- [ ] **EMECS: 2027'de alım olup olmayacağı ve ücret tablosu**
  - Neden: site 2025 ve 2026'da alım olmadığını yazıyor, 2027 hakkında bilgi yok; ücret tablosu sayfada görüntülenmedi.
  - Nereden: https://emecs.eit.uni-kl.de/admission.

- [ ] **NeuroData: 2027'de burs var mı, kendi finansmanı ücreti, İngilizce eğitim muafiyeti**
  - Neden: ücretler sayfası "2027'den itibaren yalnızca kendi finansmanı", başvuru sayfası "burs başvurusu 15 Kasım 2026 – 5 Şubat 2027" diyor; ücret tablosu görsel olduğu için okunamadı; şartlar sayfası İngilizce eğitimi muafiyet sayıyor, başvuru sayfası sınavı zorunlu tutuyor.
  - Şu an: `neurodata.scholarships` = `unknown`, çelişki notta.
  - Nereden: neuro.data@biu.ac.il.

## 2 Kasım 2026: uni-assist başvuru yolu (Okullar, Rankingler, program sayfaları)

- [ ] **Saarland Computer Science: uni-assist yok (doğrudan bölüm portalı)**
  - Neden: bölümün başvuru rehberi uni-assist'i ya da VPD'yi hiç anmıyor, ama "gerekmez" diyen açık bir cümle de yok. Saarland uni-assist üyesi (VPD); üniversitenin uni-assist sayfası bunu ilk dönem (lisans) başvuruları için anlatıyor.
  - Şu an: `data/universities/de/saarland.json` → `computer-science.requirements.uniAssist` = `no`, `tahmin`.
  - Nereden: master@cs.uni-saarland.de'ye sor ya da https://apply.cs.uni-saarland.de başvuru adımlarına bak.

- [ ] **RPTU Actuarial and Financial Mathematics: uni-assist yok (form ve belgeler doğrudan bölüme)**
  - Neden: matematik bölümünün başvuru sayfası (özet araçla okundu) form, belgeler ve 60 € ücretin bölüme gönderilmesini anlatıyor, uni-assist'i hiç anmıyor. RPTU uni-assist üyesi (standart yöntem).
  - Şu an: `data/universities/de/rptu.json` → `actuarial-and-financial-mathematics.requirements.uniAssist` = `no`, `tahmin`.
  - Nereden: https://math.rptu.de/en/studies/study-programmes/msc/application-master ve oradaki başvuru formu PDF'i.

- [ ] **Rankingler tablosunda atlasta olmayan 40 okulun yüksek lisans yolu**
  - Neden: bu okullar için yalnızca uni-assist'in üye listesine ve okul detay sayfalarına bakıldı (curl ile ham sayfa, 2 Kasım 2026). Üyelik okulun bütünü içindir; yüksek lisanslar muaf olabilir (LMU ve Saarland örneği).
  - Şu an: `data/rankings/de.json` → `entries[].uniAssist`; tabloda üyeler "+?" olarak görünüyor. Üye olmayanlar "−" ve bu kesin (üye olmayan okul uni-assist kullanamaz).
  - Nereden: her okulun ilgili yüksek lisans programının başvuru sayfası.

## 2 Kasım 2026: Referans mektubu (Soru-Cevap `referans-mektubu`)

- [ ] **Özyeğin, Boğaziçi, Galatasaray, diğer Alman okulları, İtalya ve Avusturya programlarının referans şartı**
  - Neden: okul kayıtlarında referans bilgisi yok; sayfalar açılmadı.
  - Şu an: Soru-Cevap tablosunda "kayıtta referans şartı yok; bakılmadı".
  - Nereden: her programın resmi başvuru sayfası.
  - 10 Kasım 2026: Özyeğin bahar 2026-27 ilan sayfası okundu; referanstan söz etmiyor (ALES, dil belgesi, sözlü mülakat). Başvuru sistemi açılmadığı için madde açık kalıyor. RPTU, Konstanz, PoliTo, Sapienza ve WU'nun kayıtlardaki referans şartları Soru-Cevap tablosuna eklendi (kayıttan, yeniden açılmadı).

- [ ] **Referans sayılarının güncelliği (Bilkent, ODTÜ, Hacettepe, TOBB ETÜ, Sabancı, İTÜ, Koç, Saarland, Goethe MSQ, Bochum)**
  - 10 Kasım 2026: Sabancı (tezli: 2 öğretim üyesi, mektup son günden sonra 3 gün içinde), Saarland (2 form, en az biri akademik) ve Bochum (yalnızca 2 kurumsal e-posta; mektup gerekirse Ocak/Mayıs'ta) resmi sayfadan teyit edildi; kayıtlar güncellendi. Diğerleri açık.
  - Neden: sayılar okul kayıtlarından alındı (`verifiedAt` 26 Eylül ve 24 Ekim 2026); bu soru için sayfalar yeniden açılmadı.
  - Şu an: Soru-Cevap tablosu ve okul JSON'larındaki `admissionsSummary` / `documents`.
  - Nereden: okulların resmi başvuru sayfaları.

- [ ] **Türk okullarının Türkçe referans mektubu kabul edip etmediği**
  - Neden: kayıtlarda yok, bakılmadı.
  - Şu an: Soru-Cevap cevabı "İngilizce iste" diyor.
  - Nereden: enstitü başvuru kılavuzları, enstitü sekreterliği.

### Referans mektubunun zamanlaması (Soru-Cevap `referans-ne-zaman`)

- [ ] **Bahar 2026-27 son günleri: Özyeğin 22 Kasım, Sabancı 27 Kasım, Koç 5 Aralık, Boğaziçi 21 Aralık (`kesin`); ODTÜ 19 Aralık, Hacettepe 25 Ocak, İTÜ 26 Ocak (`tahmin`)**
  - Neden: tarihler okul kayıtlarından; bu soru için resmi sayfalar yeniden açılmadı.
  - Şu an: okul JSON'larındaki `intakes` ve Soru-Cevap tablosu.
  - Nereden: her okulun bahar başvuru duyurusu.

- [ ] **Portalların, referans verenin e-postası girilir girilmez hocaya davet yollayıp yollamadığı**
  - 10 Kasım 2026: Sabancı bağlantıyı başvuru tamamlanınca yolluyor ("When the application is completed, a link will be emailed"). Saarland hocalara sistemden e-posta yolluyor ama ne zaman yolladığını yazmıyor. Diğerleri açık.
  - Neden: genel pratik; hiçbir okulun portalına bakılmadı.
  - Şu an: Soru-Cevap cevabı "çoğu sistem girer girmez davet yollar" diyor.
  - Nereden: portalların başvuru kılavuzları (uni-assist, Bochum CS portalı, Erasmus Mundus portalları).

- [ ] **Okulların programa özel olmayan (genel) referans mektubunu kabul edip etmediği; Saarland formunun işleyişi**
  - 10 Kasım 2026: Saarland kısmı çözüldü (başvuru rehberi): hoca sistemden gelen değerlendirme formunu doldurur, isterse ek mektup yükler; postayla veya başka yolla gelen mektup kabul edilmez; başvuru iki form dolunca tamamlanmış sayılır. Genel mektup sorusu açık.
  - Neden: bakılmadı.
  - Şu an: Soru-Cevap cevabı genel mektubu öneriyor, Saarland için ayrı form olduğunu yazıyor.
  - Nereden: Saarland Informatics Campus başvuru kılavuzu; diğer okulların başvuru sayfaları.

## 1 Kasım 2026: İtalya genişletmesi

### Yeni eklenen İtalyan üniversitelerinin program ayrıntıları

- [x] **Sapienza – Computer Science MSc şartları, son günleri, ücreti**
  - 4 Kasım 2026: 2026/27 şart belgesi (PDF), uluslararası kabul sayfası ve Art. 38 ücret sayfası okundu. Asgari not 75/100, 90 ECTS alan şartı, IELTS 5,5 / TOEFL 80, MOI kabul yok; AB dışı ön seçim son günü 2026/27'de 15 Mayıs; Türkiye için yabancı gelir ücreti 700 €/yıl. `sapienza.json` güncellendi; ECSAI, AI and Robotics, Data Science ve Cybersecurity eklendi. Program sayfası (`corsidilaurea.uniroma1.it`) zaman aşımına düştü, açılmadı; 2027/28 tarihleri tahmin (aşağıda).

- [x] **PoliTo – Computer Engineering MSc şartları, son günleri, ücreti**
  - 4 Kasım 2026: "Applicants with a non-Italian qualification" sayfası, 2026/27 programa göre şartlar PDF'i ve ücret yönetmeliği okundu. IELTS 5,5, ders tanımları zorunlu, GRE isteğe bağlı ama değerli; 2026/27'de iki çağrı (13 Şubat ve 20 Nisan 2026, uzatılmış); Türkiye ücreti 1.544 €/yıl (her şey dahil). Eski bağlantı 404 veriyordu, düzeltildi. Cybersecurity Engineering ve Data Science and Engineering eklendi.

- [x] **Padova – Computer Science MSc şartları, son günleri, ücreti**
  - 4 Kasım 2026: apply.unipd.it program sayfası, ülkeye göre giriş şartları PDF'i, İngilizce sertifika listesi ve 2026/27 ücret bildirimi okundu. 2027/28 1. tur 15 Kasım 2026, 2. tur 1 Mart 2027; Türkiye asgari GNO 2,7/4; IELTS 6,0 / TOEFL 86; AB dışı sabit ücret 2.990 €. Eski bağlantı ana sayfaya yönleniyordu, düzeltildi. Computer Engineering eklendi.

- [x] **UniPi (Pisa) – Computer Science MSc şartları, son günleri, ücreti, İngilizce oranı**
  - 4 Kasım 2026: bölümün AB dışı çağrısı (2026/27), yönetmelik özeti ve ücret sayfaları okundu. Program tamamen İngilizce; 2026/27 AB dışı son gün 5 Şubat 2026; 30 € başvuru ücreti; Türkiye ücreti 1.160 €/yıl. Eski bağlantı 404 veriyordu, düzeltildi.

- [x] **UniTn (Trento) – Artificial Intelligence Systems MSc şartları, son günleri, ücreti**
  - 4 Kasım 2026: kullanıcı uygulama içi tarayıcıda doğrulamayı geçince AIS'in AB dışı kabul sayfası ve 2026/27 DISI çağrısının İngilizce nezaket çevirisi (16 sayfa) okundu. Son gün 4 Mart 2026, 60 yer (20'si EIT), 30 € başvuru + 100 € onay ücreti, asgari not yok (100 puanlık değerlendirme, 50 ve üstü kabul), MOI yazısı kabul, ücret puana göre 0 / 1.000 / 3.000 / 6.500 / 10.000 €, 70 puan üstüne burs. `trento.json` dolduruldu, Computer Science eklendi. Bağlayıcı metin İtalyanca; yalnızca İngilizce çeviri okundu.

- [ ] **Trento: 2026/27 AIS sıralama listesi ve burs tutarı**
  - Neden: doğrulamanın süresi dolunca `corsi.unitn.it` yeniden "insan doğrulaması" istedi, kullanıcı ikinci kez geçemedi. Listede kaç kişinin kabul edildiği, kaç burs verildiği ve puan dağılımı var; burs tutarı da sıralamayla açıklanıyor.
  - Şu an: `trento.json` → UniTrento bursunda tutar yok.
  - Nereden: `corsi.unitn.it/sites/cds/files/2026-05/ranking-non-eu-m-artificial-intelligence-systems-26-27.pdf`, kendi tarayıcında.

- [ ] **Trento: bölge vergisi, pul ve burs sayfası**
  - Neden: `www.unitn.it` ayrı bir Cloudflare doğrulaması istiyor, geçilemedi. Ücret tablosu çağrıdan okundu ama vergi ve pul orada yok.
  - Şu an: `trento.json` → ücret notunda "doğrulanmadı"; `it.json` → "Trentino tutarı doğrulanmadı".
  - Nereden: `www.unitn.it/en/node/1023` (ücretler), `www.unitn.it/en/node/1328` (burslar), Opera Universitaria Trento.

### Rankings/it.json kaynakları

- [x] **QS CS 2026 sıralarının doğrulanması**
  - 4 Kasım 2026: QS'nin kendi sitesi uygulama içi tarayıcıda İtalya filtresiyle açıldı. Tablodaki değerler yanlıştı: doğrusu PoliMi =58, Sapienza 72, UniBo =95, PoliTo =124, Pisa =144, Trento ve Padova 201–250, UniMi 251–300, Federico II 401–450, Calabria 351–400. `rankings/it.json` düzeltildi.

- [x] **PoliTo THE CS 2026 sırası**
  - 4 Kasım 2026: THE'nin veri dosyasında (1.165 kurum) PoliTo yok; sırasız. Aynı dosya diğer İtalyan değerlerini de düzeltti: PoliMi 101–125 (=80 değil), Sapienza 126–150, Trento 201–250, Pisa 251–300, Federico II 301–400, Calabria 401–500. Şanghay sütununda da UniBo (201–300), PoliTo (151–200) ve Calabria (101–150) düzeltildi; kaynak bağlantısı (`RS0210`) 404 veriyordu, `AS0210` yapıldı.

## 4 Kasım 2026: İtalya verisinin gözden geçirilmesi

Resmi kaynaktan okunanlar: PoliMi "Foreign qualification – Deadlines" ve program sayfası; UniBo AI kayıt sayfası, 2026/27 çağrı PDF'i, ücret tablosu ve yurt dışı gelir sayfası; Sapienza şart, kabul ve ücret sayfaları; PoliTo kabul sayfası, programa göre şartlar ve ücret yönetmeliği; Padova başvuru, giriş şartı, dil ve ücret belgeleri, burs sayfası; Pisa bölüm çağrısı, yönetmelik, ücret ve ülke tablosu; Lazio ve Emilia-Romagna bölge vergisi sayfaları; IYT ana sayfa, üniversite listesi ve "current call"; THE, QS ve ShanghaiRanking'in kendi verileri. "Şu an" yeri: `data/universities/it/*.json`, `data/countries/it.json`, `data/rankings/it.json`, `data/scholarships/{padova-excellence,invest-your-talent,maeci,dsu-italy}.json`.

- [ ] **2027/28 başvuru tarihleri (UniBo AI, PoliTo, Pisa, Sapienza)**
  - Neden: 2027/28 çağrıları henüz yayımlanmadı; 2026/27 takvimi bir yıl kaydırıldı. UniBo AI: 27 Kasım – 14 Ocak / 25 Şubat / 9 Nisan; PoliTo: 29 Ocak ve 2 Nisan 2027 (2026/27'de iki çağrı da 15 gün uzatılmıştı); Pisa: 5 Şubat 2027; Sapienza: 22 Aralık 2026 – 15 Mayıs 2027.
  - Şu an: ilgili okul JSON'larında `tahmin`.
  - Nereden: UniBo AI "How to enrol" sayfasındaki çağrı PDF'i; PoliTo "Applicants with a non-Italian qualification"; didattica.di.unipi.it; uniroma1.it "International admissions 2027-2028".

- [ ] **UniBo AI: Türk notunun 30'luk ölçeğe çevrilmesi**
  - Neden: kurul dönüşüm yöntemini yayımlamıyor. 2,75/4 için yazılan 20,6 ve 22,5 değerleri benim örnek hesabım; ikisi de 25,5 eşiğinin altında.
  - Şu an: `unibo.json` → `artificial-intelligence.requirements.gpa.note`.
  - Nereden: UniBo AI kurulu (corsi.unibo.it/2cycle/artificial-intelligence → Contacts).

- [ ] **Sapienza: 4'lük notun 75/100 eşiğiyle nasıl karşılaştırıldığı**
  - Neden: Sapienza dönüşümü yayımlamıyor; 68,75/100 doğrusal hesap.
  - Şu an: `sapienza.json` → `requirements.gpa.note` (arayüzde "Ölçek farklı" görünür).
  - Nereden: recruitment@uniroma1.it.

- [ ] **Sapienza Computer Science: mülakat**
  - Neden: 2026/27 şart belgesi CS için mülakat yazmıyor; "bazı adaylara görüşme" bilgisi yalnızca arama özetinde. Program sayfası açılmadı.
  - Şu an: `sapienza.json` → `computer-science.requirements.interview`.
  - Nereden: corsidilaurea.uniroma1.it'teki CS çağrısı (Apply → Requirements).

- [ ] **Padova ücreti: 2.990 € mü 2.950 € mü**
  - Neden: 2026/27 ücret bildirimi B grubu için 2.990 € yazıyor; apply.unipd.it'teki 2027/28 CS ve Computer Engineering sayfaları 2.950 € yazıyor. 2027/28 bildirimi yayımlanmadı.
  - Şu an: `padova.json` → 2.990 € ve not.
  - Nereden: Padova 2027/28 ücret bildirimi (genelde Temmuz'da).

- [ ] **PoliTo: 2026/27 ve 2027/28 ülke ücret tablosu**
  - Neden: okunan yönetmelik 2025/26'dan itibaren kayıt olanlar için (Türkiye 1.544 €); 2026/27 için yeni tablo olup olmadığı görülmedi. Ücret sayfası (`tuition-fee-from-25-26`) bot isteğine 403 verdi.
  - Şu an: `polito.json` → 1.383 € + 140 € bölge vergisi.
  - Nereden: polito.it → Right to education and tuition fees.

- [ ] **PoliTo TOPoliTO bursu: seçim ölçütleri ve 2027/28 son günü**
  - Neden: burs sayfası yalnızca "yılda 8.000 € brüt" diyor; çağrı metni bağlantısı sayfada bulunamadı. GRE'nin belirleyici olduğu bilgisi yalnızca üçüncü taraf sitelerde.
  - Şu an: `polito.json` → `scholarships` (`tahmin`).
  - Nereden: polito.it/en/education/international-students/financial-aid.

- [ ] **UniBo International Talents @Unibo bursu 2026/27 ve 2027/28**
  - Neden: resmi sayfa (2025/26) artık 404 veriyor; 2025/26'da 30 burs, GRE ile seçim, 30 yaş sınırı, son gün 30 Mayıs 2025 (arama özeti). Tutar özetlerde 4.500 € ile 6.500 € arasında çelişkili.
  - Şu an: `unibo.json` → `fundingSummary`.
  - Nereden: bandi.unibo.it; unibo.it → Study grants and subsidies.

- [ ] **UniBo "birinci yıl yüksek lisans başarı muafiyeti"**
  - Neden: ücret sayfası bu muafiyeti sayıyor ama koşulları okunmadı; yabancı diplomalılara açık olup olmadığı bilinmiyor.
  - Şu an: veride yok.
  - Nereden: unibo.it → Merit-based incentives.

- [ ] **PoliMi: Şubat 2028 girişi ve CSE**
  - Neden: resmi sayfa mühendislikte Şubat girişi olduğunu yazıyor ama Şubat 2028 çağrısı yok; CSE'nin Şubat'ta alıp almadığı yazmıyor.
  - Şu an: `polimi.json` → bahar 2027-28 `unknown`.
  - Nereden: PoliMi deadlines sayfası (Mayıs 2027 civarı).

- [ ] **Pisa: İngilizce asgari puanları ve MOI**
  - Neden: bölüm sayfası yalnızca "B2 sertifikası" diyor; puan tablosu ve MOI kuralı okunmadı.
  - Şu an: `pisa.json` → `requirements.english.note`.
  - Nereden: Pisa CLI sayfası, applymscenglish.unipi.it.

- [ ] **MAECI 2026/27 uygun ülke listesinde Türkiye**
  - Neden: Study in Italy portalı listeyi göstermiyor ("çağrı kapandı"); Marmara Üniversitesi duyurusu Türk öğrencilerin dahil olduğunu yazıyor (ikincil).
  - Şu an: `maeci.json` → `turkish: conditional`; `it.json` → MAECI kaydı `tahmin`.
  - Nereden: 2027/28 çağrısı yayımlanınca studyinitaly.esteri.it; İtalya'nın Ankara Büyükelçiliği.

- [ ] **Bölgesel DSU tutarları (Lombardia dışı)**
  - Neden: ER.GO, DiSCo, DSU Toscana, EDISU ve ESU bando'ları okunmadı.
  - Şu an: `dsu-italy.json` yalnızca PoliMi tutarlarını veriyor.
  - Nereden: bölge kurumlarının 2026/27 bando'ları.

- [ ] **Sapienza: ön seçimde program bazında istenen ek belgeler**
  - Neden: sayfa "çoğu program şunları ister" diye genel liste veriyor; program bazında ek belge listesi okunmadı.
  - Şu an: `sapienza.json` → `requirements.documents`.
  - Nereden: MoveIn platformu (sapienza.gomovein.com).

---

## 2 Kasım 2026: Soru-Cevap araştırması

### Karlsruhe: başvuru belgeleri (`/soru-cevap?s=karlsruhe-belgeler`)

- [ ] **KIT Computer Science: mülakat davetinde "yılın en iyi %10'u" belgesi**
  - Neden: bölümün kendi sayfası (informatik.kit.edu) davet için üçüncü kredi koşulunun yanında üniversiteden bu belgeyi istiyor; program sayfası (sle.kit.edu) yazmıyor. Seçim yönetmeliği (§5) okunmadı.
  - Şu an: `data/universities/de/kit.json` → `computer-science.requirements.interview` ve `ects.note` çelişkiyi anlatıyor; Soru-Cevap "güvenme" diyor.
  - Nereden: KIT Computer Science M.Sc. seçim yönetmeliği (bölüm sayfasındaki "selection regulations" bağlantısı) veya admissions@informatik.kit.edu.
- [ ] **Özyeğin belgelerinde İngilizcenin tek öğretim dili olduğunun yazması**
  - Neden: Özyeğin diploması, transkripti ve Diploma Supplement'ı bu oturumda görülmedi. KIT sınavsız kabul için bu cümlenin belgenin üstünde açıkça yazmasını istiyor.
  - Şu an: Soru-Cevap "kendi belgelerine bak" diyor; `kit.json`'da `moiAccepted: true`.
  - Nereden: Özyeğin Öğrenci İşleri (diploma, transkript, Diploma Supplement örneği).
- [ ] **KIT başvuru portalındaki yükleme alanları**
  - Neden: portal açılmadı (CS ve CDS için 1 Aralık 2026'da açılıyor). Liste KIT'in genel başvuru sayfası ve SSS'sinden.
  - Şu an: Soru-Cevap'ta belge tablosu bu sayfalara dayanıyor.
  - Nereden: portal açılınca yükleme adımları.
- [ ] **Veri Bilimi (CDS) için GRE**
  - Neden: program sayfası GRE'yi hiç anmıyor; "gerekmez" sonucu sessizliğe dayanıyor. Seçim ve kabul yönetmeliği PDF'i okunmadı.
  - Şu an: `kit.json` → `computational-and-data-science.requirements`'ta GRE alanı yok; Soru-Cevap "sayfada geçmiyor" diyor.
  - Nereden: CDS zugangssatzung (kabul yönetmeliği) veya International Students Office.
- [ ] **Referans ve niyet mektubu (CS ve CDS)**
  - Neden: iki program sayfası da istemiyor, ama KIT'in genel sayfası "bazı programlarda" ek belge isteneceğini söylüyor; yönetmelikler okunmadı.
  - Şu an: Soru-Cevap "program sayfalarında geçmiyor" diyor.
  - Nereden: seçim ve kabul yönetmelikleri.
- [ ] **Türkiye'nin Lizbon Tanıma Sözleşmesi tarafı olması (CS'de GRE muafiyeti)**
  - Neden: program sayfası Avrupa Konseyi'nin imza listesine bağlanıyor; liste bu soru için açılmadı. Kayıt zaten bunu yazıyor.
  - Şu an: `kit.json` → `computer-science.requirements.gre.note`.
  - Nereden: https://www.coe.int/en/web/conventions/full-list?module=signatures-by-treaty&treatynum=165
- [ ] **Onaylı (noterli) kopya gerekip gerekmediği ve apostil**
  - Neden: SSS ve başvuru sayfası "sade kopya yeterli" diyor; KIT'in belge doğrulama sayfası (sle.kit.edu/english/vorstudium/3930.php) hangi belgelerde onaylı kopya istendiğini yazmıyor. Apostil hiçbir sayfada geçmiyor.
  - Şu an: Soru-Cevap "istenmiyor, orijinaller kayıtta" diyor.
  - Nereden: International Students Office; kabul mektubundaki belge listesi.
- [ ] **Kayıt belgeleri listesi (pasaport, fotoğraf, sigorta, ödeme dekontu)**
  - Neden: KIT'in genel SSS sayfasından; sayfa eski bölümler içeriyor.
  - Şu an: Soru-Cevap'ta "kabulden sonra" bölümü.
  - Nereden: kabul mektubu ve KIT kayıt sayfası.

### Karlsruhe: elindeki belgeler geçer mi (`/soru-cevap?s=karlsruhe-belge-gecerlilik`)

- [ ] **KIT e-Devlet barkodlu belgeyi ve ÖSYM çıktısını asıl belge sayar mı?**
  - Neden: KIT'in hiçbir sayfasında e-Devlet barkodu, ÖSYM kontrol kodu veya elektronik belge geçmiyor. Başvuruda "sade kopya yeterli" kuralından çıkarım yapıldı.
  - Şu an: Soru-Cevap "sorun beklemiyorum, bu benim yorumum" diyor.
  - Nereden: KIT International Students Office'e e-posta; kayıt sırasında belge kontrolü.
- [ ] **Özyeğin transkriptinde ECTS, imza ve mühür**
  - Neden: PDF'in metni ve gömülü görselleri okundu; sayfalar görüntüye çevrilemedi. "Kredi" sütunu ECTS demiyor (toplam 240). Yalnızca okul logosu görseli var; vektör imza/mühür olup olmadığı bilinmiyor.
  - Şu an: Soru-Cevap kullanıcıya "dosyaya kendin bak, Özyeğin'den İngilizce/ECTS'li/imzalı sürüm iste" diyor.
  - Nereden: Özyeğin Öğrenci İşleri; İngilizce transkript ve Diploma Supplement.
- [ ] **"Programın Öğrenim Dili: İngilizce" ifadesi KIT'in "tek öğretim dili" şartını karşılar mı?**
  - Neden: KIT şartı "sole language of instruction and examination" diyor ve bunun Diploma Supplement, transkript veya diplomada açıkça yazmasını istiyor. Transkriptte yalnızca "öğrenim dili İngilizce" yazıyor; ayrı bir MOI mektubunun sayılıp sayılmadığı yazmıyor.
  - Şu an: Soru-Cevap "bilmiyorum, KIT'e sor veya IELTS/TOEFL planla" diyor; `kit.json`'da `moiAccepted: true`.
  - Nereden: KIT International Students Office; kabul komitesi.
- [ ] **Yeminli çeviri: Türkiye'de mi Almanya'da mı yemin etmiş tercüman?**
  - Neden: KIT "sworn translator" yazıyor, nerede yemin ettiğini yazmıyor.
  - Şu an: Soru-Cevap "KIT yazmıyor" diyor.
  - Nereden: KIT International Students Office SSS'si veya e-posta.
- [ ] **Portalın lise belgesini (HZB) yüksek lisansta zorunlu tutup tutmadığı**
  - Neden: bilgi yalnızca İnşaat Mühendisliği bölümünün portal rehberinden ("HZB yoksa MZB yükle"); portal açılmadı.
  - Şu an: Soru-Cevap "çıkarsa yüklersin" diyor.
  - Nereden: portal açılınca (1 Aralık 2026).

---

## 30 Ekim 2026: Soru-Cevap araştırması

### İstanbul: yurt ve burs (`/soru-cevap?s=istanbul-yurt-burs`)

- [ ] **Galatasaray Üniversitesi'nin kendi öğrenci yurdu var mı?**
  - Neden: gsu.edu.tr'de yurt sayfası bulunamadı; arama sonuçları başka okulları getirdi.
  - Şu an: Soru-Cevap'ta "kendi yurdu olduğuna dair sayfa bulamadım; KYK yoluna bak" yazıyor.
  - Nereden: GSÜ Sağlık, Kültür ve Spor Daire Başkanlığı veya Öğrenci İşleri; gerekirse e-posta.
- [ ] **İTÜ yurt ücretleri (2026-27, lisansüstü)**
  - Neden: SKS sayfası ücretler için Burslar ve Yurtlar Koordinatörlüğü'ne yönlendiriyor; o sayfa açılmadı (`yurtlar.itu.edu.tr` bağlantıyı reddetti).
  - Şu an: Soru-Cevap'ta "ücretli, tablo açılamadı" yazıyor; rakam yok.
  - Nereden: İTÜ Burslar ve Yurtlar Koordinatörlüğü.
- [ ] **KYK (GSB) yurtlarına lisansüstü öğrencinin başvuru tarihleri**
  - Neden: yalnızca haber sitelerinde okundu ("lisansüstü öğrenciler ana dönemden sonra, ek başvuruda"); GSB'nin kendi duyurusu okunmadı.
  - Şu an: Soru-Cevap'ta "haberlere göre" diye yazıyor.
  - Nereden: gsb.gov.tr duyuruları, e-Devlet "Yurt Başvurusu".
- [ ] **Boğaziçi yurt ücretlerinin kesin aralığı**
  - Neden: 2026-27 ücret PDF'i metne çevrilince tablo bozuldu; hangi rakamın hangi oda tipine ve lisansüstü sütununa ait olduğu tam okunamadı.
  - Şu an: "kişi başı yaklaşık 3.500–9.000 TL/ay" yazıyor.
  - Nereden: [2026-27 ücret PDF'i](https://mediastore.cc.bogazici.edu.tr/web/userfiles/files/2026-2027%20Akademik%20Y%C4%B1l%C4%B1%20Ayl%C4%B1k%20Yurt%20%C3%9Ccretleri.pdf), gözle okunmalı.
- [ ] **Devlet üniversitelerinde tezli yüksek lisansın ücreti (normal sürede)**
  - Neden: Soru-Cevap tablosunda yalnızca "Devlet okulu" yazdım, rakam vermedim. Genel kural (T.C. vatandaşından normal sürede katkı payı alınmaması) bu oturumda resmi metinden okunmadı.
  - Nereden: güncel Cumhurbaşkanı kararı (katkı payları), Boğaziçi/İTÜ/GSÜ öğrenci işleri ücret sayfaları.

### Almanya: şehirler (`/soru-cevap?s=almanya-sehirler`)

- [ ] **Büyük dört şehir dışındaki WG kira rakamları**
  - Neden: Moses Mendelssohn Enstitüsü (MMI) Kış 2026/27 bülteninde yalnızca Münih 850, Berlin 650, Hamburg 650, Köln 640, Frankfurt 630, Bonn 565 € var. Diğer şehirlerin verisi yalnızca basına veriliyor. Tablodakiler Studis Online'ın MMI Sonbahar 2024 verisini yüzdeyle güncellediği tahmin.
  - Şu an: Soru-Cevap'ta "≈" işaretli: Stuttgart, Heidelberg, Mannheim, Karlsruhe, Freiburg, Tübingen, Darmstadt, Erlangen, Aachen, Hannover, Braunschweig, Würzburg, Passau, Deggendorf, Saarbrücken, Kaiserslautern, Dresden. (Bochum 385 € Studis'te Bahar 2026 verisi.)
  - Nereden: şehirlerin Studierendenwerk sayfaları, WG-Gesucht'ta anlık arama, MMI'nin yeni yayınları.
- [ ] **Irkçı saldırıların eyalet başına, nüfusa oranlanmış sayısı**
  - Neden: VBRG 2025 raporunda bu sayılar grafiklerde; PDF metninden çıkmadı. Yalnızca "doğu eyaletlerinde ve Berlin'de yüksek" cümlesi okundu.
  - Şu an: Soru-Cevap'ta sayı verilmedi.
  - Nereden: VBRG "Hintergrundbericht mit Grafiken" PDF'i (gözle), ya da BKA'nın PMK istatistiği.
- [ ] **Bochum için "siber güvenlik (Horst Görtz Enstitüsü) güçlü" ifadesi**
  - Neden: genel bilgi, bu oturumda kaynağa bakılmadı.

### Almanya: iş ve şirketler (`/soru-cevap?s=almanya-is-sehirleri`)

- [ ] **Şehir başına şirket listesi**
  - Neden: genel bilgi; kariyer sayfalarından tek tek doğrulanmadı. Örnekler: Münih'te Google, Microsoft, Apple, Amazon ofisleri; Hamburg'da Google ve Meta'nın Almanya şirket merkezleri; Dresden'de Infineon, GlobalFoundries, Bosch; Köln'de DeepL; Walldorf'ta SAP.
  - Nereden: şirketlerin kariyer sayfaları (lokasyon filtresi).
- [ ] **Şehir başına İngilizce iş ilanı sayısı**
  - Neden: güvenilir bir çalışma bulunamadı. İş ilanı sitelerinin sayıları anlık ve birbirini tutmuyor; Soru-Cevap'ta rakam verilmedi.
- [ ] **Mavi Kart 2026 eşikleri: 50.700 € ve 45.934,20 €**
  - Neden: Bundesanzeiger'deki Federal İçişleri Bakanlığı duyurusu (2 Aralık 2025) arama özetinden okundu; make-it-in-germany.com bot doğrulaması (CAPTCHA) istediği için açılamadı.
  - Nereden: [Bundesanzeiger PDF](https://www.bundesanzeiger.de/pub/publication/REViP4bN6jVdpGxPaiQ/content/REViP4bN6jVdpGxPaiQ/BAnz%20AT%2018.12.2025%20B3.pdf?inline=), tarayıcıda açıp oku.

### IELTS muafiyeti (`/soru-cevap?s=ielts-muafiyet`)

- [ ] **Hacettepe: İngilizce lisans mezununa dil muafiyeti var mı?**
  - Neden: Fen Bilimleri Enstitüsü başvuru sayfası başka içerik gösterdi; muafiyet kuralı okunamadı. Bölüm SSS'si yalnızca YDS/e-YDS/YÖKDİL/TOEFL iBT'nin geçerli olduğunu söylüyor.
  - Şu an: "Bilinmiyor".
- [ ] **Stuttgart INFOTECH: İngilizce lisans belgesi kabul edilmiyor**
  - Neden: SSS'nin arama özetinden okundu. Eski "requirements" sayfası hâlâ kabul edildiğini yazıyor; çelişki var.
  - Şu an: veride `moiAccepted: false` (güvenli taraf), not `stuttgart.json`'da.
  - Nereden: infotech.uni-stuttgart.de/support/faq ve güncel kabul yönetmeliği.
- [ ] **Hannover CS: İngilizce lisans belgesi kabul edilmiyor**
  - Neden: üniversite SSS'sinin arama özetinden.
  - Şu an: veride `moiAccepted: false`.
- [ ] **Almanya'da İngilizce lisans kuralı bilinmeyen programlar**
  - RWTH Data Science, SSE, Media Informatics, HCIS (kayıtta "genelde kabul edilmez", kaynağı belirsiz).
  - TU Darmstadt CS, AIM, IT Security (sayfada MOI geçmiyor).
  - Stuttgart CS.
  - FU Berlin Data Science.
  - Goethe MSQ.
  - Frankfurt UAS (iki program).
  - TH Deggendorf AI & DS (yalnızca "B2 belgesi" yazıyor).
  - Heidelberg Data and Computer Science ve Scientific Computing.
  - TU Dresden Computational Modeling and Simulation.
  - RPTU Actuarial and Financial Mathematics.
  - Mannheim Business Informatics'in IELTS eşiği (sayfada yalnızca TOEFL 72 okunabildi).
- [x] **İtalya ve Avusturya** (30 Ekim 2026, 8. soruda kapatıldı)
  - UniBo AI: program sayfası MOI'yi açıkça kabul etmiyor; IELTS 5,5 / TOEFL 80. Veri güncellendi.
  - JKU AI: İngilizce lisans yalnızca listedeki ülkelerde okunduysa sayılıyor; IELTS 6,5 / TOEFL 4,5. Sayfa yine yalnızca özetleyiciyle okundu (aşağıdaki TOEFL bölümüne bak).
  - PoliMi CSE: IELTS 6,0 ve TOEFL 78 / 4,5 resmi dil şartları sayfasından okundu.
- [ ] **RWTH Informatik: "lisans tezi İngilizce yazıldıysa sınav kurulu İngilizceyi yeterli sayabilir"**
  - Neden: resmi SSS'den okundu ama "sayabilir" ifadesi bir hak değil, takdir. Türk diploması için uygulanıp uygulanmadığı belli değil.

### Erasmus Mundus (`/soru-cevap?s=erasmus-mundus-ielts`, `...?s=erasmus-mundus-gre`)

- [x] **CDE (Copernicus Master in Digital Earth): dil ve GRE şartı**
  - Neden: master-cde.eu uygunluk sayfası yüklenmedi (tarayıcı ve WebFetch).
  - 2 Kasım 2026: uygunluk sayfası açıldı. İngilizce: B2 veya C1 düzeyinde, iki yıldan yeni bir sınav ya da en az dört dönem İngilizce okunmuş program için kurum yazısı. GRE geçmiyor. Sınav puanları sayfada yok (aşağıda, 2 Kasım bölümünde).
- [ ] **CyberMACS: dil ve GRE şartı, 2027 tarihleri**
  - Neden: cybermacs.eu açılmıyor (HTTP 525); Kadir Has sayfasında şart yok. 2 Kasım 2026'da da açılmadı (SSL hatası).
- [ ] **CYBERUS: 2027 şartları**
  - Neden: 2026'da alım yapılmadı; 2027'de yeni adla açılacak, şartlar yayımlanmadı. 2 Kasım 2026'da hâlâ yok.
- [x] **EMECS: dil ve GRE şartı**
  - Neden: emecs.eit.uni-kl.de bağlantıyı reddetti.
  - 2 Kasım 2026: sayfa açıldı. IELTS 6,5 (her bölüm ≥ 6), TOEFL iBT yaklaşık 95; İngilizce eğitim belgesi yetmez. GRE önerilir, zorunlu değil. Program 2025 ve 2026'da öğrenci almadı.
- [x] **EMAI'de GRE yok**
  - Neden: resmi SSS'de GRE geçmiyor. "Gerekmez" bilgisi MastersPortal'dan (üçüncü taraf).
  - 2 Kasım 2026: UPF'nin EMAI başvuru sayfasındaki zorunlu ve isteğe bağlı belge listelerinde GRE yok.
- [x] **IFROS asgari dil puanları**
  - Neden: sayfada yalnızca kabul edilen sınavlar var, eşik yok.
  - 2 Kasım 2026: IFROS SSS'si: B2; IELTS 6,5, TOEFL iBT "72–94", Cambridge FCE; TOEFL Home Edition ve Duolingo kabul edilmiyor; %100 İngilizce lisans için üniversite yazısı yeterli.
- [x] **AISS: Tallinn Üniversitesi'nin genel dil kuralı programa da uygulanıyor mu?**
  - Neden: kural Tallinn'in genel İngilizce yeterlik sayfasından; AISS sayfası yalnızca "bütün İngilizce eğitimli ülkeler muaf değil" diyor.
  - 2 Kasım 2026: AISS'in kendi başvuru sayfası aynı kuralı yazıyor: muafiyet yalnızca ABD, Kanada, Avustralya, Yeni Zelanda, BK, İsviçre ve AB/AEA'da tamamen İngilizce eğitim için.
- [ ] **SMACCs: İngilizce lisans "genelde kabul" ediliyor**
  - Neden: sayfa otomatik değil, takdire bağlı diyor; Türkiye için uygulanıp uygulanmadığı programa sorulmalı.

### IELTS türü (`/soru-cevap?s=ielts-turu`)

- [ ] **IELTS türlerinin tanımları ve "UKVI daha pahalı" bilgisi**
  - Neden: genel bilgi; ielts.org bu oturumda okunmadı.
  - Şu an: Soru-Cevap'taki "IELTS türleri" tablosu.
  - Nereden: ielts.org ve British Council / IDP Türkiye sayfaları (sınav türleri, ücretler).
- [ ] **Boğaziçi IELTS şartı (Academic 6,5, Academic Writing 6,5)**
  - Neden: kaynak 2015 tarihli Senato belgesi (DOCX); 2026-27 bahar ilanında programların şartları henüz yayımlanmadı.
  - Şu an: veride ve Soru-Cevap'ta IELTS 6,5.
  - Nereden: adaylar.bogazici.edu.tr bahar 2026-27 ilanı (14 Aralık 2026'dan önce yayımlanır).
- [ ] **RWTH: IELTS General kabul edilmiyor; sınavda RO ID 171729 seçilmeli**
  - Neden: birincisi uygulamadaki eski kayıttan (kaynağı belirsiz), ikincisi bir RWTH sayfasının arama özetinden.
  - Nereden: RWTH International Office "English language requirements" sayfası.
- [ ] **Freiburg, Hannover, Stuttgart INFOTECH: IELTS Online ve One Skill Retake kabul ediliyor mu?**
  - Neden: sayfalar yalnızca "IELTS Academic 7,0" diyor; online ve tekrar sürümleri hakkında bir şey yok. Hannover ve INFOTECH bilgisi arama özetinden.
- [x] **EMAI: "her bölüm 6,5" şartı**: 30 Ekim 2026'da UPF'nin yüksek lisans kabul sayfasındaki EMAI bölümünden doğrulandı (IELTS Academic 6,5, her bölüm 6,5; TOEFL iBT 90, her bölüm 22; Home Edition kabul edilmiyor).
- [ ] **ÖSYM eşdeğerlik belgesinin güncel sürümü**
  - Neden: dokuman.osym.gov.tr indirmeyi engelledi, osym.gov.tr sayfası 404 verdi. Aynı dosyanın (11.03.2025) Akdeniz Üniversitesi'ndeki kopyası okundu; daha yeni bir sürüm olup olmadığı bilinmiyor.
  - Şu an: Soru-Cevap'ta "11 Mart 2025 belgesinde IELTS yok" yazıyor.
- [ ] **Çoğu Alman ve Erasmus Mundus programında IELTS Online ve One Skill Retake**
  - Neden: KIT, Bonn, Tübingen, TU Dresden, Mannheim, CYBERSURE, Imaging, NeuroData, MULTICOM, DEAI sayfaları bu sürümler hakkında bir şey yazmıyor; "riskli" değerlendirmesi bu sessizliğe dayanıyor.
  - Nereden: sınava girmeden önce hedef programlara e-postayla sor.

### TOEFL mı IELTS mi (`/soru-cevap?s=toefl-mi`)

- [ ] **ÖSYM'nin yeni TOEFL ölçeği (1–6) için eşdeğerlik tablosu**
  - Neden: okunan ÖSYM belgesi 11 Mart 2025 tarihli ve yalnızca 0–120 ölçeğini içeriyor. 2026'da güncellenip güncellenmediği bulunamadı.
  - Şu an: Soru-Cevap'ta "belgedeki 0–120 karşılığına bak" yazıyor.
  - Nereden: ÖSYM "Uluslararası Yabancı Dil Sınavları Eşdeğerlikleri" sayfası.
- [ ] **Koç, Sabancı, GSÜ, Özyeğin, TOBB ETÜ, Hacettepe: TOEFL Home Edition**
  - Neden: "kabul edilmez" sonucu ÖSYM'nin "Türkiye'deki oturumlar devlet üniversitesi binasında yapılmalı" kuralından çıkarım; okulların sayfalarında açıkça okunmadı. Bu okulların TOEFL eşikleri önceki cevaplardan, bugün yeniden açılmadı.
  - Nereden: her okulun lisansüstü başvuru sayfası veya enstitüsü.
- [ ] **Boğaziçi: TOEFL iBT 79, yazma 22; Home Edition kuralı**
  - Neden: kaynak 2015 tarihli Senato belgesi; Home Edition hakkında bir şey yazmıyor.
- [ ] **JKU, Passau, Saarland, RWTH TOEFL eşikleri**
  - Neden: JKU sayfası tarayıcıda açılmadı (yalnızca WebFetch özeti); Passau, Saarland ve RWTH resmi sayfaların arama özetinden. Passau 72–94 (B2, TOEFL@home dahil), Saarland 95, RWTH B2 90 / C1 100 veya 5, RWTH kodu 8504.
  - Şu an: Saarland, Passau ve JKU verisine TOEFL eklendi; RWTH verisine eklenmedi.
- [ ] **Home Edition hakkında yazmayan programlar**
  - KIT, Bonn, Saarland, Tübingen, TU Dresden, RWTH, Mannheim, PoliMi, UniBo AI. EMAI dışındaki Erasmus Mundus programlarına bu oturumda bakılmadı.
- [ ] **TOEFL kuralına hiç bakılmayan programlar**
  - Würzburg CS (sayfada eşik yok, örnek olarak yalnızca IELTS), Heidelberg DCS ve Scientific Computing, Stuttgart CS, LMU, FAU, TH Deggendorf, Frankfurt UAS, TU Dresden CMS, Goethe MSQ, Mannheim Social Data Science, CDE, CyberMACS, CYBERUS, EMECS.
- [ ] **EMAI'nin "her bölüm ≥ 22" şartının yeni ölçekteki karşılığı**
  - Neden: program yalnızca eski ölçeği yazıyor. ETS tablosuna göre 22 = okuma 4,5, dinleme 5, yazma 4,5, konuşma 4; EMAI'nin bu dönüşümü kullanıp kullanmadığı bilinmiyor.

### Çok başvuruda referans yükleme (`/soru-cevap?s=referans-cok-basvuru`, 11 Kasım 2026)

- [ ] **Koç: mektubu hocanın bağlantıyla yüklemesi**
  - Neden: yalnızca arama özeti (Koç uluslararası başvuru SSS'si); sayfa 404 verdi. GSSE sayfası yalnızca "2 Recommendation Letters" diyor.
  - Şu an: Soru-Cevap tablosunda "özet" etiketiyle.
  - Nereden: Koç başvuru portalı veya gsse@ku.edu.tr.
- [ ] **Bilkent, Boğaziçi, Hacettepe: mektubun gönderim yolu**
  - Neden: Bilkent MFBE sayfası yalnızca sayıyı veriyor; Boğaziçi ve Hacettepe bahar 2026-27 ilanları okunmadı.
  - Nereden: bahar ilanları ve başvuru portalları.
- [ ] **İTÜ bahar 2026-27 ilanında referans kuralı**
  - Neden: okunan ilan güz 2026-27 için; bahar sayfası henüz yok (202720 adresi 404). "Her tercih için en az 2 referans" kuralının hocaya tercih başına ayrı bağlantı gönderip göndermediği yazmıyor.
  - Şu an: `itu.json` admissionsSummary ve Soru-Cevap güz ilanındaki kuralı yazıyor.
  - Nereden: İTÜ ÖİDB bahar lisansüstü ilanı (30 Kasım'da açılıyor).
- [ ] **MIR, IMLEX, EMECS: mektubu kim yüklüyor**
  - Neden: sayfalar biçimi (MIR: antetli, imzalı) veya PDF eki yazıyor; adayın mı hocanın mı yüklediği açık değil.
  - Nereden: başvuru portalları veya program e-postaları (mir-candidate@univ-tln.fr, emecs@rptu.de).
- [ ] **Referans mektubunun geçerlilik süresi ve sonraki döneme aktarılması**
  - Neden: okunan hiçbir sayfada (ODTÜ, İTÜ, TOBB ETÜ, Bilkent, EDISS, IMLEX) kural yok. "Metin güzde yeniden kullanılır, yükleme yeniden yapılır" genel pratik.

---

## Önceki oturumlardan açık kalanlar

Ayrıntı `docs/research-notes.md`'de, ilgili tarihin "Doğrulanamayanlar" satırında.

### 24 Ekim 2026: Almanya genişletmesi

- [ ] Bonn dönem ücreti.
- [ ] TU Braunschweig ve FU Berlin dönem ücreti (DAAD rakamı yazıldı).
- [ ] Tübingen dönem ücreti (yaklaşık 200 €).
- [ ] Heidelberg Data and Computer Science'ın 2024 sonrası seçim ölçütleri (yalnızca Almanca yönetmelikte).
- [ ] TUM Mathematics in Data Science ve Mathematical Finance'in CS lisansıyla uygunluğu.
- [ ] RWTH İngilizce sınav puanları (DAAD örneği IELTS 5,5).
- [ ] Bonn ve FU Berlin kış 2027/28 tarihleri (henüz ilan yok).
- [ ] Frankfurt UAS kış son tarihi ve M.Eng. Information Technology programı.
- [ ] Mannheim Social Data Science şartları (İngilizce kuralı 30 Ekim'de okundu; diğer şartlar açık).

### 26 Ekim 2026: Burslar ve geçim kanıtı

- [ ] Heinrich Böll burs tutarı.
- [ ] Avicenna son başvuru tarihi.
- [ ] TEV-ŞÖLEN burs kapsamı ve tutarı.
- [ ] MAECI 2026–27 uygun ülke listesinde Türkiye.
- [ ] YLSY aylık burs tutarları (Resmî Gazete 30 Eylül 2026 tebliği okunmadı).
- [ ] relAI yüksek lisans burs tutarı.
- [x] DEAI, EMAI, MULTICOM, MIR, IFROS, CDE, SMACCs ve MATHS-DISC'in 2027 tarihleri (henüz yayımlanmamış).
  - 2 Kasım 2026: DEAI (burs turu 20 Ekim 2026 – 11 Ocak 2027), EMAI (yalnızca kendi finansmanı, 25 Kasım 2026 – 5 Haziran 2027), MULTICOM (1 Kasım 2026 – 12 Şubat 2027), CDE (2 Kasım 2026 – 22 Ocak 2027) ve SMACCs (burs turu 1 Şubat 2027) yayımlanmış, işlendi. MIR, IFROS ve MATHS-DISC hâlâ yok: aşağıdaki 2 Kasım bölümünde.
- [ ] SECCLO, IPCV ai ve RE_PLAY sitelerine erişilemedi.
- [ ] Avusturya burs veritabanı (grants.at) yüklenmedi.
- [ ] Fransa, Macaristan, Danimarka ve Birleşik Krallık'ın geçim kanıtı kuralları incelenmedi.

### 28 Ekim 2026: Mülakat, sınav, ders eşleştirme

- [ ] İTÜ SİS kontenjan sayfaları ("Bağlantı Kurulamadı").
- [ ] Boğaziçi VBYZ ve diğer programların değerlendirme yöntemi.
- [ ] ODTÜ Enformatik Enstitüsü'nün Veri Bilişimi dışındaki programlarında mülakat.
- [ ] Sabancı'da hangi programın gerçekten yazılı sınav yaptığı.
- [ ] Stuttgart INFOTECH ve AI & Data Science yönetmelikleri.
- [ ] TU Darmstadt AIM ve IT Security'de yazılı sınav kuralı.
- [ ] RWTH SSE, Media Informatics ve HCIS kapak sayfası kuralı.
- [ ] FAU IIS seçim usulü.
- [ ] Frankfurt UAS (site kapalıydı).
- [ ] PoliMi'nin ders tanımı (syllabus) isteyip istemediği.
- [ ] JKU şartları (yalnızca WebFetch özeti).

### 28 Ekim 2026: Heidelberg MMLDS

- [ ] Kontenjan sayısı.
- [ ] Heidelberg'in Türk notunu hangi formülle çevirdiği.
- [ ] 2027 için program sayfasının kendi tarih satırı.

### Genel

- [x] PoliMi program şartları (site bot engelliyor; çoğu üçüncü taraftan).
  - 30 Ekim ve 4 Kasım 2026: şart, dil, son gün ve program sayfaları uygulama içi tarayıcıda okundu; GNO 3,00, IELTS 6,0, iki çağrı resmi.
- [ ] Güz 2027-28 tarihlerinin çoğu 2026 takviminden kaydırılmış `tahmin`.
- [ ] Bahar 2026-27: ODTÜ, Hacettepe, Galatasaray ilanları; Boğaziçi Bilgisayar Müh. bahar kontenjanı.
  - 10 Kasım 2026: İTÜ (30 Kasım 2026 – 21 Ocak 2027) ve Bilkent (son gün 9 Kasım 2026, kapandı) resmi ilandan işlendi; TOBB ETÜ daha önce işlenmişti. ODTÜ, Hacettepe ve Galatasaray henüz ilan etmedi.
