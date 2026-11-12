// Questions asked on 12 Nov 2026. Read on 12 Nov: ETS "Sending your TOEFL iBT scores", ODTÜ YDYO
// TOEFL iBT centre page and ÖİDB equivalence table, Bilkent MFBE requirements, Koç GSSE requirements,
// Sabancı 2026-27 graduate requirements, Boğaziçi graduate application documents, İTÜ graduate
// application notice (2026-27 fall, "tc-vatandasi"), uni-assist language certificates page. The
// program-by-program list is built from the app's English records (data/universities, Erasmus Mundus).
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
  if (k === "ozet") return <span className="pill tahmin" title="Resmi sayfa açılamadı; arama özeti veya üçüncü taraf">özet</span>;
  return <span className="pill na" title="Resmi kaynaktan teyit edilemedi">doğrulanamadı</span>;
}

/** Erasmus Mundus program detail page in the app. */
function Em({ id, children }: { id: string; children: string }) {
  return <Link to={`/burs/erasmus-mundus/${id}`}>{children}</Link>;
}

export const QA_2026_11_12: QaEntry[] = [
  {
    id: "toefl-ucretsiz-rapor",
    title: "TOEFL'ın 4 ücretsiz raporu nereye gitmeli?",
    q: "Cumartesi TOEFL'a gireceğim. Girmeden önce 4 kuruma TOEFL sonucumu ücretsiz gönderme hakkım var, ama hangi üniversitelere göndermem gerektiği konusunda kararsızım. Bölümümü İngilizce okuduğum için beni zaten TOEFL'sız kabul edecek okullar da var. Elimizdeki programlara göre TOEFL nerelerde gerekli, tam liste ver.",
    topic: "Dil şartı",
    asked: "2026-11-12",
    checked: "2026-11-12",
    short:
      "Ücretsiz raporu yalnızca puanı ETS'den doğrudan isteyen okullara harca; çoğu okul sonuç belgesinin yüklenmesini yeterli buluyor. Önerim: ODTÜ (0692) ve Bilkent (0620) kesin; kalan iki hak için Koç ve RWTH ya da başvurmayı düşündüğün başka bir kodlu okul. Alıcıları Cuma 13 Kasım saat 22:00'ye (sınav merkezi saati) kadar ekleyip silebilirsin; sonrası okul başına 25 $. Sınav boşa değil: Türkiye'de Özyeğin dışındaki okullar bir dil belgesi istiyor (bazıları YDS de alıyor), yurt dışında da İngilizce lisansı saymayan 40'tan fazla program var.",
    body: () => (
      <>
        <h3>Ücretsiz rapor ne işe yarar?</h3>
        <ul>
          <li>Sınav ücretine <b>en fazla 4 resmi skor raporu</b> dahil. Alıcıları ETS hesabından <b>sınavdan önceki gün saat 22:00'ye kadar</b> (sınav merkezinin yerel saati) ekleyip silebilirsin. Sınavın 14 Kasım Cumartesi ise son an <b>13 Kasım Cuma 22:00</b>.</li>
          <li>Sonradan gönderilen her rapor <b>25 $</b>. Puan 2 yıl geçerli; bu sürede istediğin zaman ek rapor alabilirsin.</li>
          <li>Rapor, okula ETS Data Manager ile yaklaşık 4–8 iş gününde ulaşıyor.</li>
          <li><b>Bir yan etki:</b> Herhangi bir alıcı seçersen Yazma ve Konuşma bölümleri için puan itirazı (score review) isteyemezsin.</li>
        </ul>
        <p>
          Asıl soru şu: Okul puanı ETS'den mi istiyor, yoksa senin yüklediğin sonuç belgesini mi kabul ediyor? Yüklenen belgeyi kabul eden okula rapor göndermenin bir faydası yok. Hakkı ETS raporu isteyen ya da ETS koduyla doğrulama yapan okullara ayır.
        </p>

        <h3>Raporu kim istiyor, kim istemiyor?</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Okul</th><th>Ne istiyor</th><th>ETS kodu</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr className="qa-group"><td colSpan={4}>Rapor gönder: kod var, okul ETS'ye bakıyor</td></tr>
              <tr><td><U id="bilkent" /></td><td>Resmi puanların en geç kayıtta gelmiş olması gerekiyor; puansız da başvurulabiliyor. Bahar başvurusu 9 Kasım'da kapandı; bu rapor güz 2027-28 için işe yarar.</td><td className="num">0620</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="odtu" /></td><td>ETS'den rapor siparişi için kod veriyor ve sonucu ETS'nin çevrimiçi doğrulama sistemiyle kontrol ediyor. Raporun zorunlu olduğunu açıkça yazmıyor. MyBest kabul edilmiyor.</td><td className="num">0692</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="koc" /></td><td>Fen Bilimleri sayfası yöntemi yazmıyor. Koç'un başka sayfalarında öğrenci kopyasının geçersiz olduğu ve resmi raporun ETS'den gelmesi gerektiği yazıyor. İki ayrı kod geçiyor.</td><td className="num">0163 veya 0668</td><td><Src k="ozet" /></td></tr>
              <tr><td><P k="rwth/data-science">RWTH</P></td><td>Eski bir RWTH rehberine göre asıl rapor ETS'den gelmeli. Dil belgesi başvuruda değil kayıtta isteniyor.</td><td className="num">8504</td><td><Src k="ozet" /></td></tr>
              <tr className="qa-group"><td colSpan={4}>Kod isteğe bağlı</td></tr>
              <tr><td><U id="polito" /></td><td>Kayıt sırasında C285 girersen puan okula geçer; girmezsen taranmış belgeyi yüklersin.</td><td className="num">C285</td><td><Src k="kayit" /></td></tr>
              <tr><td><Em id="emai">EMAI</Em> (UPF)</td><td>UPF'nin genel belgesinde, puan doğrudan gönderilecekse kod 0208 yazıyor. EMAI'ye özgü değil.</td><td className="num">0208</td><td><Src k="ozet" /></td></tr>
              <tr><td><Em id="smaccs">SMACCS</Em> (UMONS)</td><td>Atlas kaydında "TOEFL sonucu doğrudan UMONS'a" yazıyor. Ama bu program İngilizce lisans yazısını genelde kabul ediyor.</td><td className="num">C194</td><td><Src k="kayit" /></td></tr>
              <tr className="qa-group"><td colSpan={4}>Rapor gönderme: belge yüklemek yetiyor</td></tr>
              <tr><td><U id="sabanci" /></td><td>Puanı sisteme yazıp sonuç belgesini yüklüyorsun. Sayfada TOEFL kodu yok.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="boun" /></td><td>Sonuç belgesini yüklüyorsun. Doğrudan gönderim yalnızca GRE (3205) ve GMAT (0796) için isteniyor.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="itu" /></td><td>TOEFL'ın internet çıktısını ve ETS hesabındaki "view order" menüsündeki onay e-postasının görüntüsünü yüklüyorsun. Başvuruda dil belgesi zorunlu da değil (aşağıya bak).</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td>uni-assist üzerinden başvurulan Alman okulları</td><td>uni-assist, TOEFL sonuç belgesini (Test Taker Score Report) çevrimiçi doğrulayabildiğini yazıyor. Belgeyi yüklemen yetiyor.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td>Diğerleri (Almanya, Avusturya, İtalya, diğer Erasmus Mundus)</td><td>Atlas kayıtlarında ETS kodu ya da "doğrudan gönderilmeli" şartı yok. Program program bakılmadı.</td><td>—</td><td><Src k="yok" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Önerim: 4 rapor</h3>
        <ol>
          <li><b>ODTÜ, 0692.</b> İngilizce lisansı saymıyor, YDS ve IELTS'i almıyor; yalnızca TOEFL, PTE ya da ODTÜ'nün kendi sınavı EPE geçiyor. Bahar başvurusu Aralık'ta bekleniyor.</li>
          <li><b>Bilkent, 0620.</b> Resmi puanı açıkça ETS'den istiyor. Bahara yetişmedi ama güz 2027 başvurusunda aynı puan geçerli olacak; şimdi gönderirsen 25 $ ödemezsin.</li>
          <li><b>Koç</b> (5 Aralık bahar son günü), başvurmayı düşünüyorsan. ETS hesabında okulu <b>adıyla ara</b>; listede çıkan kaydın lisansüstü (Graduate School of Sciences and Engineering) olup olmadığına bak. Emin olamazsan Cuma'ya kadar Koç Fen Bilimleri Enstitüsü'ne sor ya da bu hakkı başka okula ver.</li>
          <li><b>RWTH, 8504</b>, Almanya'da RWTH'nin İngilizce programlarından birini (Data Science, SSE, Media Informatics, HCIS) düşünüyorsan. Bunlar İngilizce lisansı genelde kabul etmiyor. Yoksa dördüncü hakkı PoliTo (C285) ya da EMAI'ye (UPF 0208) ver.</li>
        </ol>
        <p>
          Sabancı, Boğaziçi, İTÜ, Özyeğin, TOBB ETÜ ve uni-assist kullanan Alman okullarına ücretsiz hak harcama: yüklediğin belgeyle yetiniyorlar ya da hiç istemiyorlar. Hakkı boş bırakmak da bir seçenek; sonradan gereken her okul için 25 $ ödersin.
        </p>

        <h3>TOEFL nerede gerekli: tam liste</h3>
        <p>
          "Gerekli" demek İngilizce lisans yazısının (MOI) yetmediği anlamına geliyor. Türkiye'de bazı okullar TOEFL yerine YDS de alıyor; o sütunda belirttim. Liste atlastaki kayıtlardan çıktı; satırlar daha önceki cevaplarda resmi sayfalardan okunmuştu, bugün yalnızca Türk okulları yeniden açıldı.
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Durum</th><th>Programlar</th></tr></thead>
            <tbody>
              <tr className="qa-group"><td colSpan={2}>Türkiye</td></tr>
              <tr><td><b className="qa-no">TOEFL gerekli</b> (YDS de olmaz)</td><td><U id="odtu" /> (TOEFL 79, PTE ya da ODTÜ'nün EPE sınavı) · <U id="bilkent" /> (TOEFL 87 / 4,5, IELTS 6,5 ya da Bilkent'in PAE sınavı) · <U id="boun" /> (TOEFL 4,5 ve her bölüm 4,5, IELTS 6,5 ya da BUEPT)</td></tr>
              <tr><td><b className="qa-no">Sınav gerekli</b>, YDS de olur</td><td><U id="koc" /> (TOEFL 4 / 80 ya da YDS 80) · <U id="sabanci" /> (tezli TOEFL 80 / YDS 67; tezsiz 78 / 65) · <U id="itu" /> (TOEFL 78 ya da YDS 65; başvuruda zorunlu değil, ama İngilizce programda belge vermeden ders alınamıyor) · <P k="gsu/bilgisayar-muhendisligi">GSÜ Bilgisayar Müh.</P> (TOEFL 84 ya da YDS 70) · <U id="tobb" /> (YDS 75, TOEFL ÖSYM eşdeğeriyle) · <P k="hacettepe/bilgisayar-muhendisligi">Hacettepe Bilgisayar Müh.</P> (TOEFL 84 ya da YDS 70), <P k="hacettepe/yapay-zeka">Yapay Zekâ</P> ve <P k="hacettepe/sistem-muhendisligi">Sistem Müh.</P> (YDS 55), <P k="hacettepe/bilgisayar-animasyonu-ve-oyun-teknolojileri">Animasyon ve Oyun</P> (YDS 60), <P k="hacettepe/saglik-bilisimi">Sağlık Bilişimi</P> (YDS 70)</td></tr>
              <tr><td><b className="qa-yes">Gerekmiyor</b></td><td><U id="ozu" /> (İngilizce lisans mezuniyetten sonraki 2 yıl muaf) · Hacettepe Bilişim Enstitüsü'nün dil şartı aranmayan programları: <P k="hacettepe/yazilim-muhendisligi">Yazılım Müh.</P>, <P k="hacettepe/veri-ve-bilgi-muhendisligi">Veri ve Bilgi Müh.</P>, <P k="hacettepe/bilgi-guvenligi">Bilgi Güvenliği</P>, <P k="hacettepe/bilisim-sistemleri-bilgi-yonetimi">Bilişim Sistemleri</P>, <P k="hacettepe/istatistik-veri-bilimi">İstatistik–Veri Bilimi</P></td></tr>

              <tr className="qa-group"><td colSpan={2}>Almanya</td></tr>
              <tr><td><b className="qa-no">TOEFL gerekli</b> (İngilizce lisans sayılmıyor)</td><td><P k="tu-berlin/computer-science">TU Berlin CS</P> ve <P k="tu-berlin/information-systems-management">ISM</P> (86) · <P k="bonn/computer-science">Bonn CS</P>, <P k="bonn/artificial-intelligence">AI</P>, <P k="bonn/cyber-security">Cyber Security</P> (95) · <P k="freiburg/computer-science">Freiburg CS</P> (95) · <P k="saarland/computer-science">Saarland CS</P> (95) · <P k="stuttgart/infotech">Stuttgart INFOTECH</P> (95) · <P k="bochum/computer-science">Bochum CS</P> (100) · <P k="tu-dresden/computer-science">TU Dresden CS</P> (100) · <P k="tuebingen/machine-learning">Tübingen ML</P> (100) · <P k="hannover/computer-science">Hannover CS</P> (yeni ölçekte 5) · <P k="rwth/data-science">RWTH Data Science</P>, <P k="rwth/software-systems-engineering">SSE</P>, <P k="rwth/media-informatics">Media Informatics</P>, <P k="rwth/human-centred-intelligent-systems">HCIS</P> (90)</td></tr>
              <tr><td><b className="qa-maybe">Büyük ihtimalle gerekli</b> (MOI'den hiç söz edilmiyor)</td><td><P k="tu-darmstadt/computer-science">TU Darmstadt CS</P>, <P k="tu-darmstadt/artificial-intelligence-and-machine-learning">AIML</P>, <P k="tu-darmstadt/it-security">IT Security</P> (95) · <P k="fau/international-information-systems">FAU IIS</P> (100) · <P k="fu-berlin/data-science">FU Berlin Data Science</P> (95, öneri) · <P k="heidelberg/data-and-computer-science">Heidelberg DCS</P> ve <P k="heidelberg/scientific-computing">Scientific Computing</P> (90)</td></tr>
              <tr><td><b className="qa-yes">Gerekmiyor</b> (İngilizce lisans yazısı yetiyor)</td><td><P k="kit/computer-science">KIT CS</P> ve <P k="kit/computational-and-data-science">CDS</P> · <P k="lmu/statistics-and-data-science">LMU Statistics and DS</P> · <P k="passau/computer-science">Passau CS</P> · <P k="wuerzburg/computer-science">Würzburg CS</P> · <P k="fau/artificial-intelligence">FAU AI</P> ve <P k="fau/data-science">Data Science</P> · <P k="heidelberg/mmlds">Heidelberg MMLDS</P> · <P k="mannheim/data-science">Mannheim Data Science</P>, <P k="mannheim/business-informatics">Business Informatics</P>, <P k="mannheim/social-data-science">Social Data Science</P> (derslerin en az %50'si İngilizce) · <P k="goethe/quantitative-finance-msq">Goethe MSQ</P> · <P k="kiel/quantitative-finance">Kiel QF</P> · <P k="konstanz/mathematical-finance">Konstanz</P> · <P k="rptu/actuarial-and-financial-mathematics">RPTU</P> · <P k="ulm/finance">Ulm Finance</P> · <P k="tu-braunschweig/data-science">TU Braunschweig DS</P> (talep edersen, otomatik değil)</td></tr>
              <tr><td><b className="qa-maybe">Belirsiz</b> (yalnızca düzey yazıyor)</td><td><P k="rwth/computer-science">RWTH Informatik</P> (B2; ayrıca Almanca) · <P k="stuttgart/computer-science">Stuttgart CS</P> (C1) · <P k="th-deggendorf/artificial-intelligence-and-data-science">TH Deggendorf</P> (B2) · <P k="tu-dresden/computational-modeling-and-simulation">TU Dresden CMS</P> (B2) · <P k="frankfurt-uas/general-informatics">Frankfurt UAS</P> (B2, kayıtta) · <P k="hu-berlin/statistics">HU Berlin Statistics</P> (B1). <P k="stuttgart/artificial-intelligence-and-data-science">Stuttgart AI & DS</P> Almanca, İngilizce istemiyor.</td></tr>

              <tr className="qa-group"><td colSpan={2}>Avusturya</td></tr>
              <tr><td><b className="qa-no">TOEFL gerekli</b></td><td><P k="tuwien/data-science">TU Wien Data Science</P> ve <P k="tuwien/logic-and-artificial-intelligence">Logic and AI</P> (87 / 4,5) · <P k="jku/artificial-intelligence">JKU AI</P> (88 / 4,5) · <P k="wu/quantitative-finance">WU QF</P> (100 / 5)</td></tr>

              <tr className="qa-group"><td colSpan={2}>İtalya</td></tr>
              <tr><td><b className="qa-no">TOEFL gerekli</b></td><td><U id="padova" /> (86 / 4,5) · <U id="sapienza" /> (80; beş program) · <U id="polito" /> (B2; üç program) · <P k="unibo/artificial-intelligence">UniBo AI</P> (80) · <P k="pisa/computer-science">Pisa CS</P> (B2 sertifikası; MOI'den söz edilmiyor)</td></tr>
              <tr><td><b className="qa-yes">Gerekmiyor</b></td><td><U id="trento" /> (üniversite yazısı yeterli) · <P k="unibo/quantitative-finance">UniBo QF</P> · <P k="polimi/computer-science-and-engineering">PoliMi CSE</P> ve <P k="polimi/mathematical-engineering">Mathematical Eng.</P> (derslerin %75'i İngilizce; ama Türk adaydan GNO 3,00 istiyor)</td></tr>

              <tr className="qa-group"><td colSpan={2}>Erasmus Mundus</td></tr>
              <tr><td><b className="qa-no">TOEFL gerekli</b></td><td><Em id="emai">EMAI</Em> (90, her bölüm 22) · <Em id="ediss">EDISS</Em> (93 / 4,5) · <Em id="cybersure">CYBERSURE</Em> · <Em id="aiss">AISS</Em> · <Em id="codas">CoDaS</Em> · <Em id="imlex">IMLEX</Em> (92) · <Em id="imaging">Imaging</Em> (78) · <Em id="emecs">EMECS</Em> (95) · <Em id="multicom">MULTICOM</Em> (105)</td></tr>
              <tr><td><b className="qa-yes">Gerekmiyor</b></td><td><Em id="deai">DEAI</Em> · <Em id="mir">MIR</Em> · <Em id="ifros">IFROS</Em> · <Em id="maths-disc">MATHS-DISC</Em> · <Em id="cde">CDE</Em> · <Em id="smaccs">SMACCS</Em> ("genelde") · <Em id="neurodata">NeuroData</Em> (sayfalar çelişiyor). DEAI ve SMACCS yine de sınav belgesini tercih ettiğini yazıyor.</td></tr>
              <tr><td><b className="qa-maybe">Belirsiz</b></td><td><Em id="cybermacs">CyberMACS</Em> (kural kayıtlı değil) · <Em id="cyberus">CYBERUS</Em> (2025'te belge mülakattan sonra isteniyordu)</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Kısacası TOEFL, Türkiye'de Özyeğin dışında her okulda (ya da yerine YDS), yurt dışında ise hedeflerinin yarısından fazlasında gerekiyor. Sınav senin için kesinlikle boşa değil.
        </p>

        <h3>Sınavdan önce iki kontrol</h3>
        <ul>
          <li>
            <b>Sınav yeri:</b> ÖSYM kuralına göre Türkiye'de girilen TOEFL'ın Türk okullarında sayılması için sınavın <b>devlet üniversitesine ait binada</b> yapılması gerekiyor. ODTÜ, Koç ve Sabancı bunu açıkça yazıyor; Sabancı özel test merkezlerini ve vakıf üniversitelerini kabul etmediğini de söylüyor. Bilkent bu şartı yalnızca doktora adayları için yazmış. Sınav yerin özel bir merkezse puanın yurt dışında geçer ama ODTÜ, Koç, Sabancı ve İTÜ'de geçmeyebilir.
          </li>
          <li>
            <b>MyBest:</b> ODTÜ, Bilkent, Sabancı ve Koç farklı sınavların en iyi bölümlerini birleştiren MyBest puanını kabul etmiyor. Eşiği tek oturumda geçmen gerekiyor. Boğaziçi her bölümde 4,5 istiyor.
          </li>
        </ul>
      </>
    ),
    unverified: [
      "Koç'un TOEFL kodu: Koç sayfalarının arama özetinde 0163 ve 0668 geçiyor; Fen Bilimleri Enstitüsü'nün şart sayfası kod ya da gönderim yöntemi yazmıyor. 'Öğrenci kopyası geçersiz' ifadesi de arama özetinden.",
      "ODTÜ'nün lisansüstü başvuruda ETS raporunu zorunlu tutup tutmadığı: YDYO sayfası yalnızca kodu ve ETS doğrulamasını yazıyor.",
      "RWTH'nin 8504 kodu ve 'asıl rapor ETS'den gelmeli' kuralı eski bir RWTH rehberinin ve Bonn b-it SSS'sinin arama özetinden; Bonn sayfası 404 verdi.",
      "UPF'nin 0208 kodu UPF'nin genel bir belgesinden (arama özeti); EMAI başvurusunda kullanılıp kullanılmadığı bilinmiyor.",
      "TU Wien, JKU, WU, Padova, Sapienza, UniBo, Pisa, TU Dresden, Tübingen ve diğer Erasmus Mundus programlarının ETS raporu isteyip istemediğine program sayfasından bakılmadı.",
      "Hacettepe, GSÜ ve TOBB ETÜ'nün TOEFL belgesini nasıl istediği bu soru için yeniden açılmadı.",
      "Yurt dışı satırlarındaki eşikler ve MOI kuralları atlas kayıtlarından; bugün yeniden açılmadı.",
    ],
    sources: [
      { label: "ETS – Sending your TOEFL iBT scores", url: "https://www.ets.org/toefl/test-takers/ibt/scores/send-scores.html" },
      { label: "ODTÜ YDYO – TOEFL iBT Center (kod 0692)", url: "https://ydyom.metu.edu.tr/en/toefl-ibt-center" },
      { label: "ODTÜ ÖİDB – İngilizce sınav denklik tablosu", url: "https://oidb.metu.edu.tr/en/equivalence-table-english-language-exams-recognized-metu-undergraduate-and-graduate-students" },
      { label: "Bilkent MFBE – Application Requirements & Dates", url: "https://mfbe.bilkent.edu.tr/?page_id=17" },
      { label: "Koç GSSE – Application Requirements", url: "https://gsse.ku.edu.tr/en/application/application-requirements/" },
      { label: "Sabancı – Graduate Applications Requirements 2026-27", url: "https://www.sabanciuniv.edu/en/academic/admissions/graduate-applications-requirements" },
      { label: "Boğaziçi – Application Documents for Graduate Programs", url: "https://adaylar.bogazici.edu.tr/en-EN/Page/ApplicationDocuments/Graduate" },
      { label: "İTÜ – T.C. vatandaşı lisansüstü başvuruları (2026-27 güz)", url: "https://www.sis.itu.edu.tr/duyuru_ekler/lisansustu/202710/lu-basvurular/tc-vatandasi.php" },
      { label: "uni-assist – Language certificates", url: "https://www.uni-assist.de/en/how-to-apply/plan-your-application/language-certificates/" },
    ],
  },
];
