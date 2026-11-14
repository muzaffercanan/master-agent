// Questions asked on 3 Nov 2026. Legal texts (EU directive, German and Italian law, Austrian
// migration portal) were read in full; the other countries come from search excerpts of their
// immigration offices' pages, marked "özet" in the table. The GRE answer reads the program pages
// and ETS's 2026-27 percentile table; Turkish thresholds come from the school records ("kayıt").
import { Link } from "react-router-dom";
import type { QaEntry } from "./index";
import { P } from "./links";

/**
 * How a row was checked: official page read in full, search excerpt of an official page, taken from
 * the app's own record without reopening the source, or not confirmed.
 */
function Src({ k }: { k: "resmi" | "ozet" | "kayit" | "yok" }) {
  if (k === "kayit") return <span className="pill tahmin" title="Uygulamadaki okul kaydından; kaynak bu soru için yeniden açılmadı">kayıt</span>;
  if (k === "resmi") return <span className="pill kesin" title="Resmi sayfa okundu">resmi</span>;
  if (k === "ozet") return <span className="pill tahmin" title="Resmi sayfanın arama özeti okundu; sayfanın kendisi açılamadı">özet</span>;
  return <span className="pill na" title="Resmi kaynaktan teyit edilemedi">doğrulanamadı</span>;
}

const yes = <b className="qa-yes">Evet</b>;
const no = <b className="qa-no">Hayır</b>;
const maybe = (t: string) => <b className="qa-maybe">{t}</b>;

/** Erasmus Mundus program detail page in the app. */
function Em({ id, children }: { id: string; children: string }) {
  return <Link to={`/burs/erasmus-mundus/${id}`}>{children}</Link>;
}

