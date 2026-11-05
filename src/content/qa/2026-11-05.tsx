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
    checked: "2026-11-05",
    short:
      "Var, ama azınlıkta. Almanya'da TU Dresden CS (TOEFL her bölüm ≥ 20, yeni ölçekte ≥ 4; IELTS her bölüm ≥ 6) ve KIT (IELTS'te hiçbir bölüm 5,5'in altında olmamalı) resmi sayfada bölüm şartı koyuyor; JKU ve TU Braunschweig'da da var ama yalnızca özetten okundu. Türkiye'de Bilkent (IELTS her bölüm ≥ 5,5) ve Boğaziçi (yazma bölümü) koyuyor. Erasmus Mundus'ta yedi programda bölüm şartı var. RWTH, TU Berlin, Bonn, Saarland, Tübingen, TU Wien ve Heidelberg yalnızca toplam puana bakıyor. Hedefin TOEFL'da genel 5,0 ve her bölüm en az 4,5, IELTS'te genel 7,0 ve her bölüm en az 6,5 olursa bulduğum bütün bölüm şartlarını geçersin.",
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
                <td><Src k="ozet" /></td>
              </tr>
              <tr>
                <td><P k="tu-braunschweig/data-science">TU Braunschweig DS</P></td>
                <td className="num">95: okuma 24, dinleme 22, konuşma 25, yazma 24</td>
                <td className="num">6,5</td>
                <td><Src k="ozet" /></td>
              </tr>
              <tr className="qa-group"><td colSpan={4}>Türkiye</td></tr>
              <tr>
                <td><U id="bilkent" /></td>
                <td className="num">87 (yeni ölçekte 4,5), bölüm şartı yok</td>
                <td className="num">6,5, her bölüm ≥ 5,5</td>
                <td><Src k="kayit" /></td>
              </tr>
              <tr>
                <td><U id="boun" /></td>
                <td className="num">79, yazma ≥ 22</td>
                <td className="num">6,5, yazma ≥ 6,5</td>
                <td><Src k="kayit" /></td>
              </tr>
              <tr className="qa-group"><td colSpan={4}>İtalya</td></tr>
              <tr>
                <td><P k="pisa/computer-science">Pisa CS</P></td>
                <td colSpan={2}>Dört becerinin hepsinde B2; puan yazmıyor</td>
                <td><Src k="kayit" /></td>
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
              <tr><td><P k="rwth/data-science">RWTH</P> (DS, SSE, MI, HCIS)</td><td className="num">90 / 4,5</td><td className="num">6,0</td><td>MyBest kabul edilmiyor; puan tek sınavda alınmış olmalı.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tu-berlin/computer-science">TU Berlin CS</P>, <P k="tu-berlin/information-systems-management">ISM</P></td><td className="num">86 ("Test Date Score") / 4,5</td><td className="num">6,5</td><td>MyBest kabul edilmiyor; Home Edition kabul.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="bonn/computer-science">Bonn</P> (CS, AI, Cyber Security)</td><td className="num">95 / 5,0</td><td className="num">7,0</td><td>Avrupa dışında okuyanlara; İngilizce eğitim yazısı yetmiyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="saarland/computer-science">Saarland CS</P></td><td className="num">95 / 5</td><td className="num">7,0</td><td>Home Edition ve süresi dolmuş sınavlar da kabul.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tuebingen/machine-learning">Tübingen ML</P></td><td className="num">100 / 5,0</td><td className="num">7,0</td><td>"İstisna yok"; şart yoksa başvuru incelenmeden reddediliyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tuwien/data-science">TU Wien</P></td><td className="num">87 / 4,5</td><td className="num">6,5</td><td>Home Edition ve IELTS Academic Online kabul.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="heidelberg/scientific-computing">Heidelberg Scientific Computing</P></td><td className="num">90</td><td className="num">6,5</td><td>DAAD kaydı "her bölüm ≥ 20" diyor ama resmi sayfada yok.</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>
        <p className="small">
          Uygulamadaki kayıtlarda bölüm şartı geçmeyen diğerleri: Mannheim, Passau, Freiburg, TU Darmstadt, Stuttgart INFOTECH, FU Berlin, FAU IIS, Bochum, Hannover, Heidelberg DCS ve MMLDS; İtalya'da PoliMi, Padova, Sapienza, UniBo ve PoliTo; Türkiye'de Koç, Sabancı, İTÜ, Özyeğin ve Galatasaray. Bunları bu soru için yeniden açmadım.
        </p>

        <h3>Dikkat edilecek iki şey</h3>
        <ul>
          <li><b>MyBest:</b> TOEFL'ın birkaç sınavın en iyi bölümlerini birleştiren "MyBest" puanını RWTH, TU Berlin ve Bilkent kabul etmiyor. CYBERSURE de farklı tarihlerin puanlarının birleştirilemeyeceğini yazıyor. Bölüm şartını tek bir sınavda tutturman gerekiyor.</li>
          <li><b>Boğaziçi değişiyor olabilir:</b> Yabancı Diller Yüksekokulu'nun eşdeğerlik sayfası 12 Haziran 2026'dan itibaren lisans öğrencileri için TOEFL'da genel 4,5 ve her bölüm ≥ 4,5 istiyor (yazma eksikse ayrı yazma sınavıyla tamamlanabiliyor) ve Home Edition'ı kabul etmiyor. Bu sayfa lisans için; yüksek lisans ilanının yeni ölçekte ne isteyeceğini bir sonraki ilanda kontrol et.</li>
        </ul>

        <h3>Senin için hedef</h3>
        <ul>
          <li><b>TOEFL:</b> yeni ölçekte genel 5,0 ve her bölüm en az 4,5. Bu, yeni ölçekte yazılmış bütün bölüm şartlarını (TU Dresden ≥ 4, JKU ≥ 4,5, CYBERSURE ≥ 4,5, EDISS ve AISS ≥ 4) ve toplamda Tübingen ile Bonn'un 5,0'ını karşılar. EMAI ve TU Braunschweig yalnızca eski ölçekte yazıyor; yeni ölçek karşılığını programa sor.</li>
          <li><b>IELTS:</b> genel 7,0 ve her bölüm en az 6,5. EMAI ve JKU'nun "her bölüm 6,5" şartı en yükseği; TU Dresden 6,0, KIT ve Bilkent 5,5 istiyor.</li>
          <li>Zayıf bölümün yazma veya konuşma olacaksa, onlara ayrıca çalış: Boğaziçi, CoDaS ve CYBERSURE özellikle yazmaya bakıyor.</li>
        </ul>
      </>
    ),
    unverified: [
      "JKU: bölüm şartları (eski 88 / her bölüm 22; yeni 4,5 / konuşma ≥ 4; IELTS her bölüm 6,5) sayfa özetleyicisinden; jku.at uygulama içi tarayıcıda açılmıyor.",
      "TU Braunschweig DS: TOEFL bölüm puanları (24/22/25/24) yalnızca DAAD kaydında; programın özel kabul yönetmeliği bulunamadı.",
      "Boğaziçi yüksek lisans: 'TOEFL 79, yazma 22; IELTS 6,5, yazma 6,5' uygulamadaki kayıttan; bulunan resmi belge 2017 tarihli. Yeni TOEFL ölçeğinde yüksek lisans için ne istendiği bilinmiyor.",
      "RWTH Media Informatics ve HCIS: dil belgesindeki tablo düzeni yüzünden bu iki programın satırı okunamadı; İngilizce programların genel kuralı (§ 3 Abs. 9) varsayıldı.",
      "KIT, Bilkent, Pisa ve Erasmus Mundus satırları uygulamanın kayıtlarından; bu soru için yeniden açılmadı.",
      "Mannheim, Passau, Freiburg, TU Darmstadt, Stuttgart INFOTECH, FU Berlin, FAU IIS, Bochum, Hannover, Heidelberg DCS/MMLDS, İtalyan ve Türk okullarının bölüm şartı olmadığı yalnızca kayıtların sessizliğinden çıkarıldı.",
      "EMAI ve TU Braunschweig'ın eski ölçekteki bölüm şartlarının yeni ölçek karşılığı yazmıyor.",
    ],
    sources: [
      { label: "TU Dresden – M.Sc. Computer Science, Zugangsvoraussetzungen", url: "https://tu-dresden.de/ing/informatik/studium/studienangebot/master-studiengaenge/m-sc-computer-science/admission" },
      { label: "RWTH – Language Requirements (sayfa ve PDF)", url: "https://www.rwth-aachen.de/cms/root/Studium/Vor-dem-Studium/Zugangsvoraussetzungen/~zwyn/Sprachkenntnisse/lidx/1/" },
      { label: "TU Berlin – English proficiency, FAC IV master's programs", url: "https://www.tu.berlin/en/eecs/academics-teaching/study-offer/masters-programs/english-proficiency-fac-iv-masters-programs" },
      { label: "Bonn – Application for the Master's program", url: "https://www.informatik.uni-bonn.de/en/studies/master-programs/master-program-application" },
      { label: "Saarland Informatics Campus – Application Guide", url: "https://saarland-informatics-campus.de/en/studium-studies/master-english/application-guide/" },
      { label: "Tübingen – Machine Learning, Admission and Application", url: "https://uni-tuebingen.de/en/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/studium/studierende/lehre-studienorganisation/studiengaenge/machine-learning/admission-and-application/" },
      { label: "TU Wien – Competence in English", url: "https://www.tuwien.at/en/studies/admission/masters-programmes/other-inter-national-bachelors-degree/competence-in-english" },
      { label: "Heidelberg – Scientific Computing, How to apply", url: "https://mastersc.iwr.uni-heidelberg.de/application-admission/how-to-apply" },
      { label: "Boğaziçi YADYOK – Exams Equivalent to BÜYES/BUEPT", url: "https://yadyok.bogazici.edu.tr/en/pages/exams-equivalent-to-buyesbuept-and-other-exem/2446" },
      { label: "Boğaziçi – Başvuru Belgeleri (2017, PDF)", url: "https://mediastore.cc.bogazici.edu.tr/web/userfiles/files/Assets/Documents/Dosyalar/Basvuru_Belgeleri.pdf" },
    ],
  },
];
