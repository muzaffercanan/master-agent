// Questions asked on 4 Nov 2026. Official pages read: FAU AI FAQ, TU Dresden CS onboarding slides,
// uni-assist VPD page, the Consular Services Portal (study visa, 992 €/month), TU Wien admission
// page. Most German schools publish no deferral rule; those rows say so instead of guessing.
// The guarantor answer reads the Leipzig, Munich and Berlin foreigners' office pages, the Federal
// Foreign Office blocked-account page and the 2026 garnishment table (BGBl. 2026 I Nr. 80).
import { Link } from "react-router-dom";
import type { QaEntry } from "./index";
import { P } from "./links";

/** How a row was checked: official page read in full, search excerpt of an official page, or not found. */
function Src({ k }: { k: "resmi" | "ozet" | "yok" }) {
  if (k === "resmi") return <span className="pill kesin" title="Resmi sayfa okundu">resmi</span>;
  if (k === "ozet") return <span className="pill tahmin" title="Resmi sayfanın arama özeti okundu; sayfanın kendisi açılamadı">özet</span>;
  return <span className="pill na" title="Resmi kaynaklarda bu konuda bir kural bulunamadı">bulunamadı</span>;
}

const yes = <b className="qa-yes">Evet</b>;
const no = <b className="qa-no">Hayır</b>;
const maybe = (t: string) => <b className="qa-maybe">{t}</b>;

