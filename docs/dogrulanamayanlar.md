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

- [ ] **CDE (Copernicus Master in Digital Earth): dil ve GRE şartı**
  - Neden: master-cde.eu uygunluk sayfası yüklenmedi (tarayıcı ve WebFetch).
- [ ] **CyberMACS: dil ve GRE şartı, 2027 tarihleri**
  - Neden: cybermacs.eu açılmıyor (HTTP 525); Kadir Has sayfasında şart yok.
- [ ] **CYBERUS: 2027 şartları**
  - Neden: 2026'da alım yapılmadı; 2027'de yeni adla açılacak, şartlar yayımlanmadı.
- [ ] **EMECS: dil ve GRE şartı**
  - Neden: emecs.eit.uni-kl.de bağlantıyı reddetti.
- [ ] **EMAI'de GRE yok**
  - Neden: resmi SSS'de GRE geçmiyor. "Gerekmez" bilgisi MastersPortal'dan (üçüncü taraf).
- [ ] **IFROS asgari dil puanları**
  - Neden: sayfada yalnızca kabul edilen sınavlar var, eşik yok.
- [ ] **AISS: Tallinn Üniversitesi'nin genel dil kuralı programa da uygulanıyor mu?**
  - Neden: kural Tallinn'in genel İngilizce yeterlik sayfasından; AISS sayfası yalnızca "bütün İngilizce eğitimli ülkeler muaf değil" diyor.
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
- [ ] DEAI, EMAI, MULTICOM, MIR, IFROS, CDE, SMACCs ve MATHS-DISC'in 2027 tarihleri (henüz yayımlanmamış).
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

- [ ] PoliMi program şartları (site bot engelliyor; çoğu üçüncü taraftan).
- [ ] Güz 2027-28 tarihlerinin çoğu 2026 takviminden kaydırılmış `tahmin`.
- [ ] Bahar 2026-27: ODTÜ, İTÜ, Hacettepe, Bilkent, TOBB ETÜ, Galatasaray ilanları; Boğaziçi Bilgisayar Müh. bahar kontenjanı.
