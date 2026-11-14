// Questions asked on 5 Nov 2026. Official pages re-read for the section-minimum answer: TU Dresden
// CS admission page, RWTH language requirements PDF, TU Berlin FAC IV English table, Bonn, Saarland
// (SIC guide), Tübingen ML, TU Wien, Heidelberg Scientific Computing, Boğaziçi YADYOK. Rows taken
// from the app's own records without reopening the source are marked "kayıt".
import { Link } from "react-router-dom";
import type { QaEntry } from "./index";
import { P, U } from "./links";

/**
 * How a row was checked: official page read in full, search excerpt or page summarizer, taken from
 * the app's own record without reopening the source, or not confirmed.
 */
function Src({ k }: { k: "resmi" | "ozet" | "kayit" | "yok" }) {
  if (k === "kayit") return <span className="pill tahmin" title="Uygulamadaki kayıttan; kaynak bu soru için yeniden açılmadı">kayıt</span>;
  if (k === "resmi") return <span className="pill kesin" title="Resmi sayfa okundu">resmi</span>;
  if (k === "ozet") return <span className="pill tahmin" title="Resmi sayfa açılamadı; arama özeti, sayfa özetleyicisi veya DAAD kaydı">özet</span>;
  return <span className="pill na" title="Resmi kaynaktan teyit edilemedi">doğrulanamadı</span>;
}

/** Erasmus Mundus program detail page in the app. */
function Em({ id, children }: { id: string; children: string }) {
  return <Link to={`/burs/erasmus-mundus/${id}`}>{children}</Link>;
}

