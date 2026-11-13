# E-posta, kişisel belge ve erişim engeli olanlar

Web aramasıyla veya halka açık resmi belgelerden tek başına çözülemeyen; kullanıcının kendi belgelerini, okula/konsolosluğa yazılı soruyu ya da tarayıcıda insan doğrulamasını (CAPTCHA) gerektiren maddeler.

## Kullanıcının kendi belgeleri ve transkript

- [ ] **Derslerin İngilizce adları**
  - Neden: 10 ders Özyeğin PDF'lerinden (`nameEnOfficial: true`), 17 ders Özyeğin AKTS kataloğundan (5 Kasım) teyit edildi. Açık kalan 8 ders: ENG 101, ENG 102, ENG 303, CS 300, CS 400, CS 394, CS 395, BUS 102 (CS 394 ve CS 395 katalogda yok).
  - Şu an: `profil/transkript.json`.
  - Nereden: Özyeğin Öğrenci İşleri'nden resmi İngilizce transkript.
- [ ] **Ders tanımlarının alındığı yıl**
  - Neden: katalog bugünkü tanımı gösteriyor; dersin alındığı yıldaki (2021–2026) tanım farklı olabilir.
  - Şu an: `profil/ders-tanimlari.md`.
  - Nereden: başvuru için Özyeğin Öğrenci İşleri'nden onaylı ders içerikleri (syllabus).
- [ ] **Özyeğin belgelerinde İngilizcenin tek öğretim dili olduğunun yazması**
  - Neden: Özyeğin diploması, transkripti ve Diploma Supplement'ı bu oturumda görülmedi. KIT sınavsız kabul için bu cümlenin belgenin üstünde açıkça yazmasını istiyor.
  - Şu an: Soru-Cevap `karlsruhe-belgeler` "kendi belgelerine bak" diyor; `kit.json`'da `moiAccepted: true`.
  - Nereden: Özyeğin Öğrenci İşleri (diploma, İngilizce transkript, Diploma Supplement).
- [ ] **Özyeğin transkriptinde ECTS, imza ve mühür**
  - Neden: PDF'in metni ve gömülü görselleri okundu; sayfalar görüntüye çevrilemedi. "Kredi" sütunu ECTS demiyor (toplam 240). Yalnızca okul logosu görseli var; vektör imza/mühür olup olmadığı bilinmiyor.
  - Şu an: Soru-Cevap `karlsruhe-belge-gecerlilik` kullanıcıya dosyaya bakmasını ve Özyeğin'den İngilizce/ECTS'li/imzalı sürüm istemesini öneriyor.
  - Nereden: Özyeğin Öğrenci İşleri; İngilizce transkript ve Diploma Supplement.

## Okul / koordinatör / enstitüye e-posta veya takdir yetkisi

- [ ] **Takım bitirme projesinin "bitirme tezi" sayılması**
  - Neden: CS 401/402 katalogda takım projesi; Bonn (12 AKTS, bilimsel tez), Würzburg (10 AKTS), Heidelberg DCS ve KIT CDS tez istiyor. Programların bunu nasıl değerlendirdiği yazılı değil.
  - Şu an: `profil/ders-uyumu.md`.
  - Nereden: programların kabul yönetmeliği veya program koordinatörüne e-posta.
- [ ] **KIT e-Devlet barkodlu belgeyi ve ÖSYM çıktısını asıl belge sayar mı?**
  - Neden: KIT'in hiçbir sayfasında e-Devlet barkodu, ÖSYM kontrol kodu veya elektronik belge geçmiyor. Başvuruda "sade kopya yeterli" kuralından çıkarım yapıldı.
  - Şu an: Soru-Cevap `karlsruhe-belge-gecerlilik` "sorun beklemiyorum, bu benim yorumum" diyor.
  - Nereden: KIT International Students Office'e e-posta; kayıt sırasında belge kontrolü.
- [ ] **"Programın Öğrenim Dili: İngilizce" ifadesi KIT'in "tek öğretim dili" şartını karşılar mı?**
  - Neden: KIT şartı "sole language of instruction and examination" diyor ve bunun Diploma Supplement, transkript veya diplomada açıkça yazmasını istiyor. Transkriptte yalnızca "öğrenim dili İngilizce" yazıyor; ayrı bir MOI mektubunun sayılıp sayılmadığı yazmıyor.
  - Şu an: Soru-Cevap `karlsruhe-belge-gecerlilik` "bilmiyorum, KIT'e sor veya IELTS/TOEFL planla" diyor; `kit.json`'da `moiAccepted: true`.
  - Nereden: KIT International Students Office; kabul komitesi.