export const QA_2026_11_04: QaEntry[] = [
  {
    id: "garantor-baba",
    title: "Babam Almanya'dan garantör olabilir mi?",
    q: "Hangi durumlarda Almanya'dan biri bize garantör olabilir veya olamaz? Babam Almanya'da; hangi şartlarda bana garantör olabilir veya olamaz? Ayrıca bloke hesabın bir kısmını taahhütnameyle tamamlamanın kabul edilip edilmediği resmi sayfada yazmıyor dedin; bununla ilgili forumlarda örnekler var mı?",
    topic: "Vize ve kabul",
    asked: "2026-11-04",
    checked: "2026-11-04",
    short:
      "Baban, oturduğu şehrin yabancılar dairesinde (Ausländerbehörde) resmi bir taahhütname (Verpflichtungserklärung) verirse bloke hesaba hiç gerek kalmayabilir. Bunun için Almanya'da ana ikameti, Alman veya AB vatandaşı değilse geçerli bir oturum izni ve maaşının haczedilebilir kısmının ayda en az 992 €'yu karşılaması gerekiyor. 2026 haciz tablosuna göre bu, kimseye bakmakla yükümlü değilse yaklaşık 3.010 € net, bir kişiye bakıyorsa yaklaşık 4.170 €, iki kişiye bakıyorsa yaklaşık 4.925 € net maaş demek. Bürgergeld alıyorsa, deneme süresindeyse veya geliri yalnızca birikimse olamaz. Kısmi bloke hesabı taahhütnameyle tamamlayan somut bir forum örneği bulamadım; resmi metin kombinasyona kapı açıyor ama taahhütnamenin kendisi kısmi değil.",
    body: () => (
      <>
        <h3>Taahhütname nedir?</h3>
        <ul>
          <li>Almanya'da yaşayan birinin, senin Almanya'daki bütün geçim masraflarını üstlendiğini yabancılar dairesi önünde imzaladığı resmi belge (§§ 66, 68 AufenthG). Öğrenim gibi uzun süreli kalışlar için yalnızca yabancılar dairesinde verilebiliyor; noterden veya elle yazılmış bir mektup yerine geçmiyor.</li>
          <li>Kefil olan kişi <b>5 yıl</b> boyunca devletin senin için yaptığı bütün masraflardan sorumlu: barınma, geçim, hastalık ve bakım, gerekirse ülkeden çıkış ve sınır dışı etme masrafları. Sonradan geri alınamıyor (Leipzig).</li>
          <li>Ücret 29 €. Gelir yetersiz çıksa da ödeniyor.</li>
          <li>Daire geliri yetersiz bulursa belgeye "Bonität nicht nachgewiesen" (ödeme gücü kanıtlanmadı) yazıyor. Berlin'e göre bu notlu belge uzun süreli vizede geçim kanıtı sayılmıyor. Yani belgeyi almak yetmiyor, "kanıtlandı" olarak çıkması gerekiyor.</li>
          <li>Ankara Büyükelçiliği'nin Türkçe sayfası geçim kanıtı olarak bloke hesabı ve "Almanya'dan alınan taahhütnameyi" sayıyor; yani Türkiye'den başvuruda bu yol açık.</li>
        </ul>

        <h3>Babanın garantör olabilmesi için şartlar</h3>
        <p className="small">Kurallar şehirden şehre biraz değişiyor; babanın oturduğu yerin yabancılar dairesi bağlayıcı. Aşağıdakiler Leipzig, Münih ve Berlin'in resmi sayfalarından.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Şart</th><th>Ne isteniyor</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>İkamet</td><td>Ana ikametinin (Hauptwohnsitz) o şehirde olması. Taahhütname oturduğu yerin yabancılar dairesinde verilir; ikinci adres yetmez.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Vatandaşlık ve oturum izni</td><td>Alman veya AB/AEA/İsviçre vatandaşıysa izin gerekmez. Değilse geçerli bir oturum izni şart; Duldung, Aufenthaltsgestattung veya Fiktionsbescheinigung yetmez (Berlin). İznin kalan süresi: Leipzig en az 12 ay istiyor; Münih süreli izinlerde 5 yıldan uzun geçerlilik istiyor. Süresiz izin (Niederlassungserlaubnis, Daueraufenthalt-EU) sorun çıkarmaz.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Gelir türü</td><td>Almanya'da düzenli, haczedilebilir gelir. Uzun süreli kalışlarda birikim sayılmıyor, gelir sayılıyor (Berlin). Kanıt: son 3 (Berlin) veya 6 (Leipzig) maaş bordrosu ve iş sözleşmesi; serbest çalışanlar için son vergi tahakkuku; emekliler için emeklilik belgesi.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Gelir miktarı</td><td>Maaşın haczedilebilir kısmı (§ 850c ZPO) senin aylık ihtiyacını, yani 992 €'yu karşılamalı (Münih). Gereken net maaş babanın bakmakla yükümlü olduğu kişi sayısına göre değişiyor; aşağıdaki tabloya bak.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Deneme süresi</td><td>Çalışanlar genelde deneme süresini (Probezeit) bitirmiş olmalı (Leipzig).</td><td><Src k="resmi" /></td></tr>
              <tr><td>Borçlar</td><td>Kredi taksitleri haczedilebilir gelirden düşülüyor (Leipzig). Ev kredisi veya tüketici kredisi gereken maaşı yükseltir.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Birden fazla kişi</td><td>Leipzig'de yükümlülüğü birden fazla kişi paylaşamıyor. Münih iki kişinin birlikte imzalamasından söz ediyor (ücret ikiye katlanıyor). Annenle babanın gelirini toplamak şehre göre değişir.</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Babanın ne kadar kazanması gerekiyor?</h3>
        <p>
          2026 haciz tablosuna göre (1 Temmuz 2026 – 30 Haziran 2027 arası geçerli; temel muafiyet 1.587,40 €, ilk bakmakla yükümlü olunan kişi için +597,42 €, sonrakiler için +332,83 €) haczedilebilir kısmın 992 €'ya ulaştığı net maaşlar şöyle:
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Babanın bakmakla yükümlü olduğu kişi</th><th>Gereken net maaş (aylık, yaklaşık)</th></tr></thead>
            <tbody>
              <tr><td>Hiç kimse</td><td className="num">3.010 €</td></tr>
              <tr><td>1 kişi</td><td className="num">4.170 €</td></tr>
              <tr><td>2 kişi</td><td className="num">4.925 €</td></tr>
              <tr><td>3 kişi</td><td className="num">5.260 €</td></tr>
              <tr><td>4 kişi</td><td className="num">5.525 €</td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><b>Kimler sayılıyor (Leipzig):</b> kendi geliri yetmeyen eş, reşit olmayan çocuklar ve 25 yaşın altında olup hâlâ bakılması gereken yetişkin çocuklar. Eşinin kendi geliri varsa belgesini eklemek öneriliyor; geliri yeterliyse yükümlülük sayılmayabiliyor.</li>
          <li><b>Senin durumun belirsiz:</b> 25 yaşın altında ve öğrenciysen babanın sana karşı da nafaka yükümlülüğü sayılabilir. Taahhütnamenin konusu olan kişinin ayrıca bakmakla yükümlü olunan kişi olarak sayılıp sayılmadığını bulamadım. Sayılırsa, örneğin evli ve eşi çalışmayan bir baba için "2 kişi" satırı geçerli olur (yaklaşık 4.925 €).</li>
          <li>Bu rakamlar benim hesabım; Münih'in yöntemiyle (haczedilebilir kısım ≥ 992 €) resmi tablodan çıkardım. Berlin'in kendi tablosunu kullandığı söyleniyor; o belgeyi açamadım. Leipzig'in bilgi notundaki örnek hâlâ eski tabloyla ve 934 €'yla hesaplanmış.</li>
        </ul>

        <h3>Hangi durumlarda olamaz?</h3>
        <ul>
          <li>Bürgergeld (SGB II), sosyal yardım (SGB XII) veya sığınmacı yardımı (AsylbLG) alıyorsa: ödeme gücü kabul edilmiyor (Leipzig).</li>
          <li>Oturum durumu Duldung, Aufenthaltsgestattung veya Fiktionsbescheinigung ise (Berlin), ya da izninin kalan süresi şehrin istediğinden kısaysa.</li>
          <li>Geliri yalnızca birikimden veya Türkiye'deki mülkten geliyorsa: uzun süreli kalışlarda yalnızca Almanya'daki düzenli gelir sayılıyor.</li>
          <li>Haczedilebilir geliri 992 €'ya yetmiyorsa: belge "kanıtlanmadı" notuyla çıkar ve vizede işe yaramaz.</li>
          <li>Ana ikameti Almanya'da değilse (örneğin yılın çoğunu Türkiye'de geçiren emekli).</li>
        </ul>

        <h3>Kısmi bloke hesap + taahhütname</h3>
        <ul>
          <li><b>Resmi metin kombinasyona kapı açıyor.</b> Almanya Dışişleri'nin bloke hesap sayfası, hesaptaki paranın geçim masraflarını karşılaması gerektiğini, "vize işleminde ek olarak başka finansman kanıtları sunulmadıkça" diye yazıyor. Managua'daki (Nikaragua) Alman temsilciliği bunu burs için açıkça uyguluyor: burs aylık tutarın altındaysa fark diğer yollarla gösteriliyor.</li>
          <li><b>Ama taahhütname kısmi bir belge değil.</b> Kefil bütün masraflardan sorumlu oluyor ve Münih ödeme gücünü 992 €'nun tamamı için ölçüyor. Bir yabancılar dairesinin "bloke hesapta 8.000 € var, sen yalnızca kalanını karşıla" diye daha düşük bir gelirle onay verip vermediği hiçbir resmi sayfada yazmıyor.</li>
          <li><b>Forumlar:</b> somut, ilk elden bir örnek bulamadım.
            <ul>
              <li>Türkçe deutschstudent forumundaki bloke hesap başlıkları (2022, 2024) yalnızca havalenin yetişmemesini ve banka seçimini konuşuyor; taahhütname geçmiyor.</li>
              <li>2019'daki bir Erasmus başlığında "konsolosluğa ve memura göre değişiyor" deniyor, ama somut bir kombinasyon yok.</li>
              <li>Reddit'e uygulama içi tarayıcıdan erişilemedi; arama motoru da oradan bir başlık getirmedi.</li>
              <li>"Kalanını taahhütnameyle tamamla" diyen kaynaklar bloke hesap satan şirketlerin ve danışmanlık sitelerinin rehberleri (Fintiba, mygermanuniversity); resmi değiller.</li>
            </ul>
          </li>
          <li><b>Senin için sonuç:</b> babanın geliri tam taahhütnameye yetiyorsa bloke hesaba hiç gerek yok, kısmi soru ortadan kalkıyor. Yetmiyorsa, yarım bloke hesapla birleştirmenin kabul edilip edilmeyeceğini başvurmadan önce temsilcilikten yazılı olarak sor; cevapsız plan yapma.</li>
        </ul>

        <h3>Pratik adımlar</h3>
        <ul>
          <li>Babanın oturduğu şehrin yabancılar dairesinin "Verpflichtungserklärung" sayfasını bul. Berlin'in bağlayıcı olmayan bir çevrimiçi ön kontrolü var (arama özetinden); Leipzig belgeleri e-postayla inceleyip sonucu bildiriyor.</li>
          <li>Bazı daireler taahhütnameyi vize başvurusundan önce almıyor, ödeme gücünü başvuru geldikten sonra kontrol ediyor. Böyle bir durumda Managua temsilciliği, vize dosyasına kefilin imzaladığı resmi olmayan bir taahhüt mektubu ve kimlik kopyası eklenmesini öneriyor; Türkiye'deki temsilciliğin buna ne dediğini bilmiyorum.</li>
          <li>Kabul mektubu gelmeden önce babanla belgeleri hazırla (bordrolar, iş sözleşmesi, kira sözleşmesi, varsa kredi belgeleri). Erteleme konusu için <Link to="/soru-cevap?s=kabul-erteleme">kabul erteleme</Link> cevabına bak.</li>
        </ul>
      </>
    ),
    unverified: [
      "Gereken net maaşlar (3.010 / 4.170 / 4.925 / 5.260 / 5.525 €) benim hesabım: Münih'in 992 € kuralı resmi 2026 haciz tablosuna uygulandı. Her şehir aynı yöntemi kullanmayabilir; Berlin'in kendi bonite tablosu (Merkblatt LEA 5010) bot engeli yüzünden açılamadı.",
      "Taahhütnamenin konusu olan çocuğun (sen) babanın 'bakmakla yükümlü olduğu kişi' sayılıp sayılmadığı bulunamadı.",
      "Kısmi bloke hesabın kısmi bonite ile birleştirilip birleştirilemeyeceği: hiçbir resmi sayfada yok; forumlarda somut, ilk elden örnek bulunamadı. Reddit taranamadı.",
      "Türkiye'deki Alman temsilciliklerinin taahhütnameyi hangi koşullarla (resmi mi, resmi olmayan mı, ne kadar eski olabilir) kabul ettiği okunmadı; yalnızca Türkçe sayfadaki 'Almanya'dan alınan taahhütname' ifadesi var.",
      "Anne ve babanın gelirini birleştirerek ortak taahhütname verip veremeyeceği şehre göre değişiyor; yalnızca Leipzig (hayır) ve Münih (iki imzacı mümkün) okundu.",
      "Ebeveyn gelir belgeleriyle (taahhütname olmadan) geçim kanıtı: Dışişleri SSS'si sayıyor, Türkiye sayfası saymıyor; temsilcilikle teyit edilmedi.",
    ],
    sources: [
      { label: "Leipzig Yabancılar Dairesi – Uzun süreli kalış için taahhütname bilgi notu (Ocak 2026, PDF)", url: "https://static.leipzig.de/fileadmin/mediendatenbank/leipzig-de/Stadt/02.3_Dez3_Umwelt_Ordnung_Sport/32_Ordnungsamt/Auslaenderangelegenheiten/Visum-Verpflichtungserklaerung/Merkblatt-zur-Verpflichtungserklarung-fuer-langfristige-Aufenthalte.pdf" },
      { label: "Münih – Verpflichtungserklärung abgeben", url: "https://stadt.muenchen.de/service/info/verpflichtungserklarung-abgeben/1063741/" },
      { label: "Berlin – Verpflichtungserklärung (Service Berlin 326540)", url: "https://service.berlin.de/dienstleistung/326540/" },
      { label: "Pfändungsfreigrenzenbekanntmachung 2026 (BGBl. 2026 I Nr. 80)", url: "https://www.gesetze-im-internet.de/pf_ndfreigrbek_2026/BJNR0500A0026.html" },
      { label: "Almanya Dışişleri – Sperrkonto", url: "https://www.auswaertiges-amt.de/de/sperrkonto-375488" },
      { label: "Alman Büyükelçiliği Managua – Finanzierung im Visumsverfahren und Sperrkonto", url: "https://managua.diplo.de/ni-de/service/05-VisaEinreise/sperrkonto/2163974" },
      { label: "Almanya'nın Türkiye temsilcilikleri – Eğitim amaçlı ikametler", url: "https://tuerkei.diplo.de/tr-tr/service/05-visaeinreise/2728636-2728636" },
      { label: "Konsolosluk Hizmet Portalı – Studies (992 €/ay)", url: "https://digital.diplo.de/studium" },
      { label: "deutschstudent forumu – Vize görüşmesinde bloke hesap (2022)", url: "https://community.deutschstudent.com/viewtopic.php?t=18803" },
      { label: "deutschstudent forumu – Bloke hesap (2024)", url: "https://community.deutschstudent.com/viewtopic.php?t=21705" },
    ],
  },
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
          <li><b>Kabul bir döneme bağlı.</b> FAU Yapay Zekâ'nın SSS'si "kabulün genel olarak yalnızca o dönem için geçerli" olduğunu yazıyor. Ertelemeyi açıkça reddeden okullar da var (Frankfurt UAS resmi geç geliş sayfası: "kabulün sonraki döneme ertelenmesi mümkün değil").</li>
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
                <td className="num">15 Ocak (IT: 20 Ekim)</td>
                <td>Resmi geç geliş sayfası (verspaetete-einreise): kabul ertelenemez. Ders başlangıcından ≥ 2 hafta sonra gelişte katılım mümkün değil, çevrimiçi ders yok. Kayıt öncesi çekilmede katkı payı tam iade, döneme kadar çekilmede 50 € (+ Study Chip basıldıysa 10 €) kesilir ve sonraki döneme uni-assist ile baştan başvurulur; kayıt korunursa izin (Beurlaubung) verilmez ve sigorta gerekir.</td>
                <td><Src k="resmi" /></td>
              </tr>

              <tr className="qa-group"><td colSpan={5}>Yaz döneminde de alanlar (kural yazılı değil)</td></tr>
              <tr><td><P k="mannheim/data-science">Mannheim Data Science</P>, <P k="mannheim/business-informatics">Business Informatics</P></td><td>{yes}</td><td className="num">15 Kasım</td><td>Ertelemeyle ilgili kural bulunamadı.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="saarland/computer-science">Saarland CS</P></td><td>{yes}</td><td className="num">15 Kasım</td><td>Bulunamadı.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="lmu/statistics-and-data-science">LMU Statistics and DS</P></td><td>{yes}</td><td className="num">15 Kasım / 15 Ocak</td><td>Bulunamadı.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="hannover/computer-science">Hannover CS</P>, <P k="fau/data-science">FAU Data Science</P></td><td>{yes}</td><td className="num">30 Kasım</td><td>Bulunamadı. FAU'nun başka bir programı (ACES) ertelemeyi açıkça reddediyor.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="passau/computer-science">Passau CS</P>, <P k="freiburg/computer-science">Freiburg CS</P></td><td>{yes}</td><td className="num">15 Aralık</td><td>Bulunamadı.</td><td><Src k="yok" /></td></tr>
              <tr><td><P k="kit/computer-science">KIT CS</P>, <P k="kit/computational-and-data-science">KIT CDS</P></td><td>{yes}</td><td className="num">15 Ocak</td><td>Ertelenemiyor (KIT SSS): sonraki dönem için yeni başvuru gerekiyor.</td><td><Src k="resmi" /></td></tr>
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
      "Atlastaki Alman okullarının çoğu (Mannheim, Saarland, TU Berlin, TU Darmstadt, RWTH, Stuttgart, Passau, Freiburg, LMU, Hannover, Würzburg, Bonn, Heidelberg, Braunschweig, Tübingen, FU Berlin, Bochum, Goethe, Deggendorf) için yazılı bir erteleme veya geç geliş kuralı bulunamadı.",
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
      { label: "Frankfurt UAS – Verspätete Einreise (geç geliş ve erteleme)", url: "https://www.frankfurt-university.de/internationale-zulassung/verspaetete-einreise" },
      { label: "KIT International – FAQ (kabul erteleme yok)", url: "https://www.intl.kit.edu/istudies/7392.php" },
      { label: "TU Wien – Master's programmes, other (inter)national bachelor's degree", url: "https://www.tuwien.at/en/studies/admission/masters-programmes/other-inter-national-bachelors-degree" },
      { label: "PoliMi – Application status (Request to defer your admission)", url: "https://www.polimi.it/en/prospective-students/how-to-apply/admission-to-laurea-magistrale/foreign-qualification/application-status" },
      { label: "Cenova Üniversitesi – International enrolment deadlines", url: "https://unige.it/en/internazionale/iscrizioni-internazionali/scadenze" },
    ],
  },
];
