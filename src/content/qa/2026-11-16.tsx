// Questions asked on 16 Nov 2026. Read on 16 Nov: CU Boulder CS "Fall 2027 recruiting" list, PhD
// how-to-apply and admissions-requirements pages; UConn CSE PhD admissions and the UConn graduate
// catalog admission section; UVA School of Data Science PhD admissions and deadlines; Stevens PhD
// application process; UTRGV 2025-26 graduate catalog (CS PhD); the faculty pages of the ten
// professors in the pilot (Ning's PhD ad PDF included). H-1B, mentorship programs, jobRxiv and the
// ETS score timing are from search excerpts. The pilot's full report and email drafts live in
// profil/abd-pilot/ (gitignored).
import { Link } from "react-router-dom";
import type { QaEntry } from "./index";

/**
 * How a row was checked: official page read in full, search excerpt or page summarizer, computed by me,
 * or not confirmed.
 */
function Src({ k }: { k: "resmi" | "ozet" | "hesap" | "yok" }) {
  if (k === "hesap") return <span className="pill tahmin" title="Resmi rakamlardan benim hesabım">hesap</span>;
  if (k === "resmi") return <span className="pill kesin" title="Resmi sayfa okundu">resmi</span>;
  if (k === "ozet") return <span className="pill tahmin" title="Resmi sayfa açılamadı; arama özeti veya üçüncü taraf">özet</span>;
  return <span className="pill na" title="Resmi kaynaktan teyit edilemedi">doğrulanamadı</span>;
}

