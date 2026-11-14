// Questions asked on 2 Nov 2026. Reference counts come from the school records in data/ (their
// verifiedAt dates are in the table). For the two reference-letter answers only the Saarland, Bochum,
// Sabancı and Özyeğin pages were reread (10 Nov 2026); the other rows are from the records.
// The KIT answer (karlsruhe-belgeler) was read from the KIT pages on 2 Nov.
import { Link } from "react-router-dom";
import type { QaEntry } from "./index";
import { P, U } from "./links";

/** How a row was checked: official page read in full, or not confirmed. */
function Src({ k }: { k: "resmi" | "yok" }) {
  if (k === "resmi") return <span className="pill kesin" title="Resmi sayfa okundu">resmi</span>;
  return <span className="pill na" title="Resmi kaynaktan teyit edilemedi">doğrulanamadı</span>;
}

const MAIL_NOT_FINAL = `Başvuracağım programların listesini henüz kesinleştirmedim: [Türkiye'de bahar 2027 ve güz 2027-28'e, ] Almanya, İtalya ve Avusturya'da bilgisayar bilimleri, yapay zekâ ve veri alanındaki yüksek lisans programlarına bakıyorum. Liste netleşince programları ve son tarihlerini tek bir e-postada göndereceğim. Şimdilik mektubu yazıp yazamayacağınızı öğrenmek ve ekteki belgeleri size ulaştırmak istedim. [Bahar 2027'ye de başvurursam ilk son tarihler Aralık başında olacak.]`;

const MAIL_SEFER = `Konu: Referans mektubu ricası – yüksek lisans başvuruları ([Ad Soyad], CS 2026)

Merhaba Emre Hocam,

Umarım iyisinizdir. CS 401/402'de "Commodity Price Prediction Using Technical Analysis and Deep Learning" bitirme projemizin danışmanlığını yapmıştınız. Şubat 2025'te projeyle başlayan finansta makine öğrenmesi çalışmamızı da Ocak 2026'ya kadar sizinle sürdürmüştüm.

Temmuz 2026'da mezun oldum. Mart'tan beri Eurtifact'te yazılım mühendisi olarak çalışıyorum. Şimdi bilgisayar bilimi, yapay zekâ ve veri bilimi alanlarında yüksek lisans başvurularına hazırlanıyorum. Ağırlığı Almanya'ya veriyorum; Türkiye, İtalya ve Avusturya'daki programlara da başvuracağım.

Başvurularım için sizden bir referans mektubu rica etmek istiyorum. Araştırma tarafımı en iyi bilen kişi sizsiniz. Güçlü bir mektup yazabileceğinizi düşünüyorsanız çok sevinirim; yoğunluğunuz ya da başka bir nedenle uygun değilse de tamamen anlayışla karşılarım.

Hatırlatma olsun diye birlikte yaptığımız işleri kısaca yazıyorum:
- Bitirme projesi (Bahar 2025, üç kişilik ekip): teknik göstergelerden kurulan çok kanallı zaman serileriyle ETF fiyat yönünü tahmin eden SPDPvCNN modeli.
- Sonraki çalışma (Ocak 2026'ya kadar): teknik gösterge görselleri üzerinde ViT, ConvMixer ve MLP-Mixer ile 9 ETF için yön tahmini; 19.000'den fazla S&P 500 haber başlığı üzerinde FinBERT, DistilBERT ve RoBERTa topluluğuyla duygu analizi; 27 dönemlik walk-forward ve purged k-fold ile doğrulama.

Ekte CV'm, İngilizce transkriptim, bitirme raporumuz, başvuracağım programların listesi (son tarihler ve mektubun nasıl gönderileceği) ve kısa bir hatırlatma notu var.

Birkaç pratik bilgi:
- Mektup İngilizce olacak. Çoğu okulda başvuruyu tamamlayınca size e-postayla ayrı bir yükleme bağlantısı gelecek. Her bağlantıyı ayrıca haber vereceğim.
- Bazı okullar (ör. Bochum) mektubu yalnızca gerekirse, Ocak'ta istiyor.
- İlk son tarih [tarih]. Mektubu [15 Aralık] civarında hazır edebilirseniz çok rahat ederim.

Uygun olursanız kısa bir görüşmeye ya da online toplantıya seve seve gelirim.

Vakit ayırdığınız için şimdiden çok teşekkür ederim.

Saygılarımla,
[Ad Soyad]
Özyeğin Üniversitesi Bilgisayar Mühendisliği, 2026
[Telefon]`;

const MAIL_OTHER = `Konu: Yüksek lisans başvurusu için referans mektubu ricası

Sayın [Unvan Ad Soyad],

Sizden [dönem] döneminde [ders adı] dersini aldım ([not]) ve dersin [proje / ödev / sunum] kısmında [ne yaptığını bir cümleyle yaz] üzerinde çalıştım. Temmuz'da mezun oldum; şu an backend developer olarak çalışıyorum ve yüksek lisans başvurularına hazırlanıyorum (Türkiye, Almanya ve İtalya/Avusturya'da bilgisayar bilimleri, yapay zekâ ve veri programları).

Başvurularım için akademik bir referans mektubu istiyorum. Beni yeterince tanıdığınızı ve güçlü bir mektup yazabileceğinizi düşünüyorsanız çok memnun olurum; uygun değilse, lütfen çekinmeden söyleyin.

Ekte CV'm, transkriptim, program tablom ve sizi hatırlatması için bir sayfalık kısa bir not var (derste ve projede neler yaptığım). İlk son tarihler Ocak başında; mektubu [15 Aralık] civarına yetiştirebilirseniz çok rahat ederim. Çoğu portal size e-postayla yükleme bağlantısı gönderecek.

Vaktiniz için şimdiden teşekkür ederim.

Saygılarımla,
[Ad Soyad]`;

const yes = <b className="qa-yes">Evet</b>;
const maybe = (t: string) => <b className="qa-maybe">{t}</b>;
const no = (t: string) => <b className="qa-no">{t}</b>;

