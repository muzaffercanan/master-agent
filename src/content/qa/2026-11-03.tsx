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
    checked: "2026-11-03",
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
              <tr><td><P k="boun/bilgisayar-muhendisligi">Boğaziçi Bilgisayar Müh.</P>, <P k="sabanci/bilgisayar-bilimi-ve-muhendisligi">Sabancı</P>, <P k="gsu/bilgisayar-muhendisligi">Galatasaray</P></td><td>{yes}, ALES yerine.</td><td className="num">≥ 153</td><td>Bakılmıyor</td><td>Bakılmıyor</td><td><Src k="kayit" /></td></tr>
              <tr><td><P k="koc/bilgisayar-bilimi-ve-muhendisligi">Koç</P></td><td>{yes}, ALES yerine.</td><td className="num">155–156</td><td>Bakılmıyor</td><td>Bakılmıyor</td><td><Src k="kayit" /></td></tr>
              <tr><td><P k="itu/bilgisayar-muhendisligi">İTÜ Bilgisayar Müh.</P></td><td>{yes}, ALES yerine. GNO 2,75 ve üstünde 156, 2,60–2,74 arasında 158.</td><td className="num">156 / 158</td><td>Bakılmıyor</td><td>Bakılmıyor</td><td><Src k="kayit" /></td></tr>
              <tr><td>ODTÜ (dönüşüm tablosu)</td><td>{yes}. Fen Bilimleri Enstitüsü'nün tablosu yalnızca Quant'ı ALES'e çeviriyor: 153 → 71, 156 → 80, 160 → 90, 166+ → 100.</td><td className="num">Tabloya göre</td><td>Bakılmıyor</td><td>Bakılmıyor</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="bilkent/bilgisayar-muhendisligi">Bilkent</P></td><td>{maybe("Sana değil")}. GRE yolu yurt dışında yaşayan ve yabancı uyruklu adaylar için; Türkiye'de yaşayana ALES gerekiyor.</td><td className="num">≥ 157</td><td>Bakılmıyor</td><td>Bakılmıyor</td><td><Src k="kayit" /></td></tr>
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
      "Türkiye'deki eşikler (Boğaziçi, Sabancı, Galatasaray, Koç, İTÜ, Bilkent) uygulamanın okul kayıtlarından; ilanlar bu soru için yeniden açılmadı. Yalnızca ODTÜ'nün dönüşüm tablosu bugün okundu.",
      "ÖSYM/YÖK'ün resmi GRE–ALES eşdeğerlik tablosu bulunamadı. Bilgisayar mühendisliği (ALES SAY) için yalnızca Quant'ın kullanıldığı okul sayfalarından çıkarıldı.",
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
    ],
  },
  {
    id: "erasmus-mundus-sonrasi-is",
    title: "Erasmus Mundus sonrası Avrupa'da çalışma",
    q: "Erasmus Mundus sonrası Avrupa'da çalışma imkânları nasıl? Böyle bir olanak var mı, programdan programa, ülkeden ülkeye değişir mi?",
    topic: "Erasmus Mundus",
    asked: "2026-11-03",
    checked: "2026-11-03",
    short:
      "Var. Burs geri dönme şartı koymuyor. AB kuralına göre öğrenci oturum iznini veren ülke, mezuna iş aramak için en az 9 ay kalma izni vermek zorunda. Süre ülkeye göre değişiyor: Almanya 18 ay, Finlandiya 2 yıl, İspanya 24 ay (ama bu sürede çalışılamıyor), çoğu ülke 12 ay. Programa göre de değişiyor: hak genellikle son yılını geçirdiğin ülkede doğuyor ve hareketlilikle geçtiğin ülkenin bu hakkı tanıması zorunlu değil. Hollanda, nerede okursan oku, Erasmus Mundus mezunlarına 1 yıllık arama izni veriyor.",
    body: () => (
      <>
        <h3>Temel kurallar</h3>
        <ul>
          <li><b>Geri dönme zorunluluğu yok.</b> Avrupa Komisyonu'nun 2025 bilgilendirme sunumu bunu bursun avantajları arasında sayıyor.</li>
          <li>
            <b>AB kuralı (Direktif 2016/801, madde 25):</b> öğrenci oturum iznini veren ülke, mezun olduğunda iş aramak veya şirket kurmak için sana <b>en az 9 ay</b> oturum izni vermek zorunda. Ülkeler şu ek şartları koyabiliyor:
            <ul>
              <li>Asgari bir derece seviyesi (en fazla yüksek lisans).</li>
              <li>İzin bitmeden en az 30 gün önce başvurma.</li>
              <li>3 ay sonra iş bulma şansının gerçek olduğunu kanıtlama.</li>
              <li>Aranan işin eğitim seviyene uygun olması.</li>
            </ul>
          </li>
          <li><b>Erasmus Mundus için kilit nokta (madde 25/9):</b> öğrenci hareketliliğiyle (madde 31) geçtiğin "ikinci" ülkeler bu hakkı vermek zorunda değil; isterlerse veriyorlar. Almanya veriyor: yasası, hareketlilikle okuyanları (§16c) da açıkça sayıyor.</li>
          <li>Danimarka ve İrlanda bu direktife bağlı değil; Norveç AB üyesi değil. Üçünün de kendi kuralı var.</li>
        </ul>

        <h3>Ülke ülke mezuniyet sonrası iş arama izni</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Ülke</th><th>Süre</th><th>Ararken çalışabilir misin?</th><th>Şart / not</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Almanya</td><td className="num">18 ay</td><td>{yes}. Yasa kısıtlamıyor.</td><td>Almanya'da okuyarak mezun olmuş olmalısın; öğrenci izni (§16b) veya hareketlilik (§16c) fark etmiyor. Geçimini kanıtlaman gerekiyor. Uzatılamıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Avusturya</td><td className="num">12 ay</td><td>{maybe("Yazmıyor")}</td><td>Öğrenci izni bu süre için uzatılıyor. Bu sürede eğitimine uygun bir iş teklifi alırsan, işgücü piyasası testi olmadan Kırmızı-Beyaz-Kırmızı Kart alabilirsin; maaş yerel yeni mezun seviyesinde olmalı.</td><td><Src k="resmi" /></td></tr>
              <tr><td>İtalya</td><td className="num">9–12 ay</td><td>{maybe("İş bulunca izne çevrilir")}</td><td>Derece İtalya'da alınmış olmalı. İş bulma merkezine (Centro per l'Impiego) kayıt ve geçim kanıtı gerekiyor. Uzatılamıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Finlandiya</td><td className="num">2 yıla kadar</td><td>{yes}. Kısıtsız, alandan bağımsız.</td><td>Mezuniyetten sonraki 5 yıl içinde, yurt dışından da başvurulabiliyor. Süre üç parçaya bölünebiliyor. Ayda en az 800 € geçim istiyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Hollanda</td><td className="num">12 ay</td><td>{yes}. Çalışma izni gerekmiyor.</td><td><b>Hollanda'da okumuş olman şart değil:</b> son 3 yılda Erasmus Mundus ortak yüksek lisansını bitirenler de başvurabiliyor. Nuffic'ten diploma değerlendirmesi gerekiyor. Sonra daha düşük maaş eşiğiyle "highly skilled migrant" iznine geçilebiliyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Belçika</td><td className="num">12 ay</td><td>{yes}. Her işverende kısıtsız.</td><td>Belediyeye, öğrenci izni bitmeden en az 15 gün önce başvuruluyor. Programının bir kısmını Belçika'da okuyan AB programı mezunları da uygun olabiliyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Fransa</td><td className="num">12 ay, yenilenmez</td><td>{maybe("Koşullu")}</td><td>Hareketlilik öğrencisi kartı (étudiant-programme de mobilité) olanlar da başvurabiliyor. Başvuru öğrenci kartı bitmeden önceki 2 ay içinde yapılıyor; Fransız diploması varsa 4 yıl içinde yurt dışından da yapılabiliyor. Özete göre bu sürede ancak eğitimle ilgili ve aylık brütü 2.800,53 €'yu aşan bir işte çalışılabiliyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>İsveç</td><td className="num">12 ay</td><td>{maybe("Önce izin başvurusu")}</td><td>Programın tamamını bitirmiş olmalısın; başvuru öğrenci izni bitmeden yapılıyor. İş bulunca çalışma izni başvurusu yapmadan işe başlanamıyor. Kurallar 11 Haziran 2026'da sıkılaştı.</td><td><Src k="ozet" /></td></tr>
              <tr><td>İspanya</td><td className="num">24 ay</td><td>{no}. İş bulunca ayrı izin gerekiyor.</td><td>En az lisans derecesi gerekiyor. Başvuru öğrenci izninin bitişinden önceki 60 gün içinde yapılıyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Estonya</td><td>Ayrı izin yok</td><td>{yes}</td><td>Öğrenci izni bittikten sonra 270 gün daha kalınabiliyor ve bu sürede çalışılabiliyor. İş bulunca çalışma iznine geçiliyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Norveç (AB dışı)</td><td className="num">12 ay</td><td>{yes}. Tam veya yarı zamanlı; serbest meslek yok.</td><td>Derece Norveç'te tamamlanmış olmalı. Ayda yaklaşık 28.448 NOK geçim istiyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Danimarka (direktif dışı)</td><td className="num">3 yıla kadar</td><td>{maybe("Sınırlı")}</td><td>Devlet onaylı programlar için geçerli. Çalışma süresi öğrencilikteki kadar; kaynaklar saat sınırında çelişiyor. Ayrıca "Establishment Card" yolu var.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Portekiz</td><td className="num">1 yıl (?)</td><td>—</td><td>Yalnızca haber ve blog kaynakları bulundu.</td><td><Src k="yok" /></td></tr>
              <tr><td>Slovenya, Hırvatistan, Macaristan, Çekya, Yunanistan, Lüksemburg</td><td className="num">en az 9 ay</td><td>—</td><td>Direktif gereği en az 9 ay olmalı; bu ülkelere bu oturumda bakılmadı.</td><td><Src k="yok" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Programdan programa neden değişiyor?</h3>
        <p>
          Erasmus Mundus'ta her yıl ya da dönem başka bir ülkedesin. İş arama hakkı genellikle mezun olduğun sırada oturum iznin olan ülkede, yani son yılını ve tezini geçirdiğin ülkede doğuyor. Hangi ülkede bitireceğin programa ve seçtiğin yola (track) bağlı. Aşağıdaki liste uygulamadaki Erasmus Mundus kayıtlarından alındı.
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>Son yıl / son dönem ülkeleri</th><th>Not</th></tr></thead>
            <tbody>
              <tr><td><Em id="codas">CoDaS</Em></td><td>Finlandiya, Almanya (TU Braunschweig), İspanya, Portekiz veya Fransa</td><td>Almanya yolu: 18 ay</td></tr>
              <tr><td><Em id="multicom">MULTICOM</Em></td><td>3. dönem Almanya (FAU); tez istenen yerde</td><td>Almanya'da bitirirsen 18 ay</td></tr>
              <tr><td><Em id="maths-disc">MATHS-DISC</Em></td><td>İtalya, Almanya, Portekiz, Fransa (ve Ukrayna)</td><td></td></tr>
              <tr><td><Em id="emecs">EMECS</Em></td><td>Almanya, İtalya, Norveç veya BK (Southampton)</td><td>BK yolu AB dışı</td></tr>
              <tr><td><Em id="cybermacs">CyberMACS</Em></td><td>2. yıl Almanya (SRH Berlin) veya Kuzey Makedonya</td><td>1. yıl İstanbul; Kuzey Makedonya yolu AB dışı</td></tr>
              <tr><td><Em id="ediss">EDISS</Em></td><td>2. yıl İsveç, İspanya veya İtalya</td><td>İspanya'da 24 ay ama çalışma izni ayrı</td></tr>
              <tr><td><Em id="deai">DEAI</Em></td><td>3. dönem Avusturya, İtalya veya Fransa; 4. dönem tez</td><td></td></tr>
              <tr><td><Em id="emai">EMAI</Em></td><td>İspanya, İtalya, Hollanda veya Slovenya</td><td></td></tr>
              <tr><td><Em id="aiss">AISS</Em></td><td>4. dönem Estonya, Portekiz veya Finlandiya</td><td>Finlandiya yolu: 2 yıl</td></tr>
              <tr><td><Em id="imaging">Imaging</Em></td><td>2. yıl İsveç veya Finlandiya</td><td></td></tr>
              <tr><td><Em id="cybersure">CYBERSURE</Em></td><td>Norveç, Finlandiya, Danimarka, Estonya, Fransa, İsveç veya Avusturya</td><td>Yola göre çok farklı</td></tr>
              <tr><td><Em id="mir">MIR</Em></td><td>2. yıl Norveç, İspanya veya Portekiz</td><td></td></tr>
              <tr><td><Em id="ifros">IFROS</Em></td><td>3. dönem Hırvatistan veya Macaristan; tez üçünden birinde</td><td></td></tr>
              <tr><td><Em id="smaccs">SMACCs</Em></td><td>3. dönem İspanya veya Finlandiya</td><td></td></tr>
              <tr><td><Em id="cde">CDE</Em></td><td>2. yıl Fransa veya Çekya</td><td></td></tr>
              <tr><td><Em id="cyberus">CYBERUS</Em></td><td>2. yıl Belçika veya Lüksemburg</td><td></td></tr>
              <tr><td><Em id="imlex">IMLEX</Em></td><td>3. dönem Japonya, 4. dönem tez</td><td>Tezin yerine bağlı</td></tr>
              <tr><td><Em id="neurodata">NeuroData</Em></td><td>İsrail, Portekiz, Finlandiya, İtalya, Hollanda veya Hırvatistan</td><td></td></tr>
            </tbody>
          </table>
        </div>
        <p className="callout warn">
          Ortak derece (joint degree) birkaç ülkenin üniversitesinin ortak diploması. "Derece bu ülkede alınmış olmalı" diyen ülkelerin (İtalya, Norveç, İsveç) ortak dereceyi nasıl saydığını bulamadım. Son yılını geçireceğin ülkenin göç dairesine bunu programın ilk yılında sor.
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
          <li><b>Ana hedefin Almanya ise:</b> son yılı Almanya'da geçen bir yol seç: CoDaS'ta 2. yıl Braunschweig, MULTICOM'da 3. dönem FAU, CyberMACS'te 2. yıl SRH Berlin. Böylece 18 aylık arama izni alırsın; Alman yasası hareketlilikle okuyanları da kapsıyor. MATHS-DISC (Wuppertal) ve EMECS'te (Kaiserslautern) de Alman ortak var, ama hangi yılın orada geçtiği uygulamadaki kayıtta yazmıyor.</li>
          <li><b>Program seçerken</b> yalnızca okula değil, son yılı hangi ülkede geçireceğine bak. Yol seçimi çoğu programda ilk yılın sonunda yapılıyor.</li>
          <li><b>Para:</b> arama izinlerinin çoğu geçim kanıtı istiyor (Almanya, Finlandiya ayda 800 €, Norveç). Burs mezuniyetle bitiyor; bu birikimi kendin karşılaman gerekecek.</li>
          <li><b>Zamanlama:</b> başvuru çoğu ülkede öğrenci iznin bitmeden yapılmalı (Fransa son 2 ay, Belçika en geç 15 gün önce). Son dönemin başında o ülkenin kuralını öğren.</li>
          <li><b>Hollanda yedek yol:</b> Erasmus Mundus diploman, Hollanda'da okumamış olsan bile 3 yıl içinde 1 yıllık arama izni için yeterli görünüyor; başvurmadan önce IND'den teyit et.</li>
        </ul>
      </>
    ),
    unverified: [
      "Finlandiya, Hollanda, Belçika, Fransa, İsveç, İspanya, Estonya, Norveç ve Danimarka satırları resmi göç dairesi sayfalarının arama özetinden; sayfaların kendisi açılmadı.",
      "Hollanda: Erasmus Mundus mezunlarının Hollanda'da okumadan arama yılı alabildiği IND form ve rehberlerinin özetinden. Güncel IND sayfasında teyit edilmeli.",
      "Fransa: arama izni sırasındaki çalışma koşulu (eğitimle ilgili iş, aylık brüt 2.800,53 €) yalnızca özetten; netleştirilmeli.",
      "İtalya: yasa metni (TUI madde 39-bis.1) Brocardi'deki kopyadan okundu, Normattiva'dan değil. Ortak derecenin 'İtalya'da alınmış' sayılıp sayılmadığı bilinmiyor.",
      "Avusturya: 12 aylık arama süresinde çalışılıp çalışılamayacağı migration.gv.at sayfasında yazmıyor.",
      "Portekiz: yalnızca haber ve blog kaynakları; resmi AIMA sayfası bulunamadı.",
      "Slovenya, Hırvatistan, Macaristan, Çekya, Yunanistan ve Lüksemburg'a bakılmadı.",
      "Hareketlilikle geçilen ülkelerin (madde 25/9) iş arama hakkı tanıyıp tanımadığı yalnızca Almanya (resmi) ve Belçika (özet) için kontrol edildi.",
      "'Geri dönme zorunluluğu yok' bilgisi Komisyon'un bir bilgilendirme sunumundan; EACEA burs sözleşmesi okunmadı.",
      "Program tablosundaki ülkeler uygulamanın Erasmus Mundus kayıtlarından; bu soru için program sayfaları yeniden açılmadı.",
    ],
    sources: [
      { label: "EUR-Lex – Direktif (AB) 2016/801, madde 25 ve 31", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016L0801" },
      { label: "Almanya – § 20 AufenthG", url: "https://www.gesetze-im-internet.de/aufenthg_2004/__20.html" },
      { label: "Almanya – § 4a AufenthG", url: "https://www.gesetze-im-internet.de/aufenthg_2004/__4a.html" },
      { label: "Bundesanzeiger – BMI Bekanntmachung zu § 18g AufenthG (2026)", url: "https://www.bundesanzeiger.de/pub/publication/REViP4bN6jVdpGxPaiQ/content/REViP4bN6jVdpGxPaiQ/BAnz%20AT%2018.12.2025%20B3.pdf?inline=" },
      { label: "BAMF – The EU Blue Card", url: "https://www.bamf.de/EN/Themen/MigrationAufenthalt/ZuwandererDrittstaaten/Migrathek/BlaueKarteEU/blauekarteeu-node.html" },
      { label: "Avusturya – migration.gv.at, Graduates", url: "https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/graduates/" },
      { label: "İtalya – TUI madde 39-bis.1 (Brocardi)", url: "https://www.brocardi.it/testo-unico-immigrazione/titolo-v/capo-ii/art39bis1.html" },
      { label: "Finlandiya – Migri, Seeking work after graduation", url: "https://migri.fi/en/seeking-work-after-graduation-or-completion-of-research" },
      { label: "Hollanda – IND, Orientation year form 7523", url: "https://ind.nl/en/forms/7523.pdf" },
      { label: "Belçika – DOFI, Search year after higher studies", url: "https://dofi.ibz.be/en/themes/third-country-nationals/study/search-year-after-higher-studies" },
      { label: "Fransa – Service-Public, Recherche d'emploi/création d'entreprise", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17319?lang=en" },
      { label: "İsveç – Migrationsverket, Look for work after studies", url: "https://www.migrationsverket.se/en/you-want-to-extend/study/look-for-work-after-completing-your-studies-in-sweden.html" },
      { label: "İspanya – Hoja 20, búsqueda de empleo", url: "https://www.inclusion.gob.es/en/web/migraciones/w/20.-autorizacion-de-residencia-para-busqueda-de-empleo-o-inicio-de-proyecto-empresarial" },
      { label: "Estonya – PPA, residence permit expiry", url: "https://www.politsei.ee/en/instructions/residence-permit-for-study-for-a-foreigner/residence-permit-expires-or-is-revoked" },
      { label: "Norveç – UDI, Job seekers", url: "https://www.udi.no/en/want-to-apply/work-immigration/job-seekers/" },
      { label: "Danimarka – SIRI, 3 years job seeking", url: "https://nyidanmark.dk/pl-PL/You-want-to-apply/Study/Study---job-seeking/Study---3-years-job-seeking" },
      { label: "Avrupa Komisyonu – Erasmus Mundus bilgilendirme sunumu (Ocak 2025, PDF)", url: "https://erasmus-networks.ec.europa.eu/system/files/2025-02/02b%20-%20Erasmus%20Mundus%20Pakistan%20-%20Mauritius%20E%2B%20infosession%20-2025-01-20.pdf" },
      { label: "Erasmus Mundus Graduate Impact Survey 2022/23 (PDF)", url: "https://erasmus-networks.ec.europa.eu/system/files/2024-05/EMA-GIS%202023_final%20version_May24.pdf" },
    ],
  },
];
