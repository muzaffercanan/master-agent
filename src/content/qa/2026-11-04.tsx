// Questions asked on 4 Nov 2026. Official pages read: FAU AI FAQ, TU Dresden CS onboarding slides,
// uni-assist VPD page, the Consular Services Portal (study visa, 992 €/month), TU Wien admission
// page. Most German schools publish no deferral rule; those rows say so instead of guessing.
import type { QaEntry } from "./index";
import { P } from "./links";

/** How a row was checked: official page read in full, search excerpt of an official page, or not found. */
function Src({ k }: { k: "resmi" | "ozet" | "yok" }) {
  if (k === "resmi") return <span className="pill kesin" title="Resmi sayfa okundu">resmi</span>;
  if (k === "ozet") return <span className="pill tahmin" title="Resmi sayfanın arama özeti okundu; sayfanın kendisi açılamadı">özet</span>;
  return <span className="pill na" title="Okulun sayfalarında bu konuda bir kural bulunamadı">bulunamadı</span>;
}

const yes = <b className="qa-yes">Evet</b>;
const no = <b className="qa-no">Hayır</b>;
const maybe = (t: string) => <b className="qa-maybe">{t}</b>;

export const QA_2026_11_04: QaEntry[] = [
  {
    id: "kabul-erteleme",
    title: "Vize veya para yetişmezse kabul ertelenir mi?",
    q: "Diyelim üniversiteden kabul aldım ama vizem dönem başladıktan sonra çıktı, ya da bloke hesabın 12 bin eurosunun yalnızca 8-9 binini toplayabildim ve birkaç ay daha gerekiyor. Maddi sebeple veya vize yüzünden o dönem gidemezsem bir sonraki dönem başlama imkânım olur mu? Özellikle Alman okulları için önce genel cevap, sonra program bazında farklılıklar.",
    topic: "Vize ve kabul",
    asked: "2026-11-04",
    checked: "2026-11-04",
    short:
      "Almanya'da kabul kural olarak yalnızca o dönem için geçerli; bir sonraki döneme otomatik taşınmıyor ve çoğu okul resmi bir erteleme yolu yazmıyor. Gerçekte iki yol var: vize gecikmesinde dönemin ilk 3–4 haftası içinde geç gelmek, ya da bir sonraki döneme yeniden başvurmak. Yeniden başvuruda önceki kabul mektubu işe yarıyor; FAU Yapay Zekâ bunu açıkça yazıyor ve yeniden kabul olasılığını \"yüksek\" diyor. Bloke hesap ise eksik olamaz: vize başvurusunda ayda 992 € (yıllık 11.904 €) tam gösterilmeli, 8–9 bin € ile vize alınamaz. En büyük fark programın yaz dönemi alıp almaması: alıyorsa 6 ay, almıyorsa 1 yıl kaybedersin.",
    body: () => (
      <>
        <h3>Almanya: genel kural</h3>
        <ul>
          <li><b>Kabul bir döneme bağlı.</b> FAU Yapay Zekâ'nın SSS'si "kabulün genel olarak yalnızca o dönem için geçerli" olduğunu yazıyor. Ertelemeyi açıkça reddeden okullar da var (Frankfurt UAS: "erteleme mümkün değil", arama özetinden).</li>
          <li><b>Geç gelme (late arrival):</b> vizesi geciken öğrenciye dönemin ilk ayı içinde gelme izni veriliyor. TU Dresden bilgisayar bölümünde kış için son gün 31 Ekim. Daha geç gelene "çok fazla ders kaçmış olur" deniyor; kaydını sildirip dönem katkı payının iadesini istiyorsun ve bir sonraki döneme yeniden başvuruyorsun.</li>
          <li><b>Yeniden başvuru:</b> bir sonraki dönemin normal başvuru takviminde, baştan başvuru yapıyorsun. FAU Yapay Zekâ, önceki kabul mektubunu eklersen yeniden kabul olasılığının yüksek olduğunu, bu hakkın ilk kabulden sonra bir akademik yıl (2 dönem) sürdüğünü yazıyor. Diğer okulların çoğunda böyle bir öncelik yazılı değil; kontenjanlı programlarda yeniden sıralamaya girersin.</li>
          <li><b>uni-assist VPD'si bir yıl geçerli:</b> uni-assist'in resmi sayfasına göre VPD, başvuruda hangi dönemi seçtiğinden bağımsız olarak düzenlendiği günden itibaren bir yıl geçerli. Aynı okula bir sonraki döneme başvururken yeniden VPD almana genellikle gerek kalmaz; ama okula yeni başvuru ücreti ödeyebilirsin.</li>
          <li><b>Kayıt olup izin almak (Urlaubssemester)</b> ilk dönem için genelde bir çözüm değil. Bu soru için resmi bir okul kuralı okumadım; bu yüzden plan yaparken buna güvenme.</li>
        </ul>

        <h3>Bloke hesap eksikse</h3>
        <ul>
          <li><b>Tutar:</b> Almanya Dışişleri'nin konsolosluk portalına göre öğrenci vizesi için ayda en az <b>992 €</b> göstermen gerekiyor. Vize genellikle bir yıllık verildiği için bu yıllık <b>11.904 €</b> demek.</li>
          <li><b>Eksik tutarla vize yok.</b> Geçim kanıtı vize başvurusunda isteniyor; 8–9 bin € ile başvurursan reddedilir. Yani bu senaryoda o dönem kaçar.</li>
          <li><b>Kanıt yolları:</b> bloke hesap, Almanya'da yaşayan birinin verdiği taahhütname (Verpflichtungserklärung) veya burs. Uygulamadaki Almanya kaydına göre (Dışişleri SSS'si) kısmi bir bursun farkı bloke hesapla veya taahhütnameyle tamamlanabiliyor. Kısmi bloke hesap ile kısmi taahhütnamenin birleştirilip birleştirilemeyeceği yazmıyor; bunu başvurmadan önce temsilciliğe sor.</li>
          <li>Ankara'daki temsilciliğin Türkçe sayfası yalnızca bloke hesabı ve Almanya'dan alınan taahhütnameyi sayıyor. Öğrenci vizesi başvurusu konsolosluk portalından (digital.diplo.de) çevrimiçi de yapılabiliyor.</li>
        </ul>

        <h3>Programdan programa fark</h3>
        <p>
          En önemli fark programın yaz döneminde öğrenci alıp almaması. Alıyorsa kış dönemini kaçırınca 6 ay sonra başlayabilirsin, almıyorsa bir yıl beklersin. Tablodaki son günler atlastaki kayıtlardan; bir sonraki yıl genelde aynı aya denk geliyor.
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>Kış kaçarsa</th><th>Yaz başvuru son günü</th><th>Okulun yazılı kuralı</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr className="qa-group"><td colSpan={5}>Kuralı resmi sayfada bulunanlar</td></tr>
              <tr>
                <td><P k="fau/artificial-intelligence">FAU Yapay Zekâ</P></td>
                <td>{maybe("Yaz veya sonraki kış")}</td>
                <td>Normal yaz alımı yok</td>
                <td>Kabul o döneme ait. Önceki kabul mektubuyla bir sonraki yaz veya kış dönemine yeniden başvurulabiliyor, yeniden kabul olasılığı yüksek, hak 1 yıl sürüyor. Kış için geç geliş bilgilendirmesi yapılıyor.</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><P k="tu-dresden/computer-science">TU Dresden CS</P></td>
                <td>{yes}, bir dönem sonra</td>
                <td className="num">30 Kasım</td>
                <td>Vize gecikmesinde 31 Ekim'e kadar geç geliş. Sonrası kabul edilmiyor: kayıt silinir, katkı payı iade istenir, yaz dönemine yeniden başvurulur.</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><P k="tu-dresden/computational-modeling-and-simulation">TU Dresden CMS</P></td>
                <td>{no}, bir yıl sonra</td>
                <td>Yaz alımı yok</td>
                <td>Aynı geç geliş kuralı; 31 Ekim'den sonra başlangıç iki dönem erteleniyor.</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><P k="frankfurt-uas/general-informatics">Frankfurt UAS</P></td>
                <td>{yes}</td>
                <td className="num">15 Ocak</td>
                <td>Kabul yalnızca o dönem için; erteleme mümkün değil. Geç geliş sayfası var ama site taşındığı için açılmadı.</td>
                <td><Src k="ozet" /></td>
              </tr>

              <tr className="qa-group"><td colSpan={5}>Yaz döneminde de alanlar (kural yazılı değil)</td></tr>
              <tr><td><P k="mannheim/data-science">Mannheim Data Science</P>, <P k="mannheim/business-informatics">Business Informatics</P></td><td>{yes}</td><td className="num">15 Kasım</td><td>Ertelemeyle ilgili kural bulunamadı.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="saarland/computer-science">Saarland CS</P></td><td>{yes}</td><td className="num">15 Kasım</td><td>Bulunamadı.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="lmu/statistics-and-data-science">LMU Statistics and DS</P></td><td>{yes}</td><td className="num">15 Kasım / 15 Ocak</td><td>Bulunamadı.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="hannover/computer-science">Hannover CS</P>, <P k="fau/data-science">FAU Data Science</P></td><td>{yes}</td><td className="num">30 Kasım</td><td>Bulunamadı. FAU'nun başka bir programı (ACES) ertelemeyi açıkça reddediyor.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="passau/computer-science">Passau CS</P>, <P k="freiburg/computer-science">Freiburg CS</P></td><td>{yes}</td><td className="num">15 Aralık</td><td>Bulunamadı.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="kit/computer-science">KIT CS</P>, <P k="kit/computational-and-data-science">KIT CDS</P></td><td>{yes}</td><td className="num">15 Ocak</td><td>Bulunamadı.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="tu-darmstadt/computer-science">TU Darmstadt</P> (CS, AI&amp;ML, IT Security)</td><td>{yes}</td><td className="num">15 Ocak</td><td>Bulunamadı.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="tu-berlin/computer-science">TU Berlin CS</P>, <P k="tu-berlin/information-systems-management">ISM</P></td><td>{yes}</td><td className="num">28 Şubat / 15 Ocak</td><td>Bulunamadı.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="wuerzburg/computer-science">Würzburg CS</P>, <P k="bonn/computer-science">Bonn CS</P>, <P k="bonn/cyber-security">Bonn Cyber Security</P></td><td>{maybe("Evet, ama dar")}</td><td className="num">31 Ekim / 1 Kasım</td><td>Bulunamadı. Son gün kış döneminin hemen başında; vizenin gecikeceği belli olursa hemen başvur.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="rwth/computer-science">RWTH CS</P>, <P k="rwth/data-science">RWTH Data Science</P></td><td>{maybe("Evet, ama erken")}</td><td className="num">1 Eylül</td><td>Bulunamadı. AB dışı yaz son günü kış başlamadan önce; vize belirsizse yedek olarak önceden başvur.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="stuttgart/computer-science">Stuttgart CS</P>, <P k="stuttgart/infotech">INFOTECH</P></td><td>{maybe("Evet, ama erken")}</td><td className="num">15 Temmuz</td><td>Bulunamadı. Yaz son günü kış sonuçlarından önce.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="heidelberg/data-and-computer-science">Heidelberg DCS</P>, <P k="tu-braunschweig/data-science">TU Braunschweig DS</P></td><td>{maybe("Evet, ama erken")}</td><td className="num">15 Eylül</td><td>Bulunamadı.</td><td><Src k="yok" /></td></tr>

              <tr className="qa-group"><td colSpan={5}>Yalnızca kışın alanlar: bir yıl beklersin</td></tr>
              <tr>
                <td>
                  <P k="rwth/software-systems-engineering">RWTH SSE</P>, <P k="rwth/media-informatics">Media Informatics</P>, <P k="rwth/human-centred-intelligent-systems">HCIS</P> · <P k="mannheim/social-data-science">Mannheim Social DS</P> · <P k="tuebingen/machine-learning">Tübingen ML</P> · <P k="heidelberg/mmlds">Heidelberg MMLDS</P> · <P k="fu-berlin/data-science">FU Berlin DS</P> · <P k="bonn/artificial-intelligence">Bonn AI</P> · <P k="bochum/computer-science">Bochum CS</P> · <P k="fau/international-information-systems">FAU IIS</P> · <P k="goethe/quantitative-finance-msq">Goethe MSQ</P>
                </td>
                <td>{no}</td><td>Yaz alımı yok</td><td>Bulunamadı. Bir sonraki kışa yeniden başvurman gerekir.</td><td><Src k="yok" /></td>
              </tr>
              <tr className="qa-group"><td colSpan={5}>Yalnızca yazın alan</td></tr>
              <tr><td><P k="th-deggendorf/artificial-intelligence-and-data-science">TH Deggendorf AI &amp; DS</P></td><td>Tersi: yaz kaçarsa bir yıl</td><td className="num">15 Kasım</td><td>Bulunamadı.</td><td><Src k="yok" /></td></tr>
            </tbody>
          </table>
        </div>
        <div className="callout warn">
          "Bulunamadı", kuralın olmadığı anlamına gelmiyor; okulun herkese açık sayfalarında yazılı bir erteleme veya geç geliş kuralı bulamadım demek. Çoğu okul bunu bölüm koordinatörü veya uluslararası ofis üzerinden tek tek çözüyor.
        </div>

        <h3>Avusturya, İtalya ve Erasmus Mundus</h3>
        <ul>
          <li><b>Avusturya (<P k="tuwien/data-science">TU Wien</P>):</b> kabul mektubuyla şahsen kayıt kışta 31 Ekim'e, yazda 31 Mart'a kadar mümkün. Bu tarihten sonrası için ertelemeyle ilgili bir kural yazmıyor. TU Wien ve <P k="jku/artificial-intelligence">JKU</P> iki dönemde de alıyor, yani yeniden başvurursan 6 ay kaybedersin.</li>
          <li><b>İtalya:</b> PoliMi'nin resmi sayfasında "kabulü erteleme talebi" diye ayrı bir başlık var; 2026/27 için talepler kapanmış, şartları sayfada yazmıyor. Diğer İtalyan okullarında vizesi geç çıkanlara kayıt için ek süre tanınıyor (örneğin Cenova Üniversitesi'nde geldikten sonra 45 gün; arama özetinden). İtalya'da çoğu program yalnızca güzün başlıyor.</li>
          <li><b>Erasmus Mundus:</b> burs belirli bir giriş yılı için veriliyor. Ertelemenin mümkün olup olmadığı konsorsiyuma bağlı ve resmi bir genel kural bulamadım. Burs kazanırsan vize sorununu hemen koordinatöre yaz.</li>
        </ul>

        <h3>Senin için pratik plan</h3>
        <ul>
          <li><b>Parayı başvurudan önce hazırla.</b> Bloke hesabın tamamı vize başvurusunda gerekiyor. Kış 2027 için hedefin Temmuz–Ağustos 2027'de 11.904 €'yu hesapta tutmak. Tutar BAföG azami oranına bağlı; o tarihe kadar artabilir. Eksik kalacaksa yaz 2028'i hedefle, kış başvurusunu yine yap.</li>
          <li><b>Yaz dönemi de alan programları öne al.</b> Mannheim, Saarland, KIT, TU Darmstadt, TU Berlin ve TU Dresden CS'de kışı kaçırırsan 6 ay sonra başlayabilirsin. RWTH SSE, Tübingen ML veya FU Berlin DS'de bir yıl kaybedersin.</li>
          <li><b>Vize gecikirse:</b> kabul mektubu gelir gelmez vize başvurusunu yap. Gecikme belli olur olmaz okula yazılı sor: geç geliş mektubu verebilirler mi, hangi tarihe kadar? Cevap hayırsa, bir sonraki dönemin son gününü kaçırmadan yeniden başvur ve eski kabul mektubunu ekle.</li>
          <li><b>Yeniden başvuru masrafı:</b> VPD bir yıl geçerli; ama okulun veya uni-assist'in başvuru ücretini yeniden ödemen gerekebilir.</li>
        </ul>
      </>
    ),
    unverified: [
      "Atlastaki Alman okullarının çoğu (Mannheim, Saarland, KIT, TU Berlin, TU Darmstadt, RWTH, Stuttgart, Passau, Freiburg, LMU, Hannover, Würzburg, Bonn, Heidelberg, Braunschweig, Tübingen, FU Berlin, Bochum, Goethe, Deggendorf) için yazılı bir erteleme veya geç geliş kuralı bulunamadı.",
      "Frankfurt UAS: 'erteleme mümkün değil' cümlesi arama özetinden; okulun geç geliş sayfası site taşınması nedeniyle açılmadı.",
      "Kısmi bloke hesap ile kısmi taahhütnamenin (Verpflichtungserklärung) birleştirilip birleştirilemeyeceği resmi sayfada yazmıyor.",
      "Türkiye'deki Alman temsilciliklerinde öğrenci vizesinin ne kadar sürdüğüne dair resmi bir süre bulunamadı; üçüncü taraf kaynaklar 1–3 ay diyor.",
      "İlk dönemde izin (Urlaubssemester) alınıp alınamayacağına dair bir okul kuralı okunmadı.",
      "Vizesi gecikip bir sonraki döneme yeni kabul alan adayın mevcut vize başvurusunu yeni kabul mektubuyla güncelleyip güncelleyemeyeceği bilinmiyor.",
      "TU Wien ve JKU'da kayıt son gününden sonra kabulün bir sonraki döneme taşınıp taşınmadığı yazmıyor.",
      "PoliMi'nin erteleme talebi şartları (kim, ne zaman, kaç yıl) sayfada yok. Cenova Üniversitesi'nin 45 gün kuralı arama özetinden.",
      "Erasmus Mundus bursunun ertelenip ertelenemeyeceğine dair EACEA veya konsorsiyum kuralı okunmadı.",
      "Tablodaki yaz son günleri atlastaki 2026-27 kayıtlarından; bir sonraki yılın tarihleri henüz yayımlanmadı.",
    ],
    sources: [
      { label: "FAU – M.Sc. Artificial Intelligence, Application FAQ", url: "https://www.ai.study.fau.eu/prospective-students/master-ai/faq/" },
      { label: "FAU – M.Sc. AI Late Arrival Info Session, winter 2026", url: "https://www.ai.study.fau.eu/2026/09/01/m-sc-ai-late-arrival-info-session-for-winter-2026/" },
      { label: "TU Dresden – Onboarding Masters CMS & CS, WS 2026/27 (PDF)", url: "https://tu-dresden.de/studium/ressourcen/dateien/PPT-Onboarding_Masters_CMS_CS_WS_26_27_16-09-26-1.pdf" },
      { label: "uni-assist – VPD (preliminary review documentation)", url: "https://www.uni-assist.de/en/how-to-apply/plan-your-application/vpd/" },
      { label: "Almanya Dışişleri – Konsolosluk Hizmet Portalı, Studies", url: "https://digital.diplo.de/studium" },
      { label: "Almanya Dışişleri SSS – Öğrenci vizesinde finansman", url: "https://www.auswaertiges-amt.de/de/service/fragenkatalog-node/08-finanzierung-606220" },
      { label: "Almanya'nın Türkiye temsilcilikleri – Eğitim amaçlı ikametler", url: "https://tuerkei.diplo.de/tr-tr/service/05-visaeinreise/2728636-2728636" },
      { label: "FAU ACES – FAQ (erteleme mümkün değil)", url: "https://aces.study.fau.eu/prospective-students/faq" },
      { label: "TU Wien – Master's programmes, other (inter)national bachelor's degree", url: "https://www.tuwien.at/en/studies/admission/masters-programmes/other-inter-national-bachelors-degree" },
      { label: "PoliMi – Application status (Request to defer your admission)", url: "https://www.polimi.it/en/prospective-students/how-to-apply/admission-to-laurea-magistrale/foreign-qualification/application-status" },
      { label: "Cenova Üniversitesi – International enrolment deadlines", url: "https://unige.it/en/internazionale/iscrizioni-internazionali/scadenze" },
    ],
  },
];