export const QA_2026_11_02: QaEntry[] = [
  {
    id: "karlsruhe-belge-gecerlilik",
    title: "Belgelerim Karlsruhe'de geçer mi?",
    q: "Elimdeki belgeler (e-Devlet barkodlu üniversite mezuniyet belgesi, Özyeğin transkripti, MEB lise mezuniyet belgesi, ÖSYM'den alınan YKS puan ve yerleştirme belgeleri) Karlsruhe'de geçer mi?",
    topic: "Başvuru belgeleri",
    asked: "2026-11-02",
    checked: "2026-11-02",
    short:
      "Mezun belgesiyle transkript KIT'in istediği belgeler; e-Devlet barkodu sorun olmaz, ama ikisi de Türkçe: İngilizce sürümünü Özyeğin'den iste, yoksa yeminli çeviri yaptır. Transkriptte ECTS ve imza/mühür görünmüyor. Lise belgesi, YKS puanı ve yerleştirme belgesi yüksek lisans için istenmiyor.",
    body: () => (
      <>
        <p>
          KIT'in sayfaları e-Devlet barkodlu belge veya ÖSYM çıktısı hakkında <b>hiçbir şey yazmıyor</b>; ne kabul ne ret. Yazdığı kural şu: başvuruda sade kopya (PDF tarama) yeterli, noter onayı istemiyor, asıl belgeler kayıtta gösteriliyor. Barkodlu belgeler Türkiye'de ıslak imzalı belgeyle eşdeğer ve çevrimiçi doğrulanıyor; bu yüzden başvuruda sorun beklemiyorum, ama bu KIT'in yazdığı değil, benim yorumum.
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead>
              <tr><th>Belge</th><th>KIT'e yüklenir mi?</th><th>Dikkat</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Mezun belgesi (YÖK, e-Devlet barkodlu)</td>
                <td>{yes}. KIT'in istediği "lisans diploması / mezuniyet belgesi" yerine geçer.</td>
                <td>Türkçe; yeminli çeviri gerekir (aşağıya bak). Üzerinde program adı "(İngilizce)" ve not 2,75 / 4 yazıyor.</td>
              </tr>
              <tr>
                <td>Özyeğin transkripti (14 Eylül 2026, 3 sayfa)</td>
                <td>{yes}, ama eksikleriyle.</td>
                <td>
                  Türkçe. "Kredi" sütunu ECTS demiyor (toplam 240, ECTS ile uyumlu ama yazmıyor). Metin "imza ve mühürle geçerlidir" diyor; PDF'te yalnızca okul logosu var, imza veya mühür görmedim. Not sistemi açıklaması yok.
                </td>
              </tr>
              <tr>
                <td>Lise mezuniyet belgesi (MEB, barkodlu)</td>
                <td>{maybe("Yüksek lisans için istenmiyor")}</td>
                <td>Portalda "Entry qualification (HZB)" alanı var; çıkarsa yüklersin, o zaman çevirt.</td>
              </tr>
              <tr>
                <td>YKS yerleştirme sonucu, YKS puan belgesi</td>
                <td>{no("Gerekmiyor")}</td>
                <td>KIT'in yüksek lisans listesinde yok. Yüklemene gerek yok.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Asıl sorun: dil ve eksikler</h3>
        <ul>
          <li>
            <b>Çeviri.</b> KIT, belge Almanca veya İngilizce değilse yeminli tercüman çevirisi istiyor. İki ana belgen Türkçe. <b>Özyeğin'den İngilizce transkript ve İngilizce mezuniyet belgesi/diploma iste</b>: üniversitenin kendi düzenlediği İngilizce belge çeviri gerektirmez. Vermezlerse yeminli çeviri yaptır.
          </li>
          <li>
            <b>ECTS.</b> KIT kredi alanlarını sayıyor. Transkriptte "ECTS" açıkça yazsın; olmazsa Diploma Supplement iste. Özyeğin'in Diploma Supplement verip vermediğini bilmiyorum.
          </li>
          <li>
            <b>İmza ve mühür.</b> Transkriptin kendisi bunu geçerlilik şartı yazıyor. Dosyayı kendi gözünle aç; imza ve mühür yoksa Özyeğin'den imzalı ve mühürlü (veya barkodlu) sürüm al.
          </li>
          <li>
            <b>Not sistemi.</b> KIT, transkriptte not sistemi açıklaması yoksa okuldan resmi açıklama istiyor (en yüksek not ve geçme notu). Mezun belgesindeki "2,75 / 4" ölçeği gösteriyor ama açıklama yerine geçmez.
          </li>
          <li>
            <b>İngilizce kanıtı.</b> Transkriptte "Programın Öğrenim Dili: İngilizce", mezun belgesinde program adında "(İngilizce)" yazıyor. KIT ise İngilizcenin <i>tek</i> öğretim ve sınav dili olduğunun Diploma Supplement, transkript veya diplomada açıkça yazmasını istiyor. "Öğrenim dili İngilizce" cümlesinin yeterli sayılıp sayılmayacağını bilmiyorum; transkriptte Türk Dili ve Edebiyatı, Atatürk İlkeleri gibi dersler var ve bunların hangi dilde verildiğini bilmiyorum. Emin olmak için KIT'in International Students Office'ine sor; ya da IELTS 6,5 / TOEFL 90 planla (belge kayıt süresi sonuna kadar yetişse yeter).
          </li>
        </ul>

        <h3>Setten eksik olanlar</h3>
        <ul>
          <li><b>Ders içerikleri</b> (syllabus veya Modulhandbuch): KIT zorunlu dersler için istiyor. Özyeğin bölüm sayfasından veya hocalardan derle.</li>
          <li>Diploma Supplement (varsa).</li>
          <li>Çeviriler (ancak İngilizce sürümleri alamazsan).</li>
        </ul>

        <h3>Kayıtta (kabulden sonra)</h3>
        <p>
          KIT kayıtta "orijinal" belge istiyor. Barkodlu belgenin renkli çıktısını, Özyeğin'in imzalı ve mühürlü transkriptini ve varsa diplomanı getir. KIT'in barkodlu belgeyi asıl sayıp saymadığı yazmıyor; başvurmadan önce sormak, kabulden sonra belge peşinde koşmaktan ucuz.
        </p>
      </>
    ),
    unverified: [
      "KIT'in e-Devlet barkodlu belgeyi ve ÖSYM çıktısını asıl belge sayıp saymadığı: hiçbir sayfada geçmiyor. 'Sorun beklemiyorum' benim yorumum.",
      "PDF'lerin metnini ve gömülü görsellerini çıkardım; sayfaları görüntüye çeviremedim. Transkriptte yalnızca okul logosu görseli var; vektör olarak çizilmiş bir imza veya mühür olabilir. Dosyaya kendin bak.",
      "Özyeğin'in 'Kredi' sütununun ECTS olduğu: toplam 240 buna işaret ediyor ama belgede yazmıyor. Özyeğin'in İngilizce transkript ve Diploma Supplement verip vermediği de bilinmiyor.",
      "'Öğrenim dili İngilizce' ifadesinin KIT'in 'tek öğretim dili' şartını karşılayıp karşılamadığı. Ayrı bir öğretim dili yazısının (MOI letter) sayılıp sayılmadığı da; KIT yalnızca Diploma Supplement, transkript ve diplomayı sayıyor.",
      "Yeminli çevirinin Türkiye'de mi Almanya'da mı yemin etmiş tercümandan olması gerektiği: KIT yazmıyor.",
      "Portalın lise belgesini (HZB) yüksek lisans başvurusunda zorunlu tutup tutmadığı: bilgi yalnızca İnşaat Mühendisliği bölümünün yardım sayfasından; portal açılmadı.",
    ],
    sources: [
      { label: "KIT International – Application for Master Studies", url: "https://www.intl.kit.edu/istudies/9074.php" },
      { label: "KIT International – FAQ (kopya, çeviri, kayıt)", url: "https://www.intl.kit.edu/istudies/7392.php" },
      { label: "KIT Computer Science M.Sc. (İngilizce kanıtı)", url: "https://www.sle.kit.edu/english/vorstudium/master-computer-science.php" },
      { label: "KIT İnşaat, Geo ve Çevre Bilimleri bölümü – başvuru portalı rehberi (HZB/MZB; bölüm düzeyinde)", url: "https://www.bgu.kit.edu/english/4396.php" },
    ],
  },
  {
    id: "karlsruhe-belgeler",
    title: "KIT başvurusu için gereken belgeler",
    q: "Karlsruhe'de bilgisayar bilimleri veya veri bilimi yüksek lisansına başvurmak için hangi belgeler gerekecek?",
    topic: "Başvuru belgeleri",
    asked: "2026-11-02",
    checked: "2026-11-13",
    short:
      "Karlsruhe'yi KIT olarak aldım. Başvuru KIT'in kendi online portalından (uni-assist yok); belgeler sade kopya (PDF) yüklenir, noter onayı ve apostil istenmiyor. İki program için de diploma, kredili transkript, varsa Diploma Supplement, zorunlu ders içerikleri, sınav hakkının düşmediğine dair beyan ve İngilizce kanıtı gerekiyor; CDS ayrıca doldurulmuş erişim kontrol formu (Formblatt) istiyor. Türk lisansıyla GRE yok; 2026 yönetmeliklerinde referans ve niyet mektubu zorunlu değil.",
    body: () => (
      <>
        <p className="callout">
          <b>Hangi Karlsruhe?</b> KIT (Karlsruher Institut für Technologie) aldım; kayıtlarda Karlsruhe'den yalnızca o var ve iki İngilizce programı sana uyuyor: <P k="kit/computer-science" /> ve <P k="kit/computational-and-data-science" />. Hochschule Karlsruhe'yi (HKA) kastettiysen söyle; o ayrı bir okul ve uygulamada yok.
        </p>

        <h3>Başvuruda yüklenecekler</h3>
        <p>Belge listesi iki program için aynı; farklı olan yer satırda yazıyor. Başvuru <U id="kit" /> portalından, belgeler PDF; postayla kopya gönderilmiyor.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead>
              <tr><th>Belge</th><th>Ne istiyor</th><th>Kaynak</th></tr>
            </thead>
            <tbody>
              <tr><td>Lisans diploması</td><td>Orijinal dilinde ve resmi çevirisiyle. Henüz mezun değilsen öğrenci belgesi ve beklenen mezuniyet tarihi yeterli; sen Temmuz'da mezun oldun.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Transkript</td><td>Tüm dersler, içerik ve kapsam bilgisiyle (kredi veya haftalık saat), orijinal dilinde ve resmi çevirisiyle. Transkriptte not sistemi açıklaması yoksa okuldan resmi açıklama ver: en yüksek not ve mezuniyet için asgari not. Genel not belgesi alamazsan transkript yeter; KIT ortalamayı kendisi hesaplıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Diploma Supplement</td><td>Okul veriyorsa ekle.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Ders içerikleri</td><td>Program sayfasında sayılan zorunlu dersler için kapsamlı ders içerikleri (Modulhandbuch gibi). Komite dersleri kredi alanlarına kendisi yerleştiriyor; içerikler eşleşmeyi belirliyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>CDS erişim formu ve sınav hakkı beyanı</td><td>Yalnızca <b>Veri Bilimi (CDS)</b> için zorunlu: doldurulmuş <i>Formblatt zur Überprüfung der Zugangsvoraussetzungen</i> (2026-AB-039 § 3 Abs. 2 Nr. 2). Ayrıca her iki programda önceki sınav hakkının kesin biçimde düşmediğine dair beyan isteniyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>İngilizce kanıtı</td><td>Aşağıda.</td><td><Src k="resmi" /></td></tr>
              <tr><td>GRE / GATE</td><td><b>İki programda da gerekmiyor.</b> Bilgisayar Bilimleri (2026-AB-046 § 5 Abs. 1 Nr. 2): AEA veya Lizbon Sözleşmesi ülkelerinden mezunlar muaf; KIT'in 01.05.2026 tarihli resmi GRE/GATE/GMAT PDF'i Türkiye'yi (<i>Turkey / Türkei</i>) açıkça muaf sayıyor. Veri Bilimi (2026-AB-039 §§ 3 ve 5 ile aynı PDF): GRE, GATE veya GMAT şartı hiç yok.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Referans, niyet mektubu, CV</td><td><b>Zorunlu değil.</b> Hem CS (2026-AB-046 § 3) hem CDS (2026-AB-039 § 3) yönetmelikleri ile ZIO (§§ 4–5) zorunlu belgeleri tüketici biçimde sayıyor; ikisinde de referans veya niyet mektubu yok. KIT SSS yalnızca "(isteğe bağlı)" olarak anıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Staj belgesi</td><td>Yalnızca bazı programlarda; iki sayfada da geçmiyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>APS belgesi</td><td>Yalnızca Çin, Vietnam ve Hindistan başvurularında. Türkiye'den gerekmez.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Noter onayı, apostil</td><td>İstenmiyor: 2026 CS/CDS yönetmelikleri (§ 3 Abs. 2) ve SSS başvuruda yalnızca sade kopya (PDF) istiyor; asıllar kayıtta sunulabiliyor. Resmi onay merci kurallarını anlatan <i>Amtliche Beglaubigungen</i> (3930.php) yalnız onaylı kopya gereken haller için; apostil hiçbir yönetmelikte ve KIT sayfasında geçmiyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Çeviri</td><td>Belge Almanca veya İngilizce değilse yeminli tercüman çevirisi; yüklenen, çevirinin taramasıdır. İngilizce düzenlenmiş belgeyi çevirmene vermen gerekmez. (Not: ZIO § 4 Abs. 4 ve CDS 2026-AB-039 § 3 Abs. 2 metni Almanca çeviriden söz etse de canlı KIT SSS Almanca veya İngilizce çeviriyi açıkça kabul ediyor.)</td><td><Src k="resmi" /></td></tr>
              <tr><td>Pasaport, kimlik</td><td>Başvuru sayfalarında geçmiyor. Kayıtta pasaport ve öğrenci vizesi lazım.</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>İngilizce kanıtı</h3>
        <ul>
          <li>
            <b>Sınav gerekmeyen yol:</b> lisans, İngilizceyi <i>tek</i> öğretim ve sınav dili olarak yaptıysa ve bu <b>Diploma Supplement'ta, transkriptte veya diplomada açıkça yazıyorsa</b> ayrı sınav yok (CDS 2026-AB-039 § 5 Abs. 1 Nr. 4 okul yönetiminin onayıyla İngilizce ortaöğretim diplomasını da ekliyor). Özyeğin'in kendi İngilizce muafiyet kuralı KIT için geçerli değil; KIT belgenin üstündeki cümleye bakıyor. Özyeğin belgelerinde böyle bir cümle olup olmadığını görmedim, kendi belgelerine bak.
          </li>
          <li>
            <b>Sınavla:</b> IELTS en az 6,5 ve hiçbir bölüm 5,5'in altında değil; TOEFL iBT 90 (kurumsal kod <b>0683</b>); Cambridge B2 First, C1, C2; UNIcert II; PTE Academic 58,5 (bölüm asgarileri sayfada); TOEIC. Sınavların süresi dolmuş sayılmıyor. İlgili ayrıntılar için <Link to="/soru-cevap?s=ielts-muafiyet">IELTS muafiyeti</Link> ve <Link to="/soru-cevap?s=toefl-mi">TOEFL mı IELTS mi</Link> cevaplarına bak.
          </li>
          <li>
            <b>Zaman:</b> Sayfalar belgenin tercihen başvuruda, en geç kayıt süresi sonunda verilmesini istiyor. Belge başvuru gününe yetişmezse, İngilizce bildiğini geçici olarak gösterirsen kabul edilebilirsin; asıl belge kabul mektubundaki kayıt tarihine kadar gelmeli. Gerekçeli uzatma, ders dönemi başlamadan bir güne kadar.
          </li>
        </ul>

        <h3>Başvurmadan önce kontrol et</h3>
        <ul>
          <li>
            <b>Bilgisayar Bilimleri, kredi alanları.</b> Doğrudan seçime girmek için kuramsal bilgisayar bilimi 15, uygulamalı bilgisayar bilimi 30, bilgisayar mühendisliği 8 ve matematik 25 kredi lazım. Ders içeriklerin bu alanlara nasıl yerleşecek diye transkriptini önceden bölüme gönderebilirsin: sayfa, doğrudan kabul için yeterli olup olmadığını öğrenmek üzere güncel transkriptle <code>admissions@informatik.kit.edu</code> adresine yazmanı öneriyor.
          </li>
          <li>
            <b>Mülakat yolu.</b> Bir alanda eksik varsa (diğer üçünde 15 / 20 / 6 / 20 kredi) İngilizce mülakat var. Önceden bölüm sayfasıyla program özeti çelişiyor gibi görünse de <b>28.04.2026 tarihli yeni CS yönetmeliği (2026-AB-046 § 3 Abs. 2 Nr. 4 ve § 5 Abs. 1 Nr. 3 b) bb)) şartı hukuken kesinleştirdi:</b> mülakata davet için üniversiteden mezuniyet yılının <b>en iyi %10'unda</b> olunduğunu gösteren (ıslak/elektronik imzalı veya Nitelikli Elektronik İmzalı / QES) resmi belge sunmak zorunlu. GNO'n 2,75; bu belgeyi alabileceğini bilmediğim için mülakat yoluna güvenme, dört alanı doldurmaya bak.
          </li>
          <li>
            <b>Veri Bilimi (CDS), kredi şartı.</b> Temel matematikten 20, ayrıca üç alandan birinde 40 ve diğer ikisinde 12'şer kredi (uygulamalı matematik; bilgisayar bilimi; doğa, mühendislik veya iktisat bilimi). En az 6 kredilik bitirme tezi. CS mezunu için asıl risk üçüncü alanda (doğa, mühendislik veya iktisat) 12 krediye ulaşmak. 12 krediye kadar eksik şartlı kabulle telafi edilebilir, ama hak değil, komisyon takdiri.
          </li>
        </ul>

        <h3>Son günler</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead>
              <tr><th>Program</th><th>Yaz 2027</th><th>Kış 2027-28</th><th>Tarih</th></tr>
            </thead>
            <tbody>
              <tr><td><P k="kit/computer-science">Bilgisayar Bilimleri</P></td><td className="num">Portal 1 Ara 2026; son gün 15 Oca 2027</td><td className="num">15 Haz 2027</td><td><span className="pill kesin">kesin</span></td></tr>
              <tr><td><P k="kit/computational-and-data-science">Veri Bilimi (CDS)</P></td><td className="num">Portal 1 Ara 2026; AB dışı son gün 15 Oca 2027</td><td className="num">AB dışı 15 Tem 2027</td><td><span className="pill kesin">kesin</span></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Kabulden sonra, kayıtta</h3>
        <p>
          Bunlar başvuruda değil, kabul mektubundan sonra lazım; ama baştan bil ki çeviri ve belgeler zamanında hazır olsun. Canlı uluslararası kayıt sayfası (<i>12708.php</i>) ve ZIO (<i>2025-AB-060 §§ 10–11</i>) adımları netleştiriyor; kabul mektubundaki süre ve liste bağlayıcıdır:
        </p>
        <ul>
          <li>Kayıt son tarihinden önce portalda <i>"Apply for enrollment"</i> → <i>"Accept"</i> adımını onaylamak ve imzalı kayıt başvuru formunu (<i>Antrag auf Einschreibung</i>; yurt dışındaysan Almanya adresi boş bırakılır) yüklemek.</li>
          <li><b>Yeni çıkan mezuniyet ve dil belgeleri (varsa) ile asıl belgeler:</b> başvurudan sonra düzenlendiyse taramalarını yükle. ZIO § 10 Abs. 4–11 uluslararası adaylardan IStO'da şahsen asıl ibrazı isteyebilse de canlı <i>12708.php</i> sayfası işlemlerin zorunlu şahsen görüşme olmadan portal yüklemesiyle yürütüldüğünü yazıyor (kayıt sonrası Almanya'da asılları hazır bulundur).</li>
          <li><b>Sağlık sigortası elektronik bildirimi (<i>Meldegrund 10 / M10</i>):</b> yasal Alman sağlık sigortası kurumunun (TK, AOK, DAK, BARMER vb.) doğrudan KIT'e gönderdiği M10 bildirimi (özel sigorta seçtiysen yasal kurumdan muafiyet bildirimi).</li>
          <li><b>Ödeme dekontu:</b> dönem katkı payı (184 €) ile AB dışı eyalet ücretinin (1.500 €) havale dekontu (Alman banka hesabın varsa SEPA onayı).</li>
          <li>Almanya'da daha önce okumadıysan <i>Exmatrikulationsbescheinigung</i> yerine son transkript; giriş ve oturum için geçerli pasaport ile öğrenci vizesi veya oturum izni.</li>
        </ul>
      </>
    ),
    unverified: [
      "Özyeğin diploması ve transkriptinde İngilizcenin tek öğretim dili olduğunun yazıp yazmadığı ve Özyeğin'in Diploma Supplement verip vermediği. Belgelerin kendisi görülmedi.",
      "Başvuru portalının kendisi açılmadı (Bilgisayar Bilimleri ve Veri Bilimi portalı 1 Aralık 2026'da açılıyor). Portaldaki yükleme alanları bu sayfalardaki listeden farklı olabilir.",
      "Avrupa Konseyi (coe.int) Cloudflare engeli ve UNESCO imza sayfası görsel CAPTCHA verdiği için doğrudan uluslararası Lizbon Sözleşmesi imza tablosu açılamadı; ancak Türkiye'nin muafiyeti KIT'in 01.05.2026 tarihli resmi GRE/GATE/GMAT PDF'inde 'Turkey / Türkei' satırıyla doğrudan doğrulandı.",
    ],
    sources: [
      { label: "KIT International – Application for Master Studies", url: "https://www.intl.kit.edu/istudies/9074.php" },
      { label: "KIT International – FAQ (kopya, çeviri, TOEFL kodu 0683, erteleme)", url: "https://www.intl.kit.edu/istudies/7392.php" },
      { label: "KIT International – Enrollment for international Bachelor and Master Students", url: "https://www.intl.kit.edu/istudies/12708.php" },
      { label: "KIT International – GRE, GATE or GMAT Requirement at KIT (01.05.2026, PDF)", url: "https://www.intl.kit.edu/download/GRE,%20GATE%20or%20GMAT%20Requirement%20at%20KIT.pdf" },
      { label: "KIT Computer Science M.Sc. (program sayfası)", url: "https://www.sle.kit.edu/english/vorstudium/master-computer-science.php" },
      { label: "KIT – CS Zugangs- und Auswahlsatzung (2026-AB-046, PDF)", url: "https://www.sle.kit.edu/downloads/AmtlicheBekanntmachungen/2026-AB-046.pdf" },
      { label: "KIT Computational and Data Science M.Sc. (program sayfası)", url: "https://www.sle.kit.edu/english/vorstudium/master-computational-data-science.php" },
      { label: "KIT – CDS Zugangssatzung (2026-AB-039, PDF)", url: "https://www.sle.kit.edu/downloads/AmtlicheBekanntmachungen/2026-AB-039.pdf" },
      { label: "KIT – Zulassungs- und Immatrikulationsordnung / ZIO (2025-AB-060, PDF)", url: "https://www.sle.kit.edu/downloads/AmtlicheBekanntmachungen/2025-AB-060.pdf" },
      { label: "KIT – Amtliche Beglaubigungen (3930.php)", url: "https://www.sle.kit.edu/vorstudium/amtlichebeglaubigungen.php" },
      { label: "KIT Informatik – Admission Master Computer Science", url: "https://www.informatik.kit.edu/english/14346.php" },
    ],
  },
  {
    id: "referans-mektubu",
    title: "Referans mektubu nasıl istenir?",
    q: "Bazı üniversiteler hocalardan referans mektubu istiyor. Birkaç hocamdan almak istiyorum: biri bitirme projemi yaptığım Emre Sefer, diğerine karar veremedim. Nasıl bir referans mektubu almalıyım, istemek için nasıl bir mail atmalıyım?",
    topic: "Başvuru belgeleri",
    asked: "2026-11-02",
    checked: "2026-11-13",
    short:
      "Referans şartı kayıtlı programların çoğu 2 referans istiyor; 3 hoca ayarla: Emre Sefer ana referans, ikincisi senin notunun ve katılımının iyi olduğu, Sefer'den farklı alandan bir hoca, üçüncüsü yedek. Mektup 'iyi öğrenci' demekle kalmasın, somut örnek içersin. Ocak başı son günler için hocalara hemen yaz, mektubu Aralık ortasına iste. Almanya'daki programlarının çoğu referans istemiyor; Türkiye ve Erasmus Mundus istiyor.",
    body: () => (
      <>
        <h3>Programlar kaç referans istiyor?</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead>
              <tr><th>Okul / program</th><th>Referans şartı</th><th>Kayıt tarihi</th></tr>
            </thead>
            <tbody>
              <tr className="qa-group"><td colSpan={3}>Türkiye</td></tr>
              <tr><td><U id="bilkent" /></td><td>2 referans, niyet mektubu</td><td className="num">13 Kas</td></tr>
              <tr><td><U id="odtu" /></td><td>2 referans, niyet mektubu</td><td className="num">13 Kas</td></tr>
              <tr><td><U id="hacettepe" /></td><td>Bilgisayar Müh. (İngilizce): 2 referans (kapalı zarfta mülakata götürülür)</td><td className="num">13 Kas</td></tr>
              <tr><td><U id="tobb" /></td><td>2 referans, niyet mektubu</td><td className="num">26 Eyl</td></tr>
              <tr><td><U id="sabanci" /> (tezli)</td><td>2 referans, <b>ikisi de öğretim üyesi</b>. Başvuru tamamlanınca hocalara yükleme bağlantısı gidiyor; mektup son günden sonra 3 gün içinde. Adayın kendi yüklediği mektup geçersiz. <Src k="resmi" /></td><td className="num">10 Kas</td></tr>
              <tr><td><U id="itu" /></td><td>En az 2 referans, <b>biri akademik</b></td><td className="num">13 Kas</td></tr>
              <tr><td><U id="koc" /></td><td>En az 2 referans</td><td className="num">13 Kas</td></tr>
              <tr><td><U id="ozu" /></td><td>Bahar 2026-27 ilan sayfasında referans geçmiyor (sınav, dil belgesi, mülakat var). <Src k="resmi" /></td><td className="num">10 Kas</td></tr>
              <tr><td><U id="boun" /></td><td>En az 2 referans (başvuru gönderilince hakem adresi değişmez; Bilgisayar Müh. BÜ Bilgisayar Müh. öğrenci/mezunlarından istemez). <Src k="resmi" /></td><td className="num">13 Kas</td></tr>
              <tr><td><U id="gsu" /></td><td>İlanda referans şartı belirtilmiyor. <Src k="resmi" /></td><td className="num">13 Kas</td></tr>
              <tr className="qa-group"><td colSpan={3}>Almanya</td></tr>
              <tr><td><U id="saarland" /></td><td>2 değerlendirme formu; hocalara sistemden e-posta gidiyor, isterlerse ayrıca mektup yüklüyorlar. En az biri akademik. Başvuru ancak iki form da dolunca tamamlanmış sayılıyor. <b>Ama GNO alt sınırı 3,00 ve sınıfın ilk %10'u</b>; 2,75 ile şartı karşılamıyorsun. <Src k="resmi" /></td><td className="num">10 Kas</td></tr>
              <tr><td><U id="goethe" /> (MSQ)</td><td>Değerlendirme (referans) mektupları; ilgili turun son gününe kadar</td><td className="num">24 Eki</td></tr>
              <tr><td><U id="bochum" /></td><td>Başvuruda yalnızca iki öğretim üyesinin <b>kurumsal e-posta adresi</b>. Mektup yalnızca belgeler yetmezse isteniyor, en erken Ocak'ta (yaz dönemi için Mayıs'ta). <Src k="resmi" /></td><td className="num">10 Kas</td></tr>
              <tr><td><U id="rptu" /> (Actuarial and Financial Mathematics)</td><td>En az iki tavsiye mektubu</td><td className="num">24 Eki</td></tr>
              <tr><td><U id="konstanz" /> (Mathematical Finance)</td><td>Bir akademisyenden tavsiye mektubu</td><td className="num">5 Kas</td></tr>
              <tr><td>Diğer Alman okulları</td><td>Kayıtlarda referans şartı yok; bakılmadı</td><td className="num">—</td></tr>
              <tr className="qa-group"><td colSpan={3}>İtalya ve Avusturya</td></tr>
              <tr><td><U id="polito" /></td><td>İsteğe bağlı: GRE, referans, niyet mektubu veya iş belgesinden en fazla biri</td><td className="num">kayıt</td></tr>
              <tr><td><U id="sapienza" /></td><td>Referans mektubu isteğe bağlı</td><td className="num">kayıt</td></tr>
              <tr><td><U id="wu" /> (Quantitative Finance)</td><td>GMAT/GRE ve/veya ilgili alandan tavsiye mektupları; hiçbiri tek başına zorunlu değil</td><td className="num">kayıt</td></tr>
              <tr><td>Diğer İtalyan ve Avusturya programları</td><td>Kayıtlarda referans şartı yok; bakılmadı</td><td className="num">—</td></tr>
              <tr className="qa-group"><td colSpan={3}>Burslar</td></tr>
              <tr><td><Link to="/burs/erasmus-mundus">Erasmus Mundus</Link></td><td>Genelde 2 akademik referans (EDISS, IMLEX, MIR, SMACCs, NeuroData; EMAI'de burs adayına 2). EMECS işverenden mektubu da sayıyor; Imaging 1 istiyor; DEAI, CYBERSURE ve CoDaS'ta isteğe bağlı; MultiCoM istemiyor. IFROS ve SMACCs'ta hoca mektubu sistemden kendisi yüklüyor.</td><td className="num">kayıt</td></tr>
            </tbody>
          </table>
        </div>
        <p className="hint">
          Tarih sütunu, uygulamadaki okul kaydının <code>verifiedAt</code> değeridir. "10 Kas" yazanların resmi sayfasını 10 Kasım 2026'da yeniden okudum; diğerleri kayıttan.
        </p>
        <p className="callout">
          <b>Kabul mektubu referans mektubu değildir.</b> İTÜ Bilgisayar Mühendisliği'nde ve Hacettepe'de çalışmak istediğin öğretim üyesinden ayrıca kabul mektubu gerekiyor. Onu kendi hocalarından değil, o okuldaki hocadan alırsın.
        </p>

        <h3>Kimden almalısın?</h3>
        <ul>
          <li>
            <b>1. Emre Sefer (ana referans).</b> Bitirme danışmanın olduğu için seni çalışırken görmüş. Mektup projeyi, senin payını, ne kadar bağımsız çalıştığını ve ne zorluk aştığını yazabilir. Bu, en güçlü mektup olacak. Bitirme raporu (CS 402, "Commodity Price Prediction Using Technical Analysis and Deep Learning", Bahar 2025, üç kişilik ekip) ve CV'ndeki Şubat 2025 – Ocak 2026 arası finansal veri bilimi çalışması onun anlatabileceği iki iş. Kariyer notlarına göre bu çalışma da onunla yapıldı (ETF fiyat tahmini, duygu analizi); e-postada ikisini birlikte an.
          </li>
          <li>
            <b>2. İkinci hoca.</b> Sırayla şunlara bak:
            <ul>
              <li><b>Seni adınla tanıyan:</b> ofis saatine gelmişsindir, ders asistanlığı, proje, staj veya ödev sonrası konuşmuşsundur. "Derste vardı" yetmez; hoca üç somut olay yazabilmeli.</li>
              <li><b>Notun ve performansın iyi olduğu ders.</b> GNO'n 2,75, yani transkript tek başına seni yeterince anlatmıyor. İlgili bir derste iyi not alıp ödevde ya da projede öne çıkmış olman, mektupta GNO'nun söylemediğini söyler.</li>
              <li><b>Sefer'den farklı bir alan.</b> İki mektup aynı projeyi anlatırsa ikincisi fazlalık olur. Başka bir yönünü (örneğin sistemler, yazılım mühendisliği, veritabanı) gören bir hoca mektubu tamamlar.</li>
              <li><b>Özyeğin'de hâlâ görevde ve kurumsal e-postası olan.</b> Bazı portallar mektubu yalnızca kurumsal adresten kabul ediyor (Bochum gibi).</li>
              <li><b>Unvan ikinci planda.</b> Seni tanıyan bir doçent, seni hatırlamayan bir profesörden iyi mektup yazar.</li>
            </ul>
          </li>
          <li>
            <b>3. Yedek.</b> Çalıştığın yerdeki yöneticin mesleki referans olabilir. Akademik referansın yerine geçmez: Sabancı tezli programlarda iki öğretim üyesi, Bochum iki öğretim üyesi istiyor; İTÜ ve Saarland'da yalnızca ikinci sıraya girer. Erasmus Mundus'ta EMECS işverenden mektubu açıkça kabul ediyor. Üçüncü bir hoca varsa o daha iyi.
          </li>
        </ul>
        <p>
          İkinci hocaya karar veremiyorsan şu üç soruyu listendeki her hoca için cevapla: <i>Bu hoca benim hakkımda üç somut şey yazabilir mi? Notum ve katılımım yeterince güçlü muydu? Hâlâ Özyeğin'de mi?</i> Üçüne de "evet" diyebildiğin hoca ikincin olsun. Hiçbiri yoksa yazmadan önce ofis saatine gidip konuş; tanışıklığı bir ziyaret kurar.
        </p>

        <h3>Nasıl bir mektup?</h3>
        <ul>
          <li><b>Somut olsun, genel olmasın.</b> "Çalışkan ve zeki bir öğrenci" her mektupta var. İşe yarayan: hangi derste veya projede tanıdığı, ne yaptığın, hangi sorunu nasıl çözdüğün, grubun neresinde olduğun (ör. "bu yıl tanıdığım en iyi birkaç öğrenciden biri").</li>
          <li><b>Hocanın bildiği şeyleri yazsın:</b> analitik düşünme, bağımsız çalışma, iletişim, yüksek lisans ve araştırma potansiyeli. Hocanın göremediği bir şeyi (örneğin işteki performansını) yazmasını bekleme.</li>
          <li><b>GNO'yu hoca açıklamak zorunda değil.</b> Ama notların göstermediği güçlü yönün mektupta varsa ve gerçekse (ör. sonraki yarıyıllarda yükselişin, projedeki üstün çalışman), hocaya bunu hatırlat.</li>
          <li><b>Dil:</b> programların çoğu İngilizce; mektubu İngilizce iste. Türk okullarının Türkçe mektubu kabul edip etmediği kayıtlarda yok.</li>
          <li><b>Hoca "taslağı sen hazırla" derse</b> gerçeğe bağlı kal ve hocanın düzeltmesine açık yaz; hoca kendi cümleleriyle düzeltip imzalamalı. Kendin istemeden taslak yazma.</li>
          <li><b>Portalda "mektubu görmek istiyor musun?" sorusu çıkarsa</b> görmeyeceğini seç. Bu, hocanın çekinmeden yazmasını sağlar ve okul mektubu daha güvenilir sayar.</li>
        </ul>

        <h3>Ne zaman?</h3>
        <ul>
          <li>Bugün 2 Kasım. En erken son günler Ocak başında (Erasmus Mundus burs turları: CYBERSURE 4, CoDaS 5, EDISS 12 Ocak). Hocaları yılbaşı ve final dönemi sıkıştırıyor; <b>bu hafta yaz, mektubun hazır olma tarihi olarak 15 Aralık civarını ver.</b></li>
          <li>Hocalara bir <b>tablo</b> ver: program, son tarih, mektubun nasıl yükleneceği (portal bağlantısı mı, form mu, kendi gönderdiği PDF mi). Birden fazla programa başvuruyorsan tek e-postada hepsini göster.</li>
          <li><b>Hatırlatma:</b> son günden 2 hafta ve 1 hafta önce kısa, nazik birer e-posta. Hoca yazınca teşekkür et, sonucu bildir.</li>
          <li>Hocalar çoğu portalda kendilerine e-postayla gelen bağlantıdan yüklüyor; <b>önceden "e-posta gelecek" diye haber ver</b>, yoksa spam'e düşebilir.</li>
        </ul>

        <h3>Hocaya e-posta</h3>
        <p>
          Üç kural: (1) <b>"Güçlü bir mektup yazabilir misiniz?"</b> diye sor; hocaya nazik bir çıkış verir. Zayıf bir mektup, mektup olmamasından daha kötüdür. (2) Konu satırı açık olsun ve hocanın <b>kurumsal adresine</b> yaz. (3) Ekte tüm belgeleri ver ki hoca sana tek bir soru sormak zorunda kalmasın.
        </p>
        <p><b>Emre Sefer için</b> (tanışıklığınız iyi olduğundan daha kısa ve sıcak; "Merhaba Emre Hocam" yerine "Sayın Hocam" da yazabilirsin):</p>
        <pre className="qa-mail">{MAIL_SEFER}</pre>
        <p><b>İkinci hoca için</b> (seni nereden tanıdığını hatırlatan kısım önemli):</p>
        <pre className="qa-mail">{MAIL_OTHER}</pre>
        <h3>Hocaya vereceğin bir sayfalık not</h3>
        <ul>
          <li>Hocanın seni nasıl tanıdığı (ders, dönem, proje, asistanlık) ve aldığın not.</li>
          <li>Onunla yaptığın en iyi iş: ne yaptın, hangi sonucu aldın (bir iki cümle ve varsa sayı).</li>
          <li>Mektupta işe yarayacağını düşündüğün iki üç nokta (ör. bağımsız çalışman, zor bir hatayı çözmen, yeni bir araç öğrenmen).</li>
          <li>Başvuracağın alan ve neden (iki cümle). Niyet mektubu taslağın varsa ekle.</li>
        </ul>
      </>
    ),
    unverified: [
      "Diğer Alman okulları, İtalya ve Avusturya programlarının referans şartı uygulamadaki kayıtlarda yok; sayfalar açılmadı. Özyeğin'in ilan sayfası referanstan söz etmiyor, ama başvuru sistemi açılmadı.",
      "Türk üniversitelerinin referans sayıları ve teslim yöntemleri (ODTÜ, Boğaziçi, Hacettepe, İTÜ, Bilkent, Koç, GSÜ) 13 Kasım 2026'da resmi sayfalarından yeniden doğrulandı; TOBB ETÜ 10 Kasım, Saarland ve Bochum 10 Kasım kontrolündendir. Goethe MSQ için sayfa bağlantısı aşağıya eklenmedi.",
      "Erasmus Mundus satırı program kayıtlarından; bu soru için program sayfaları yeniden açılmadı.",
      "Türk okullarının Türkçe referans mektubu kabul edip etmediği (İTÜ ve ODTÜ dışında çoğu ilan dil belirtmiyor).",
      "Portalın 'mektubu görmek istiyor musun?' sorusunun hangi okulda çıktığı. Erasmus Mundus programlarında referansın nasıl yüklendiği programdan programa değişiyor.",
      "Mektup içeriği ve zamanlama önerileri genel başvuru pratiğidir, resmi bir kaynağa dayanmaz.",
    ],
    sources: [
      { label: "Bilkent MFBE – Application Requirements", url: "https://mfbe.bilkent.edu.tr/?page_id=17" },
      { label: "ODTÜ Enformatik – Application Requirements", url: "https://ii.metu.edu.tr/application-requirements" },
      { label: "Boğaziçi – Lisansüstü Programlara Başvuru Belgeleri", url: "https://adaylar.bogazici.edu.tr/tr-TR/Sayfa/BasvuruBelge/Lisansustu" },
      { label: "Hacettepe FBE – 2026-27 Güz Başvuru Koşulları (PDF)", url: "https://fs.hacettepe.edu.tr/fenbilimleri/dosyalar/basvuru_kontenjan_kesinkayit/26-27guzbasvurukosullari25.pdf" },
      { label: "İTÜ – T.C. vatandaşı lisansüstü başvurusu", url: "https://www.sis.itu.edu.tr/onkayitlar/lisansustu/basvuru/tc-vatandasi.php" },
      { label: "TOBB ETÜ FBE – Başvuru Bilgileri", url: "https://www.etu.edu.tr/tr/enstitu/fen-bilimleri-enstitusu/basvuru-bilgileri" },
      { label: "Sabancı – Graduate Applications Requirements 2026-27", url: "https://www.sabanciuniv.edu/en/academic/admissions/graduate-applications-requirements" },
      { label: "Koç GSSE – Application Requirements", url: "https://gsse.ku.edu.tr/en/application/application-requirements/" },
      { label: "Saarland Informatics Campus – Application Guide", url: "https://saarland-informatics-campus.de/en/studium-studies/master-english/application-guide/" },
      { label: "Bochum Informatik – MSc Computer Science başvurusu (SSS dahil)", url: "https://informatik.rub.de/en/studies/application/msc-cs/" },
      { label: "Özyeğin FBE – Application and Admission", url: "https://www.ozyegin.edu.tr/en/graduate-school-engineering-and-science/application-and-admission" },
    ],
  },
  {
    id: "referans-ne-zaman",
    title: "Referans mektubu ne zaman istenmeli?",
    q: "Master Atlası'nda çok program var ve hangisine başvuracağıma karar vermedim; hangi okulun nasıl bir portalı olduğunu da bilmiyorum. Hocalardan referans mektubunu şimdi mi istemeliyim, başvuru portalları açılınca mı?",
    topic: "Başvuru belgeleri",
    asked: "2026-11-02",
    checked: "2026-11-13",
    short:
      "Şimdi iste, ama yalnızca \"yazar mısınız?\" kısmını: hocanın evet demesini, belgeleri ve bir tarih sözünü bugün al. Portala hocanın e-postasını girmek ve yükleme bağlantısı, listen netleşince gelir. Bahar 2027'de Türkiye'ye başvuracaksan Sabancı 27 Kasım, Koç 5 Aralık'ta kapanıyor; mektup 3–4 hafta içinde hazır olmalı.",
    body: () => (
      <>
        <p className="callout">
          <b>Referansın iki parçası var.</b> (1) Hocadan söz almak ve malzemeyi vermek: <b>bunu şimdi yap.</b> (2) Mektubun bir portala girmesi: çoğu portal hocaya kendi bağlantısını e-postayla yollar ve bu, ancak sen hocanın adresini o portala girdikten sonra olur. <b>Bunu listen netleşince yaparsın.</b>
        </p>

        <h3>Neden şimdi?</h3>
        <ul>
          <li><b>Bazı pencereler haftalar içinde kapanıyor.</b> Aşağıdaki tabloda bahar 2027 için Türkiye'nin ilk son günleri 22 Kasım'dan başlıyor. Bu dönemi düşünüyorsan hoca için kalan süre 3–5 hafta.</li>
          <li><b>Hocalar Aralık sonunda ve yılbaşında sıkışıyor.</b> Uygulamadaki yapılacaklar listesi mektubu son günden en az 4–6 hafta önce istemeyi öneriyor.</li>
          <li><b>Şimdi sorman bir şeyi taahhüt ettirmez.</b> Hocaya "listem kesin değil, kesinleşince tek e-postada göndereceğim" diyebilirsin. Aynı malzeme (CV, transkript, bitirme raporu) 2 programda da 10 programda da işe yarar.</li>
          <li><b>Mektup bir kez yazılıp birçok yere gidebilir.</b> Hocaya programa özel olmayan bir sürüm yeterli olduğunu, gerekirse bir cümlelik değişiklik isteyeceğini söyle. Bazı portallar kendi formunu dolduruyor (Saarland); onlar için hoca ayrıca doldurur.</li>
        </ul>

        <h3>Şimdi yap</h3>
        <ul>
          <li>Hocaya kısa bir e-posta: yazıp yazamayacağını sor, belgeleri ekle (CV, transkript, bitirme raporu, bir sayfalık hatırlatma notu), listenin henüz kesin olmadığını dürüstçe yaz.</li>
          <li>Mektubun hazır olma tarihi için hocayla bir söz al (15 Aralık gibi).</li>
          <li>Hocaların kurumsal e-posta adreslerini ve unvanlarını bir yere yaz. Portallar bunları ister.</li>
        </ul>
        <p>İlk e-postadaki program paragrafını şununla değiştir:</p>
        <pre className="qa-mail">{MAIL_NOT_FINAL}</pre>

        <h3>Liste netleşince yap</h3>
        <ul>
          <li>Hocaya program, son tarih ve mektubun nasıl yükleneceği (portal bağlantısı, form, PDF) tablosunu gönder.</li>
          <li>Portalda hocanın e-postasını girmeden önce o başvuruyu yapacağından emin ol: çoğu sistem girer girmez hocaya davet yollar. Kullanılmayan bir davet hocaya gereksiz iş çıkarır.</li>
          <li>Son günden 2 hafta ve 1 hafta önce nazik bir hatırlatma gönder.</li>
        </ul>

        <h3>Yaklaşan son günler (referans isteyen programlar)</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead>
              <tr><th>Son gün</th><th>Program</th><th>Dönem</th><th>Tarih</th><th>Referans</th></tr>
            </thead>
            <tbody>
              <tr><td className="num">15 Kas 2026</td><td><P k="saarland/computer-science">Saarland CS</P></td><td>Yaz 2027</td><td><span className="pill kesin">kesin</span></td><td>2 değerlendirme formu; başvuru iki form dolunca tamamlanıyor. GNO alt sınırı 3,00, yani 2,75 ile başvuru şartı tutmuyor (10 Kasım'da resmi rehberden).</td></tr>
              <tr><td className="num">22 Kas 2026</td><td><U id="ozu" /></td><td>Bahar 2026-27</td><td><span className="pill kesin">kesin</span></td><td>İlan sayfasında referans geçmiyor; sözlü mülakat var (10 Kasım'da okundu).</td></tr>
              <tr><td className="num">27 Kas 2026</td><td><U id="sabanci" /></td><td>Bahar 2026-27</td><td><span className="pill kesin">kesin</span></td><td>Tezli: 2 öğretim üyesi. Başvuruyu tamamlayınca hocalara bağlantı gidiyor; mektup son günden sonra 3 gün içinde (10 Kasım'da okundu).</td></tr>
              <tr><td className="num">5 Ara 2026</td><td><U id="koc" /></td><td>Bahar 2026-27</td><td><span className="pill kesin">kesin</span></td><td>En az 2 referans</td></tr>
              <tr><td className="num">15 Ara 2026</td><td><P k="bochum/computer-science">Bochum CS</P></td><td>Kış 2027-28</td><td><span className="pill kesin">kesin</span></td><td>Başvuruda yalnızca iki öğretim üyesinin kurumsal e-postası. Mektup gerekirse Ocak'ta isteniyor (10 Kasım'da SSS'den).</td></tr>
              <tr><td className="num">23 Kas – 18 Ara 2026</td><td><U id="odtu" /></td><td>Bahar 2026-27</td><td><span className="pill kesin">kesin</span></td><td>2 referans, sistem bağlantısıyla yüklenir (bağlantı 48 saat aktif; aynı bölüme YL'de istenmez)</td></tr>
              <tr><td className="num">21 Ara 2026</td><td><U id="boun" /></td><td>Bahar 2026-27</td><td><span className="pill kesin">kesin</span></td><td>En az 2 referans (hakem e-postası gönderilince değişmez; Bilgisayar Müh. BÜ BM öğrenci/mezunundan istemez)</td></tr>
              <tr><td className="num">4–12 Oca 2027</td><td><Link to="/burs/erasmus-mundus">Erasmus Mundus</Link> burs turları</td><td>2027-28</td><td><span className="pill kesin">kesin</span></td><td>Genelde 2 referans; 5 Ocak turunda belgeler ve referanslar 12 Ocak'a kadar.</td></tr>
              <tr><td className="num">25 Oca 2027</td><td><U id="hacettepe" /></td><td>Bahar 2026-27</td><td><span className="pill tahmin">tahmin</span></td><td>2 referans (kapalı zarfta mülakata giderken teslim edilir), ayrıca hocadan kabul mektubu</td></tr>
              <tr><td className="num">30 Kas 2026 – 21 Oca 2027</td><td><U id="itu" /></td><td>Bahar 2026-27</td><td><span className="pill kesin">kesin</span></td><td>En az 2 referans, biri akademik (hakem bağlantıyla form/mektup verir, aday yükleyemez); Bilgisayar Müh.'de kabul mektubu zorunlu</td></tr>
              <tr><td className="num">31 Oca 2027</td><td><P k="goethe/quantitative-finance-msq">Goethe MSQ</P></td><td>Kış 2027-28, 1. aşama</td><td><span className="pill kesin">kesin</span></td><td>Değerlendirme (referans) mektupları; ilgili turun son gününe kadar</td></tr>
            </tbody>
          </table>
        </div>
        <p className="hint">
          Yalnızca 31 Ocak 2027'ye kadar olanlar. Güz 2027-28 başvurularının çoğu Şubat–Temmuz arasında kapanıyor; o tarihler çoğunlukla tahmin.
        </p>
        <p className="callout">
          <b>Önce bahar mı güz mü olduğuna karar ver.</b> Bahar 2027'de Türkiye'ye başvuracaksan referanslar Aralık başına hazır olmalı. Yalnızca güz 2027-28 hedefliyorsan Almanya ve Türkiye'nin çoğu için hocalara bu hafta söz almak yeter, mektup Şubat–Mart'ta da yetişir. Karar ne olursa olsun hocalara şimdi yazmanın bir maliyeti yok.
        </p>
      </>
    ),
    unverified: [
      "Referans sayıları ve son günler 13 Kasım 2026'da resmi kurumlardan doğrulandı: ODTÜ (23 Kas–18 Ara 2026), Boğaziçi (14–21 Ara 2026), İTÜ (30 Kas 2026–21 Oca 2027) ve Sabancı (27 Kas) bahar penceresi kesin; Bilkent (9 Kas 2026) kapandı; Hacettepe bahar 2026-27 tarihi tahmin (belge koşulları güz 2026-27 kılavuzundan).",
      "Özyeğin'in bahar ilan sayfası referanstan söz etmiyor; başvuru sistemi henüz açılmadı.",
      "Portalların, referans verenin adresi girilir girilmez hocaya davet yollayıp yollamadığı okula göre değişir. ODTÜ (bağlantı 48 saat aktif), Boğaziçi (gönderilince değiştirilemez), Koç (sistem bağlantısıyla) ve Sabancı (başvuru tamamlanınca) kuralı doğrulandı; diğer portalların iç tetikleme zamanlaması yazmıyor.",
      "Okulların programa özel olmayan (genel) mektubu kabul edip etmediği.",
    ],
    sources: [
      { label: "Özyeğin FBE – Application and Admission", url: "https://www.ozyegin.edu.tr/en/graduate-school-engineering-and-science/application-and-admission" },
      { label: "Sabancı – Graduate Applications Requirements 2026-27", url: "https://www.sabanciuniv.edu/en/academic/university-registration-scholarships-and-fees/graduate-applications-requirements-2026-2027" },
      { label: "Koç GSSE – Application Requirements", url: "https://gsse.ku.edu.tr/en/application/application-requirements/" },
      { label: "ODTÜ Enformatik – Application Requirements", url: "https://ii.metu.edu.tr/application-requirements" },
      { label: "Boğaziçi – Lisansüstü Başvuru Belgeleri (Bahar 2026-27)", url: "https://adaylar.bogazici.edu.tr/tr-TR/Sayfa/Basvuru/Lisansustu/BasvuruBelgeleri" },
      { label: "Hacettepe FBE – 2026-27 Güz Başvuru Koşulları (PDF)", url: "https://fs.hacettepe.edu.tr/fenbilimleri/dosyalar/basvuru_kontenjan_kesinkayit/26-27guzbasvurukosullari25.pdf" },
      { label: "İTÜ – T.C. vatandaşı lisansüstü başvurusu", url: "https://www.sis.itu.edu.tr/onkayitlar/lisansustu/basvuru/tc-vatandasi.php" },
      { label: "İTÜ LEE – Bahar 2026-27 Başvuru Tarihleri Duyurusu", url: "https://lee.itu.edu.tr/haber-detay/2026/11/04/y%C3%BCksek-lisans-ve-doktora-ba%C5%9Fvuru-tarihleri" },
      { label: "Bochum Informatik – MSc Computer Science başvurusu", url: "https://informatik.rub.de/en/studies/application/msc-cs/" },
      { label: "Saarland Informatics Campus – Application Guide", url: "https://saarland-informatics-campus.de/en/studium-studies/master-english/application-guide/" },
    ],
  },
];