export const QA_2026_11_05: QaEntry[] = [
  {
    id: "bolum-esikleri",
    title: "Hangi programlar bölüm başına puan istiyor?",
    q: "Elimizdeki programlarda \"TOEFL'dan şu puanın üstünde almalısın, bir de her bölümden (reading, listening, writing, speaking) en az şu kadar almalısın\" tarzı kural koyan programlar veya okullar var mı? Varsa hangileri?",
    topic: "Sınavlar",
    asked: "2026-11-05",
    checked: "2026-11-13",
    short:
      "Var, ama azınlıkta. Almanya'da TU Dresden CS (TOEFL her bölüm ≥ 20, yeni ölçekte ≥ 4; IELTS her bölüm ≥ 6), KIT (IELTS hiçbir bölüm 5,5'in altında değil) ve TH Deggendorf AI & DS (IELTS her bölüm 5,5–6,5; TOEFL'da bölüm şartı yok) alt sınır koyuyor; JKU'da da var ama özetten okundu. TU Braunschweig DS'nin Ağustos 2024 yönetmeliğinde bölüm şartı yok (24/22/25/24 yalnızca DAAD kaydındaydı). Türkiye'de Bilkent (IELTS her bölüm ≥ 5,5) ve Boğaziçi (TOEFL 12.06.2026+: her bölüm ≥ 4,5; IELTS yazma ≥ 6,5), Erasmus Mundus'ta yedi program bölüm şartı koyuyor. RWTH, TU Berlin, Bonn, Saarland, Tübingen, TU Wien ve Heidelberg yalnızca toplam puana bakıyor.",
    body: () => (
      <>
        <h3>Bölüm başına alt sınır koyanlar</h3>
        <p className="small">"Yeni ölçek" TOEFL'ın 21 Ocak 2026'dan beri kullanılan 1–6 ölçeği; eski ölçek 0–120.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>TOEFL iBT</th><th>IELTS</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr className="qa-group"><td colSpan={4}>Almanya ve Avusturya</td></tr>
              <tr>
                <td><P k="tu-dresden/computer-science">TU Dresden CS</P></td>
                <td className="num">100, her bölüm ≥ 20 · yeni ölçekte 5,0, her bölüm ≥ 4,0</td>
                <td className="num">7,0, her bölüm ≥ 6,0</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr><td colSpan={4} className="small">Aynı sayfada: PTE Academic 78 (her bölüm ≥ 65), Cambridge C1 (her bölüm en az B2).</td></tr>
              <tr>
                <td><P k="kit/computer-science">KIT CS</P>, <P k="kit/computational-and-data-science">KIT CDS</P></td>
                <td className="num">90, bölüm şartı yok</td>
                <td className="num">6,5, hiçbir bölüm 5,5'in altında değil</td>
                <td><Src k="kayit" /></td>
              </tr>
              <tr>
                <td><P k="jku/artificial-intelligence">JKU Yapay Zekâ</P></td>
                <td className="num">88, her bölüm ≥ 22 · yeni ölçekte 4,5 (okuma, dinleme, yazma ≥ 4,5; konuşma ≥ 4)</td>
                <td className="num">6,5, her bölüm ≥ 6,5</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><P k="th-deggendorf/artificial-intelligence-and-data-science">TH Deggendorf AI &amp; DS</P></td>
                <td className="num">72–94, bölüm şartı yok</td>
                <td className="num">her bölüm 5,5–6,5 (Academic veya General)</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr className="qa-group"><td colSpan={4}>Türkiye</td></tr>
              <tr>
                <td><U id="bilkent" /></td>
                <td className="num">87 (yeni ölçekte 4,5), bölüm şartı yok (Home Ed. ve MyBest yok)</td>
                <td className="num">6,5, her bölüm ≥ 5,5 (OSR yok)</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><U id="boun" /></td>
                <td className="num">12.06.2026+: 4,5 ve her bölüm ≥ 4,5 (yazma &lt; 4,5 ise TWE Pass; Home Ed. yok)</td>
                <td className="num">6,5, yazma ≥ 6,5 (veya TWE Pass; Online yok)</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr className="qa-group"><td colSpan={4}>Erasmus Mundus</td></tr>
              <tr><td><Em id="emai">EMAI</Em></td><td className="num">her bölüm ≥ 22 (eski ölçek); Home Edition yok</td><td className="num">6,5, her bölüm ≥ 6,5</td><td><Src k="kayit" /></td></tr>
              <tr><td><Em id="ediss">EDISS</Em></td><td className="num">yeni ölçekte 4,5, her bölüm ≥ 4</td><td className="num">her bölüm ≥ 6</td><td><Src k="kayit" /></td></tr>
              <tr><td><Em id="cybersure">CYBERSURE</Em></td><td className="num">92, yazma ≥ 22 · yeni ölçekte her bölüm ve toplam ≥ 4,5</td><td className="num">yazma ≥ 6</td><td><Src k="kayit" /></td></tr>
              <tr><td><Em id="aiss">AISS</Em></td><td className="num">92, her bölüm ≥ 20 · yeni ölçekte 4, her bölüm ≥ 4</td><td className="num">her bölüm ≥ 5,5</td><td><Src k="kayit" /></td></tr>
              <tr><td><Em id="codas">CoDaS</Em></td><td className="num">92, yazma ≥ 22 · yeni ölçekte 4,5, yazma ≥ 4</td><td className="num">yazma ≥ 6</td><td><Src k="kayit" /></td></tr>
              <tr><td><Em id="emecs">EMECS</Em></td><td>—</td><td className="num">her bölüm ≥ 6,0</td><td><Src k="kayit" /></td></tr>
              <tr><td><Em id="smaccs">SMACCs</Em></td><td className="num">90</td><td className="num">6,5, her bölüm ≥ 5,5</td><td><Src k="kayit" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Yalnızca toplam puana bakanlar</h3>
        <p>Bunları bu soru için resmi sayfadan yeniden okudum; hiçbirinde bölüm alt sınırı yok.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>TOEFL iBT</th><th>IELTS</th><th>Dikkat</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td><P k="rwth/data-science">RWTH</P> (CS, DS, SSE, MI, HCIS)</td><td className="num">90 / 4,5</td><td className="num">6,0</td><td>MyBest kabul edilmiyor; puan tek sınavda alınmış olmalı.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tu-braunschweig/data-science">TU Braunschweig DS</P></td><td className="num">95</td><td className="num">6,5</td><td>Ağustos 2024 yönetmeliği § 2(3) bölüm barajı koymuyor (24/22/25/24 yalnızca DAAD kaydındaydı); 3 yıl geçerli.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tu-berlin/computer-science">TU Berlin CS</P>, <P k="tu-berlin/information-systems-management">ISM</P></td><td className="num">86 ("Test Date Score") / 4,5</td><td className="num">6,5</td><td>MyBest kabul edilmiyor; Home Edition kabul.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="bonn/computer-science">Bonn</P> (CS, AI, Cyber Security)</td><td className="num">95 / 5,0</td><td className="num">7,0</td><td>Avrupa dışında okuyanlara; İngilizce eğitim yazısı yetmiyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="saarland/computer-science">Saarland CS</P></td><td className="num">95 / 5–6</td><td className="num">7,0</td><td>Home Edition ve süresi dolmuş sınavlar da kabul.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tuebingen/machine-learning">Tübingen ML</P></td><td className="num">100 / 5,0</td><td className="num">7,0</td><td>"İstisna yok"; şart yoksa başvuru incelenmeden reddediliyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="fu-berlin/data-science">FU Berlin DS</P></td><td className="num">95 / 5</td><td className="num">7,0</td><td>C1; İngilizce lisans yazısı da kabul.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="passau/computer-science">Passau CS</P> · <P k="tu-dresden/computational-modeling-and-simulation">TU Dresden CMS</P></td><td className="num">72–94 (4–4,5) · 80 / 4,5</td><td className="num">6,0–6,5 · 6,0</td><td>Passau MOI kabul ediyor; Dresden CMS Türkiye için MOI kabul etmiyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="goethe/quantitative-finance-msq">Goethe MSQ</P> · <P k="rptu/actuarial-and-financial-mathematics">RPTU AFM</P> · <P k="tum/mathematics-in-data-science">TUM MMDS/MathFinance</P></td><td className="num">93 · 80 · 88</td><td className="num">7,0 · 6,0 · 6,5</td><td>Üçünde de İngilizce lisans / modül yolu açık.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tuwien/data-science">TU Wien</P></td><td className="num">87 / 4,5</td><td className="num">6,5</td><td>Home Edition ve IELTS Academic Online kabul.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="heidelberg/scientific-computing">Heidelberg Scientific Computing</P></td><td className="num">90</td><td className="num">6,5</td><td>DAAD kaydı "her bölüm ≥ 20" diyor ama resmi sayfada yok.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="pisa/computer-science">Pisa CS</P></td><td className="num">72–94 (B2)</td><td className="num">5,5–7,0 (B2)</td><td>MOI kabul edilmiyor; CLI Equipollenze (05.08.2025) genel B2 aralığı verir, ayrı bölüm alt eşiği yayımlamıyor.</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>
        <p className="small">
          Uygulamadaki kayıtlarda bölüm şartı geçmeyen diğerleri: Mannheim, Freiburg, TU Darmstadt, Stuttgart INFOTECH, FAU IIS, Bochum, Hannover, Heidelberg DCS ve MMLDS; İtalya'da PoliMi, Padova, Sapienza, UniBo ve PoliTo; Türkiye'de Koç, Sabancı, İTÜ, Özyeğin ve Galatasaray. Bunları bu soru için yeniden açmadım.
        </p>

        <h3>Dikkat edilecek iki şey</h3>
        <ul>
          <li><b>MyBest:</b> TOEFL'ın birkaç sınavın en iyi bölümlerini birleştiren "MyBest" puanını RWTH, TH Deggendorf, TU Berlin ve Bilkent kabul etmiyor. CYBERSURE de farklı tarihlerin puanlarının birleştirilemeyeceğini yazıyor. Bölüm şartını tek bir sınavda tutturman gerekiyor.</li>
          <li><b>Boğaziçi değişiyor olabilir → artık yürürlükte:</b> 12 Haziran 2026 tarihinden itibaren geçerli Senato esasları ve Lisansüstü Başvuru Belgeleri sayfasına göre Boğaziçi yüksek lisansta TOEFL iBT'de genel 4,5 ve <b>dört bölümün her birinden en az 4,5</b> istiyor (yalnız yazma 4,5 altındaysa YADYOK TWE Pass tamamlıyor; Home Edition ve IELTS Online kabul edilmiyor; IELTS Academic 6,5 ve yazma 6,5 veya TWE Pass).</li>
        </ul>

        <h3>Senin için hedef</h3>
        <ul>
          <li><b>TOEFL:</b> yeni ölçekte genel 5,0 ve her bölüm en az 4,5. Bu, yeni ölçekte yazılmış bütün bölüm şartlarını (TU Dresden ≥ 4, JKU ≥ 4,5, CYBERSURE ≥ 4,5, Boğaziçi ≥ 4,5, EDISS ve AISS ≥ 4) ve toplamda Tübingen ile Bonn'un 5,0'ını karşılar. EMAI yalnızca eski ölçekte yazıyor; yeni ölçek karşılığını programa sor.</li>
          <li><b>IELTS:</b> genel 7,0 ve her bölüm en az 6,5. EMAI ve JKU'nun "her bölüm 6,5" şartı en yükseği; TU Dresden 6,0, KIT, TH Deggendorf ve Bilkent 5,5 istiyor.</li>
          <li>Zayıf bölümün yazma veya konuşma olacaksa, onlara ayrıca çalış: Boğaziçi, CoDaS ve CYBERSURE özellikle yazmaya bakıyor.</li>
        </ul>
      </>
    ),
    unverified: [
      "Boğaziçi yüksek lisans: 12.06.2026 Senato esasları ve Başvuru Belgeleri sayfası doğrulandı; 2026-27 Bahar ilanındaki program kontenjan ve özel şartları ise 14–21 Aralık döneminde açıklanacak.",
      "KIT ve Erasmus Mundus satırları uygulamanın kayıtlarından; bu soru için yeniden açılmadı.",
      "Mannheim, Freiburg, TU Darmstadt, Stuttgart INFOTECH, FAU IIS, Bochum, Hannover, Heidelberg DCS/MMLDS, diğer İtalyan ve Türk okullarının bölüm şartı olmadığı yalnızca kayıtların sessizliğinden çıkarıldı.",
      "EMAI'nin eski ölçekteki bölüm şartının yeni ölçek karşılığı yazmıyor.",
    ],
    sources: [
      { label: "TU Dresden – M.Sc. Computer Science, Zugangsvoraussetzungen", url: "https://tu-dresden.de/ing/informatik/studium/studienangebot/master-studiengaenge/m-sc-computer-science/admission" },
      { label: "TU Braunschweig – Data Science admission regulations (PDF)", url: "https://www.tu-braunschweig.de/fileadmin/Redaktionsgruppen/Fakultaeten/FK1/Data_Science/Admission_Regulations_Master_Data_Science_en_web.pdf" },
      { label: "TH Deggendorf – Language requirements (PDF)", url: "https://www.th-deg.de/Studieninteressierte/Bewerbung/language_requirements_German-English_DEG.pdf" },
      { label: "RWTH – Language Requirements (sayfa ve PDF)", url: "https://www.rwth-aachen.de/cms/root/Studium/Vor-dem-Studium/Zugangsvoraussetzungen/~zwyn/Sprachkenntnisse/lidx/1/" },
      { label: "TU Berlin – English proficiency, FAC IV master's programs", url: "https://www.tu.berlin/en/eecs/academics-teaching/study-offer/masters-programs/english-proficiency-fac-iv-masters-programs" },
      { label: "Bonn – Application for the Master's program", url: "https://www.informatik.uni-bonn.de/en/studies/master-programs/master-program-application" },
      { label: "Saarland Informatics Campus – Application Guide", url: "https://saarland-informatics-campus.de/en/studium-studies/master-english/application-guide/" },
      { label: "Tübingen – Machine Learning, Admission and Application", url: "https://uni-tuebingen.de/en/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/studium/studierende/lehre-studienorganisation/studiengaenge/machine-learning/admission-and-application/" },
      { label: "FU Berlin – Foreign language admission requirements", url: "https://www.fu-berlin.de/en/studium/bewerbung/master/konsekutive-masterstudiengaenge/sprachliche-zugangsvoraussetzungen/index.html" },
      { label: "Passau – English as an admission requirement", url: "https://www.uni-passau.de/en/apply/requirements-for-study/english" },
      { label: "TU Wien – Competence in English", url: "https://www.tuwien.at/en/studies/admission/masters-programmes/other-inter-national-bachelors-degree/competence-in-english" },
      { label: "JKU – Language Proficiency in English", url: "https://www.jku.at/en/degree-programs/students/start-your-studies/proof-of-language-proficiency/language-proficiency-in-english/" },
      { label: "Heidelberg – Scientific Computing, How to apply", url: "https://mastersc.iwr.uni-heidelberg.de/application-admission/how-to-apply" },
      { label: "Boğaziçi YADYOK – Exams Equivalent to BÜYES/BUEPT", url: "https://yadyok.bogazici.edu.tr/en/pages/exams-equivalent-to-buyesbuept-and-other-exem/2446" },
      { label: "Boğaziçi – Lisansüstü Programlara Başvuru Belgeleri", url: "https://adaylar.bogazici.edu.tr/tr-TR/Sayfa/BasvuruBelge/Lisansustu" },
      { label: "Boğaziçi – Senato tarafından kabul edilen dil yeterlik sınavları (DOCX)", url: "https://mediastore.cc.bogazici.edu.tr/web/userfiles/files/Assets/Documents/Dosyalar/senato_tarafindan_kabul_edilen_dil_yeterlik_sinavlari.docx" },
      { label: "Bilkent MFBE – Application Requirements", url: "https://mfbe.bilkent.edu.tr/?page_id=17" },
      { label: "Pisa Computer Science – Degrees offered in English", url: "https://didattica.di.unipi.it/en/internazionale/degrees-offered-in-english/" },
      { label: "Pisa MSc Computer Science – English B2 certification", url: "https://didattica.di.unipi.it/en/master-programme-in-computer-science/english-b2-certification/" },
      { label: "Università di Pisa CLI – Certificazioni Internazionali (Equipollenze)", url: "https://www.cli.unipi.it/certificazioni-internazionali" },
    ],
  },
];