- [ ] **Yeminli çeviri: Türkiye'de mi Almanya'da mı yemin etmiş tercüman?**
  - Neden: KIT "sworn translator" yazıyor, nerede yemin ettiğini yazmıyor.
  - Şu an: Soru-Cevap `karlsruhe-belge-gecerlilik` "KIT yazmıyor" diyor.
  - Nereden: KIT International Students Office'e e-posta.
- [ ] **Ulm not eşiği: 0–5 ölçeğinden Alman notuna eşleme**
  - Neden: yönetmelik "0 (mangelhaft) – 5 (sehr gut) ölçeğinde en az 3,5" diyor ama eşleme yöntemini yazmıyor. Doğrusal varsayımla ≈ Alman 2,2 (hesap).
  - Şu an: `ulm.json` → `finance.requirements.gpa.note`.
  - Nereden: mscfinance@uni-ulm.de'ye transkriptle ön kontrol isteği.
- [ ] **Heidelberg'in Türk notunu hangi formülle çevirdiği (MMLDS)**
  - Neden: 28 Ekim'de resmi sayfada Türk notu dönüşüm formülü yayımlanmadığı görüldü.
  - Şu an: `heidelberg.json`.
  - Nereden: Heidelberg kabul ofisine/komisyona e-posta.
- [ ] **RWTH'nin yüzdelik eşiği hangi ETS tablosuna göre?**
  - Neden: sayfa yalnızca "75. yüzdelik üstü" ve "15. yüzdelik üstü" diyor. 168 ve 143, ETS 2026-27 tablosundan hesaplandı; 167 tam 75. yüzdelik.
  - Şu an: `rwth.json` → `minQuant: 168`, `minVerbal: 143`, `minWriting: 3.5` (Media Informatics'te AW yok).
  - Nereden: sc.informatik.rwth-aachen.de veya Studiencenter'a e-posta.
- [ ] **RWTH Informatik: "lisans tezi İngilizce yazıldıysa sınav kurulu İngilizceyi yeterli sayabilir"**
  - Neden: resmi SSS'den okundu ama "sayabilir" ifadesi bir hak değil, takdir. Türk diploması için uygulanıp uygulanmadığı belli değil. Ayrıca ÜPO/RWTHonline sayfaları belge yükleme + çevrimiçi doğrulama yazıyor; IELTS RO ID `171729` ve GRE dışındaki TOEFL `8504` zorunluluğu resmi portalda teyit edilmedi.
  - Şu an: Soru-Cevap `ielts-muafiyet`, `ielts-turu`, `toefl-mi`, `toefl-ucretsiz-rapor`.
  - Nereden: RWTH sınav kuruluna / koordinatörlüğe e-posta.
- [ ] **EMAI'nin eski ölçekteki bölüm şartlarının yeni ölçek karşılığı**
  - Neden: program yalnızca eski ölçek puanlarını yazıyor, yeni 1–6 ölçeğine dönüşümü yayımlamıyor. (TU Braunschweig Data Science Ağustos 2024 yönetmeliği § 2 Abs. 3 yalnızca toplam puan istiyor, bölüm alt sınırı yok.)
  - Şu an: Soru-Cevap `bolum-esikleri`.
  - Nereden: EMAI program koordinatörlüğüne e-posta (`emai.eu@upf.edu`).
- [ ] **EMAI'nin "her bölüm ≥ 22" şartının yeni ölçekteki karşılığı**
  - Neden: program yalnızca eski ölçeği yazıyor. ETS tablosuna göre 22 = okuma 4,5, dinleme 5, yazma 4,5, konuşma 4; EMAI'nin bu dönüşümü kullanıp kullanmadığı bilinmiyor.
  - Şu an: Soru-Cevap `toefl-mi`.
  - Nereden: emai.eu@upf.edu.
- [ ] **SMACCs: İngilizce lisans "genelde kabul" ediliyor**
  - Neden: sayfa otomatik değil, takdire bağlı diyor; Türkiye için uygulanıp uygulanmadığı programa sorulmalı.
  - Şu an: Soru-Cevap `erasmus-mundus-ielts`.
  - Nereden: smaccs.eu iletişim formu.
- [ ] **UniBo AI: Türk notunun 30'luk ölçeğe çevrilmesi**
  - Neden: kurul dönüşüm yöntemini yayımlamıyor. 2,75/4 için yazılan 20,6 ve 22,5 değerleri örnek hesap; ikisi de 25,5 eşiğinin altında.
  - Şu an: `unibo.json` → `artificial-intelligence.requirements.gpa.note`.
  - Nereden: UniBo AI kurulu (corsi.unibo.it/2cycle/artificial-intelligence → Contacts).
- [ ] **Sapienza: 4'lük notun 75/100 eşiğiyle nasıl karşılaştırıldığı**
  - Neden: Sapienza dönüşümü yayımlamıyor; 68,75/100 doğrusal hesap.
  - Şu an: `sapienza.json` → `requirements.gpa.note` (arayüzde "Ölçek farklı" görünür).
  - Nereden: recruitment@uniroma1.it.
- [ ] **TU Wien ve JKU: kayıt son gününden sonra kabul taşınıyor mu?**
  - Neden: TU Wien sayfası yalnızca 31 Ekim / 31 Mart son günlerini veriyor; JKU yalnızca arama özetinden.
  - Şu an: Soru-Cevap `kabul-erteleme`.
  - Nereden: TU Wien Admission Office, admission@jku.at.
- [ ] **Verbal'ı boş (NS) GRE raporunu Türk okulları kabul ediyor mu?**
  - Neden: hiçbir okulda yazılı olarak yayımlanmamış.
  - Şu an: Soru-Cevap `gre-verbal`.
  - Nereden: enstitü öğrenci işlerine e-posta.
- [ ] **Referans mektubunun geçerlilik süresi ve sonraki döneme aktarılması**
  - Neden: okunan hiçbir sayfada (ODTÜ, İTÜ, TOBB ETÜ, Bilkent, EDISS, IMLEX) yazılı kural yok. "Metin güzde yeniden kullanılır, yükleme yeniden yapılır" genel pratik.
  - Şu an: Soru-Cevap `referans-cok-basvuru`.
  - Nereden: ilgili enstitülere / programlara soru.
- [ ] **Son iki yıl not ortalaması (2,30–2,59)**
  - Neden: `profil/transkript.json`'dan yapılan hesap; ABD okulları ve WES farklı hesaplayabilir.
  - Şu an: Soru-Cevap `abd-dogrudan-doktora`, not tablosu (`hesap`).
  - Nereden: hedef okulun kendi GPA hesap kuralı veya WES değerlendirmesi.

## Konsolosluk ve yabancılar dairesi soruları

- [ ] **Kısmi bloke hesap + düşük boniteli taahhütname birleştirilebilir mi?**
  - Neden: `digital.diplo.de/studium` genel olarak finansman kaynaklarını birleştirmeye izin veriyor (ve Bilgi Notu 46F burs açığı kapatmayı sayıyor); ancak Berlin VAB 2.3.1.13 kısmi taahhütnameyi kabul etmiyor ve Türkiye temsilcilikleri düşük boniteli VE + kısmi bloke hesaba dair yazılı örnek vermiyor. (4 Kasım `garantor-baba` ve `kabul-erteleme` kayıtları güncellendi.)
  - Şu an: Soru-Cevap `garantor-baba` ve `kabul-erteleme`.
  - Nereden: Ankara Büyükelçiliği / İstanbul-İzmir Başkonsolosluğu'na ve babanın yabancılar dairesine yazılı soru.
- [ ] **Berlin dışındaki belediyelerde taahhütnamenin konusu olan çocuk, babanın "bakmakla yükümlü olduğu kişi" sayılıyor mu?**
  - Neden: Berlin VAB 2.3.1.14'te yalnız eş ve reşit olmayan evlenmemiş çocuklar sayılıyor (reşit > 18 çocuk sütuna eklenmiyor), Leipzig ise 25 yaş altı yetişkin öğrenci çocukları da sayabiliyor. Başka şehirlerin aynı adayı hem kefil olunan kişi hem ek bakmakla yükümlü sütununa yazıp yazmadığı belediyeden belediyeye değişiyor.
  - Şu an: Soru-Cevap `garantor-baba`.
  - Nereden: babanın yabancılar dairesi.
- [ ] **Berlin, Leipzig ve Münih dışındaki şehirlerde ortak taahhütname**
  - Neden: Leipzig (paylaşılamaz), Münih (iki imzacı mümkün) ve Berlin (VAB 2.3.1.13: eşler ortak verebilir, üçüncü kişiler yalnız özel mağduriyette en fazla 5 kişi müşterek) okundu; diğer şehirler belediyeye bağlı.
  - Şu an: Soru-Cevap `garantor-baba`.
  - Nereden: babanın yabancılar dairesi.
- [ ] **Berlin, Dresden, Darmstadt, Münih, Aachen, Münster ve Karlsruhe dışındaki şehirlerde oturum uzatmada yan iş sözleşmesi**
  - Neden: Berlin (VAB 2.3.5 / 305244), Dresden (`≥ 1.075 € brüt` / 3 maaş) ve Darmstadt (daireye bağlı) yanında Münih ve StädteRegion Aachen (`alleinige Nebentätigkeiten` hariç) doğrulandı; adı geçmeyen diğer belediyelerin yerel uygulaması sayfaya göre değişiyor.
  - Şu an: Soru-Cevap `master-asistanlik`.
  - Nereden: hedef üniversite şehrinin yabancılar dairesi.
- [ ] **Bekleyen vize başvurusu yeni dönemin kabul mektubuyla güncellenebilir mi?**
  - Neden: hiçbir resmi kaynakta yazılı kural yok.
  - Şu an: Soru-Cevap `kabul-erteleme`.
  - Nereden: temsilciliğe yazılı soru.
- [ ] **Saarbrücken Graduate School bursu için vizede bireysel yazı formatı**
  - Neden: Dışişleri Bakanlığı (Auswärtiges Amt) Finansman SSS'si Alman kamu / tanınmış kurum burslarının bloke hesap yerine geçebileceğini doğruluyor; ancak bireysel burs mektubunun konsoloslukta tek başına yeterli görülüp görülmeyeceği temsilcilik ve okul formatına göre teyit edilmeli.
  - Şu an: Soru-Cevap `abd-dogrudan-doktora` / `bloke-hesapsiz-yollar`.
  - Nereden: Saarbrücken Graduate School of CS ofisi ve Türkiye'deki Alman temsilciliği.
- [ ] **YLSY bursiyerlerinde Almanya vizesi ("vermittelt" aracılık şartı)**
  - Neden: `auswaertiges-amt.de` Finansman SSS'si (08) menşe ülke kamu bursunu yalnızca DAAD veya başka bir Alman burs kuruluşu yerleştirmeye aracılık ettiyse (`vermittelt`) bloke hesap yerine sayıyor; MEB/YLSY ödenekleri `1.840 €/ay` eşiğin üstünde olsa da Türkiye temsilciliklerinin pratikte hangi ek belgeyi istediği resmi olarak yayımlanmıyor.
  - Şu an: `ylsy.json` → `blockedAccount: unknown`, `blockedAccountNote`.
  - Nereden: MEB YLSY / Almanya temsilciliği.

## İnsan doğrulaması (CAPTCHA) veya resmi statik verisi olmayanlar

- [ ] **TEV-ŞÖLEN: SharePoint uygun üniversite/alan listesi ve kapsam dağılımı**
  - Neden: `tev.org.tr/burs/tr/30/TEV-SOLEN-Bursu` sayfasındaki üniversite/alan XLSX tablosu Microsoft kurumsal oturumu (`login.microsoftonline.com`) arkasında olduğu için otomatik okunamadı; 2 yıl toplam `26.335 €` tutarının okul ücreti ile yaşam gideri arasındaki dağılımı ve geçim kanıtı sayılma durumu ilan metninde ayrıştırılmıyor.
  - Şu an: `tev-solen.json` → `tuition: varies`, `blockedAccount: unknown`, `csNote`.
  - Nereden: `tev.org.tr` (oturumlu indirilecek Excel) veya TEV burs ofisi.

- [ ] **FAU (`AI`, `Data Science`, `IIS`): GRE şartı ve güncel sayfa erişimi**
  - Neden: 13 Kasım 2026'da tekrar denendi; `www.fau.eu/degree-program/*`, `win.rw.fau.de` ve `www.ai.study.fau.eu` Techaro Anubis Proof-of-Work bot korumasının arkasında, `iis.rw.fau.de` ise DNS çözümlemediği için GRE ve güncel program ayrıntıları otomatik araçlarla okunamadı.
  - Şu an: `fau.json` ve Soru-Cevap `gre-verbal`.
  - Nereden: `fau.eu` / `ai.study.fau.eu` / `win.rw.fau.de` (kullanıcının kendi tarayıcısında elle).

- [ ] **HU Berlin dönem katkı payı**
  - Neden: 13 Kasım 2026'da tekrar denendi; `hu-berlin.de/studium/im-studium/studienorganisation/rueckmeldung` sayfası ve ücret PDF'i Anubis Proof-of-Work bot korumasının (`Protected by Anubis`) arkasında olduğu için otomatik araçlarla açılmadı/bekletilmedi. Arama özetinde 2026/27 kışı 234,80 € görünüyor, resmi belge okunamadı.
  - Şu an: `hu-berlin.json` → `costs.note`, tutar boş.
  - Nereden: `hu-berlin.de` → Semesterbeiträge und -gebühren 2026 WiSe (kullanıcının kendi tarayıcısında elle).
- [ ] **HU Statistics: uni-assist ile başvuranların son günü**
  - Neden: 13 Kasım 2026'da ortak program sayfası `stat.de/admission` doğrulandı (18 Mayıs – 14 Haziran 2026), ancak uluslararası adayların `uni-assist` ayrıntısı için `hu-berlin.de` Studienbüro sayfasına yönlendiriyor; bu sayfa da Anubis Proof-of-Work bot korumasının arkasında. (2027/28 tarih tahmini `06-tarih-bekleyenler.md` içinde.)
  - Şu an: `hu-berlin.json` → `statistics.intakes`.
  - Nereden: `hu-berlin.de` → Bewerbung mit ausländischer Vorbildung / uni-assist sayfası (kullanıcının kendi tarayıcısında elle).

- [ ] **Trento: 2026/27 AIS sıralama listesi ve burs tutarı**
  - Neden: doğrulamanın süresi dolunca `corsi.unitn.it` yeniden "insan doğrulaması" istedi. Listede kabul edilen/burs alan kişi sayısı, puan dağılımı ve burs tutarı var.
  - Şu an: `trento.json` → UniTrento bursunda tutar yok.
  - Nereden: `corsi.unitn.it/sites/cds/files/2026-05/ranking-non-eu-m-artificial-intelligence-systems-26-27.pdf`, kullanıcının kendi tarayıcısında.
- [ ] **Trento: bölge vergisi, pul ve burs sayfası**
  - Neden: `www.unitn.it` ayrı bir Cloudflare doğrulaması istiyor. Ücret tablosu çağrıdan okundu ama vergi ve pul orada yok.
  - Şu an: `trento.json` → ücret notunda "doğrulanmadı"; `it.json` → "Trentino tutarı doğrulanmadı".
  - Nereden: `www.unitn.it/en/node/1023` (ücretler), `www.unitn.it/en/node/1328` (burslar), Opera Universitaria Trento — kullanıcının kendi tarayıcısında.
- [ ] **Büyük dört şehir dışındaki WG kira rakamları**
  - Neden: Moses Mendelssohn Enstitüsü (MMI) Kış 2026/27 bülteninde yalnızca Münih 850, Berlin 650, Hamburg 650, Köln 640, Frankfurt 630, Bonn 565 € var; diğer şehirlerin verisi yalnızca basına veriliyor. Tablodakiler Studis Online tahmini.
  - Şu an: Soru-Cevap `almanya-sehirler` tablosunda "≈" işaretli şehirler (Bochum 385 € Bahar 2026 verisi).
  - Nereden: şehirlerin Studierendenwerk sayfaları, WG-Gesucht'ta anlık arama, MMI'nin yeni yayınları.
- [ ] **Şehir başına İngilizce iş ilanı sayısı**
  - Neden: güvenilir bir statik çalışma yok; iş ilanı sitelerinin sayıları anlık ve birbirini tutmuyor.
  - Şu an: Soru-Cevap `almanya-is-sehirleri` içinde rakam verilmedi.
  - Nereden: LinkedIn / StepStone anlık arama.
- [ ] **Almanya'da özel sektör Werkstudent saat ücretini HiWi tarifeleriyle karşılaştıran ulusal istatistik**
  - Neden: Federal Çalışma Ajansı'nın (BA) canlı Entgeltatlas veritabanı yalnız tam zamanlı sosyal sigortalı çalışanları (`Vollzeitbeschäftigte`) kapsıyor ve Werkstudent'leri açıkça dışlıyor (`Werkstudent` ve `studentische Hilfskraft` aramaları sıfır sonuç veriyor). Yalnız eyalet/kurum HiWi tarifeleri (`TV Stud III` `15,08 €`, `TUM` lisanslı `16,70 €`, `TdL` `15,20–15,81 €`) ve yasal asgari ücret (`2026: 13,90 €`) resmi kaynaklardan doğrulandı.
  - Şu an: Soru-Cevap `master-asistanlik`.
  - Nereden: resmi ulusal bir veri seti bulunmuyor (özel sektör ilanları veya sendika araştırmaları).