export const QA_2026_11_16: QaEntry[] = [
  {
    id: "abd-hoca-maili",
    title: "ABD'de hocaya mail: otomasyon ve ilanlar",
    q: "Amerika'ya gitmenin tek yolu master kabulü ya da bir hocanın yanında çalışarak kabul almak gibi görünüyor. Masterın ücretini ödeyemem; o yüzden bir hocanın yanında çalışarak gitmeyi düşünüyorum. Ama binlerce hoca var; hangisine, nasıl mail atacağım? Bunu bir otomasyona çevirebilir misin? Beni tanıyorsun, hocayı da araştırırsın; ikimizi birleştiren özel mailler tasarlayabilir misin? Sence işe yarar mı? Bir de hocaların \"şöyle bir öğrenci arıyorum\" diye ilan verdiği bir site, LinkedIn ya da başka bir platform var mı?",
    topic: "Finansman",
    asked: "2026-11-16",
    checked: "2026-11-16",
    short:
      "Evet, işin çoğunu otomatikleştirebilirim: hoca bulma, makalelerini okuma, seninle bağ kurma, kişiye özel taslak ve takip. Ama göndermeyi sen yapmalısın ve hedef binlerce değil 40–80 iyi seçilmiş hoca olmalı. ABD'de \"hocanın yanında çalışmak\" pratikte fonlu doktora demek; hocaya mail başvurunun yerine geçmiyor, hocanın dosyanı fark etmesini sağlıyor. Asıl engel not: resmi kuralını okuduğum üç okul (UConn, CU Boulder, UTRGV) en az 3,0 istiyor. Merkezi bir ilan platformu yok; ilanlar hocaların sayfalarında, bazı bölümlerin \"kimler öğrenci alıyor\" listelerinde ve LinkedIn/X paylaşımlarında. 10 hocalık bir pilot liste ve mail taslakları hazırlandı.",
    body: () => (
      <>
        <h3>"Hocanın yanında çalışarak gitmek" ne demek?</h3>
        <ul>
          <li><b>Bilgisayar bilimlerinde bu, fonlu doktora demek.</b> Hoca seni projesinden araştırma asistanı (RA) olarak ödüyor. Kabul ise bölümün başvuru sisteminden geçiyor: ücret, TOEFL/IELTS, üç referans, niyet mektubu. Ayrıntılar <Link to="/soru-cevap?s=abd-dogrudan-doktora">ABD'de lisanstan doğrudan doktora</Link> cevabında.</li>
          <li><b>Bazı bölümlerde öğrenciyi doğrudan hoca seçiyor.</b> UConn CSE: "Öğrenciler, araştırma gruplarına doğrudan alan öğretim üyelerince kabul edilir"; bölüm, olası danışmanlarla önceden iletişime geçmeyi öneriyor <Src k="resmi" />. CU Boulder başvuruda üç hoca seçtiriyor ve "araştırma uyumu en önemli etken" diyor <Src k="resmi" />. Mailin en çok işe yaradığı yerler bunlar.</li>
          <li><b>Yüksek lisans çoğunlukla ücretli.</b> ABD'de fonlu yüksek lisans nadir.</li>
          <li><b>Doktora öğrencisi olmadan laboratuvarda maaşlı çalışmak</b> (araştırma yazılımcısı) teoride mümkün; üniversiteler H-1B kurasına tabi değil. Ancak Eylül 2025'teki 100.000 $'lık H-1B ödemesi üniversiteleri muaf tutmuyor ve mahkemedeki durumu hakkında kaynaklar çelişiyor <Src k="ozet" />. Yeni mezun bir yazılımcı için bu yol şu an gerçekçi değil.</li>
        </ul>

        <h3>Asıl engel: not kuralları</h3>
        <p>Senin rakamların: genel 2,75; son iki yıl yaklaşık 2,45; son yıl yaklaşık 3,0 <Src k="hesap" />.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Okul</th><th>Kural</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>UConn</td><td>Genel ≥ 3,0, <b>veya</b> son iki yıl ≥ 3,0, <b>veya</b> son yıl ≥ 3,5, <b>veya</b> mezuniyetten sonra en az 9 kredi derste ≥ 3,0. "İstisnai durumlar" dışında. Doktoraya koşullu kabul yok.</td><td><Src k="resmi" /></td></tr>
              <tr><td>CU Boulder CS</td><td>En az 3,0; rekabetçi doktora başvurularında tipik değer 3,5+</td><td><Src k="resmi" /></td></tr>
              <tr><td>UTRGV CS PhD</td><td>Son 60 ABD kredisinde ≥ 3,0</td><td><Src k="resmi" /></td></tr>
              <tr><td>UVA Veri Bilimi PhD, Stevens PhD</td><td>Başvuru sayfalarında not alt sınırı yazmıyor</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li>Kural olan okulda kabul ancak hocanın seni istemesi ve okulun istisna tanımasıyla olur. Mail bu yüzden önemli, ama tek başına yetmez.</li>
          <li>UConn'un dördüncü seçeneği Güz 2028 için bir yol gösteriyor: mezuniyetten sonra en az 9 kredi lisansüstü ders alıp 3,0 tutturursan lisans notu engel olmaktan çıkıyor. Avrupa'da bir yüksek lisansın ilk dönemi buna sayılabilir, ama bunu okula sormak gerekir.</li>
        </ul>

        <h3>Otomasyon: neyi yaparım, neyi yapmam</h3>
        <ul>
          <li><b>Yaparım:</b>
            <ul>
              <li>CSRankings'in açık fakülte verisinden alan ve kuruma göre hoca listesi çıkarırım.</li>
              <li>Bölümlerin "öğrenci alıyoruz" sayfalarını ve hocaların "Prospective students" bölümlerini tararım.</li>
              <li>Son 2 yılın makalelerini okur, okulun son gününü ve not kuralını resmi sayfadan alırım.</li>
              <li>Transkriptin, CV'n ve bitirme projenle bağ kurup 120–180 kelimelik kişiye özel bir taslak yazarım.</li>
              <li>Kime ne zaman yazıldığını ve cevabı takip ederim.</li>
            </ul>
          </li>
          <li><b>Yapmam:</b>
            <ul>
              <li>Toplu ve otomatik gönderim. Binlerce mail spama düşer, Gmail hesabın kısıtlanabilir; hocalar şablon metni çabuk tanır ve alan küçüktür.</li>
              <li>Okumadığım bir makale için "güçlü/zayıf yanı şu" demek.</li>
            </ul>
          </li>
          <li><b>Neden 40–80 hoca?</b> Her olumlu cevap bir başvuru demek (okul başına 60–85 $, belgeler, mektuplar). Gerçekte en fazla 10–15 okula başvurabilirsin. Toplu mail bu sınırı aşmıyor.</li>
          <li>Taslakları istersen Gmail'ine taslak olarak koyarım; göndermeyi sen yaparsın.</li>
        </ul>

        <h3>İşe yarar mı?</h3>
        <ul>
          <li>Tek başına mucize değil. Cevap oranı düşük olur; güvenilir bir oran bilmiyorum.</li>
          <li>İki gerçek kazancı var: başvuracağın okulları hocaya göre seçmek ve en az bir hocanın dosyanı tanıması.</li>
          <li>En çok işe yarayan maili kişiselleştirme değil, içerik yapar: hocanın işine somut bir bağ ve gösterilebilir bir iş (GitHub, rapor). Bitirme projesini Emre Sefer'le bir atölye makalesine çevirmek, maillerin hepsinden daha çok fark yaratır.</li>
          <li>Bitirme projesi üç kişilik bir ekip işi. Mailde ve niyet mektubunda "biz" ile "ben"i ayırmak gerekiyor.</li>
        </ul>

        <h3>Hocalar ilanı nerede veriyor?</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Yer</th><th>Ne var</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Hocanın kendi sayfası</td><td>"Prospective students / Openings / Join us". En güncel ve en yaygın kaynak. Bazıları nasıl mail atılacağını yazıyor: hangi ek, hangi konu satırı, makale tartışması isteniyor mu.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Bölüm listeleri</td><td>CU Boulder CS: "Güz 2027 için yeni öğrenci arayan hocalar ve laboratuvarlar", alanlara göre yaklaşık 22 grup.</td><td><Src k="resmi" /></td></tr>
              <tr><td>LinkedIn, X, Bluesky</td><td>Yeni atanan hocaların Eylül–Kasım arasındaki "doktora öğrencisi arıyorum" paylaşımları. Aramada Miami, Indiana, UT Dallas, Rutgers, Kennesaw State Güz 2027 ilanları çıktı.</td><td><Src k="ozet" /></td></tr>
              <tr><td>jobRxiv, Nature Careers</td><td>Bazı fonlu doktora ilanları (ör. Miami'de çok-ajanlı yapay zekâ güvenliği, Bahar/Güz 2027). Çoğu postdoc.</td><td><Src k="ozet" /></td></tr>
              <tr><td>phd-match.com, applykite.com</td><td>Üçüncü taraf toplayıcılar. İlanları hocanın kendi sayfasından doğrulamak gerekir.</td><td><Src k="ozet" /></td></tr>
              <tr><td>CSRankings, NSF Award Search</td><td>İlan değil. CSRankings alan ve kuruma göre hoca listesi verir; NSF hangi hocanın yeni hibesi olduğunu (yani RA parasını) gösterir.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Başvuru öncesi mentorluk</td><td>UW PAMS, Columbia PAR, Stanford SASP: doktora öğrencileri niyet mektubunu okuyor. Çoğu az temsil edilen gruplara yönelik; senin için uygunluğu ve 2026 tarihleri doğrulanmadı.</td><td><Src k="ozet" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Pilot: 10 hoca</h3>
        <p>Seçilen alanlar: yapay zekâ, veri bilimi, finansal ML / zaman serisi, LLM / NLP. Her hocanın sayfası 16 Kasım 2026'da okundu <Src k="resmi" />.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Hoca</th><th>Okul</th><th>Konu</th><th>Öğrenci alım işareti</th></tr></thead>
            <tbody>
              <tr><td>Yue Ning</td><td>Stevens</td><td>LLM'lerle olay tahmini</td><td>Güz 2027 ilanı; başvuru Google Formu ile</td></tr>
              <tr><td>Dongjin Song</td><td>UConn</td><td>Görüntü modelleriyle ve çok kipli zaman serisi, LLM</td><td>"Birden çok doktora öğrencisi"; CV + transkriptle mail</td></tr>
              <tr><td>Tom Hartvigsen</td><td>UVA (Veri Bilimi)</td><td>Zaman serisi + LLM, olaylarla zenginleştirilmiş tahmin</td><td>Güz 2027 için bir öğrenci</td></tr>
              <tr><td>Denghui Zhang</td><td>Stevens (İşletme)</td><td>Finansal LLM ajanları (FinCon); 2026 CRAFT projesi</td><td>"CV'nle mail at"</td></tr>
              <tr><td>Chuxu Zhang</td><td>UConn</td><td>LLM ajanları, RAG, graf</td><td>Sayfa Güz 2026 için yazılmış</td></tr>
              <tr><td>Jordan Suchow</td><td>Stevens (İşletme)</td><td>Finansal karar veren LLM ajanları (InvestorBench)</td><td>Yok</td></tr>
              <tr><td>Zhaozhuo Xu</td><td>Stevens</td><td>Verimli LLM çıkarımı</td><td>Yok</td></tr>
              <tr><td>Daniel Acuña</td><td>CU Boulder</td><td>Bilimsel literatürde NLP/LLM</td><td>Bölümün Güz 2027 listesinde</td></tr>
              <tr><td>Li Zhang</td><td>UTRGV</td><td>Zaman serisi madenciliği; 2025 NSF projesi</td><td>Yok</td></tr>
              <tr><td>Ziyu Yao</td><td>George Mason</td><td>LLM ajanları, güvenli kod üretimi</td><td>"Güz '27 için 1 öğrenci"; ilk mailde makale tartışması istiyor</td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li>Ayrıntılı rapor (okul kuralları, riskler, sıra) ve mail taslakları <code>profil/abd-pilot/</code> klasöründe; git'e girmiyor.</li>
          <li><b>Elenenler:</b>
            <ul>
              <li>Princeton, Northwestern, UW-Madison ve UIUC'deki üst sıra ilanları. Biri "mail atmayın" diyor, biri uluslararası adaylarda "istisnai uyum" istiyor.</li>
              <li>Rutgers: CS ve matematikte B+ bekliyor.</li>
              <li>FinGPT'nin Xiao-Yang Liu'su: öğrenci alabilecek bir kadrosu doğrulanamadı.</li>
              <li>Mengnan Du: 2026'dan beri Hong Kong-Shenzhen'de.</li>
            </ul>
          </li>
        </ul>

        <h3>Güz 2027 için takvim</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Okul</th><th>Son gün</th><th>Ücret</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>CU Boulder CS</td><td className="num">15 Aralık 2026, 21:59 MST; mektuplar dahil</td><td className="num">80 $</td><td><Src k="resmi" /></td></tr>
              <tr><td>UConn CSE</td><td className="num">1 Ocak ("tam değerlendirme için")</td><td>Bölüm sayfasında yok</td><td><Src k="resmi" /></td></tr>
              <tr><td>UVA Veri Bilimi</td><td className="num">8 Ocak 2027, 23:59 ET</td><td className="num">85 $</td><td><Src k="resmi" /></td></tr>
              <tr><td>Stevens</td><td>Güz 2027 için yayımlanmadı (Güz 2026: 15 Ocak). Ning "inceleme 25 Ocak 2027'den sonra" diyor.</td><td className="num">60 $</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><b>Dil sınavı:</b> ETS'ye göre TOEFL iBT skorları sınavdan yaklaşık 3 gün sonra hesaba düşüyor; okullara ulaşması 4–16 iş günü <Src k="ozet" />. UVA'nın eşiği yüksek: IELTS 7,0 ya da yeni ölçekte TOEFL 5 <Src k="resmi" />.</li>
          <li><b>Referans:</b> üç mektup gerekiyor. Emre Sefer birinci. Bu hafta istenmeli.</li>
          <li>Gerçekçi beklenti: Güz 2027 zor ama denemeye değer. Asıl güçlü tur Güz 2028.</li>
        </ul>
      </>
    ),
    unverified: [
      "H-1B 100.000 $ ödemesinin Kasım 2026'daki hukuki durumu: kaynaklar çelişiyor (Haziran 2026'da iptal ve ardından durdurma, Temmuz 2026'da itiraz reddi, Eylül 2027'ye uzatma haberleri). USCIS ve mahkeme kayıtlarından okunmadı.",
      "Başvuru öncesi mentorluk programlarının (UW PAMS, Columbia PAR, Stanford SASP) 2026 tarihleri ve uluslararası adaylara açık olup olmadığı: yalnızca arama özetleri.",
      "Stevens'ın Güz 2027 son günü yayımlanmamış; İngilizce alt sınırları (TOEFL 74 / IELTS 6 / Duolingo 110) yalnızca arama özetinden.",
      "UConn'un İngilizce alt sınırı ve başvuru ücreti okunmadı.",
      "George Mason CS doktorasının son günü, not ve dil şartları doğrulanamadı (katalog 503 verdi, uygulama içi tarayıcıda açılmadı).",
      "UTRGV'nin Güz 2027 son günü ve İngilizce şartı yayımlanmamış.",
      "Ziyu Yao'nun \"with funding support\" ifadesinin anlamı belirsiz.",
      "\"Cevap oranı düşük\", \"yeni hocalar daha çok cevap verir\" ve \"40–80 hoca yeterli\" benim değerlendirmem; kaynağa dayanmıyor.",
      "ETS skor süresi (yaklaşık 3 gün) ETS sayfasının arama özetinden.",
    ],
    sources: [
      { label: "CU Boulder CS – Fall 2027 recruiting faculty and labs", url: "https://www.colorado.edu/cs/admissions/graduate-admissions/see-who-recruiting" },
      { label: "CU Boulder CS – How to apply (PhD)", url: "https://www.colorado.edu/cs/admissions/graduate-admissions/how-apply/how-applyphd" },
      { label: "CU Boulder CS – Graduate admissions requirements", url: "https://www.colorado.edu/cs/admissions/graduate-admissions/admissions-requirements" },
      { label: "UConn CSE – PhD admissions", url: "https://computing.engineering.uconn.edu/graduate-studies/ph-d-program/ph-d-admissions/" },
      { label: "UConn Graduate Catalog – Admission", url: "https://catalog.uconn.edu/graduate/admission/" },
      { label: "UVA School of Data Science – PhD admissions", url: "https://datascience.virginia.edu/phd/admissions" },
      { label: "UVA School of Data Science – PhD deadlines", url: "https://datascience.virginia.edu/degrees/phd/deadlines" },
      { label: "Stevens – PhD application process", url: "https://www.stevens.edu/academics/graduate-study/phd-application-process" },
      { label: "UTRGV 2025-26 Graduate Catalog – CS with Interdisciplinary Applications PhD", url: "https://utrgv.smartcatalogiq.com/en/2025-2026/graduate-catalog/graduate-academic-programs-by-college/college-of-engineering-and-computer-science/department-of-computer-science/computer-science-with-interdisciplinary-applications-phd" },
      { label: "Yue Ning – PhD ad (Fall 2027)", url: "https://yue-ning.github.io/docs/phd-ad.pdf" },
      { label: "Dongjin Song", url: "https://songdj.github.io" },
      { label: "Tom Hartvigsen", url: "https://www.tomhartvigsen.com/" },
      { label: "Denghui Zhang", url: "https://zhangdenghui.site" },
      { label: "Stevens CRAFT – funded financial AI projects", url: "https://www.stevens.edu/news/craft-funds-new-research-projects-advancing-financial-ai-and-tokenized-markets" },
      { label: "Chuxu Zhang – positions", url: "https://chuxuzhang.github.io/Lab/position.html" },
      { label: "Jordan Suchow", url: "https://suchow.io" },
      { label: "Zhaozhuo Xu", url: "https://ottovonxu.github.io/" },
      { label: "Daniel Acuña – SOS+CD Lab", url: "https://scienceofscience.org/" },
      { label: "Li Zhang", url: "https://lizhang-ts.github.io" },
      { label: "Ziyu Yao – prospective students", url: "https://ziyuyao.org/prospective_students/" },
      { label: "jobRxiv – Miami funded PhD openings (Spring/Fall 2027)", url: "https://jobrxiv.org/job/university-of-miami-27778-funded-phds-in-multi-agent-ai-safety-security-and-privacy/" },
      { label: "UW PAMS", url: "https://www.cs.washington.edu/academics/phd/pams" },
      { label: "Columbia CS PhD PAR program", url: "https://www.cs.columbia.edu/cscu-phd-par-program/" },
      { label: "AIP – Policy primer: the $100,000 H-1B fee", url: "https://www.aip.org/research/policy-primer-a-new-100-000-fee-on-h-1b-visas" },
      { label: "FASEB – Legal challenges over the H-1B fee", url: "https://faseb.org/journals-and-news/washington-update/legal-challenges-continue-over-100-000-h-1b-visa-fee" },
      { label: "ETS – Getting your TOEFL iBT scores", url: "https://www.ets.org/toefl/test-takers/ibt/scores/get-scores.html" },
      { label: "CSRankings data (GitHub)", url: "https://github.com/emeryberger/CSrankings" },
    ],
  },
  {
    id: "ikinci-referans-hoca",
    title: "Emre Sefer dışında kimden referans?",
    q: "Okulumdan başka hocalardan da referans isteyeceğim. Bilgisayar Mühendisliği akademik kadrosuna ve transkriptimdeki derslere bakarak başka hangi hocalarımdan referans istemeliyim?",
    topic: "Başvuru belgeleri",
    asked: "2026-11-16",
    checked: "2026-11-16",
    short:
      "İkinci akademik referans için en güçlü iki aday: Doç. Dr. Furkan Kıraç (CS 401/402 bitirme dersinin hocası; projeni değerlendirdi, alanı yapay zekâ) ve Prof. Dr. Hasan Sözer (CS 320'den B; bölüm başkanı ve FBE müdürü). Hangisi seni daha yakından tanıyorsa onu seç. Diğer bölüm hocalarından aldığın notlar C ve altında; onlardan mektup isteme. Üçüncü referans olarak işverenin kalsın.",
    body: () => (
      <>
        <h3>Nasıl seçtim</h3>
        <p>
          Güçlü bir mektup için en önemli şey, hocanın seni kişisel olarak tanıması. Notun yüksek olması ikinci sırada gelir. Kadro sayfasındaki 19 öğretim üyesini, SIS syllabuslarındaki ders hocalarıyla ve transkriptindeki notlarla eşleştirdim. Kadroda olup senin dersine girmemiş hocalar listede yok; seni tanımadıkları için mektup yazamazlar.
        </p>

        <h3>Ders aldığın hocalar ve notların</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Hoca (kadrodaki unvan, alan)</th><th>Ders ve not</th><th>Değerlendirme</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Emre Sefer (Doçent; yapay zekâ, finansal ağlar)</td><td>Bitirme danışmanı · CS 333 B- · CS 440 B</td><td><b>Ana referans.</b></td><td><Src k="resmi" /></td></tr>
              <tr><td>Furkan Kıraç (Doçent; yapay zekâ, bilgisayarla görü)</td><td>CS 401 B · CS 402 B+ · CS 321 D+</td><td><b>İkinci referans için birinci aday.</b> Bitirme dersinin hocası: öneri, ara rapor, sunum ve demo onun dersinde notlandı. Alanı başvurduğun alanla örtüşüyor. CS 321'deki D+ zayıf bir nokta.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Hasan Sözer (Profesör; bölüm başkanı, FBE müdürü, yazılım müh.)</td><td>CS 320 B</td><td><b>İkinci aday.</b> Bölüm derslerindeki en iyi notlarından biri ve backend işinle bağlantılı. Profesör ve bölüm başkanı imzası ağırlık taşır. Ama tek dersin var; sınıf kalabalıksa seni hatırlamayabilir.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Reha Civanlar (Profesör; bilgisayar ağları)</td><td>CS 112 C+ · CS 447 C</td><td>İki ders aldın ama notlar düşük.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Yaşar Safkan (Dr. Öğr. Üyesi)</td><td>CS 102 C+</td><td>Birinci sınıf dersi, not düşük.</td><td><Src k="resmi" /></td></tr>
              <tr><td>İsmail Aktürk (Dr. Öğr. Üyesi)</td><td>CS 240 C+</td><td>Not düşük.</td><td><Src k="resmi" /></td></tr>
              <tr><td>İsmail Arı (Dr. Öğr. Üyesi; bulut, veri müh.)</td><td>CS 350 C</td><td>Not düşük.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Reyhan Aydoğan (Doçent; yapay zekâ müh. bölüm başkanı)</td><td>CS 202 F, sonra C</td><td>Önerilmez.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Olcay Taner Yıldız (Profesör; doğal dil işleme)</td><td>CS 201 beşinci denemede C- · CS 410 C</td><td>Alanı duygu analizine yakın, ama notlar ve tekrarlar mektuba yansır. Önerilmez.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Kübra Kalkan Çakmakçı (Doçent; ağ güvenliği)</td><td>CS 101 C-</td><td>Önerilmez.</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>
        <p className="small">
          Bölüm dışından iyi notların var: MATH 103 A (Naci Saldı), ECON 210 B+, MATH 217 B. Ama bunlar ilk yıllardaki kalabalık dersler ve bilgisayar bilimi programları için ağırlıkları düşük. CS 395 (Zafer Gürel, B-) ve CS 434 (Emre Kaplan, B-) hocaları bugünkü bölüm kadrosunda görünmüyor.
        </p>

        <h3>Öneri</h3>
        <ol>
          <li><b>Emre Sefer:</b> ana referans.</li>
          <li><b>Furkan Kıraç veya Hasan Sözer:</b> hangisiyle daha çok yüz yüze konuştuysan onu seç. Örneğin ofis saatine gittiysen, sunumda soru sorduysa ya da projede geri bildirim verdiyse. İkisi de seni hatırlamıyorsa, o mektup zayıf olur.
            <ul>
              <li>Kıraç projeni değerlendirdi; mektupta projeyi Sefer'den farklı bir açıdan anlatabilir: sunum, demo, ekip içindeki rolün.</li>
              <li>Sözer'in mektubu yazılım mühendisliği yönünü öne çıkarır. Bu, Özyeğin'deki yüksek lisans başvurusunda da işe yarar, çünkü kendisi enstitü müdürü.</li>
            </ul>
          </li>
          <li><b>Eurtifact'teki yöneticin:</b> yedek ve üçüncü referans. İşverenden mektup kabul eden programlarda (ör. EMECS) kullanırsın.</li>
        </ol>
        <p>
          Bazı programlar iki <b>akademik</b> referans şart koşuyor: Sabancı tezli programlarda iki öğretim üyesi, EDISS'te yalnızca akademik mektup, MIR'de profesör mektubu. Bu yüzden ikinci hoca, işverenle değiştirilebilecek bir seçenek değil; mutlaka gerekli.
        </p>

        <h3>Hocaya nasıl yaklaşmalı</h3>
        <ul>
          <li>Sefer'e attığın maili ikinci hocaya kopyalama. Önce kısa bir mail at ya da 10 dakikalık bir görüşme iste. O görüşmede seni nereden tanıdığını hatırlat: hangi ders, hangi dönem, hangi proje ya da sunum.</li>
          <li>Kıraç'a yazarsan bitirme projesi katkı özetini ekle. O belge yalnızca Sefer için hazırlanmıştı; başlığındaki "Prepared for" satırını değiştirmen yeterli.</li>
          <li>Sözer'e yazarsan CS 320'de ne yaptığını (proje, ödev, ekip rolü) iki cümleyle anlat. Eurtifact'teki backend işini de ekle.</li>
        </ul>
        <p>
          E-posta taslakları için <Link to="/soru-cevap?s=referans-mektubu">"Referans mektubu nasıl istenir?"</Link> sayfasına bak. İkinci hoca için ayrı bir taslak orada var.
        </p>
      </>
    ),
    unverified: [
      "Furkan Kıraç'ın senin ekibinin sunumunu ve demosunu kendisinin izleyip izlemediği: CS 401/402 syllabusları yalnızca dersin hocası olduğunu ve notlandırmanın sunum ve demoyla yapıldığını yazıyor.",
      "Zafer Gürel (CS 395) ve Emre Kaplan (CS 434) bölüm kadrosunda görünmüyor; başka bir bölümde ya da yarı zamanlı olabilirler.",
      "Hocaların seni ne kadar tanıdığı ve CS 320 sınıfının büyüklüğü belgelerden çıkmıyor; bunu sen bilirsin.",
      "Naci Saldı'nın bugünkü bölümüne ve unvanına bakılmadı.",
    ],
    sources: [
      { label: "Özyeğin Bilgisayar Mühendisliği – Akademik Kadro", url: "https://cs.ozyegin.edu.tr/tr/akademik-kadro" },
    ],
  },
];
