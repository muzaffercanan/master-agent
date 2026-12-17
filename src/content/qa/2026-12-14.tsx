// Questions asked on 14 Dec 2026. Read in full on 14 Dec: the raw data files behind the DAAD scholarship
// database (scholarships.js: which countries each programme is open to), the DAAD entries for DAAD-TEV,
// SECAI and relAI, TEV's DAAD page and application guide (PDF), the SECAI, ELIZA and relAI scholarship
// pages, DAAD's Zuse Schools page and TU Dresden's DAAD-STIBET page.
// Decision timing (KIT, TU Darmstadt, RWTH): the departments' application pages, KIT's FAQ and admission
// regulation, RWTH's central deadline pages. KIT publishes no processing time; that range is third-party.
import type { QaEntry } from "./index";
import { Link } from "react-router-dom";
import { P, U } from "./links";

/** How a row was checked: official page read in full, or my own calculation. */
function Src({ k }: { k: "resmi" | "hesap" }) {
  if (k === "hesap") return <span className="pill tahmin" title="Resmi kuraldan benim hesabım">hesap</span>;
  return <span className="pill kesin" title="Resmi sayfa 14 Aralık 2026'da okundu">resmi</span>;
}

export const QA_2026_12_14: QaEntry[] = [
  {
    id: "karlsruhe-darmstadt-aachen",
    title: "KIT/Darmstadt'ı bekletip Aachen'a başvurmak",
    q: "Karlsruhe'ye veya Darmstadt'a başvursam kabul az çok tarih olarak ne zaman gelir? Bir yandan Aachen'ı da düşünüyorum ama Aachen'ın son başvuru günü 1 Mart. Karlsruhe'yi veya Darmstadt'ı bekletip Aachen'a da başvurma fırsatım olur mu?",
    topic: "Vize ve kabul",
    asked: "2026-12-14",
    checked: "2026-12-14",
    short:
      "Üçüne de başvurabilirsin. Ama bahar 2027 kabulünü Aachen'ın cevabına kadar bekletemezsin: Aachen Mayıs'tan önce cevap vermiyor, bahar dönemi ise Nisan'da başlıyor ve kabul sonraki döneme taşınmıyor. Güz 2027 için sorun yok: önce Aachen'ın cevabı gelir, KIT ve Darmstadt'a başvurular ondan sonra kapanır. Senin için asıl engel takvim değil, Aachen'ın 1 Mart'a kadar istediği GRE.",
    body: () => (
      <>
        <h3>Cevaplar ne zaman gelir?</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead>
              <tr><th>Okul</th><th>Başlangıç</th><th>Son başvuru</th><th>Tahmini cevap</th><th>Dayanak</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><U id="tu-darmstadt" /></td><td>Bahar 2027</td><td className="num">15 Ocak 2027</td>
                <td>Bu hafta başvurursan Şubat ortası, son gün başvurursan Mart ortası veya sonrası</td>
                <td>Bölüm "en az sekiz hafta" diyor; tarih <Src k="hesap" /></td>
              </tr>
              <tr>
                <td><P k="kit/computer-science">KIT CS</P></td><td>Bahar 2027</td><td className="num">15 Ocak 2027</td>
                <td>Şubat başı – Mart ortası</td>
                <td>KIT süre yazmıyor; üçüncü taraf siteler 3–8 hafta diyor</td>
              </tr>
              <tr>
                <td><U id="rwth" /></td><td>Güz 2027</td><td className="num">1 Mart 2027</td>
                <td>Mayıs veya sonrası</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><P k="kit/computer-science">KIT CS</P></td><td>Güz 2027</td><td className="num">15 Haziran 2027</td>
                <td>Temmuz başı – Ağustos ortası</td>
                <td>Aynı 3–8 hafta, üçüncü taraf</td>
              </tr>
              <tr>
                <td><U id="tu-darmstadt" /></td><td>Güz 2027</td><td className="num">15 Temmuz 2027</td>
                <td>1 Haziran'da başvurursan Temmuz sonu, son gün başvurursan Eylül</td>
                <td>"En az sekiz hafta"; tarih <Src k="hesap" /></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Darmstadt belgelerinden emin olamazsa seni kampüste yazılı sınava çağırıyor: bahar için genelde Mart'ın ilk haftası. O zaman cevap sınavdan sonraya kalır. Erken ve eksiksiz başvuruya daha erken bakıyorlar. <Src k="resmi" />
        </p>

        <h3>Bahar kabulünü bekletebilir misin?</h3>
        <p>Hayır, Aachen'ın cevabına kadar bekletemezsin.</p>
        <ul>
          <li><b>KIT:</b> kabul mektubunda yeri kabul etmen için bir son gün yazıyor; kaçırırsan kabul düşüyor. Kabul sonraki döneme ertelenmiyor, yeniden başvurman gerekiyor. <Src k="resmi" /></li>
          <li><b>Darmstadt:</b> kabul yalnızca yazıldığı dönem için geçerli. Sonraki döneme yeniden başvururken eski kabul mektubunu eklersen işlem hızlanabilir. <Src k="resmi" /></li>
        </ul>
        <p>
          Yine de bahar kabulünü almış olman Aachen'a başvurmanı engellemez. Bahar'da başlayıp Mayıs'ta Aachen'dan kabul gelirse, kalmak ile güzde geçmek arasında seçim yaparsın. Almanya'da öğrenci olman Aachen'ın 1 Mart tarihini değiştirmiyor; 15 Temmuz istisnası yalnızca RWTH öğrencilerine ve Alman üniversitesi diploması olanlara. <Src k="resmi" />
        </p>

        <h3>Güz 2027'de üçü birlikte olur</h3>
        <ol>
          <li><b>1 Mart'a kadar</b> Aachen'a başvur.</li>
          <li><b>Mayıs'tan itibaren</b> Aachen'ın cevabı gelir.</li>
          <li><b>15 Haziran</b> KIT CS, <b>15 Temmuz</b> Darmstadt ve <P k="kit/computational-and-data-science">KIT CDS</P> için son gün. Aachen'ın cevabını büyük olasılıkla görmüş olursun.</li>
          <li><b>1 Ağustos – 31 Ekim</b> Aachen'ın kontenjansız yüksek lisanslarına kayıt dönemi. Yani Aachen kabulünü tutup öbür cevapları beklemek için zaman var; kendi mektubundaki tarih bağlayıcı. <Src k="resmi" /></li>
        </ol>

        <h3>Aachen için asıl engeller</h3>
        <ul>
          <li><b>GRE zorunlu</b> ve sonucu 1 Mart'a kadar yüklemen gerekiyor; sonradan kabul etmiyorlar. Quant için yaklaşık 168, Verbal için 143, yazma için 3,5 gerekiyor. <Src k="resmi" /></li>
          <li><b>TOEFL 80 yetmiyor:</b> 90 (yeni ölçekte 4,5) istiyor ve Özyeğin'in İngilizce eğitim yazısını saymıyor. Belgeyi kayıtta istiyorlar; yani yeniden girmek için yaza kadar vaktin var. <Src k="resmi" /></li>
          <li><b>Program seçimi:</b> <P k="rwth/computer-science">RWTH CS</P> C1 Almanca istiyor. Sana uygun olanlar <P k="rwth/data-science">Data Science</P> ve <P k="rwth/software-systems-engineering">Software Systems Engineering</P>.</li>
          <li><b>Dersler:</b> teorik bilgisayar bilimi ve mantık tarafın zayıf. Data Science bu alanda üç ayrı ders arıyor; sende tam karşılığı olan tek ders CS 410.</li>
          <li><b>Not sorun değil:</b> Data Science GNO'ya bakmıyor; şartları sağlayan alınıyor. <Src k="resmi" /></li>
        </ul>

        <h3>Ne yapmalısın?</h3>
        <ol>
          <li><b>Darmstadt'a bahar için hemen başvur.</b> Sıralama yok, şartları sağlayan alınıyor; GNO'ya bakılmıyor. İngilizce üç programından yalnızca birine başvurabilirsin.</li>
          <li><b>KIT CS'ye de 15 Ocak'a kadar başvur,</b> ama orada sıralama var ve not ağırlıklı; şansın daha düşük.</li>
          <li><b>Aachen'ı ancak GRE'ye gireceksen hedefle.</b> En geç Şubat ortasında sınava girmiş ol ki sonuç 1 Mart'a yetişsin.</li>
          <li>
            <b>Bahar'ın vizesi dar.</b> Cevap Şubat–Mart'ta gelirse dersler başlamadan vize yetişmeyebilir. Darmstadt, randevuyu kabulü beklemeden başvuruyla birlikte almanı öneriyor ve geç gelişe izin veriyor. Bloke hesabın tamamı (11.904 €) vize başvurusunda hazır olmalı. Yetişmezse güze yeniden başvurursun: <Link to="/soru-cevap?s=kabul-erteleme">kabul ertelenir mi?</Link>
          </li>
        </ol>
      </>
    ),
    unverified: [
      "KIT'in karar süresi: KIT'in sayfalarında ve yönetmeliklerinde bulunamadı. Y-Axis 3–5 hafta diyor; 4–8 hafta yalnızca arama özetinde görüldü.",
      "KIT'in yer kabul etme süresinin kaç gün olduğu: yalnızca kabul mektubunda yazıyor.",
      "Aachen'ın cevabının Mayıs'ın hangi gününde geldiği: bölüm yalnızca 'genelde Mayıs'tan önce değil' diyor.",
      "Darmstadt veya KIT'te başlayıp güzde Aachen'a geçince oturum izninde ne gerektiği araştırılmadı.",
      "Data Science'ın teori derslerinde senin transkriptine ne karar vereceği: başvurudan önce genel ön değerlendirme yapmıyorlar, ama tek bir ders için e-postayla soru kabul ediyorlar.",
    ],
    sources: [
      { label: "TU Darmstadt Informatik – Application & Admissions Guide (26 Kasım 2026)", url: "https://www.informatik.tu-darmstadt.de/studium_fb20/vor_dem_studium/bewerbung_1/bewerbung_2.en.jsp" },
      { label: "TU Darmstadt Informatik – Entrance Exam", url: "https://www.informatik.tu-darmstadt.de/studium_fb20/vor_dem_studium/entrance_exam/entrance_examination_mdss.en.jsp" },
      { label: "TU Darmstadt – Application Deadlines (6–8 hafta)", url: "https://www.tu-darmstadt.de/studieren/studieninteressierte/bewerbung_zulassung_tu/bewerbungsfristen/index.en.jsp" },
      { label: "KIT Informatik – Admission Master Computer Science", url: "https://www.informatik.kit.edu/english/14346.php" },
      { label: "KIT International – Application for Master Studies (yeri kabul etme)", url: "https://www.intl.kit.edu/istudies/9074.php" },
      { label: "KIT International – FAQ (kabul ertelenmez)", url: "https://www.intl.kit.edu/istudies/7392.php" },
      { label: "KIT – Zulassungs- und Immatrikulationsordnung 2025-AB-060, § 6 Abs. 4 (PDF)", url: "https://www.sle.kit.edu/downloads/AmtlicheBekanntmachungen/2025-AB-060.pdf" },
      { label: "RWTH – Data Science, Application for Admission", url: "https://sc.informatik.rwth-aachen.de/en/studium/master/master-data-science/application-for-admission/" },
      { label: "RWTH – Data Science FAQ", url: "https://sc.informatik.rwth-aachen.de/en/studium/master/master-data-science/faq/" },
      { label: "RWTH – Software Systems Engineering, Application for Admission", url: "https://sc.informatik.rwth-aachen.de/en/studium/master/sse/application-for-admission/" },
      { label: "RWTH – International Applicants, Master", url: "https://www.rwth-aachen.de/cms/root/studium/vor-dem-studium/bewerbung-um-einen-studienplatz/master-bewerbung/~dqml/bewerbung-master-internationale/?lidx=1" },
      { label: "RWTH – Application and Enrollment Deadlines", url: "https://www.rwth-aachen.de/cms/root/studium/vor-dem-studium/~bsottx/bewerbungs-und-einschreibefrist/?lidx=1" },
      { label: "Y-Axis – KIT başvuru adımları (üçüncü taraf, 3–5 hafta)", url: "https://www.y-axis.co.uk/visa/study/germany/masters/karlsruhe-institute-of-technology/" },
    ],
  },
  {
    id: "daad-burslari-2027",
    title: "DAAD burslarına başvurabilir miyim? (2027)",
    q: "2027 bahar da veya 2027 güz de Almanya'da yüksek lisansa başlamayı istiyorum, DAAD burslarına başvurabilir miyim?",
    topic: "Finansman",
    asked: "2026-12-14",
    checked: "2026-12-14",
    short:
      "Ana DAAD bursuna hayır: Türkiye'den bilgisayar yüksek lisansına açık tek DAAD bursu TEV-DAAD ve 4 üzerinden en az 3,00 istiyor; senin GNO'n 2,75. Bahar 2027 için başvurabileceğin DAAD bursu yok. Güz 2027 için başvurmana engel sayısal eşik koymayan iki seçenek var: ELIZA (son gün 25 Nisan 2027) ve relAI (çağrısı henüz açılmadı). İkisi de çok seçici; bütçeni bunlara göre kurma.",
    body: () => (
      <>
        <h3>Hangi DAAD bursu sana açık?</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead>
              <tr><th>Burs</th><th>Bahar 2027</th><th>Güz 2027</th><th>Neden</th><th>Kaynak</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><Link to="/burs/daad-tev">TEV-DAAD</Link>, 992 €/ay</td>
                <td>Hayır</td><td>Hayır</td>
                <td>GNO en az 3,0/4 (veya 76,5/100); 0,01 esneklik yok. Yalnızca güz (kış dönemi) başlangıcı. Son gün 8 Şubat 2027.</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td>DAAD genel yüksek lisans bursu (All Academic Disciplines)</td>
                <td>Hayır</td><td>Hayır</td>
                <td>Veritabanındaki 64 ülke arasında Türkiye yok.</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td>DAAD STEM bursu ve EPOS</td>
                <td>Hayır</td><td>Hayır</td>
                <td>İkisi de Türkiye'ye açık değil.</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><Link to="/burs/konrad-zuse-ai">SECAI</Link> (Dresden, Leipzig), 934 €/ay</td>
                <td>Hayır</td><td>Büyük olasılıkla hayır</td>
                <td>Alman notuyla 1,7 veya daha iyi istiyor; seninki yaklaşık 2,25. İstisna yalnızca olumsuz kişisel koşullar için.</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><Link to="/burs/konrad-zuse-ai">ELIZA</Link> (Darmstadt ve 6 şehir), en fazla 992 €/ay</td>
                <td>Hayır (25 Ekim 2026 geçti)</td><td><b>Başvurabilirsin</b></td>
                <td>Not alt sınırı yayımlanmamış. Son gün 25 Nisan 2027. Doktora yapmak isteyenler için; bir ELIZA hocasının grubuna girmen gerekiyor.</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><Link to="/burs/konrad-zuse-ai">relAI</Link> (TUM, LMU), 934 €/ay</td>
                <td>Hayır</td><td><b>Çağrı açılırsa</b></td>
                <td>2026 çağrısı kapandı, 2027 tarihi yok. Not alt sınırı yazmıyor. C1 İngilizce ya da İngilizce lisans belgesi istiyor.</td>
                <td><Src k="resmi" /></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          DAAD'ın Türkiye'den mezunlara açık öbür yüksek lisans bursları mimarlık, güzel sanatlar/tasarım, müzik, sahne sanatları ve kamu politikası için. <Src k="resmi" />
        </p>

        <h3>Not farkın ne kadar?</h3>
        <ul>
          <li>TEV-DAAD için 0,25 puan eksik. Mezun olduğun için lisans GNO'n artık değişmiyor. <Src k="hesap" /></li>
          <li>SECAI'nin 1,7'si, Bavyera formülüyle (en yüksek 4, en düşük geçer 1) yaklaşık 3,30/4 demek. <Src k="hesap" /></li>
        </ul>

        <h3>Almanya'ya gittikten sonra: STIBET</h3>
        <p>
          STIBET, DAAD'ın parasını üniversitelerin dağıttığı küçük bir burs. Almanya'ya gitmeden alınmaz ve vize için gereken geçim kanıtını karşılamaz. Örnek, <U id="tu-dresden" />: mezuniyete en çok bir yıl kala, 2,5 veya daha iyi ortalamayla, 3 ay boyunca ayda 300 €. Burada lisans notun değil, yüksek lisans notun sayılıyor. Şartlar üniversiteye göre değişir. <Src k="resmi" />
        </p>

        <h3>Ne yapmalısın?</h3>
        <ol>
          <li>
            <b>Yapay zekâ ve doktora istiyorsan ELIZA'yı dene.</b> Listendeki <P k="tu-darmstadt/artificial-intelligence-and-machine-learning" /> ve <P k="tu-darmstadt/computer-science" /> ile aynı üniversitede. Önce bir ELIZA hocasına yaz. Doktora düşünmüyorsan bu burs sana göre değil.
          </li>
          <li><b>relAI sayfasını Şubat'tan itibaren kontrol et.</b> <P k="lmu/statistics-and-data-science" /> listende; relAI'ye başvuru programa başvurudan ayrı.</li>
          <li>
            <b>Finansmanı DAAD dışında kur.</b> <Link to="/burs/erasmus-mundus">Erasmus Mundus</Link> tam burs veriyor. <Link to="/burs/deutschlandstipendium">Deutschlandstipendium</Link> (300 €/ay) uyruk şartı koymuyor ama tek başına yetmez. <Link to="/burs/kas">KAS</Link>, <Link to="/burs/heinrich-boell">Heinrich Böll</Link> ve <Link to="/burs/avicenna">Avicenna</Link> B2 Almanca istiyor. Öbür yollar: <Link to="/soru-cevap?s=bloke-hesapsiz-yollar">bloke hesapsız yollar</Link>.
          </li>
          <li>
            <b>Bahar 2027 istiyorsan burssuz planla ve acele et.</b> Listendeki Darmstadt ve <U id="kit" /> programlarının yaz dönemi son günü 15 Ocak 2027.
          </li>
        </ol>
      </>
    ),
    unverified: [
      "relAI'nin 2027 yüksek lisans çağrısının tarihi: henüz yayımlanmadı.",
      "ELIZA ve relAI'nin fiilen kabul ettiği lisans notları: yayımlamıyorlar. 2,75 ile kabul şansının düşük olduğu benim değerlendirmem.",
      "ELIZA'nın 25 Nisan kesiminin hangi dönem için olduğu: sayfa yalnızca 'ilgili dönem' diyor; güz 2027 olması benim yorumum.",
      "Alman notun 2,25: DHBW tablosuna göre hesap. SECAI'nin Türkiye notunu hangi tabloyla çevirdiği yazmıyor; bağlayıcı değeri onlar belirler.",
    ],
    sources: [
      { label: "TEV – TEV-DAAD Almanya yüksek lisans bursu, 2027 alımı", url: "https://www.tev.org.tr/burs/tr/28/daad-almanya-burslari" },
      { label: "TEV – Yurt dışı burslar başvuru rehberi (PDF)", url: "https://www.tev.org.tr/uploads/files/Yurt-Disi-Burslar-Basvuru-Rehberi.pdf" },
      { label: "DAAD – DAAD-TEV Master's degree scholarships", url: "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/?detail=50016578" },
      { label: "DAAD – Study Scholarships, All Academic Disciplines", url: "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/?detail=50026200" },
      { label: "DAAD – Study scholarships for STEM disciplines", url: "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/?detail=57742130" },
      { label: "SECAI – Scholarships (1,7 not şartı)", url: "https://secai.org/students/scholarships" },
      { label: "ELIZA – Research-Oriented Master's Scholarships", url: "https://eliza.school/opportunities/research-oriented-masters-scholarships/" },
      { label: "relAI – Application", url: "https://zuseschoolrelai.de/application/" },
      { label: "DAAD – Zuse Schools: programme objectives", url: "https://www.daad.de/en/the-daad/zuse-schools/context-and-programme-objectives/" },
      { label: "TU Dresden – DAAD-STIBET", url: "https://tu-dresden.de/studium/vor-dem-studium/internationales/stipendien/stibet-i?set_language=en" },
    ],
  },
];