export const QA_2026_11_03: QaEntry[] = [
  {
    id: "gre-verbal",
    title: "GRE Verbal'a girmek zorunlu mu?",
    q: "GRE'ye gireceksem Verbal'a da girmek zorunda mıyım? Atlasta Verbal için de asgari puan isteyen programlar var mı? Quant'ta iyi yapabileceğimi düşünüyorum ama Verbal'dan o kadar emin değilim.",
    topic: "Sınavlar",
    asked: "2026-11-03",
    checked: "2026-11-13",
    short:
      "Evet, Verbal'ı atlayamazsın. GRE General tek bir sınav, bölüm seçilemiyor ve okula giden raporda o oturumun bütün puanları yer alıyor. Atlasta senin için Verbal alt sınırı olan iki okul var: Mannheim Data Science (Verbal ≥ 151, seçim yalnızca Quant ve Verbal'a göre) ve RWTH'nin beş programı (Verbal 15. yüzdelik dilimin üstü, yani yaklaşık 143; AW ≥ 3,5). Türkiye'deki okullar yalnızca Quant'a bakıyor, Erasmus Mundus programları GRE istemiyor.",
    body: () => (
      <>
        <h3>Sınav nasıl işliyor?</h3>
        <ul>
          <li><b>Bölüm seçemiyorsun.</b> GRE General yaklaşık 1 saat 58 dakika. Önce Analytical Writing (tek kompozisyon, 30 dk), sonra karışık sırayla iki Verbal (27 soru, 41 dk) ve iki Quant bölümü (27 soru, 47 dk) geliyor.</li>
          <li><b>Rapor bölünemiyor.</b> ScoreSelect ile hangi sınav gününün puanlarını göndereceğini seçebiliyorsun, ama ETS'nin bültenine göre bir oturumun puanları "bütün olarak" gönderiliyor. Quant'ı gönderip Verbal'ı saklayamazsın.</li>
          <li><b>Boş bırakırsan:</b> bir bölümde hiç soru cevaplamazsan o bölüm için "NS" (No Score) yazılıyor. Puan yalnızca doğru sayısından hesaplanıyor, yanlışa ceza yok; bu yüzden Verbal'da bütün soruları işaretle.</li>
          <li>Puanlar 5 yıl geçerli. 21 günde bir, 12 ayda en fazla 5 kez girebiliyorsun. Verbal kötü geçerse yeniden girip yalnızca iyi oturumu gönderebilirsin.</li>
        </ul>

        <h3>Atlasta GRE isteyen programlar</h3>
        <p className="small">"Senin için" sütunu Türk vatandaşı ve Türk lisanslı bir aday için. Yüzdelikler ETS'nin 2026-27 tablosundan (Temmuz 2022 – Haziran 2025 sınavları).</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>Senin için</th><th>Quant</th><th>Verbal</th><th>AW</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr className="qa-group"><td colSpan={6}>Almanya: Verbal alt sınırı olanlar</td></tr>
              <tr>
                <td><P k="mannheim/data-science">Mannheim Data Science</P></td>
                <td>{maybe("Zorunlu")}. AB dışı vatandaşlara. Seçme yönetmeliğine göre puan yalnızca <b>0,75×Quant + 0,25×Verbal</b> ile hesaplanıyor; AW istenmiyor ve kullanılmıyor.</td>
                <td className="num">≥ 162 (57.)</td><td className="num">≥ 151 (43.)</td><td>Kullanılmıyor</td><td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><P k="rwth/computer-science">RWTH CS</P>, <P k="rwth/data-science">Data Science</P>, <P k="rwth/software-systems-engineering">SSE</P>, <P k="rwth/human-centred-intelligent-systems">HCIS</P></td>
                <td>{maybe("Zorunlu")}. AB/AEA vatandaşı olmayanlara. Sonuç son günden önce yüklenmeli.</td>
                <td className="num">75. yüzdeliğin üstü (≈ 168)</td><td className="num">15. yüzdeliğin üstü (≈ 143)</td><td className="num">≥ 3,5 (40.)</td><td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><P k="rwth/media-informatics">RWTH Media Informatics</P></td>
                <td>{maybe("Zorunlu")}. Aynı kural.</td>
                <td className="num">≈ 168</td><td className="num">≈ 143</td><td>Şart yok</td><td><Src k="resmi" /></td>
              </tr>
              <tr className="qa-group"><td colSpan={6}>Almanya: Türk lisansıyla gerekmeyenler</td></tr>
              <tr><td><P k="kit/computer-science">KIT CS</P></td><td>{no}. 2026-AB-046 § 5 Abs. 1 Nr. 2 ile Lizbon Sözleşmesi/AEA muaf; KIT 01.05.2026 GRE PDF'i Türkiye'yi (<i>Turkey / Türkei</i>) açıkça sayıyor (diğerlerine Quant 164, Verbal 151, AW 4).</td><td colSpan={3}>Sana uygulanmıyor</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="saarland/computer-science">Saarland CS</P></td><td>{no}. AEA (EHEA), İsviçre veya BK dışından diplomaya GRE veya GATE istiyor; Türkiye AEA üyesi.</td><td colSpan={3}>Sana uygulanmıyor</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="fau/artificial-intelligence">FAU AI</P></td><td>{no}. Kayıtta Lizbon Sözleşmesi dışındaki ülke vatandaşlarından isteniyor (sayfa Anubis korumalı).</td><td colSpan={3}>Sana uygulanmıyor</td><td><Src k="kayit" /></td></tr>
              <tr className="qa-group"><td colSpan={6}>Almanya: önerilen veya isteğe bağlı</td></tr>
              <tr><td><P k="goethe/quantitative-finance-msq">Goethe MSQ</P></td><td>Zorunlu değil, şiddetle öneriliyor. Quant'ta üst %20–25 tek başına güçlü kanıt (ETS kodu 7276); Verbal ve AW beklenmiyor.</td><td colSpan={3}>Eşik yok</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tu-dresden/computer-science">TU Dresden CS</P></td><td>AB/AEA dışı lisanslara şiddetle öneriliyor (CMS için de isteğe bağlı ve olumlu değerlendiriliyor).</td><td colSpan={3}>Eşik yok</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="freiburg/computer-science">Freiburg CS</P></td><td>İsteğe bağlı. Resmi başvuru sayfası "üç bölüm de önemli" diyor; düşük Verbal'ı göndermemek daha iyi olabilir.</td><td colSpan={3}>Eşik yok</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tuebingen/machine-learning">Tübingen ML</P></td><td>İstenmiyor; ek belge olarak yüklenebilir.</td><td colSpan={3}>Eşik yok</td><td><Src k="resmi" /></td></tr>
              <tr className="qa-group"><td colSpan={6}>Erasmus Mundus</td></tr>
              <tr><td><Em id="emecs">EMECS</Em>, <Em id="cybersure">CYBERSURE</Em></td><td>EMECS öneriyor (2025 ve 2026'da alım yok; ETS 7143), CYBERSURE "varsa" GRE/GMAT yüklenmesini istiyor. CyberMACS, IPCV ai ve RE_PLAY dahil diğer tüm Erasmus Mundus programlarında GRE istenmiyor (MULTICOM GMAT 570'i yalnızca İngilizce kanıtı sayıyor).</td><td colSpan={3}>Eşik yok</td><td><Src k="resmi" /></td></tr>
              <tr className="qa-group"><td colSpan={6}>Türkiye: ALES yerine GRE (yalnızca Quant)</td></tr>
              <tr><td><P k="boun/bilgisayar-muhendisligi">Boğaziçi Bilgisayar Müh.</P></td><td>{yes}, ALES yerine (Güz 2026-27 ≥ 153; Şubat 2026 Bahar arşivi ≥ 165).</td><td className="num">153 / 165</td><td>Bakılmıyor</td><td>Bakılmıyor</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="sabanci/bilgisayar-bilimi-ve-muhendisligi">Sabancı</P></td><td>{yes}, ALES yerine (tezli YL / YL sonrası doktora 153; lisanstan doktora 160).</td><td className="num">153 / 160</td><td>Bakılmıyor</td><td>Bakılmıyor</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="gsu/bilgisayar-muhendisligi">Galatasaray Bilgisayar Müh.</P></td><td>{yes}, ALES yerine.</td><td className="num">≥ 153</td><td>Bakılmıyor</td><td>Bakılmıyor</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="koc/bilgisayar-bilimi-ve-muhendisligi">Koç</P></td><td>{yes}, ALES yerine (MS / YL sonrası doktora 155; lisanstan doktora 156).</td><td className="num">155–156</td><td>Bakılmıyor</td><td>Bakılmıyor</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="itu/bilgisayar-muhendisligi">İTÜ Bilgisayar Müh.</P></td><td>{yes}, ALES yerine. GNO 2,75 ve üstünde 156, 2,60–2,74 arasında 158 (genel kılavuzda geçerli, program eşiği önceki kayıttan).</td><td className="num">156 / 158</td><td>Bakılmıyor</td><td>Bakılmıyor</td><td><Src k="kayit" /></td></tr>
              <tr><td>ODTÜ (dönüşüm tablosu)</td><td>{yes}. Fen Bilimleri Enstitüsü tablosu yalnız Quant'ı çeviriyor (153 → 71, 156 → 80, 158 → 85, 160 → 90, 166+ → 100); Bilgisayar Müh. (ALES 80) için 156.</td><td className="num">Tabloya göre</td><td>Bakılmıyor</td><td>Bakılmıyor</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="hacettepe/bilgisayar-muhendisligi">Hacettepe</P> (dönüşüm tablosu)</td><td>{yes}. FBE tablosu yalnız Quant'ı çeviriyor (60 → 144, 70 → 153, 80 → 161, 85 → 165); Bilgisayar Müh. YL 144, Bütünleşik Dr. 161.</td><td className="num">144 / 161</td><td>Bakılmıyor</td><td>Bakılmıyor</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="bilkent/bilgisayar-muhendisligi">Bilkent</P></td><td>{maybe("Sana değil")}. GRE yolu yurt dışında lisans bitirenler ve yabancı uyruklular için; Türkiye'deki T.C. vatandaşına ALES gerekiyor.</td><td className="num">≥ 157</td><td>Bakılmıyor</td><td>Bakılmıyor</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Puanlar ne anlama geliyor?</h3>
        <p>Parantez içindeki sayı, o puanın altında kalan sınava girenlerin yüzdesi (ETS 2026-27). Verbal'ın ortalaması 151,4; Quant'ın 157,6. GRE'ye girenlerin önemli bir kısmı ana dili İngilizce olan adaylar.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Puan</th><th>Quant</th><th>Verbal</th></tr></thead>
            <tbody>
              <tr><td className="num">170</td><td className="num">89</td><td className="num">99</td></tr>
              <tr><td className="num">168</td><td className="num">80</td><td className="num">98</td></tr>
              <tr><td className="num">167</td><td className="num">75</td><td className="num">97</td></tr>
              <tr><td className="num">165</td><td className="num">67</td><td className="num">95</td></tr>
              <tr><td className="num">162</td><td className="num">57</td><td className="num">88</td></tr>
              <tr><td className="num">160</td><td className="num">50</td><td className="num">82</td></tr>
              <tr><td className="num">155</td><td className="num">37</td><td className="num">64</td></tr>
              <tr><td className="num">151</td><td className="num">26</td><td className="num">43</td></tr>
              <tr><td className="num">148</td><td className="num">19</td><td className="num">30</td></tr>
              <tr><td className="num">145</td><td className="num">12</td><td className="num">21</td></tr>
              <tr><td className="num">143</td><td className="num">9</td><td className="num">16</td></tr>
              <tr><td className="num">142</td><td className="num">7</td><td className="num">14</td></tr>
            </tbody>
          </table>
        </div>
        <p className="small">Analytical Writing: 3,0 → 16; 3,5 → 40; 4,0 → 63; 4,5 → 85.</p>
        <div className="callout warn">
          RWTH eşiği puan değil yüzdelik olarak yazıyor. 167 tam 75. yüzdelik; "üstü" şartını kesin karşılamak için 168 hedefle. Verbal'da 143 (16.) yetiyor, 142 (14.) yetmiyor. ETS yüzdelikleri her Temmuz yeniden hesaplıyor; puanın aynı kalsa bile yüzdeliğin değişebilir.
        </div>

        <h3>Senin için ne demek?</h3>
        <ul>
          <li><b>Yalnızca Türkiye'ye başvuracaksan:</b> Verbal kimsenin umurunda değil, ama sınava yine gireceksin. Quant 156–158 İTÜ ve Koç'u, 153 Boğaziçi, Sabancı ve Galatasaray'ı karşılıyor.</li>
          <li><b>RWTH:</b> Verbal sınırı düşük (yaklaşık 143, en alttaki %16). Asıl zor kısım Quant'ta 168 ve kompozisyonda 3,5. AW'yi ihmal etme: 3,5 ortalamanın biraz üstü, birkaç deneme kompozisyonu yazman gerekir.</li>
          <li><b>Mannheim Data Science:</b> Verbal 151 bütün GRE adaylarının ortalaması civarında. Burada Verbal yalnızca baraj değil, sıralamanın da yarısı; Quant'ta 170 alsan bile Verbal 150 ile elenirsin. Bir avantajı var: GRE'si istenen adaylarda GNO seçimde kullanılmıyor (Alman notuyla 2,5 tavanını zaten karşılıyorsun: 2,75 → 2,25).</li>
          <li><b>Erasmus Mundus ve İtalya/Avusturya:</b> GRE gerekmiyor. Mannheim ve RWTH'yi listenden çıkarırsan GRE'ye hiç girmeden de başvurabilirsin; Türkiye'de ALES'e girmen yeter.</li>
          <li><b>Pratik öneri:</b> önce ETS'nin ücretsiz POWERPREP denemesine gir. Verbal'da 145 civarındaysan RWTH gerçekçi, Mannheim için yaklaşık 6 puan artış gerekir. Verbal'ı RWTH'nin 15. yüzdelik eşiğine göre planlayıp kalan süreyi Quant ve AW'ye ayırmak daha verimli.</li>
        </ul>
        <p className="small">Uygulama artık GRE'de Verbal ve AW eşiklerine de bakıyor. Profil sayfasına "GRE Verbal" ve "GRE Analytical Writing" alanları eklendi; doldurursan Mannheim ve RWTH'nin uygunluk etiketi buna göre çıkar.</p>
      </>
    ),
    unverified: [
      "Türkiye'deki GRE eşikleri 13 Kasım 2026'da Boğaziçi, Sabancı, Galatasaray, Koç, ODTÜ, Hacettepe (FBE eşdeğerlik PDF'i) ve Bilkent'in resmi sayfalarından doğrulandı; yalnız İTÜ Bilgisayar Müh.'in 156/158 sayısal eşiği SİS program tablosu açılmadığı için önceki kayıttan (İTÜ genel kılavuzu GRE'yi kabul ediyor).",
      "ÖSYM'nin uluslararası eşdeğerlik belgesi (esdegerlikdokuman_14032025.pdf) yalnızca dil sınavlarını kapsıyor; merkezi GRE–ALES tablosu yayımlanmıyor, üniversiteler ODTÜ ve Hacettepe gibi kendi Senato/FBE dönüşüm tablolarını kullanıyor.",
      "Verbal'ı boş bırakılmış (NS) bir raporu Türk okullarının kabul edip etmediği kontrol edilmedi.",
      "RWTH'nin yüzdeliği hangi ETS tablosuna göre okuduğu (sınav günündeki rapor mu, başvuru tarihindeki güncel tablo mu) sayfada yazmıyor. 168 ve 143, 2026-27 tablosundan benim hesabım.",
      "FAU AI sayfası Anubis PoW bot koruması arkasında olduğundan bu oturumda açılamadı; satır mevcut kayıttan. Goethe'nin 'üst %20–25' ifadesinin ETS 2026-27 tablosunda ~167–168'e karşılığı benim karşılaştırmam.",
    ],
    sources: [
      { label: "Mannheim – Mannheim Master in Data Science, admission requirements", url: "https://www.uni-mannheim.de/en/academics/before-your-studies/programs/mannheim-master-in-data-science/" },
      { label: "Mannheim Data Science – Auswahlsatzung 01-2025 (PDF)", url: "https://www.uni-mannheim.de/media/Einrichtungen/Dezernat_VI/Rektoratsnachrichten/2025/01-2025_vom_09._Januar_2025.pdf" },
      { label: "RWTH – GRE Requirements (PDF)", url: "https://www.rwth-aachen.de/global/show_document.asp?id=aaaaaaaacuuhvtx" },
      { label: "RWTH – Data Science, Application for Admission", url: "https://sc.informatik.rwth-aachen.de/en/studium/master/master-data-science/application-for-admission/" },
      { label: "RWTH – Informatik M.Sc., Start ins Studium", url: "https://sc.informatik.rwth-aachen.de/en/studium/master/informatik/start-ins-studium/" },
      { label: "RWTH – Software Systems Engineering, Application", url: "https://sc.informatik.rwth-aachen.de/en/studium/master/sse/application-for-admission/" },
      { label: "RWTH – Media Informatics, Application", url: "https://sc.informatik.rwth-aachen.de/en/studium/master/media-informatics/application-for-admission/" },
      { label: "RWTH – HCIS, Application", url: "https://sc.informatik.rwth-aachen.de/en/studium/master/master-hcis/hcis-application-for-admission/" },
      { label: "KIT – Master Computer Science", url: "https://www.sle.kit.edu/english/vorstudium/master-computer-science.php" },
      { label: "KIT – CS Zugangs- und Auswahlsatzung (2026-AB-046, PDF)", url: "https://www.sle.kit.edu/downloads/AmtlicheBekanntmachungen/2026-AB-046.pdf" },
      { label: "KIT – GRE, GATE or GMAT Requirement at KIT (01.05.2026, PDF)", url: "https://www.intl.kit.edu/download/GRE,%20GATE%20or%20GMAT%20Requirement%20at%20KIT.pdf" },
      { label: "Saarland Informatics Campus – Application Guide", url: "https://saarland-informatics-campus.de/en/studium-studies/master-english/application-guide/" },
      { label: "Goethe GSEFM – Admission requirements", url: "https://www.gsefm.eu/applicants/requirements-and-deadlines.html" },
      { label: "TU Dresden – M.Sc. Computer Science admission", url: "https://tu-dresden.de/ing/informatik/studium/studienangebot/master-studiengaenge/m-sc-computer-science/admission?set_language=en" },
      { label: "Freiburg – M.Sc. Computer Science", url: "https://www.tf.uni-freiburg.de/en/study-programs/computer-science/m-sc-computer-science" },
      { label: "Tübingen – Machine Learning admission", url: "https://uni-tuebingen.de/en/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/studium/studierende/lehre-studienorganisation/studiengaenge/machine-learning/admission-and-application/" },
      { label: "ETS – GRE General Test Structure", url: "https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html" },
      { label: "ETS – Understanding Your GRE Scores", url: "https://www.ets.org/gre/test-takers/general-test/scores/understand-scores.html" },
      { label: "ETS – GRE General Test Interpretive Data, Table 1A–1C (PDF)", url: "https://www.ets.org/content/dam/ets-org/pdfs/gre/gre-guide-table-1a.pdf" },
      { label: "ETS – Interpreting Your GRE Scores 2026-27 (PDF)", url: "https://www.ets.org/content/dam/ets-org/pdfs/gre/interpreting-gre-scores.pdf" },
      { label: "ETS – GRE Information Bulletin 2026-27 (PDF; ScoreSelect, retake)", url: "https://www.ets.org/content/dam/ets-org/pdfs/gre/gre-info-bulletin.pdf" },
      { label: "ODTÜ Fen Bilimleri Enstitüsü – ALES–GRE Equivalence Table", url: "https://fbe.metu.edu.tr/en/ales-gre-equivalence-table" },
      { label: "Hacettepe FBE – ALES–GRE Eşdeğerlik Tablosu (PDF)", url: "https://fs.hacettepe.edu.tr/fenbilimleri/dosyalar/basvuru_kontenjan_kesinkayit/ALES_es_degerlik.pdf" },
      { label: "Hacettepe FBE – 2026-27 Güz Başvuru Koşulları (PDF)", url: "https://fs.hacettepe.edu.tr/fenbilimleri/dosyalar/basvuru_kontenjan_kesinkayit/26-27guzbasvurukosullari25.pdf" },
      { label: "Boğaziçi – Bilgisayar Mühendisliği Lisansüstü Başvurusu", url: "https://adaylar.bogazici.edu.tr/tr-TR/Sayfa/Basvuru/Lisansustu/Bilgisayar_Muhendisligi" },
      { label: "Boğaziçi – Şubat 2026 (Bahar) Arşivi", url: "https://adaylar.bogazici.edu.tr/tr-TR/Arsiv/Subat2026/Lisansustu" },
      { label: "Sabancı – Graduate Applications Requirements 2026-27", url: "https://www.sabanciuniv.edu/en/academic/university-registration-scholarships-and-fees/graduate-applications-requirements-2026-2027" },
      { label: "Galatasaray Üniversitesi – Bilgisayar Mühendisliği YL", url: "https://bm.gsu.edu.tr/tr/egitim/yuksek-lisans" },
      { label: "Koç GSSE – Application Requirements", url: "https://gsse.ku.edu.tr/en/application/application-requirements/" },
      { label: "Koç GSSE – Frequently Asked Questions", url: "https://gsse.ku.edu.tr/en/application/frequently-asked-questions/" },
      { label: "Bilkent MFBE – Application Requirements & Dates", url: "https://mfbe.bilkent.edu.tr/?page_id=17" },
      { label: "ÖSYM – Uluslararası Yabancı Dil Sınavları Eşdeğerlikleri (14.03.2025 PDF)", url: "https://dokuman.osym.gov.tr/pdfdokuman/2025/GENEL/esdegerlikdokuman_14032025.pdf" },
    ],
  },
  {
    id: "erasmus-mundus-sonrasi-is",
    title: "Erasmus Mundus sonrası Avrupa'da çalışma",
    q: "Erasmus Mundus sonrası Avrupa'da çalışma imkânları nasıl? Böyle bir olanak var mı, programdan programa, ülkeden ülkeye değişir mi?",
    topic: "Erasmus Mundus",
    asked: "2026-11-03",
    checked: "2026-11-13",
    short:
      "Var. Burs geri dönme şartı koymuyor (AB Birim Hibe Sözleşmesi dâhil). AB Direktifi 2016/801'e göre öğrenci oturumunu veren ülke, mezuna iş aramak veya iş kurmak için en az 9 ay kalma izni vermek zorunda. Süre ülkeye göre değişiyor: Almanya 18 ay, Finlandiya 2 yıl, İspanya 24 ay (bu sürede çalışılamıyor), Belçika/Fransa/Avusturya/İsveç/Portekiz/Yunanistan/Lüksemburg/Hırvatistan/Norveç 12 ay, Macaristan/Çekya/Slovenya 9 ay. Hak genellikle son yılını geçirdiğin ülkede doğuyor; Belçika, Fransa, İsveç (≥2 yarıyıl) ve Almanya hareketlilik öğrencilerini açıkça kapsıyor. Hollanda, nerede okursan oku Erasmus Mundus mezunlarına 3 yıl içinde 1 yıllık arama izni veriyor.",
    body: () => (
      <>
        <h3>Temel kurallar</h3>
        <ul>
          <li><b>Geri dönme zorunluluğu yok.</b> Avrupa Komisyonu'nun 2025 bilgilendirme sunumu bunu bursun avantajları arasında sayıyor; ayrıca resmî AB Erasmus+ EMJM Birim Hibe Sözleşmesi'nde (Model Grant Agreement, s. 75–78) sayılan öğrenci yükümlülükleri arasında mezuniyet sonrası geri dönüş veya zorunlu hizmet şartı yer almıyor.</li>
          <li>
            <b>AB kuralı (Direktif 2016/801, madde 25):</b> öğrenci oturum iznini veren ülke, mezun olduğunda iş aramak veya şirket kurmak için sana <b>en az 9 ay</b> oturum izni vermek zorunda. Ülkeler şu ek şartları koyabiliyor:
            <ul>
              <li>Asgari bir derece seviyesi (en fazla yüksek lisans).</li>
              <li>İzin bitmeden en az 30 gün önce başvurma.</li>
              <li>3 ay sonra iş bulma şansının gerçek olduğunu kanıtlama.</li>
              <li>Aranan işin eğitim seviyene uygun olması.</li>
            </ul>
          </li>
          <li><b>Erasmus Mundus için kilit nokta (madde 25/9):</b> öğrenci hareketliliğiyle (madde 31) geçtiğin "ikinci" ülkeler bu hakkı vermek zorunda değil; ulusal yasaya bağlı. Resmî kaynaklara göre <b>Almanya</b> (§16c), <b>Belçika</b> (programın bir kısmını Belçika'da okuyup başka AB ülkesinden mezun olanlar dâhil; yurt dışındaysa 3 ay içinde konsolosluktan), <b>Fransa</b> (`étudiant-programme de mobilité` kartı sahipleri) ve <b>İsveç</b> (İsveç'te en az 2 yarıyıl tamamlayanlar) hareketlilik öğrencilerini açıkça kapsıyor. <b>Danimarka</b> Danimarka diploması veren ortak programları, <b>Hollanda</b> ise okunan ülkeden bağımsız olarak son 3 yıldaki tüm EMJM mezunlarını kabul ediyor. Buna karşılık <b>İtalya</b>, <b>Norveç</b>, <b>İspanya</b>, <b>Avusturya</b>, <b>Çekya</b>, <b>Hırvatistan</b> ve <b>Portekiz</b> yasaları derecenin veya eğitimin o ülkede tamamlanmış olmasını arıyor.</li>
          <li>Danimarka ve İrlanda bu direktife bağlı değil; Norveç AB üyesi değil. Üçünün de kendi kuralı var.</li>
        </ul>

        <h3>Ülke ülke mezuniyet sonrası iş arama izni</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Ülke</th><th>Süre</th><th>Ararken çalışabilir misin?</th><th>Şart / not</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Almanya</td><td className="num">18 ay</td><td>{yes}. Yasa kısıtlamıyor.</td><td>Almanya'da okuyarak mezun olmuş olmalısın; öğrenci izni (§16b) veya hareketlilik (§16c) fark etmiyor. Geçimini kanıtlaman gerekiyor. Uzatılamıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Avusturya</td><td className="num">12 ay</td><td>{maybe("20 saate dek izinle")}</td><td>§ 64 Abs. 4 NAG ile öğrenci izni 12 ay uzatılıyor. Ararken işveren AMS'ten Beschäftigungsbewilligung alırsa çalışılabiliyor (haftalık ≤20 saatte işgücü piyasası testi aranmaz). Eğitimine uygun tam zamanlı iş teklifinde işgücü piyasası testi olmadan Kırmızı-Beyaz-Kırmızı Kart'a geçilir; maaş yerel yeni mezun seviyesinde olmalı.</td><td><Src k="resmi" /></td></tr>
              <tr><td>İtalya</td><td className="num">9–12 ay</td><td>{yes}. Çalışan veya serbest iş serbest (mad. 39-bis.1/2).</td><td>Normattiva'daki TUI madde 39-bis.1'e göre doktora, laurea veya master universitario derecesini İtalya'da almış olmalısın. Centro per l'Impiego'ya işsizlik/müsaitlik kaydı ve geçim kanıtı gerekiyor. Ararken bağımlı/bağımsız çalışılabiliyor; iş bulunca kota dışı çalışma iznine çevriliyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Finlandiya</td><td className="num">2 yıla kadar</td><td>{yes}. Kısıtsız, alandan bağımsız.</td><td>Mezuniyetten sonra yurt dışından da başvurulabiliyor; süre en fazla üç parçaya bölünebiliyor. Geçim kanıtı aranıyor. (`migri.fi` Cloudflare insan doğrulaması nedeniyle canlı sayfa açılamadı.)</td><td><Src k="ozet" /></td></tr>
              <tr><td>Hollanda</td><td className="num">12 ay</td><td>{yes}. "Arbeid vrij toegestaan, TWV niet vereist".</td><td><b>Hollanda'da okumuş olman şart değil:</b> IND (Form 7523-2026/3) son 3 yılda Erasmus Mundus Joint Master (Degree) bitirenleri <b>QS/THE/ARWU ilk 200 okul şartı aramadan</b> ayrı kapsamda kabul ediyor. Nuffic IDW diploma değerlendirmesi gerekir (Flanders'ta kayıtlı Belçika veya Hollanda ortak diploması hariç). Uzatılamıyor; sonrası indirimli maaş eşiğiyle "highly skilled migrant".</td><td><Src k="resmi" /></td></tr>
              <tr><td>Belçika</td><td className="num">12 ay</td><td>{yes}. İşgücü piyasasına sınırsız erişim.</td><td>Belediyeye A kartı bitmeden <b>en az 15 gün önce</b> başvuruluyor. Hareketlilikle programının bir kısmını Belçika'da okuyup başka AB ülkesinde mezun olanlar da uygun (yurt dışından mezuniyet sonrası 3 ay içinde konsolosluktan).</td><td><Src k="resmi" /></td></tr>
              <tr><td>Fransa</td><td className="num">12 ay, yenilenmez</td><td>{maybe("Brüt > 2.800,53 € ve alanla ilgiliyse")}</td><td>`étudiant-programme de mobilité` kartı sahipleri de başvurabiliyor (izin bitmeden son 2 ay; Fransız diplomasıyla yurt dışından 4 yıl içinde). Kart geçerliyken 964 saat/%60 sınırı kalkıyor ve işveren çalışma izni almıyor; ancak iş eğitimle ilgili ve aylık brüt <b>2.800,53 €</b> üstünde olmalı.</td><td><Src k="resmi" /></td></tr>
              <tr><td>İsveç</td><td className="num">12 ay (doktora 12–18 ay)</td><td>{maybe("Ayrı çalışma izni gerekir")}</td><td>Programın tüm derslerini geçmiş olmalısın; AB hareketliliğiyle İsveç'te <b>en az 2 yarıyıl</b> okuyanlar da uygun. İzin bitmeden başvuru, sigorta ve aylık <b>10.656 SEK</b> (2026; ücret 1.500 SEK) geçim gerekiyor. 11 Haziran 2026 öğrenci kurallarıyla dönem içi çalışma 15 saat/hf'yle sınırlandı (≥2 yarıyıl bitirene kendi öğrenci izni boyunca muafiyet); 1 Haziran 2026 iş izni reformuyla ilk iş iznine geçen öğrenci/araştırmacılara 2 yıl %75 medyan maaş muafiyeti tanındı.</td><td><Src k="resmi" /></td></tr>
              <tr><td>İspanya</td><td className="num">24 ay</td><td>{no}. "NO se podrá trabajar" — iş bulunca ayrı izin gerekir.</td><td>BOE konsolide mevzuatına (Ley 14/2013 DA 17ª ve RD 1155/2024 mad. 190.10) göre süre <b>24 ay</b> ve uzatılamıyor (bakanlık Hoja 20 özet sayfası Ocak 2023 tarihli olduğu için hâlâ eski 12 ayı yazıyor). En az lisans (MECES 6/EQF 6), izin bitiminden 60 gün önce – 90 gün sonra başvuru; iş bulunca mad. 191 / Ley 14/2013 iznine geçiliyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Estonya</td><td>Ayrı izin yok (270 gün)</td><td>{yes}. Ayrı çalışma izni gerekmez.</td><td>PPA (18.06.2024): öğrenci izni bittikten (veya mezuniyetle erken sonlandırıldıktan) sonra <b>270 güne</b> kadar kalınabiliyor ve Yabancılar Yasası şartlarıyla çalışılabiliyor. İş bulunca çalışma iznine geçiliyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Norveç (AB dışı)</td><td className="num">12 ay</td><td>{yes}. Tam/yarı zamanlı (vasıfsız dahil); serbest meslek yok.</td><td>Derece Norveç'te tamamlanmış olmalı (en az 1 ay önce başvuru önerilir). Kendi adına en az <b>28.448 NOK/ay</b> (341.373 NOK/yıl; doktora araştırmacısı için 85.344 NOK) geçim kanıtı istiyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Danimarka (direktif dışı)</td><td className="num">1 veya 3 yıl</td><td>{yes}. Mezuniyetten sonra ST7 ile süresiz tam çalışma.</td><td>SIRI: <b>1 Ekim 2026</b> sonrası başvuranlar genel olarak 1 yıl alsa da doktora ve <b>AB–Türkiye Ortaklık Anlaşması kapsamındaki Türk vatandaşları 3 yıl</b> alabilir; Danimarka dereceli Erasmus Mundus programları dahildir. İlk başta Eylül–Mayıs 90 saat/ay (Haz–Ağu tam); mezun olunca iş teklifi bile beklemeden <b>ST7 (840 DKK)</b> başvurusu yapıldığı gün süresiz tam zamanlı çalışılabiliyor ("Establishment Card" yeni alıma kapatıldı).</td><td><Src k="resmi" /></td></tr>
              <tr><td>Portekiz</td><td className="num">1 yıl</td><td>{yes}. İş sözleşmesi/vaadi veya serbest/şirket açılışıyla.</td><td>AIMA resmi sayfası ve Lei 23/2007 mad. 122/1-p: 2. veya 3. döngü (YL/doktora) ya da araştırma bitirip Portekiz'de çalışmak veya şirket kurmak için en fazla 1 yıl; geçim iş sözleşmesi/vaadi ya da serbest faaliyet beyanıyla belgelenir.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Hırvatistan</td><td className="num">12 aya kadar</td><td>—</td><td>Zakon o strancima (mad. 76, NN 55/26): Hırvatistan'da yükseköğrenim derecesi alanlar izin bitiminden en geç 60 gün önce uzatılamaz 1 yıllık iş arama / iş kurma iznine başvurabilir.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Çekya</td><td className="num">9 ay</td><td>{yes}. İşgücü piyasasına serbest erişim.</td><td>İçişleri Portalı (`ipc.gov.cz`): Çekya'da akredite üniversite programını bitirenler şahsen başvurur (2.500 CZK); çalışma serbestisi vardır, uzatılamaz.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Macaristan</td><td className="num">9 aya kadar</td><td>{no}. İş bulunca istihdam iznine başvurulur.</td><td>OIF (`oif.gov.hu`): kalış bitiminden en geç 15 gün önce başvurulur; uzatılamaz.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Lüksemburg</td><td className="num">12 ay</td><td>{maybe("İş bulunca maaşlı/serbest izne geçiş")}</td><td>Guichet.lu (özet): Lüksemburg'da Master/doktora veya araştırma (AB içi hareketlilik dahil) bitiminden en az 30 gün önce; %80 REVIS geçim ve 80 € harç.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Yunanistan</td><td className="num">12 ay</td><td>{maybe("İş bulunca dönüşüm")}</td><td>Yasa 5038/2023 mad. 119 ("Type H.11", özet): Yunanistan'da mezun olanlar öğrenci izni bitmeden en az 30 gün önce başvurabilir.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Slovenya</td><td className="num">9 ay</td><td>—</td><td>ZTuj-2 mad. 44b (`pisrs.si`, özet): son 2 yılda Slovenya'da yükseköğrenimi bitirenlere "iskalec zaposlitve" adıyla 9 aylık izin verilir.</td><td><Src k="ozet" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Programdan programa neden değişiyor?</h3>
        <p>
          Erasmus Mundus'ta her yıl ya da dönem başka bir ülkedesin. İş arama hakkı genellikle mezun olduğun sırada oturum iznin olan ülkede, yani son yılını ve tezini geçirdiğin ülkede doğuyor. Hangi ülkede bitireceğin programa ve seçtiğin yola (track) bağlı. Aşağıdaki liste uygulamadaki güncel 20 Erasmus Mundus kaydından alındı.
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>Son yıl / son dönem ülkeleri</th><th>Not</th></tr></thead>
            <tbody>
              <tr><td><Em id="codas">CoDaS</Em></td><td>Finlandiya, Almanya (TU Braunschweig), İspanya, Portekiz veya Fransa</td><td>Almanya yolu: 18 ay; Finlandiya: 2 yıla kadar</td></tr>
              <tr><td><Em id="multicom">MULTICOM</Em></td><td>3. dönem Almanya (FAU); 4. dönem tez istenen yerde</td><td>Almanya'da bitirirsen 18 ay</td></tr>
              <tr><td><Em id="maths-disc">MATHS-DISC</Em></td><td>2. dönem Almanya (Wuppertal) veya İtalya (Verona); 3–4. dönem İtalya, Almanya, Portekiz, Fransa (ve Ukrayna)</td><td>Wuppertal yolu seçilirse Almanya: 18 ay</td></tr>
              <tr><td><Em id="emecs">EMECS</Em></td><td>2. yıl ve tez: Almanya (RPTU), İtalya (PoliTo), Norveç (NTNU) veya BK (Southampton)</td><td>Almanya yolu 18 ay; ancak 2025–26'da alım yok, 2027 belirsiz; BK AB dışı</td></tr>
              <tr><td><Em id="cybermacs">CyberMACS</Em></td><td>2. yıl Almanya (SRH Berlin) veya Kuzey Makedonya</td><td>1. yıl İstanbul (TR ikameti olanlar 2. yarıyılda SRH/UKIM değişimi yapar); Kuzey Makedonya AB dışı</td></tr>
              <tr><td><Em id="ediss">EDISS</Em></td><td>2. yıl İsveç, İspanya veya İtalya</td><td>İspanya'da 24 ay ama çalışma izni ayrı; İsveç'te 2 yarıyıl hareketliliği kapsar</td></tr>
              <tr><td><Em id="deai">DEAI</Em></td><td>3. dönem Avusturya, İtalya veya Fransa; 4. dönem tez beş ortaktan birinde</td><td>Fransa `mobilité` ve Belçika hareketliliği kapsıyor</td></tr>
              <tr><td><Em id="emai">EMAI</Em></td><td>2. yıl İspanya, İtalya, Hollanda veya Slovenya</td><td>Hollanda EMJM mezuniyetiyle yurt dışından da açık</td></tr>
              <tr><td><Em id="aiss">AISS</Em></td><td>4. dönem Estonya, Portekiz veya Finlandiya</td><td>Finlandiya yolu: 2 yıla kadar; Estonya: 270 gün</td></tr>
              <tr><td><Em id="imaging">Imaging</Em></td><td>2. yıl İsveç veya Finlandiya</td><td>İsveç'te 2 yarıyıl hareketlilik şartını karşılar</td></tr>
              <tr><td><Em id="cybersure">CYBERSURE</Em></td><td>2. yıl: Finlandiya, Danimarka, Estonya, Fransa, İsveç veya Avusturya (1. yıl Norveç)</td><td>Yola göre çok farklı; Danimarka yolu Türk vatandaşlarına 3 yıla kadar</td></tr>
              <tr><td><Em id="mir">MIR</Em></td><td>2. yıl Norveç, İspanya veya Portekiz (1. yıl Fransa)</td><td>Son dönem seçimine göre 12–24 ay (2027 alımı belirsiz)</td></tr>
              <tr><td><Em id="ifros">IFROS</Em></td><td>3. dönem Hırvatistan veya Macaristan; 4. dönem tez İspanya, Hırvatistan, Macaristan veya ortak kurum</td><td>Hırvatistan 12 aya kadar, Macaristan 9 ay</td></tr>
              <tr><td><Em id="smaccs">SMACCs</Em></td><td>3. dönem İspanya veya Finlandiya; 4. dönem İspanya, Belçika, Yunanistan, Finlandiya veya ortak kurum</td><td>Belçika hareketliliği de kapsıyor</td></tr>
              <tr><td><Em id="cde">CDE</Em></td><td>2. yıl Fransa veya Çekya (1. yıl Avusturya)</td><td>Çekya'da 9 ay serbest erişim, Fransa'da 12 ay</td></tr>
              <tr><td><Em id="cyberus">CYBERUS</Em></td><td>2. yıl Belçika veya Lüksemburg (1. yıl Fransa/Estonya)</td><td>Belçika ve Fransa hareketliliği kapsıyor (2027 yeni ad bekleniyor)</td></tr>
              <tr><td><Em id="imlex">IMLEX</Em></td><td>3. dönem Japonya, 4. dönem tez (Finlandiya, Fransa, Belçika, Japonya veya sanayi)</td><td>Tezin ve son iznin bulunduğu ülkeye bağlı</td></tr>
              <tr><td><Em id="neurodata">NeuroData</Em></td><td>2. yıl Portekiz, Finlandiya, İtalya, Hollanda veya Hırvatistan (1. yıl İsrail)</td><td>Hollanda yolu doğrudan 12 ay arama izni verir</td></tr>
              <tr><td><Em id="ipcv-ai">IPCV ai</Em></td><td>3. dönem Fransa (Bordeaux); 4. dönem tez/staj ortaklarda veya sanayide</td><td>Fransa `mobilité` kartı ve Bordeaux yolu öne çıkar</td></tr>
              <tr><td><Em id="re-play">RE_PLAY</Em></td><td>3. dönem Finlandiya (Aalto); 4. dönem Portekiz, Belçika veya Finlandiya</td><td>Belçika hareketliliği ve Finlandiya/Portekiz yolları açık</td></tr>
            </tbody>
          </table>
        </div>
        <p className="callout warn">
          Ortak derece (joint degree) birkaç ülkenin üniversitesinin ortak diploması. Yasa metni "derece bu ülkede alınmış/tamamlanmış olmalı" diyen ülkelerde (İtalya, Norveç, İspanya vb.) ortak diplomanın veya son dönem hareketliliğinin nasıl sayıldığını, programın ilk yılında ilgili göç dairesinden teyit et.
        </p>

        <h3>İş bulunca</h3>
        <ul>
          <li>Arama izni bir köprü. İş bulunca çalışma iznine geçiyorsun: AB Mavi Kart, Avusturya'da Kırmızı-Beyaz-Kırmızı Kart, Hollanda'da kalifiye göçmen izni gibi.</li>
          <li>Almanya'da 2026 Mavi Kart (§ 18g AufenthG) maaş eşiği genel 50.700 €/yıl (4.225 €/ay) brüt. Son 3 yılda mezun olanlar, darboğaz meslekleri (BT dahil) ve derecesiz BT uzmanları için indirimli eşik 45.934,20 €/yıl (3.827,85 €/ay) brüt (Bundesanzeiger ve BAMF'tan doğrulandı).</li>
        </ul>

        <h3>Gerçekte ne oluyor?</h3>
        <p>
          Avrupa Komisyonu adına yapılan Erasmus Mundus mezun anketine (2022/23) göre:
        </p>
        <ul>
          <li>Mezuniyetten hemen sonra mezunların yaklaşık yarısı, okudukları ülkelerden birinde yaşıyor. 11 yıl sonra bu oran altıda bire iniyor.</li>
          <li>İlk 6 ayda mezunların %40'ı işe başlamış, %23'ü okumaya devam etmiş.</li>
          <li>İlk 6 ayda iş bulamayanların en sık söylediği ikinci neden vize ve çalışma izni sorunları; bu sorun en çok AB'de iş arayanlarda görülüyor.</li>
        </ul>

        <h3>Senin için</h3>
        <ul>
          <li><b>Ana hedefin Almanya ise:</b> son yılı Almanya'da geçen bir yol seç: CoDaS'ta 2. yıl TU Braunschweig, MULTICOM'da 3. dönem FAU, CyberMACS'te 2. yıl SRH Berlin ya da MATHS-DISC'te Wuppertal uzmanlık yolu (EMECS'te de RPTU yolu vardı ancak 2025–26 alımları durdu). Böylece 18 aylık arama izni alırsın; Alman yasası hareketlilikle okuyanları da (§16c) açıkça kapsıyor.</li>
          <li><b>Program seçerken</b> yalnızca okula değil, son yılı hangi ülkede geçireceğine bak. Belçika, Fransa ve İsveç (≥2 yarıyıl) hareketlilik öğrencilerini de kapsarken İtalya ve Norveç gibi ülkeler derece/eğitimi kendi ülkesinde arıyor.</li>
          <li><b>Para:</b> arama izinlerinin çoğu geçim kanıtı istiyor (ör. İsveç 10.656 SEK/ay, Norveç 28.448 NOK/ay). Burs mezuniyetle bitiyor; bu birikimi kendin karşılaman gerekecek.</li>
          <li><b>Zamanlama:</b> başvuru çoğu ülkede öğrenci iznin bitmeden yapılmalı (Hırvatistan en geç 60 gün, Yunanistan/Lüksemburg 30 gün, Belçika 15 gün, Macaristan 15 gün, Fransa son 2 ay; İspanya'da 60 gün önce–90 gün sonra). Son dönemin başında o ülkenin kuralını öğren.</li>
          <li><b>Hollanda yedek yol:</b> IND Form `7523` uyarınca Erasmus Mundus Joint Master (Degree) diploman, Hollanda'da hiç okumamış olsan ve okulların QS/THE/ARWU ilk 200'de olmasa bile mezuniyetten sonraki 3 yıl içinde 1 yıllık serbest çalışma haklı arama izni için tek başına yeterli (Nuffic IDW değerlendirmesi ile).</li>
        </ul>
      </>
    ),
    unverified: [
      "Finlandiya (Migri): canlı sayfa Cloudflare Turnstile insan doğrulaması arkasında olduğu için doğrudan açılamadı; 2 yıl ve parçaya bölme ayrıntısı resmi özetten.",
      "Lüksemburg (Guichet.lu), Yunanistan (Yasa 5038/2023 mad. 119) ve Slovenya (ZTuj-2 mad. 44b): kurallar resmi özet/mevzuat özetinden; arama süresindeki çalışma izni kapsamı ayrıca tam metinden teyit edilmedi.",
      "Ortak derece (joint degree) yorumu: İtalya (TUI mad. 39-bis.1), Norveç (UDI), İspanya vb. ulusal metinler derecenin o ülkede alınmış/tamamlanmış olmasını arıyor; ortak diplomanın uygulamada nasıl sayıldığı son yıl öncesinde ilgili göç dairesinden teyit edilmeli.",
    ],
    sources: [
      { label: "EUR-Lex – Direktif (AB) 2016/801, madde 25 ve 31", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016L0801" },
      { label: "AB Grants – Erasmus+ EMJM Birim Hibe Sözleşmesi (Unit MGA, s. 75–78, PDF)", url: "https://ec.europa.eu/info/funding-tenders/opportunities/docs/2021-2027/erasmus/agr-contr/unit-mga_erasmus_en.pdf" },
      { label: "Almanya – § 20 AufenthG", url: "https://www.gesetze-im-internet.de/aufenthg_2004/__20.html" },
      { label: "Almanya – § 4a AufenthG", url: "https://www.gesetze-im-internet.de/aufenthg_2004/__4a.html" },
      { label: "Bundesanzeiger – BMI Bekanntmachung zu § 18g AufenthG (2026)", url: "https://www.bundesanzeiger.de/pub/publication/REViP4bN6jVdpGxPaiQ/content/REViP4bN6jVdpGxPaiQ/BAnz%20AT%2018.12.2025%20B3.pdf?inline=" },
      { label: "BAMF – The EU Blue Card", url: "https://www.bamf.de/EN/Themen/MigrationAufenthalt/ZuwandererDrittstaaten/Migrathek/BlaueKarteEU/blauekarteeu-node.html" },
      { label: "Avusturya – migration.gv.at, Graduates (§ 64 Abs. 4 NAG / RWR)", url: "https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/graduates/" },
      { label: "İtalya – Normattiva, D.Lgs. 286/1998 Art. 39-bis.1", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1998-07-25;286~art39bis1" },
      { label: "Finlandiya – Migri, Seeking work after graduation", url: "https://migri.fi/en/seeking-work-after-graduation-or-completion-of-research" },
      { label: "Hollanda – IND, Residence permit for orientation year", url: "https://ind.nl/en/residence-permits/work/residence-permit-for-orientation-year" },
      { label: "Hollanda – IND, Orientation year form 7523 (7523-2026/3, PDF)", url: "https://ind.nl/en/forms/7523.pdf" },
      { label: "Belçika – DOFI, Search year after higher studies", url: "https://dofi.ibz.be/en/themes/third-country-nationals/study/search-year-after-higher-studies" },
      { label: "Fransa – Service-Public, Recherche d'emploi/création d'entreprise (F17319)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17319?lang=en" },
      { label: "İsveç – Migrationsverket, Look for work after studies", url: "https://www.migrationsverket.se/en/you-want-to-extend/study/look-for-work-after-completing-your-studies-in-sweden.html" },
      { label: "İsveç – Migrationsverket, New rules for higher education studies (11 June 2026)", url: "https://www.migrationsverket.se/en/newsarchive/newrulesforresidencepermitsforstudiesinhighereducation.5.7e7ff7f619e5ace55a714.html" },
      { label: "İsveç – Migrationsverket, New work permit rules (1 June 2026)", url: "https://www.migrationsverket.se/en/newsarchive/newrulesforworkpermitsnowapply.5.7e7ff7f619e5ace55a71e2.html" },
      { label: "İspanya – BOE, Ley 14/2013 DA 17ª (24 ay, konsolide)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2013-10074" },
      { label: "İspanya – BOE, RD 1155/2024 mad. 190.10 (2026 güncel)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2024-24099" },
      { label: "İspanya – Ministerio de Inclusión, Hoja 20 (güncellenmemiş özet)", url: "https://www.inclusion.gob.es/web/migraciones/w/20.-autorizacion-de-residencia-para-busqueda-de-empleo-o-inicio-de-proyecto-empresarial" },
      { label: "Estonya – PPA, Expiry and revocation of a residence permit (270 gün)", url: "https://www.politsei.ee/en/instructions/applying-for-a-residence-permit/expiry-and-revocation-of-a-residence-permit" },
      { label: "Norveç – UDI, Job seekers", url: "https://www.udi.no/en/want-to-apply/work-immigration/job-seekers/" },
      { label: "Danimarka – SIRI, Job seeking permit (1 or 3 years)", url: "https://nyidanmark.dk/en-GB/You-want-to-apply/Study/Study---job-seeking/Study---3-years-job-seeking" },
      { label: "Danimarka – SIRI, Work permit during job seeking period (ST7)", url: "https://nyidanmark.dk/en-GB/You-want-to-apply/Study/Work-permit--job-seeking" },
      { label: "Portekiz – AIMA, Procura de trabalho (Art. 122.º/1 al. p, Lei 23/2007)", url: "https://aima.gov.pt/pt/trabalhar/tendo-beneficiado-de-ar-para-estudantes-do-2-o-ou-3-o-ciclos-do-ensino-superior-ou-de-ar-para-investigacao-e-concluido-os-estudo" },
      { label: "Hırvatistan – Zakon o strancima (mad. 76, NN 55/26)", url: "https://www.zakon.hr/z/142/zakon-o-strancima" },
      { label: "Çekya – İçişleri Portalı (IPC), Seeking employment or starting a business", url: "https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-residence-permits/long-term-residence-permit-for-the-purpose-of-seeking-employment-or-starting-a-business/" },
      { label: "Macaristan – OIF, Seeking a job or starting a business", url: "https://oif.gov.hu/factsheets/residence-permit-for-the-purpose-of-seeking-a-job-or-starting-a-business" },
      { label: "Slovenya – PISRS, Zakon o tujcih (ZTuj-2)", url: "https://pisrs.si/pregledPredpisa?id=ZAKO5761" },
      { label: "Avrupa Komisyonu – Erasmus Mundus bilgilendirme sunumu (Ocak 2025, PDF)", url: "https://erasmus-networks.ec.europa.eu/system/files/2025-02/02b%20-%20Erasmus%20Mundus%20Pakistan%20-%20Mauritius%20E%2B%20infosession%20-2025-01-20.pdf" },
      { label: "Erasmus Mundus Graduate Impact Survey 2022/23 (PDF)", url: "https://erasmus-networks.ec.europa.eu/system/files/2024-05/EMA-GIS%202023_final%20version_May24.pdf" },
    ],
  },
];
