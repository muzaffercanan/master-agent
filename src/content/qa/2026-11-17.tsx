// Questions asked on 17 Nov 2026. Read in full on 17 Nov: the 2026/27 DSU calls of PoliMi, ER.GO,
// Lazio DiSCo, DSU Toscana, EDISU Piemonte, UniPd/ESU and Opera Universitaria Trento (payment,
// merit, housing and foreign-income articles); the Istanbul consulate's July 2026 study-visa
// checklist; the MAECI consular fee table; the UniBo health-cover page; the UniPd residence-permit
// page; the Agenzia delle Entrate rental guide; the Regione Lazio press release of 28 Apr 2026.
// Rent averages, agency fees, iDATA delays, housing scams and Reddit comments are from search
// excerpts only (Reddit is blocked in the in-app browser).
// The no-family-money answer read in full: Prodigy's region page (via its help-centre API, updated
// 16 Nov 2026), Prodigy's 2026 Germany blog, the İş Bankası education-loan page, the AA report on
// BDDK decision 11152, Finansopia's 26 Oct 2026 rate table (installments recomputed with 30% tax on
// interest), the GSB credit regulation via Lexpera, the OeAD work leaflet (Apr 2025) and § 21 AufenthG.
// KfW, CHANCEN and Fintiba rules are from news or search excerpts only. The KYK section was redone on
// 14 Dec 2026 from KYGM's own pages, its per-country amount table (PDF) and the regulation on mevzuat.gov.tr:
// the first version gave the domestic 8,000 TL as the amount abroad, which was wrong.
// The Özyeğin no-exam answer read in full: the FBE admissions page and its exam table image, the
// 31 Aug 2022 consolidated graduate regulation (arts. 18/4 and 47) and the 2017 Official Gazette text,
// the special-student page, the 2026-27 graduate fee page, the 2026-27 calendar PDF (multi-column,
// read via text extraction) and ETS's fee and score-timing pages. The 28 Jan 2025 regulation PDF 404'd.
// The Sefer email answer read in full: his department profile, the MLFinBio lab's home, people and
// vacancies pages, the arXiv abstract of 2602.18572 (Dubai sub-city price index), the FBE scholarship
// page and the graduate scholarship regulation (.docx); his recent papers listed via OpenAlex.
// The Sefer funding-vs-reference answer re-read the regulation's full text and the lab's home and
// vacancies pages (no funded positions listed; /projects.html 404s). US PhD dates come from the
// 16 Nov pilot report (profil/abd-pilot/rapor.md); Erasmus Mundus dates from the atlas call records.
import { Link } from "react-router-dom";
import type { QaEntry } from "./index";
import { P, U } from "./links";

const MAIL_OZU_FBE = `Konu: 2026-27 Bahar tezli yüksek lisans başvurusu: GRE sonucunun sonradan sunulması

Sayın Fen Bilimleri Enstitüsü Yetkilileri,

Temmuz 2026'da Özyeğin Üniversitesi Bilgisayar Mühendisliği bölümünden mezun oldum (öğrenci no: [numara]). 2026-27 Bahar döneminde [Bilgisayar Mühendisliği / Yapay Zekâ] tezli yüksek lisans programına başvurmak istiyorum. Ancak henüz geçerli bir ALES veya GRE sonucum yok. [Aralık ayının ilk haftasında] GRE General sınavına gireceğim; ETS'ye göre resmi sonucum sınavdan 8–10 gün sonra açıklanıyor.

Bu konuda şunları öğrenmek istiyorum:

1. 22 Kasım'a kadar başvurumu sınav belgesi olmadan tamamlayıp GRE sonucumu sonradan sunmam mümkün mü? Mümkünse belgeyi en geç hangi tarihe kadar iletmem gerekir?

2. Bu mümkün değilse, Lisansüstü Eğitim ve Öğretim Yönetmeliği'nin 47. maddesine göre Bahar döneminde lisansüstü derslere özel öğrenci olarak kaydolabilir miyim? Başka bir üniversitede kayıtlı öğrenci değilim, mezunum. Derslerin başlamasından sonraki ilk dört hafta içinde GRE sonucumu sunarsam programa normal öğrenci olarak kaydım yapılabilir mi? Bu durumda öğrenim ücreti muafiyeti ve burs nasıl değerlendirilir?

3. Bahar dönemi sözlü görüşmeleri hangi tarihlerde yapılacak?

Son başvuru tarihi yaklaştığı için kısa bir dönüş yapabilirseniz çok sevinirim. Gerekirse telefonla da ulaşabilirim: [telefon].

Saygılarımla,
[Ad Soyad]`;

const MAIL_SEFER_YL = `Konu: Bahar 2027'de danışmanlığınızda tezli yüksek lisans

Merhaba Emre Hocam,

Umarım iyisinizdir. 2026-27 Bahar döneminde Özyeğin'de tezli yüksek lisansa başlamak ve tezimi sizin danışmanlığınızda yapmak istiyorum. [Yapay Zekâ / Bilgisayar Mühendisliği] programını düşünüyorum; hangisinin daha uygun olacağını size danışmak isterim.

CS 440 ve bitirme projesi, finansta makine öğrenmesini en çok çalışmak istediğim alan yaptı. Projede haber başlıklarından duygu sinyali üreten kısım bendeydi. Dubai'de bölge bazlı konut fiyat endeksi üzerine yazdığınız makalede (arXiv, Şubat 2026) kısa ufuklarda fiyat geçmişinin tek başına yettiğini, haber duygusunun ise 14 haftadan uzun ufuklarda belirleyici olduğunu okudum. Biz projede duyguyu yalnızca dört modelin etiketlerinden çıkan günlük bir skor olarak kullanmıştık. Tezde haberleri sizin makalenizdeki gibi semantik gömmelerle de temsil edip bunun emtia ve hisse tahmininde hangi ufuklarda işe yaradığını, projedeki gibi sızıntısız testlerle (walk-forward, purged k-fold) ölçmek isterim. Konuyu sizin projelerinize göre değiştirmeye de açığım; kabul ederseniz dönem başlamadan önerdiğiniz makalelerle hazırlanmaya başlayabilirim.

Temmuz'da mezun oldum; Mart'tan beri yazılım mühendisi olarak çalışıyorum (Python, FastAPI, Kubernetes). [A: Tam zamanlı tezli öğrenci olmak için işimden ayrılmaya hazırım. / B: Şu an tam zamanlı çalışıyorum; tam zamanlı öğrencilik ve burs koşullarının işimle nasıl bağdaşacağını sizinle konuşmak isterim.]

[Plan cümlesi, birini seç ya da sil: 2: Uzun vadede doktorayı yurt dışında yapmak istiyorum; yüksek lisansı sizinle yapmak bunun için de en doğru yol. / 3: Güz 2027 için yurt dışındaki birkaç programa da başvuruyorum; hangi yolun doğru olduğuna sizinle konuşarak karar vermek isterim.]

Başvuruda tek eksiğim sınav belgesi: ALES veya GRE sonucum henüz yok. Aralık'ın ilk haftasında GRE'ye gireceğim; resmi sonuç sınavdan 8–10 gün sonra çıkıyor. Son başvuru günü 22 Kasım. Belgeyi sonradan sunup sunamayacağımı enstitüye sordum[; aldığım cevap: ...].

Sizden üç ricam var:

1. Bu bahar danışmanlığınızda burslu bir yüksek lisans öğrencisine yer var mı? Varsa beni öğrenciniz olarak düşünür müsünüz?
2. Uygunsanız bu hafta 15–20 dakikalık kısa bir görüşme (kampüste ya da online).
3. Sınav belgesi konusunda bildiğiniz bir yol varsa beni yönlendirmeniz.

Ekte CV'm ve projedeki katkılarımı özetleyen bir sayfalık not var. Laboratuvar sayfanızda iki referans mektubu istendiğini gördüm; gerekirse [hoca adı] ve [hoca adı] hocalarımdan rica edebilirim.

Vakit ayırdığınız için teşekkür ederim.

Saygılarımla,
[Ad Soyad]
[Telefon]`;

const MAIL_SEFER_REF = `Konu: Yurt dışı başvurularım için referans mektubu ricası

Merhaba Emre Hocam,

[Görüşmemiz / Cevabınız] için çok teşekkür ederim. [Bu bahar yer olmadığını anladım. / Konuştuğumuz gibi] Güz 2027 için yurt dışındaki yüksek lisans [ve doktora] programlarına başvuruyorum ve bu başvurular için sizden bir referans mektubu rica etmek istiyorum.

Programları ve son tarihleri ekteki tabloda yazdım. İlk son tarih [tarih, okul]; mektubu [bundan bir hafta önceki tarih] tarihine kadar yükleyebilirseniz çok rahat ederim. Portallar yükleme bağlantısını size e-postayla gönderecek; her başvuruyu açtığımda ayrıca haber vereceğim.

Projedeki katkılarımı özetleyen notu yeniden ekliyorum. Mektup için işinize yarayacak başka bir bilgi olursa hemen hazırlarım.

[İleride burada sizinle çalışma imkânı olursa bunu yine çok isterim.]

Vakit ayırdığınız için teşekkür ederim.

Saygılarımla,
[Ad Soyad]`;

/**
 * How a row was checked: official page read in full, search excerpt or page summarizer, computed by me,
 * or not confirmed.
 */
function Src({ k }: { k: "resmi" | "ozet" | "hesap" | "yok" }) {
  if (k === "hesap") return <span className="pill tahmin" title="Resmi rakamlardan ve benim varsayımlarımdan hesap">hesap</span>;
  if (k === "resmi") return <span className="pill kesin" title="Resmi sayfa okundu">resmi</span>;
  if (k === "ozet") return <span className="pill tahmin" title="Resmi sayfa açılamadı; arama özeti veya üçüncü taraf">özet</span>;
  return <span className="pill na" title="Resmi kaynaktan teyit edilemedi">doğrulanamadı</span>;
}

export const QA_2026_11_17: QaEntry[] = [
  {
    id: "italya-nakit-akisi",
    title: "İtalya'ya giderken cebinde ne kadar olmalı?",
    q: "Almanya'da bloke hesabı karşılayacak parayı bulamazsam oraya başvurmanın anlamı yok. İtalya'da emin olamadığım şeyler var. Birincisi, İtalyan okullarına başvururken banka hesabımda görünmesi gereken bir para var mı, bloke hesap gibi bir şey var mı? Yok diye hatırlıyorum ama varsa söylemen çok önemli. İkincisi, İtalya'da çeşitli burslar var ve ortalamadan bağımsız olarak şartları sağlayan herkese çıktığını biliyorum. Bu burslar ne zaman yatıyor? İtalya'ya yerleştikten 2–3 ay sonra mı, yoksa gitmeden alıp orada harcayabilir miyim? Seneye güzde gidersem gitmeden önce cebimde en az ne kadar olmalı? Ev tutarken depozito gibi gizli maliyet kalemleri neler? Ayrıntılı bir maliyet dökümü istiyorum. Forumlardaki yorumlara da bakabilirsin.",
    topic: "Finansman",
    asked: "2026-11-17",
    checked: "2026-11-17",
    short:
      "Bloke hesap yok, ama vize için yasal ve izlenebilir 10.179,85 € göstermen gerekiyor; para senin ya da ailenin hesabında serbest durur. Dönüş parası, konaklama belgesi ve sağlık sigortası buna ek. Bölgesel burs (DSU) gelire bakar, ilk yılda not ortalamasına bakmaz; ama gitmeden yatmaz. İlk yarısı Aralık sonunda, kalanı ertesi yılın Mart–Ekim aylarında ve kredi şartına bağlı olarak gelir. Yani Eylül–Aralık arası her şeyi kendi paranla ödersin. Benim hesabımla Bologna'da bölgesel yurt çıkarsa yaklaşık 3.000–3.500 €, özel odada 6.000–7.500 €, Milano'da özel odada 7.600–12.200 € nakit gerekiyor.",
    body: () => (
      <>
        <h3>Bloke hesap var mı?</h3>
        <p>
          Yok. Ama "para göstermek" var. İtalya İstanbul Başkonsolosluğu'nun Temmuz 2026 belge listesine göre öğrenci vizesinde yıllık{" "}
          <b>10.179,85 €</b> geçim parası isteniyor <Src k="resmi" />. Almanya'dan farkı şu: para kilitli bir hesaba yatmıyor, aylık olarak geri
          ödenmiyor; senin ya da ailenin normal hesabında durur ve harcanabilir. Tutar 2026/27 ve 2027/28 için aynı (yeni bakanlık kuralı).
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Konsolosluk ne istiyor</th><th>Ayrıntı</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Geçim parası</td><td>10.179,85 €. Senin, anne-babanın ve istersen yalnızca bir akrabanın (4. dereceye kadar) parası sayılır. Aile karşılıyorsa imzalı bir taahhüt mektubu ve kimlik fotokopisi eklenir.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Paranın belgesi</td><td>Bankanın kaşeleyip imzaladığı son 6 aylık hesap dökümü (tercihen maaş girişleri görünsün), son 3 ayın bordrosu, vergi beyanı, varsa tapu ve kira sözleşmesi. Konsolosluk "başvuru günündeki bakiye tek başına yetmez" diyor; ailenin genel durumuna bakıyor. Son dakika yatırılan büyük para soru doğurabilir.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Dönüş parası</td><td>Geri dönüş için gereken para 10.179,85 €'nun <b>üstüne</b> isteniyor. Tutar yazılmamış; pratikte dönüş bileti kadar bir fazlalık.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Burs belgesi</td><td>Verilmiş bir burs geçim kanıtı olur. Ama İtalyan hükümeti bursunda yalnızca başvuru ya da "uygun" belgesi yetmez. DSU sıralamaları vizeden sonra kesinleştiği için vizede DSU'ya güvenemezsin.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Konaklama</td><td>İlk dönem için otel rezervasyonu yeter. Alternatifler: kayıtlı kira sözleşmesi, konaklama beyanı ya da yurt yeri. Yani evi Türkiye'den kiralamak zorunda değilsin.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Sağlık sigortası</td><td>AB'de geçerli, en az 30.000 € teminatlı seyahat sağlık sigortası. Oturum izninde de isteniyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Diğer</td><td>Gidiş bileti rezervasyonu; Universitaly ön kaydının okulca onaylanmış özeti; diplomanın apostilli, İtalyancaya çevrilmiş ve çevirisi yeniden apostillenmiş kopyası. Yasal işlem süresi 90 gün.</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>
        <p>
          İtalya'ya varınca oturum izni (permesso di soggiorno) başvurusunda da geçim kanıtı isteniyor; orada banka dökümü ya da burs mektubu
          kabul ediliyor <Src k="resmi" />. Almanya ile karşılaştırma ve parayı başka yollarla gösterme seçenekleri için{" "}
          <Link to="/soru-cevap?s=bloke-hesapsiz-yollar">12.000 € olmadan Avrupa'ya nasıl gidilir?</Link> cevabına bak.
        </p>

        <h3>Burs gerçekten herkese çıkıyor mu?</h3>
        <ul>
          <li><b>İlk yılda not ortalamasına bakılmıyor, bu doğru.</b> Bütün ilanlar birinci sınıfı yalnızca ailenin gelir ve varlığına göre sıralıyor; başarıya sonradan, aldığın kredilere bakıyor <Src k="resmi" />.</li>
          <li><b>Ama gelir ve varlık sınırı var.</b> 2026/27'de ISEE tavanı bölgeye göre 25.000–28.340 €, ISPE (varlık) tavanı 43.126–61.608 € arasında. Ailenin Türkiye'deki evi metrekare başına 500 € sayılıyor (ER.GO, DSU Toscana); yıl sonundaki banka bakiyeleri de varlığa giriyor <Src k="resmi" />. Ailenin geliri bu sınırları aşarsa burs çıkmaz.</li>
          <li><b>Son iki yılda uygun bulunanların neredeyse hepsi burs aldı, ama bazen geç.</b> Lazio'da 2025/26'da 6.415 öğrenci ancak 28 Nisan 2026'daki son sıralama kaydırmasıyla kazanan oldu <Src k="resmi" />. Yani "uygun ama henüz kazanan değil" olarak aylarca bekleyebilirsin. Ulusal kapsamın son yıllarda %100'e yakın olması kısmen AB kurtarma fonu (PNRR) parasına dayanıyordu; 2027/28'de aynı kalacağı garanti değil <Src k="ozet" />.</li>
          <li><b>Bazı yerlerde sayı ya da kontenjan sınırı var.</b> PoliMi'de ilk yıl yüksek lisans için 290 burs; Padova'da AB dışı ilk yıllara fonun en fazla %7'si, Piemonte'de %15 kontenjan <Src k="resmi" />.</li>
          <li><b>Trento'da bu yol sana kapalı.</b> Opera Universitaria'nın 2026/27 ilanı, kabul anında İtalya'da oturmayan AB dışı vatandaşları burs, yurt ve harç muafiyetinden açıkça hariç tutuyor <Src k="resmi" />. <U id="trento" /> için UniTrento'nun kendi AB dışı bursu var.</li>
          <li><b>Kredi şartını tutturamazsan parayı geri ödersin.</b> 10 Ağustos'a kadar PoliMi mühendislikte 35, Bologna'da (ER.GO) 30, Pisa'da (DSU Toscana) 15, Roma, Torino ve Padova'da 20 kredi gerekiyor. Tutmazsa ikinci yarı gelmez; 30 Kasım'a kadar da tutmazsa burs iptal edilir, aldığın para ve kullandığın yurt ile yemeğin bedeli geri istenir <Src k="resmi" />.</li>
        </ul>

        <h3>Burs ne zaman yatıyor?</h3>
        <p>
          Gitmeden önce yatmıyor. Para ancak kaydın tamamlanınca, kimliğin okulda yüz yüze kontrol edilince ve <b>adına açılmış İtalyan ya da SEPA
          IBAN'lı</b> bir hesaba yatıyor; Türk banka hesabı olmuyor <Src k="resmi" />. PoliMi ayrıca vizenin çıkmış ve sisteme yüklenmiş olmasını
          istiyor. Aşağıdaki tarihler 2026/27 ilanlarından; 2027/28 ilanları 2027 yazında çıkar, tarihlerin bir yıl kayması beklenir.
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Okul (kurum)</th><th>İlk %50</th><th>Kalanı</th><th>İlk yıl kredi şartı</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td><U id="unibo" /> (ER.GO)</td><td>31 Aralık'a kadar (17 Kasım'da kaydı tamam olana). Yurttaysan Aralık–Eylül kirası bu taksitten peşin düşülür.</td><td>%10 Mart'tan, %40 Haziran'dan itibaren</td><td>28 Şubat'a kadar 9, 10 Ağustos'a kadar 30</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="sapienza" /> (Lazio DiSCo)</td><td>27 Aralık'a kadar. Yurttaysan 700 € bu taksitten düşülür.</td><td>Ekim'e kadar</td><td>10 Ağustos'a kadar 20</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="pisa" /> (DSU Toscana)</td><td>Aralık içinde (yurt ve 2 öğün ayrıca ücretsiz)</td><td>30 Haziran ya da 31 Ekim</td><td>10 Ağustos'a kadar 15</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="polito" /> (EDISU)</td><td>Aralık sonundan itibaren (IBAN 14 Aralık'a kadar girilmeli)</td><td>Haziran sonundan itibaren</td><td>10 Ağustos'a kadar 20</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="padova" /> (ESU)</td><td>Aralık sonuna kadar. Yurt (1.600 €) ve yemek (760 €) iki taksitten düşülür.</td><td>20 kredi tamamlanınca</td><td>10 Ağustos'a kadar 20</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="polimi" /></td><td>Aralık'a kadar işleme alınır; hesaba geçiş daha geç olabilir</td><td>Ekim'e kadar</td><td>10 Ağustos'a kadar 35 (mühendislik)</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="trento" /> (Opera Universitaria)</td><td colSpan={3}>Kabul anında İtalya'da oturmayan AB dışı öğrenciye açık değil.</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Roma, Pisa, Torino ve Trento'nun Kasım'da ödediği %20'lik ön ödeme yalnızca lisans birinci sınıflarına; yüksek lisansa yok. Sonuç: Eylül'de
          varırsan ilk bursu yaklaşık üç ay sonra, Aralık sonunda alırsın.
        </p>

        <h3>Yurtta kalırsan Aralık'ta eline ne geçer? (Bologna örneği)</h3>
        <p>
          ER.GO'nun kuralı önemli: yer verilince 250 € depozito ve ilk ay ödenir, Kasım'a kadar kira her ay ayrıca ödenir; Aralık'tan Eylül'e kadarki
          kira ise ilk taksitten peşin kesilir <Src k="resmi" />. Barontini yurdunda tek kişilik oda (285 €/ay; Aralık–Ocak 242 €, Eylül yarım ay
          142,50 €) ve şehir dışı bursu 7.171,11 € (ISEE ≤ 16.666,67 €) için hesap <Src k="hesap" />:
        </p>
        <ul>
          <li>Eylül–Kasım cepten: 250 € depozito + 142,50 + 285 + 285 € kira = <b>962,50 €</b>.</li>
          <li>Aralık sonu: 7.171,11 €'nun yarısı 3.585,56 €; eksi Aralık–Eylül kirası 2.621,50 € = <b>yaklaşık 964 €</b> nakit (yemek kartı ve CAF ücreti istersen bundan da düşülür).</li>
          <li>Mart'ta yaklaşık 717 € (28 Şubat'a kadar 9 kredi), Haziran'dan itibaren yaklaşık 2.868 € (10 Ağustos'a kadar 30 kredi).</li>
        </ul>
        <p>Yani yurt çıkarsa Eylül'den sonraki 12 ayın kirası çözülüyor, ama Aralık'ta eline geçen nakit az; Ocak–Mayıs'ı bu parayla ve Mart taksitiyle geçirirsin.</p>

        <h3>Gizli maliyet kalemleri</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Kalem</th><th>Tutar ya da kural</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Başvuru ücretleri</td><td>Okul başına 30–60 €: Pisa 30, Sapienza 30, Trento 30 (kabulde ayrıca 100 € onay), PoliMi 50 (1 Aralık'tan sonra 150), PoliTo 50, Padova 60. İade edilmez.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Vize harcı</td><td>Öğrenci D vizesi 50 €; iDATA'da Türk lirası nakit ödenir.</td><td><Src k="resmi" /></td></tr>
              <tr><td>iDATA hizmet bedeli</td><td>Ayrıca alınıyor; sitelerde 2.000 TL civarı yazıyor.</td><td><Src k="yok" /></td></tr>
              <tr><td>Apostil ve yeminli tercüme</td><td>Diploma ve transkript (vize için apostil + İtalyanca çeviri + çeviriye yeniden apostil). ISEE parificato için ailenin bütün gelir, tapu ve banka belgeleri de İtalyancaya çevrilip apostillenir. Belge sayısı fazla, toplam tutar ciddi olabilir.</td><td><Src k="yok" /></td></tr>
              <tr><td>CIMEA ya da denklik belgesi</td><td>Okul isterse ücretli. Padova ve PoliTo başvuruda istemiyor.</td><td><Src k="yok" /></td></tr>
              <tr><td>Kayıtta ödenen harç</td><td>UniBo 157,04 € (140 € bölge vergisi burs çıkarsa iade); Padova'da bursa başvurmak için 30 Eylül'e kadar 208 € (192 € vergi + 16 € pul); <b>PoliMi'de burs adayı harcın iki taksitini önce kendisi öder</b>, burs kesinleşince geri alır (ISEEU parificato yoksa toplam 3.883,04 €'ya kadar).</td><td><Src k="resmi" /></td></tr>
              <tr><td>Oturum izni</td><td>116,46 € (16 € pul + 30 € posta + 70,46 € elektronik kart). Ayrıca 4 vesikalık.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Sağlık</td><td>Ya özel sigorta ya da İtalyan sağlık sistemine (SSN) gönüllü kayıt: öğrenciye yılda en az 700 €. <b>SSN takvim yılına göre ödenir ve bölünmez</b>: Eylül'de ödersen 700 € yalnızca 31 Aralık'a kadar geçerli, Ocak'ta yeniden 700 €. Oturum izni sigortandan uzun verilmez.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Kira depozitosu</td><td>Yasal üst sınır 3 aylık kira. Piyasada genelde 2–3 ay + ilk ay peşin.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Emlakçı ücreti</td><td>Ajansla tutarsan genelde 1 aylık kira + %22 KDV; pazarlık edilebiliyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Kira sözleşmesi kaydı</td><td>Sözleşme 30 gün içinde Gelir İdaresi'ne kaydedilir: yıllık kiranın %2'si (en az 67 €), ev sahibiyle yarı yarıya. Ev sahibi "cedolare secca" seçtiyse yok. Kayıtsız sözleşme bursun şehir dışı tutarını ve oturum iznini tehlikeye atar.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Şehir dışı bursu için sözleşme</td><td>En az 10 aylık, adına kayıtlı kira ya da yurt gerekir (ER.GO). Lazio'da sözleşme 27 Aralık'a kadar sisteme girilmezse "pendolare" sayılırsın; tutar yaklaşık yarıya iner.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Yurt depozitoları</td><td>ER.GO 250 €, DSU Toscana 262,50 €, PoliMi 500 € (kabulden sonra 48 saat içinde).</td><td><Src k="resmi" /></td></tr>
              <tr><td>Faturalar</td><td>Özel evde elektrik, gaz, internet ve apartman giderleri kiraya dahil olmayabilir. Yurtlarda dahil.</td><td><Src k="ozet" /></td></tr>
              <tr><td>İlk günler</td><td>Ev bulana kadar 1–3 hafta hostel ya da kısa süreli oda.</td><td><Src k="ozet" /></td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Oda kiraları (Immobiliare.it, Ağustos 2026 haberleri): Milano ortalama 704 €, Bologna 585 €, Pisa 364 €, İtalya ortalaması 575 € <Src k="ozet" />.
          Bölgesel yurtlar çok daha ucuz: Bologna'daki ER.GO yurtlarında aylık 217–322 € <Src k="resmi" />.
        </p>

        <h3>Güz 2027'de gitmeden önce cebinde ne kadar olmalı?</h3>
        <p>
          Yazdığın "2020"yi Güz 2027 (2027/28) diye okudum. Aşağıdaki tablo varıştan ilk burs ödemesine (Aralık sonu) kadar gerçekten harcayacağın
          parayı gösteriyor. Vize için gösterilecek 10.179,85 € bunun yerine geçmez; ayrıca gösterilir, ama harcanmaz.
          Varsayımlarım: Eylül ortasında varış, yemek-ulaşım-telefon için ayda 350 € (Milano'da 400 €), ev eşyası 150 €, ev ararken 2 hafta geçici
          kalış 500–600 €. Türkiye'deki çeviri, sigorta ve iDATA masrafları dahil değil <Src k="hesap" />.
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Senaryo</th><th>Varıştan Aralık sonuna</th><th>Aralık'ta gelen burs</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Bologna, ER.GO yurdu + burs</td><td>Yurt 962,50 € + oturum izni 116,46 € + harç 157,04 € + yaşam ~1.225 € + eşya 150 € ≈ <b>2.600 €</b>; Türkiye'deki masraflarla <b>3.000–3.500 €</b></td><td>~964 € (kira peşin kesildikten sonra)</td><td><Src k="hesap" /></td></tr>
              <tr><td>Bologna, özel oda (585 €) + burs</td><td>Geçici kalış 500 € + imzada 1.755–3.124 € (ilk ay, 2–3 ay depozito, varsa emlakçı ve kayıt vergisi) + Ekim–Aralık kirası 1.755 € + oturum izni, harç, yaşam, eşya ≈ <b>5.650–7.000 €</b>; Türkiye'dekilerle <b>6.000–7.500 €</b></td><td>3.585,56 €</td><td><Src k="hesap" /></td></tr>
              <tr><td>Milano, özel oda (704 €) + PoliMi bursu</td><td>Geçici kalış 600 € + imzada 2.112–3.759 € + Ekim–Aralık kirası 2.112 € + harcın iki taksiti 880–3.883 € (ISEE'ye göre; burs kesinleşirse iade) + vergi ve pul 206 € + oturum izni, yaşam, eşya ≈ <b>7.600–12.200 €</b></td><td>Burs tutarının yarısı (yurtta değilse 5.857–8.248 €'nun %50'si)</td><td><Src k="hesap" /></td></tr>
              <tr><td>Burs çıkmazsa</td><td>Bütün yıl senin: Bologna'da özel odayla yalnızca kira ve yaşam yılda ~11.200 €, üstüne harç (UniBo yabancı gelir belgesiyle 157 €, belgesiz 3.217 €'ya kadar)</td><td>Yok</td><td><Src k="hesap" /></td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><b>En ucuz yol yurt.</b> Bölgesel yurt başvurusu burs başvurusuyla birlikte ve erken kapanıyor (ER.GO'da 2026'da yurt için son gün 6 Ağustos'tu). AB dışı birinci sınıflara ayrılan yer sınırlı.</li>
          <li><b>Pisa en hafif nakit akışını veriyor</b>: DSU Toscana'da yurt ve günde iki öğün bursun parçası olarak ücretsiz; Eylül–Aralık arası nakit ihtiyacın depozito, oturum izni ve cep harçlığına iner. Ama nakit kısım küçük (Bant 1'de yılda 3.338 €).</li>
          <li><b>Milano'da riski PoliMi'nin harç kuralı büyütüyor</b>: burs adayı birinci sınıf önce harcı öder, burs kesinleşince geri alır. İadenin ne zaman yapıldığını ilan yazmıyor.</li>
          <li><b>Ocak–Mayıs da sıkışık.</b> Aralık'ta gelen yarım burs Haziran'a kadar idare etmeli; ikinci yarı kredi şartına bağlı ve Haziran–Ekim'de geliyor. 300–500 € yedek tut.</li>
        </ul>

        <h3>Forumlarda ve haberlerde öne çıkanlar</h3>
        <p>Reddit uygulama içi tarayıcıda engelli olduğu için yorumları doğrudan açamadım; aşağıdakiler arama özetlerinden ve haberlerden <Src k="ozet" />.</p>
        <ul>
          <li><b>"İlk dönemi bursuz geçirirsin."</b> r/polinetwork'te öğrenciler ilk yıl kayıt ücreti ve harcın ilk taksitini önceden ödemek gerektiğini, sonuçların geç çıktığını yazıyor. Bu, resmi ilanlarla uyuşuyor.</li>
          <li><b>Vize randevusu en büyük risk.</b> 2024 güzünde İstanbul ve İzmir'de iDATA randevuları 5–7 ay sonraya verildi; yaklaşık 1.000 Türk öğrenci dönemi ya da yerini kaybetti, bazıları konsolosluğa karşı dava kazandı. Ankara daha hızlı işlemişti. Sahte "iDATA aracısı" dolandırıcılığı da haberlere geçti. Ayrıntılar ve erteleme seçenekleri <Link to="/soru-cevap?s=kabul-erteleme">kabul erteleme</Link> cevabında.</li>
          <li><b>Kira dolandırıcılığı yaygın.</b> En sık görülen: fotoğrafları çalınmış, ortalamadan ucuz bir ilan için evi görmeden kapora istemek. Bologna'da 2024'te bir öğrenci görüntülü görüşmeden sonra 2.350 € gönderdi, ev yoktu; Milano'da sahte Airbnb sayfaları kullanılıyor. Evi görmeden ya da iade güvencesi olan bir platform dışında para gönderme.</li>
          <li><b>Anahtardan önce 3–5 aylık kira</b> (depozito + ilk ay + emlakçı) gerektiği rehberlerde sık geçiyor; özellikle Milano'da.</li>
          <li><b>Kayıtsız ya da "kara" kira</b> teklifleri ucuz görünür ama şehir dışı bursunu ve oturum iznini kaybettirir; sözleşmenin Gelir İdaresi kaydını iste.</li>
        </ul>

        <h3>Güz 2027 için sıralama</h3>
        <ul>
          <li><b>Aralık 2026:</b> 2027/28 bursunda büyük ihtimalle ailenin 2026 gelirleri ve 31 Aralık 2026'daki varlıkları sayılacak (2026/27 ilanları bir önceki yılı kullandı). Hangi belgelerin gerektiğini şimdiden öğren; ER.GO ve DSU Toscana listeleri <Link to="/burs/dsu-italy">DSU burs sayfasında</Link>.</li>
          <li><b>Ocak–Haziran 2027:</b> başvurular ve kabuller. Kabul gelir gelmez Universitaly ön kaydı ve iDATA randevusu; randevu için Ekim'i bekleme.</li>
          <li><b>Haziran–Ağustos 2027:</b> bölgesel burs ve yurt başvurusu; ailenin gelir, tapu (m²) ve banka belgelerini Türkiye'de çevirtip apostillet. Vize dosyasında 10.179,85 € + dönüş parası, 6 aylık dökümle.</li>
          <li><b>Eylül 2027:</b> varış, kayıt, oturum izni, İtalyan banka hesabı (IBAN'ı bursa gir). Özel evde kalırsan sözleşmeyi kaydettir.</li>
          <li><b>Aralık 2027 sonu:</b> ilk yarım burs. <b>10 Ağustos 2028:</b> kredi şartı; kalan yarı Haziran–Ekim 2028.</li>
        </ul>
      </>
    ),
    unverified: [
      "Bütün burs tarihleri ve tutarları 2026/27 ilanlarından; 2027/28 ilanları 2027 yazında çıkacak. Tarihlerin bir yıl kayması ve kapsamın aynı kalması tahmin.",
      "iDATA hizmet bedeli (yaklaşık 2.000 TL) yalnızca vize danışmanı sitelerinde görüldü; iDATA'nın resmi tarifesi açılmadı.",
      "Türkiye'de apostil, yeminli İtalyanca tercüme ve CIMEA belgesinin toplam maliyeti doğrulanamadı.",
      "Vize için gereken seyahat sağlık sigortasının ve İtalya'da kabul edilen özel öğrenci sigortalarının fiyatı araştırılmadı.",
      "Oda kirası ortalamaları (Milano 704 €, Bologna 585 €, Pisa 364 €) Immobiliare.it raporlarının haber özetlerinden; rapor açılmadı. Roma, Torino ve Padova için güncel rakam bulunamadı.",
      "Emlakçı ücretinin genelde 1 aylık kira + KDV olması ve anahtardan önce 3–5 aylık kira gerektiği rehber ve kiralama sitelerinden; yasal bir kural değil.",
      "Depozitonun yasal üst sınırının 3 aylık kira olması (Legge 392/1978 md. 11) Brocardi ve Confedilizia özetlerinden; Normattiva'daki metin açılmadı.",
      "PoliMi'de burs adayının ödediği harcın ne zaman iade edildiği ilanda yazmıyor; PoliTo ve Sapienza'da burs adayının harç taksitlerini beklemeye alıp alamadığı bu cevapta okunmadı.",
      "Reddit yorumları ve 2024 iDATA gecikmeleri arama özetlerinden ve haberlerden; Reddit sayfaları açılamadı.",
      "Ulusal kapsamın PNRR fonuyla desteklendiği ve 2027/28'de değişebileceği haber özetlerinden.",
    ],
    sources: [
      { label: "İtalya İstanbul Başkonsolosluğu: öğrenci vizesi (kayıt) belge listesi, Temmuz 2026 (PDF)", url: "https://consistanbul.esteri.it/wp-content/uploads/2026/07/01_STUDIO-Immatricolazione_ENG_CG-ISTANBUL-1.pdf" },
      { label: "İtalya Dışişleri: konsolosluk harç tablosu (öğrenci D vizesi 50 €, PDF)", url: "https://www.esteri.it/wp-content/uploads/2026/09/tariffa_consolare.pdf" },
      { label: "ER.GO: 2026/27 burs ve yurt ilanı (PDF)", url: "https://www.er-go.it/cosa-fare-per/bandi-di-concorso/leggi-il-bando/bando-di-concorso-benefici-dsu-a-a-2026_2027.pdf/@@download/file" },
      { label: "Lazio DiSCo: 2026/27 İngilizce ilan (PDF)", url: "https://laziodisco.it/wp-content/uploads/2026/07/BANDO-DIRITTO-ALLO-STUDIO-ENG-26-27.pdf" },
      { label: "DSU Toscana: 2026/27 İngilizce ilan (PDF)", url: "https://www.dsu.toscana.it/documents/4390857/32478257/EN_bando+borsa+alloggio+2026-2027.pdf/eeffc852-e4e4-5539-dab2-9aebbd3c7a46?t=1786108838438" },
      { label: "EDISU Piemonte: 2026/27 ilan (PDF)", url: "https://www.edisu.piemonte.it/sites/default/files/documentazione/bandi-di-concorso/Bando_borsa_di_studio_servizio_abitativo_premio_di_laurea_contributo_studenti_con_disabilit%C3%A0_dal_46_p.c._iscritti_al_collocamento_mirato_a.a._2026-27_0.pdf" },
      { label: "UniPd/ESU (Veneto): 2026/27 İngilizce ilan (PDF)", url: "https://wwwassets.unipd.it/sites/default/files/2026-07/1.Bando%20Borse%20Studio%202026-27_ENG_0.pdf" },
      { label: "PoliMi: 2026/27 DSU ilanı (PDF)", url: "https://www.polimi.it/fileadmin/user_upload/studenti/tasse-borse-agevolazioni-economiche/dsu/bando_2026-2027/Bando_Benefici_DSU_2026-2027.pdf" },
      { label: "Opera Universitaria Trento: 2026/27 İngilizce ilan (PDF)", url: "https://www.operauni.tn.it/wp-content/uploads/allegati/amministrazioneTrasparente/2026/bandi/Call-for-application-2026-2027-Opera-Universitaria_.pdf" },
      { label: "Regione Lazio: 2025/26'da bütün uygun öğrenciler kazanan (28 Nisan 2026)", url: "https://regione.lazio.it/notizie/Borse-studio-2025-2026-scorre-graduatoria-dichiarati-vincitori-tutti-studenti-idonei" },
      { label: "UniBo: uluslararası öğrenciler için sağlık güvencesi (SSN 700 €, takvim yılı)", url: "https://www.unibo.it/it/studiare/vivere-luniversita-e-la-citta/salute-e-assistenza/assistenza-sanitaria-e-cure-mediche-a-bologna-cesena-forli-ravenna-e-rimini/assistenza-sanitaria-per-gli-studenti-internazionali" },
      { label: "UniPd: oturum izni masrafları ve belgeler", url: "https://www.unipd.it/rinnovare-permesso-soggiorno-studenti" },
      { label: "Agenzia delle Entrate: kira rehberi (kayıt vergisi %2, en az 67 €, PDF)", url: "https://agenziaentrate.gov.it/portale/documents/20143/3015794/GUIDA%2BAFFITTI%2B17%2BOTTOBRE%2BINTERNET%2B%281%29.pdf" },
      { label: "Sky TG24: oda kiraları, Ağustos 2026 (Immobiliare.it verisi)", url: "https://tg24.sky.it/economia/2026/08/04/affitti-studenti-prezzi-stanze-singole-citta-piu-care-classifica" },
      { label: "AGI: oda kiraları %6,2 düştü (12 Ağustos 2026)", url: "https://www.agi.it/economia/news/2026-08-12/affitto-stanze-studenti-38483571/" },
      { label: "Brocardi: Legge 392/1978 md. 11 (depozito)", url: "https://brocardi.it/legge-equo-canone/titolo-i/capo-i/art11.html" },
      { label: "Il Sole 24 Ore: öğrenci kiralarında kapora dolandırıcılıkları", url: "https://en.ilsole24ore.com/art/student-rents-advance-deposit-phantom-landlord-scams-and-irregular-contracts-increase-tips-to-defend-yourself-AHskbt2C" },
      { label: "Hürriyet Daily News: Türk öğrencilerin İtalya vize sorunu (2024)", url: "https://hurriyetdailynews.com/turkish-students-struggle-to-secure-visas-for-italian-universities-202859" },
      { label: "European Correspondent: 1.000 Türk öğrenci vize bekliyor", url: "https://www.europeancorrespondent.com/r/a-thousand-turkish-students-left-in-limbo-by-italian-bureaucracy" },
    ],
  },
  {
    id: "aile-desteksiz-finansman",
    title: "Aile desteği yoksa para nereden bulunur?",
    q: "Farz et ki bloke hesap için param yetmiyor ve ailemden alacak param da yok. Yurt dışında master yapabilmem için bana çıkış yolları öner: nasıl para bulabilirim? Banka yollarını düşün, başka yolları da düşün; bir şekilde para bulmam lazım.",
    topic: "Finansman",
    asked: "2026-11-17",
    checked: "2026-11-17",
    short:
      "Bloke hesabın tamamını bankadan borçlanmak gerçekçi değil: 250.000 TL'yi aşan ihtiyaç kredisi en fazla 12 ay vadeyle veriliyor; 11.904 €'luk (≈ 663.000 TL) bir kredinin taksiti benim hesabımla ayda 70.000–75.000 TL. Yabancı kapılar da şu an kapalı: Prodigy yeni başvuru almıyor, KfW ve CHANCEN AB dışından yeni gelen öğrenciye kredi vermiyor. İşe yarayanlar: maaşından birikim; eksik 2.000 € civarındaysa 125.000 TL'ye kadar 36 ay vadeli küçük bir kredi (taksit ≈ 6.500–7.600 TL); KYK'nın yurt dışında okuyana da verdiği faizsiz öğrenim kredisi (yüksek lisansta Almanya'da ayda 20.690 TL, İtalya'da 17.764 TL; ama vizeden sonra gelir); ailenin parasını değil yalnızca birinin gelirini ya da imzasını isteyen yollar; parasız gidilen tam burslar. Aile desteği olmadan Güz 2027'de en zor ülke Almanya; daha az para isteyen İtalya ve Avusturya daha gerçekçi.",
    body: () => (
      <>
        <h3>Önce hedef: ne kadar para göstermen gerekiyor?</h3>
        <p>
          TL karşılıkları atlastaki kurla (1 € = 55,70 TL, 23 Ekim 2026) <Src k="hesap" />. Kur değiştikçe TL karşılığı da değişir; hedefini euro
          olarak takip et.
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Ülke</th><th>Gösterilecek para</th><th>TL karşılığı</th><th>Para kilitli mi?</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Almanya</td><td className="num">11.904 €/yıl</td><td className="num">≈ 663.000 TL</td><td>Evet. Almanya'ya gidince ayda 992 € olarak sana geri ödenir.</td><td><Src k="resmi" /></td></tr>
              <tr><td>İtalya</td><td className="num">10.179,85 € + dönüş parası</td><td className="num">≈ 567.000 TL</td><td>Hayır. Senin hesabında durur; ilk ayların parası da budur, ama oturum izninde geçim kanıtı yeniden istenir.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Avusturya, 24 yaş altı</td><td className="num">722,58 € × 12 = 8.670,96 €</td><td className="num">≈ 483.000 TL</td><td>Hayır. Kaynaklar birleştirilebilir.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Avusturya, 24 yaş ve üstü</td><td className="num">1.308,39 € × 12 = 15.700,68 €</td><td className="num">≈ 874.500 TL</td><td>Hayır.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Türkiye, tezli yüksek lisans</td><td className="num">yok</td><td className="num">–</td><td>Vakıf okullarında ücret muafiyeti ve burs var.</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li>Almanya'daki tutar BAföG reformuyla 2027'de yaklaşık 12.960 €'ya çıkabilir; ayrıntı <Link to="/soru-cevap?s=master-asistanlik">asistanlık cevabında</Link>.</li>
          <li>İtalya'da varıştan Aralık'taki ilk bursa kadar şehre ve kalacağın yere göre 3.000–12.200 € harcıyorsun; döküm <Link to="/soru-cevap?s=italya-nakit-akisi">İtalya nakit akışı</Link> cevabında.</li>
        </ul>

        <h3>Banka kredisi: kurallar</h3>
        <ul>
          <li><b>"Eğitim kredisi" ayrı bir ürün değil</b>, ihtiyaç kredisinin bir türü. İş Bankası'nın sayfası 18 yaş, düzenli gelir belgesi (bordro ya da vergi levhası) ve okulun ücret belgesi ya da proforma faturasını istiyor; yurt dışından söz etmiyor <Src k="resmi" />. Yani krediyi <b>gelirin varken, işten ayrılmadan önce</b> çekmen gerekir; işsiz bir öğrenciye banka kredi vermez.</li>
          <li><b>Vade sınırı (BDDK, 13 Şubat 2025, 11152 sayılı karar; 2026'da değişmedi):</b> 125.000 TL'ye kadar en fazla 36 ay, 125.000–250.000 TL arası 24 ay, 250.000 TL üstü 12 ay. Eğitim için bir istisna bulamadım <Src k="ozet" />.</li>
          <li><b>Faiz:</b> 26 Ekim 2026'da 12 ay vadeli 500.000 TL için aylık %2,99 ile %4,54 arasında <Src k="ozet" />. Haberdeki taksitler KKDF ve BSMV dahil: faize %30 ekleyince birebir aynı taksiti buluyorum <Src k="hesap" />. Bu, vergilerle birlikte yıllık yaklaşık %58 (aylık %2,99) ile %80 (aylık %3,88) maliyet demek <Src k="hesap" />.</li>
        </ul>
        <p>Aylık %2,99 (listedeki en düşük) ve %3,88 (İş Bankası) ile hesap; 24 ve 36 ay vadede bankalar farklı faiz isteyebilir <Src k="hesap" />:</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Kredi</th><th>En uzun vade</th><th>Aylık taksit</th><th>Toplam geri ödeme</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>125.000 TL (≈ 2.244 €)</td><td className="num">36 ay</td><td className="num">6.508–7.597 TL<br /><span className="sub">≈ 117–136 €</span></td><td className="num">234.280–273.494 TL</td><td><Src k="hesap" /></td></tr>
              <tr><td>250.000 TL (≈ 4.488 €)</td><td className="num">24 ay</td><td className="num">16.208–18.195 TL<br /><span className="sub">≈ 291–327 €</span></td><td className="num">388.981–436.688 TL</td><td><Src k="hesap" /></td></tr>
              <tr><td>500.000 TL (≈ 8.977 €)</td><td className="num">12 ay</td><td className="num">52.927–56.553 TL<br /><span className="sub">≈ 950–1.015 €</span></td><td className="num">635.128–678.633 TL</td><td><Src k="hesap" /></td></tr>
              <tr><td>İtalya tutarı, ≈ 567.000 TL</td><td className="num">12 ay</td><td className="num">60.022–64.133 TL<br /><span className="sub">≈ 1.078–1.151 €</span></td><td className="num">720.258–769.595 TL</td><td><Src k="hesap" /></td></tr>
              <tr><td>Bloke hesap, ≈ 663.000 TL</td><td className="num">12 ay</td><td className="num">70.187–74.995 TL<br /><span className="sub">≈ 1.260–1.346 €</span></td><td className="num">842.248–899.940 TL</td><td><Src k="hesap" /></td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><b>Bloke hesabın tamamını krediyle doldurmayı önermem.</b> Taksit ayda 70.000 TL'yi aşıyor ve kredi çektiğin ay başlıyor, yani Almanya'ya gitmeden önceki aylarda da ödüyorsun. Bloke hesabın sana geri ödediği 992 € bile taksite (1.260–1.346 €) yetmiyor; yaşamak için ayrıca çalışman gerekir. İş hemen çıkmazsa hem kira hem taksit kalır.</li>
          <li><b>Küçük kredi mantıklı olabilir.</b> 125.000 TL / 36 ay taksiti 6.500–7.600 TL; aşağıdaki KYK kredisi (Almanya'da ayda 20.690 TL) ya da ayda birkaç saatlik öğrenci işi bunu karşılar. Birikimin hedefe 2.000 € kadar yaklaştıysa açığı böyle kapatabilirsin.</li>
          <li><b>Zamanlama ve belge.</b> İtalya konsolosluğu son 6 ayın dökümüne ve paranın kaynağına bakıyor; son anda hesaba giren büyük para soru doğurabilir <Src k="resmi" />. Kredi yasal ve izlenebilir bir kaynak, ama konsolosluğun krediyle gösterilen parayı nasıl değerlendirdiği yazmıyor <Src k="yok" />. Kredi sözleşmesini ve dekontu dosyaya koy. Almanya'da bloke hesap sağlayıcısı Fintiba, "yüksek riskli" ülkelerden gelen ve profiline göre bazı başka başvuranlardan paranın kaynağını belgelemesini istiyor <Src k="ozet" />; kredi sözleşmesi bu belge olur.</li>
          <li><b>Yapma:</b> kredi kartından nakit avans ve kayıt dışı borç; birden çok krediyi üst üste yığmak; borç parayı birikim gibi göstermek.</li>
        </ul>

        <h3>Faizsiz devlet kredisi: KYK yurt dışında da veriyor</h3>
        <ul>
          <li><b>Kural:</b> Gençlik ve Spor Bakanlığı Kredi Yönetmeliği (Resmî Gazete 3 Kasım 2023, 32358) lisansüstü öğrencileri de kapsıyor; 35 yaşını doldurmamış olmak gerekiyor. Yurt dışında okuyanların öğrencilik durumu her yıl teyit ediliyor (md. 7/4). Türkiye'de oturan bir kefilin noterden kefaletname vermesi gerekiyor; vermezsen ödeme yapılmıyor (md. 10) <Src k="resmi" />.</li>
          <li><b>Faiz yok:</b> borç, aldığın tutar kadar (md. 18). Geri ödeme okulla ilişiğin kesildikten iki yıl sonra başlıyor ve kredi aldığın ay sayısı kadar sürüyor (md. 19). Çalışmıyorsan erteleyebilirsin: ilk yıl eksiz, sonra yılda %10 (ya da daha düşükse TÜFE) ekleniyor (md. 22) <Src k="resmi" />.</li>
          <li><b>Tutar ülkeye göre değişiyor (14 Aralık 2026'da düzeltildi):</b> yüksek lisansta ayda Almanya 20.690 TL (≈ 371 €), Avusturya 20.840 TL (≈ 374 €), İtalya 17.764 TL (≈ 319 €); Türkiye'de 8.000 TL. Bu cevabın ilk hali yurt dışı için de 8.000 TL yazıyordu, yanlıştı. Bunlar 2026 tutarları; Ocak 2027'den itibaren zamlı ödenecek <Src k="resmi" />.</li>
          <li><b>Takvim:</b> başvuru yılda bir kez, e-Devlet'ten; 2026'da 12–16 Ekim'di. Yurt dışındakiler tanıma fişini 30 Kasım'a, taahhütname ve kefaletnameyi 5 Aralık 2026'ya kadar tamamladı <Src k="resmi" />.</li>
          <li><b>Okul şartı:</b> istenen Özel Öğrenci Tanıma Fişi'ni eğitim ataşeliği ya da konsolosluk veriyor; bunun için okulun YÖK tarafından tanınması gerekiyor <Src k="resmi" />.</li>
          <li><b>Sınırı:</b> kaç kişiye ve ne kadar verileceğini Bakanlık her yıl belirliyor (md. 5). Para ancak okula kaydolduktan sonra, yani vizeden sonra geliyor. Bloke hesap ya da İtalya'daki para kanıtı için işe yaramaz; oradaki aylık bütçeye ya da küçük bir banka kredisinin taksitine yarar. Ayrıntı: <Link to="/burs/kyk-kredi">KYK öğrenim kredisi</Link>. KYK'nın geri ödemesiz bursu yurt dışında yalnızca öncelikli öğrencilere veriliyor.</li>
          <li>Kefil para vermiyor, imza atıyor; ama sen ödemezsen borç ona kalır.</li>
        </ul>

        <h3>Yabancı ve Alman krediler: şu an kapalı</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Kaynak</th><th>Durum</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Prodigy Finance (kefilsiz, uluslararası master kredisi)</td><td>16 Kasım 2026'da güncellenen sayfası: Güz 2026'da yalnızca seçili bölgelerden mevcut öğrencilere açık; Bahar 2027 başvuruları durduruldu ve hiçbir bölgede açık değil. Açık olsa da pahalı: örnek değişken faiz %11,61, %4,2 işlem ücreti; para okula ödeniyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>KfW Studienkredit</td><td>Almanlar, en az 3 yıldır Almanya'da yaşayan AB vatandaşları ve aile üyeleri; Almanya'da kayıtlı adres şart. Öğrenci vizesiyle yeni gelen Türk vatandaşına uygun değil.</td><td><Src k="ozet" /></td></tr>
              <tr><td>BAföG</td><td>Öğrenim amaçlı oturum izniyle gelen yabancıya genelde verilmiyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>CHANCEN eG (gelire bağlı geri ödeme)</td><td>Ortak okullardaki öğrenim ücretini finanse ediyor, geçimi değil; arama özetine göre şu an AB dışı vatandaşlara finansman yok.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Alman bankaları</td><td>Genelde Almanya'da oturum izni, SCHUFA kaydı ve Alman kefil istiyor; vize öncesinde işe yaramaz.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Erasmus+ Master Loan</td><td>2016'da QNB Finansbank bu krediyi veriyordu. AB'nin bankalara başvuru penceresi 2020'de kapandı; bugün Türkiye'de veren bir banka bulamadım.</td><td><Src k="yok" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Ailenin parası değil, birinin geliri ya da imzası</h3>
        <p>"Aileden para alamamak" ile "kimsenin desteği olmamak" aynı şey değil. Bu yollarda kimse sana para vermiyor; biri gelirini gösteriyor ya da imza atıyor:</p>
        <ul>
          <li><b>Almanya:</b> Almanya'da yaşayan ve yeterli geliri olan herhangi biri (akraba olması gerekmiyor) yabancılar dairesinde taahhütname verebilir; o zaman bloke hesap gerekmez. Kimseye bakmakla yükümlü değilse en az 3.010 € net maaş gerekiyor ve 5 yıl boyunca senin kamu masraflarından sorumlu oluyor. Ayrıntı <Link to="/soru-cevap?s=garantor-baba">garantör cevabında</Link> <Src k="resmi" />.</li>
          <li><b>Avusturya:</b> AB'de yaşayan biri Avusturyalı bir noterde kefalet beyanı (Haftungserklärung) verebilir; kaynaklar birleştirilebiliyor: biraz senin paran, biraz kefalet <Src k="resmi" />.</li>
          <li><b>İtalya:</b> İtalya'da yasal oturan yabancılar, İtalyan vatandaşları ya da güvenilir kurumlar (üniversite, yerel yönetim) garanti verebiliyor <Src k="resmi" />.</li>
          <li><b>KYK:</b> Türkiye'de oturan bir kefil, noterde.</li>
        </ul>
        <p>Bunlar imzalayan kişi için gerçek bir yük. Birinden istemeden önce neyi imzalayacağını açıkça göster.</p>

        <h3>Parasız gidilen burslar</h3>
        <ul>
          <li><Link to="/burs/erasmus-mundus">Erasmus Mundus</Link>: ücret ve geçim; bloke hesabın yerini tutuyor. Atlastaki programların ilk son günleri 4–5 Ocak 2027.</li>
          <li><Link to="/burs/ylsy">YLSY</Link>: GNO 2,50 ve ALES 75; mecburi hizmet var. 2026 çağrısı açık, son gün 22 Aralık 2026 (14 Aralık 2026'da güncellendi).</li>
          <li><Link to="/burs/stipendium-hungaricum">Stipendium Hungaricum</Link> (Macaristan): son gün büyük ihtimalle 15 Ocak 2027.</li>
          <li><Link to="/burs/invest-your-talent">Invest Your Talent in Italy</Link> (Nisan–Mayıs 2027 bekleniyor) ve <Link to="/burs/maeci">MAECI</Link> (Mart 2027 bekleniyor): verilmiş burs İtalya vizesinde para kanıtı yerine geçiyor.</li>
          <li><Link to="/burs/dsu-italy">İtalya DSU</Link>: senin senaryonda avantajlı. Ailenin gelir ve varlığı düşükse burs en yüksek kademeden çıkar (Bologna'da şehir dışı öğrenciye 7.171,11 €, ISEE ≤ 16.666,67 €) <Src k="resmi" />. Ama sonuç vizeden sonra kesinleşiyor; vizede 10.179,85 €'yu yine göstermen gerekiyor. Trento'da AB dışı yeni gelenlere kapalı.</li>
        </ul>
        <p>Hepsinin ayrıntısı <Link to="/soru-cevap?s=bloke-hesapsiz-yollar">12.000 € olmadan Avrupa'ya nasıl gidilir?</Link> cevabında ve <Link to="/burslar">Burslar</Link> sayfasında.</p>

        <h3>Çalışarak: şimdi Türkiye'de, sonra orada</h3>
        <p>
          Şu an çalışıyorsun; en temiz para kanıtı kendi maaş hesabındaki birikim. İtalya konsolosluğu zaten maaş girişleri görünen 6 aylık dökümü
          tercih ediyor <Src k="resmi" />. Ayda ne kadar biriktirmen gerektiği <Src k="hesap" />:
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Hedef</th><th>Güz 2027 (Aralık–Ağustos, 9 ay)</th><th>Güz 2028 (21 ay)</th></tr></thead>
            <tbody>
              <tr><td>Almanya, 11.904 €</td><td className="num">1.323 €/ay ≈ 73.700 TL</td><td className="num">567 €/ay ≈ 31.600 TL</td></tr>
              <tr><td>İtalya, 10.179,85 €</td><td className="num">1.131 €/ay ≈ 63.000 TL</td><td className="num">485 €/ay ≈ 27.000 TL</td></tr>
              <tr><td>Avusturya (24 yaş altı), 8.670,96 €</td><td className="num">963 €/ay ≈ 53.700 TL</td><td className="num">413 €/ay ≈ 23.000 TL</td></tr>
            </tbody>
          </table>
        </div>
        <p className="small">Başvuru ücretleri, çeviri, apostil, vize ve uçak bileti bunlara dahil değil. 125.000 TL'lik küçük bir kredi hedefi yaklaşık 2.244 € azaltır.</p>
        <ul>
          <li><b>Almanya'da:</b> yılda 140 tam ya da 280 yarım gün; üniversite içindeki öğrenci işleri bu sınıra sayılmıyor. HiWi olarak lisans mezununa en fazla 15,81 €/saat. Kendi hesabına (serbest) çalışmak yabancılar dairesinin ayrıca izin vermesine bağlı (§ 21 Abs. 6 AufenthG) <Src k="resmi" />.</li>
          <li><b>Avusturya'da:</b> hizmet sözleşmesiyle çalışmak için işveren AMS'den izin alır; haftada 20 saate kadar iş piyasası testi yok. <b>Eser sözleşmesiyle (Werkvertrag) serbest çalışma çalışma izni istemiyor</b>; bir yazılım işini sonuç olarak teslim etmek bu türe girebilir, vergi ve sigorta senin sorumluluğunda (OeAD, Nisan 2025) <Src k="resmi" />. İş geliri ilk başvuruda ve oturum uzatmada geçim kanıtı sayılıyor.</li>
          <li><b>İtalya'da:</b> haftada en fazla 20 saat, yılda 1.040 saat <Src k="resmi" />.</li>
          <li><b>Türkiye'deki işine uzaktan devam etmek:</b> bunun Almanya'da 140 gün sınırına sayılıp sayılmadığını ve vergi ile sigorta durumunu resmi bir kaynakta bulamadım <Src k="yok" />. İşverenle ve okul şehrinin yabancılar dairesiyle konuşmadan buna güvenme.</li>
        </ul>

        <h3>Önerdiğim sıra</h3>
        <ul>
          <li><b>Kasım 2026 – Şubat 2027:</b> parasız yolları dene: Erasmus Mundus (ilk son günler 4–5 Ocak), Stipendium Hungaricum, ALES puanın varsa YLSY. Bunlar para değil zaman istiyor.</li>
          <li><b>Aralık 2026'dan itibaren:</b> her ay maaştan biriktir; ilerlemeyi euro olarak izle.</li>
          <li><b>Mart–Mayıs 2027:</b> kabullere ve birikimine göre ülkeyi seç. Birikim (gerekirse küçük krediyle) Avusturya'ya ya da İtalya'ya yetiyorsa oraya git; Almanya'ya yetmiyorsa Almanya'yı Güz 2028'e bırak.</li>
          <li><b>Kredi gerekirse:</b> işten ayrılmadan önce, en fazla 125.000 TL ve 36 ay. İtalya için vize başvurusundan aylar önce çek; sözleşmeyi ve dekontu sakla.</li>
          <li><b>Haziran–Ağustos 2027:</b> İtalya'ya gideceksen DSU ve yurt başvurusu (ailenin gelir ve tapu belgeleri çevrilip apostillenir).</li>
          <li><b>Ekim 2027:</b> KYK öğrenim kredisi başvurusu; varınca öğrenci işi.</li>
          <li><b>Hiçbiri olmazsa:</b> kabulünü ertele (<Link to="/soru-cevap?s=kabul-erteleme">kabul erteleme</Link>) ya da Türkiye'de burslu tezli yüksek lisans yap.</li>
        </ul>
      </>
    ),
    unverified: [
      "BDDK vade sınırları AA'nın 14 Şubat 2025 haberinden ve 2026 tarihli rehberlerden; BDDK'nın 11152 sayılı karar metni açılmadı. Eğitim kredileri için bir vade istisnası bulunamadı.",
      "Kredi faizleri Finansopia'nın 26 Ekim 2026 haberinden (12 ay, 500.000 TL); bankaların kendi faiz sayfaları açılmadı. 24 ve 36 ay vadede aynı faiz varsayıldı.",
      "KYK'nın Ocak 2027'den sonraki tutarları açıklanmadı. Yurt dışındakilere ilk ödemenin hangi ay yapıldığı GSB sayfalarında yazmıyor.",
      "KfW Studienkredit şartları KfW bilgi notunun arama özetinden; PDF indirilemedi, KfW sayfası tarayıcıda içerik vermedi.",
      "BAföG'ün öğrenim amaçlı oturum izniyle gelene verilmediği üçüncü taraf kaynaklardan; BAföG § 8 okunmadı.",
      "CHANCEN eG'nin AB dışı vatandaşlara finansman vermediği arama özetinden; ilgili sayfa 404 verdi.",
      "Alman bankalarının şartları Prodigy'nin blog yazısından (üçüncü taraf).",
      "Erasmus+ Master Loan: EIF bankalar için başvuru penceresinin 2020'de kapandığını yazıyor; Türkiye'de bugün bu krediyi veren bir banka olup olmadığı doğrulanamadı.",
      "Fintiba'nın paranın kaynağını isteme kuralı arama özetinden; sayfa açılmadı. Türkiye'nin bu 'yüksek riskli' listede olup olmadığı ve kredi sözleşmesinin kabul edilip edilmediği bilinmiyor.",
      "İtalya konsolosluğunun krediyle gösterilen parayı nasıl değerlendirdiği yazılı değil.",
      "Türk işverene Almanya, İtalya veya Avusturya'dan uzaktan çalışmanın öğrenci izni, vergi ve sigorta açısından durumu bulunamadı.",
    ],
    sources: [
      { label: "Prodigy Finance: hangi bölgeler kredi alamaz (16 Kasım 2026 güncellemesi)", url: "https://support.prodigyfinance.com/hc/en-us/articles/360000134385-Which-regions-aren-t-eligible-for-a-loan" },
      { label: "Prodigy Finance: Almanya'da uluslararası öğrenciye kredi, 2026 (KfW, Alman bankaları, örnek faiz)", url: "https://prodigyfinance.com/resources/blog/can-international-students-get-a-student-loan-to-study-in-germany-the-2026-reality/" },
      { label: "AA: BDDK ihtiyaç kredisi limitlerini güncelledi (14 Şubat 2025)", url: "https://www.aa.com.tr/tr/ekonomi/bddk-ihtiyac-kredisi-limitlerinde-guncelleme-yapti/3482257" },
      { label: "Finansopia: 500 bin TL kredinin geri ödemesi (26 Ekim 2026)", url: "https://www.finansopia.com/ekonomi/500-bin-tl-kredinin-geri-odemesi-ne-kadar-oldu/" },
      { label: "İş Bankası: Eğitim Kredisi", url: "https://www.isbank.com.tr/TR/bireysel/krediler/ihtiyac-kredileri/egitim-kredisi/Sayfalar/egitim-kredisi.aspx" },
      { label: "GSB Kredi Yönetmeliği (mevzuat.gov.tr)", url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=40391&MevzuatTur=7&MevzuatTertip=5" },
      { label: "KYGM: 2026-27 burs/kredi sonuçları (6 Kasım 2026)", url: "https://kygm.gsb.gov.tr/HaberDetaylari/1/305251/burs-kredi-sonuclari-aciklandi.aspx" },
      { label: "KYGM: ülkelere göre aylık burs/kredi tutarları (PDF, Temmuz 2026)", url: "https://kygm.gsb.gov.tr/Public/Edit/images/KYGM/012014/YURT%20DISI%20UCRETLER%202026.pdf" },
      { label: "KYGM: yurt dışında okuyanlar için genel bilgiler", url: "https://kygm.gsb.gov.tr/Sayfalar/2442/2390/YurtDisiOgrenciGenelBilgiler" },
      { label: "GSB KYGM: yurt dışı öğrencileri için başarı belgesi formu (PDF)", url: "https://kygm.gsb.gov.tr/Public/Edit/images/KYK/EHizmetler/Yurt_Disi_Ogrencileri_İcin_Basari_Belgesi.pdf" },
      { label: "KfW: Studienkredit (174) bilgi notu (PDF)", url: "https://kfw.de/PDF/Download-Center/Förderprogramme-(Inlandsförderung)/PDF-Dokumente/6000002590_M_174_Studienkredit.PDF" },
      { label: "CHANCEN eG: öğrenim ücreti finansmanı", url: "https://chancen-eg.de/en/tuition-fees" },
      { label: "EIF: Erasmus+ Master Loan Guarantee Facility", url: "https://eif.org/what_we_do/guarantees/erasmus+master-loan-guarantee-facility/index.htm" },
      { label: "Fintiba: paranın kaynağı belgesi gerekir mi?", url: "https://help.fintiba.com/hc/en-gb/articles/115001710505-Is-it-required-to-provide-a-confirmation-of-the-source-of-funds" },
      { label: "OeAD: Avusturya'da kimler çalışabilir (Nisan 2025, PDF)", url: "https://oead.at/fileadmin/Dokumente/oead.at/OeAD_Stamm/Nach_Oesterreich/Einreise_und_Aufenthalt/Datenbank_Einreise_Aufenthalt/Infoblaetter/Englisch/Allgemeine_Info_-_Arbeiten_en.pdf" },
      { label: "§ 21 AufenthG (Abs. 6: serbest çalışma izni)", url: "https://www.gesetze-im-internet.de/aufenthg_2004/__21.html" },
      { label: "§ 16b AufenthG (öğrenci izni ve çalışma)", url: "https://www.gesetze-im-internet.de/aufenthg_2004/__16b.html" },
      { label: "İtalya İstanbul Başkonsolosluğu: öğrenci vizesi belge listesi, Temmuz 2026 (PDF)", url: "https://consistanbul.esteri.it/wp-content/uploads/2026/07/01_STUDIO-Immatricolazione_ENG_CG-ISTANBUL-1.pdf" },
      { label: "Almanya'nın Türkiye temsilcilikleri: eğitim amaçlı ikametler", url: "https://tuerkei.diplo.de/tr-tr/service/05-visaeinreise/2728636-2728636" },
    ],
  },
  {
    id: "ozu-sinavsiz-bahar",
    title: "ALES/GRE yokken Özyeğin bahar başvurusu",
    q: "Şimdi Özyeğin'de yüksek lisansa başlamak istiyorum ama GRE veya ALES almadım ben daha. Başvurular için son 6 gün. Fen Bilimleri Enstitüsü'ne bir mail atmak istiyorum: başvurabilir miyim, böyle bir ihtimal var mı gibisinden. Ne önerirsin?",
    topic: "Türkiye",
    asked: "2026-11-17",
    checked: "2026-11-17",
    short:
      "Yazılı kurala göre olmuyor: Bilgisayar Mühendisliği, Yapay Zekâ ve Veri Bilimi tezli YL için ALES sayısal ≥ 65 veya GRE Quant ≥ 149 \"zorunlu\", son gün 22 Kasım (Pazar). Bu baharın ALES'ine yetişemezsin; tek seçenek GRE. Yine de bugün enstitüye yaz: belgeyi sonradan getirmene izin verirlerse Aralık başında GRE'ye girip yetişebilirsin. Yönetmelikte bir yol daha var: özel öğrenci olarak başlayıp derslerin ilk 4 haftasında şartı sağlarsan normal öğrenciliğe geçebiliyorsun. Ama Öğrenci Hizmetleri sayfası özel öğrenciliği başka bir üniversitede kayıtlı olanlara açıyor ve AKTS başına 33.000 TL istiyor. Tezsiz Veri Bilimi sınav istemiyor, ama 820.000 TL ve burssuz.",
    body: () => (
      <>
        <h3>Kural ne diyor?</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Konu</th><th>2026-27 bahar</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Son gün</td><td><b>22 Kasım 2026, Pazar.</b> Enstitüye iş günü olarak yalnızca Salı–Cuma kalıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Sınav şartı</td><td><P k="ozu/bilgisayar-bilimi">Bilgisayar Mühendisliği</P>, <P k="ozu/yapay-zeka">Yapay Zekâ</P> ve <P k="ozu/veri-bilimi">Veri Bilimi</P> tezli YL: ALES sayısal ≥ 65 veya GRE Quant ≥ 149. Belge 5 yıl geçerli. Sayfa "herhangi birini sağlamak zorunludur" diyor. Sonradan teslim ya da şartlı kabul için yazılı bir kural yok.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Tezsiz YL</td><td>Sınav istenmiyor. Bu baharın listesinde tezsiz olarak yalnızca Veri Bilimi var.</td><td><Src k="resmi" /></td></tr>
              <tr><td>GNO</td><td>Bu programlarda alt sınır yok.</td><td><Src k="resmi" /></td></tr>
              <tr><td>İngilizce</td><td>İngilizce bir programdan kayıttan önceki 2 yıl içinde mezun olan YL adayı muaf. Temmuz 2026 mezunu olduğun için muafsın.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Sözlü görüşme</td><td>Zorunlu. Bahar görüşme tarihleri sayfada yazmıyor.</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Sınava yetişebilir misin?</h3>
        <ul>
          <li><b>ALES: bu bahar için yok.</b> ALES/3'ün geç başvurusu 21 Ekim'de kapandı. Sınav 29 Kasım'da, sonuçlar 17 Aralık'ta. Bir sonraki ALES 2027'nin ilk oturumu; 2026'da bu oturum 10 Mayıs'taydı <Src k="resmi" />.</li>
          <li><b>GRE: tek seçenek.</b> Ücret 249 $; Türkiye'de üstüne KDV ekleniyor. Tarih değiştirmek 55 $ <Src k="resmi" />. Evden ya da sınav merkezinde girilebiliyor. Verbal ve Quant puanlarını sınav biter bitmez ekranda görürsün, ama resmi sonuç ETS hesabına <b>8–10 gün</b> sonra düşer <Src k="resmi" />. Yani resmi bir GRE belgesi 22 Kasım'a yetişmez. Aralık'ın ilk haftasında girersen resmi sonuç Aralık ortasında elinde olur. GRE'nin yapısı ve Verbal'ın neden atlanamadığı için <Link to="/soru-cevap?s=gre-verbal">GRE Verbal'a girmek zorunlu mu?</Link> cevabına bak.</li>
        </ul>

        <h3>Hangi yollar var?</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Yol</th><th>Nasıl işler</th><th>Sorun</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>1. Belgeyi sonradan getirmek</td><td>22 Kasım'a kadar başvurursun, GRE sonucunu sonra eklersin.</td><td>Yazılı bir kural yok, karar enstitünün. Bunu ancak e-postayla öğrenebilirsin.</td><td><Src k="yok" /></td></tr>
              <tr><td>2. Özel öğrenci, sonra normal kayıt</td><td>Yönetmeliğin 47. maddesine göre özel öğrenci olarak kaydolursun. Derslerin başlamasından sonraki <b>ilk 4 hafta</b> içinde programın başvuru şartlarını sağlayıp belgelerini sunarsan programa normal öğrenci olarak kaydın "yapılabilir". Lisansüstü dersleri 20 Ocak 2027'de başlıyor; 4 hafta 17 Şubat civarında doluyor.</td><td>Yönetmelik özel öğrenciliği yükseköğretim "mezunu veya öğrencisi" olanlara açıyor. Öğrenci Hizmetleri sayfası ise başka bir üniversitede kayıtlı öğrenci olmayı ve o üniversitenin izin yazısını istiyor; mezun olarak buna uymuyorsun. Ücret 2026-27'de <b>AKTS başına 33.000 TL</b> (KDV dahil). 7,5 AKTS'lik bir ders 247.500 TL tutar. Normal kayda geçince bu paranın iade edilip edilmediği ve burs paketinin verilip verilmediği yazmıyor.</td><td><Src k="resmi" /> <Src k="hesap" /></td></tr>
              <tr><td>3. Tezsiz Veri Bilimi, sonra tezliye geçiş</td><td>Tezsize sınavsız başvurursun. Yönetmeliğin 18/4. maddesine göre tezli programın şartlarını sağlayınca tezliye geçebilirsin; tezsizde aldığın dersleri enstitü yönetim kurulu sayabilir.</td><td>Tezsiz Veri Bilimi program ücreti <b>820.000 TL</b> (3 taksit). Ücret muafiyeti ve burs paketi tezli programlar için. Bedava eğitim ve burs hedefinle çelişiyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>4. GRE ile başka okulların baharı</td><td>Son günü daha geç olan okullar: <U id="odtu" /> 18 Aralık (Bilgisayar Müh. için GRE Q 156), <U id="boun" /> 21 Aralık (güz eşiği Q 153; bahar şartları henüz ilan edilmedi), <U id="itu" /> 21 Ocak (GNO ≥ 2,75 ise Q 156).</td><td>Eşikler Özyeğin'den yüksek. Aralık başındaki bir GRE ancak ODTÜ ve Boğaziçi'ye kıl payı yetişir.</td><td><Src k="resmi" /></td></tr>
              <tr><td>5. Güz 2027</td><td>Özyeğin güz başvurusu geçen yıl 2 Mart – 29 Nisan arasındaydı, geç başvuru 5 Temmuz'a kadar sürdü. GRE'ye ya da 2027'nin ilk ALES'ine rahat yetişirsin.</td><td>Bir dönem kaybedersin. 2027 tarihleri henüz tahmin.</td><td><Src k="ozet" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Ne öneririm?</h3>
        <ol>
          <li><b>E-postayı bugün gönder.</b> fbe@ozyegin.edu.tr adresine yaz. Sayfa, başvuru sorularının e-postayla sorulmasını istiyor. Cevap Perşembe'ye kadar gelmezse enstitüyü telefonla ara (santral +90 216 564 90 00). Taslak aşağıda.</li>
          <li><b>GRE randevusunu cevabı beklemeden araştır.</b> ETS hesabında Aralık'ın ilk haftası için boş yer var mı bak. Hangi yolu seçersen seç (1, 2, 4 ya da 5), GRE gerekiyor. Quant için 149 düşük bir eşik, ama Verbal'a da girmek zorundasın.</li>
          <li><b>Başvuru panelini 22 Kasım'dan önce doldurmaya başla.</b> Panel sınav belgesi olmadan göndermene izin verirse gönder. Enstitü "sonradan getir" derse başvurun zaten içeride olur.</li>
          <li><b>Bir hocadan destek iste.</b> Tezli programda karar sözlü görüşmede ve danışman olabilecek hocada. Bitirme projesi danışmanın Emre Sefer'e ya da çalışmak istediğin bir hocaya durumunu kısaca yazarsan, enstitünün esneklik gösterme ihtimali artabilir. Bu bir tahmin, yazılı bir kural değil.</li>
          <li><b>Tezsiz Veri Bilimi'ni yalnızca son çare olarak düşün.</b> 820.000 TL ödeyip sonra tezliye geçmek, Güz 2027'yi beklemekten çok daha pahalı.</li>
        </ol>

        <h3>E-posta taslağı</h3>
        <p>Köşeli parantezleri doldur. Programı tek seçersen e-posta daha net olur.</p>
        <pre className="qa-mail">{MAIL_OZU_FBE}</pre>
      </>
    ),
    unverified: [
      "Enstitünün ALES/GRE belgesini son günden sonra kabul edip etmediği: FBE sayfası yalnızca \"sağlamak zorunludur\" diyor. Geç belge ya da şartlı kabul için yazılı bir kural bulunamadı; e-postayla sorulacak.",
      "Mezunun özel öğrenci olabilmesi: Lisansüstü yönetmeliği 47/1 \"yükseköğretim kurumu mezunu veya öğrencisi\" diyor; Öğrenci Hizmetleri'nin Özel Öğrenci Kabulü sayfası kayıtlı öğrenci olmayı ve izin yazısını istiyor. Hangisinin uygulandığı bilinmiyor.",
      "Yönetmeliğin 28 Ocak 2025 tarihli güncel metni (v5 PDF) 404 verdi. 18/4 ve 47. madde, Özyeğin'in 31 Ağustos 2022 güncel metninden ve 8.11.2017 tarihli Resmî Gazete'den okundu; 2025'te değişmiş olabilir.",
      "Lisansüstü bahar derslerinin 20 Ocak 2027'de başlaması: 2026-27 akademik takvim PDF'i çok sütunlu; metne çevrilip sütun sırasından okundu. \"İlk 4 hafta\" (17 Şubat civarı) benim hesabım.",
      "Özel öğrenciyken ödenen ücretin normal kayda geçince iade edilip edilmediği ve burs paketinin uygulanıp uygulanmadığı yazılı değil. 7,5 AKTS'lik ders örneği varsayım; Özyeğin lisansüstü derslerinin AKTS değerine bakılmadı.",
      "Bahar sözlü görüşme tarihleri yayımlanmamış.",
      "Boğaziçi'nin bahar 2026-27 GRE eşiği henüz ilan edilmedi; tablodaki 153 güz 2026-27 eşiği.",
      "Özyeğin güz 2027-28 tarihleri, 2026 takviminden kaydırılmış tahmin.",
    ],
    sources: [
      { label: "Özyeğin FBE: Başvuru ve Kabul, 2026-27 bahar (17 Kasım 2026)", url: "https://fbe.ozyegin.edu.tr/tr/basvuru-ve-kabul" },
      { label: "Özyeğin FBE: sınav şartı tablosu (görsel)", url: "https://fbe.ozyegin.edu.tr/sites/default/files/upload/FenBilimleriEnstitusu/tr_bilim_0.jpg" },
      { label: "Özyeğin Lisansüstü Eğitim ve Öğretim Yönetmeliği, 31 Ağustos 2022 güncel metni (md. 18/4 ve 47)", url: "https://www.ozyegin.edu.tr/sites/default/files/upload/OgrenciHizmetleri/2022.08.31_lisansustu-yonetmeligi_guncelleme_tr.pdf" },
      { label: "Resmî Gazete, 8 Kasım 2017, sayı 30234 (yönetmeliğin ilk metni)", url: "https://www.resmigazete.gov.tr/eskiler/2017/11/20171108-4.htm" },
      { label: "Özyeğin Öğrenci Hizmetleri: Özel Öğrenci Kabulü (AKTS başına 33.000 TL)", url: "https://www.ozyegin.edu.tr/tr/ogrenci-hizmetleri/basvuru-kabul/ozel-ogrenci-kabulu" },
      { label: "Özyeğin: 2026-27 lisansüstü öğrenim ücretleri", url: "https://studentservices.ozyegin.edu.tr/tr/ucretler-ve-odemeler/2026-2027-akademik-yili-ucretleri/lisansustu-ogrenim" },
      { label: "Özyeğin: 2026-27 akademik takvim (PDF, v5)", url: "https://studentservices.ozyegin.edu.tr/sites/default/files/upload/OgrenciHizmetleri/2026-2027_akademik_takvim_tr_v5.pdf" },
      { label: "ÖSYM: 2026 Yılı Sınav Takvimi (2026-ALES/3)", url: "https://www.osym.gov.tr/TR,33447/2026.html" },
      { label: "ETS: GRE General Test ücretleri (1 Ağustos 2026'dan itibaren)", url: "https://www.ets.org/gre/test-takers/general-test/register/fees.html" },
      { label: "ETS: GRE sonuçları ne zaman açıklanır", url: "https://www.ets.org/gre/test-takers/general-test/scores/get-scores.html" },
    ],
  },
  {
    id: "sefer-danismanlik-maili",
    title: "Emre Sefer'e danışmanlık maili",
    q: "Emre Sefer ile yüksek lisansta çalışmak istediğimi gösteren bir mail nasıl hazırlayabilirim?",
    topic: "Başvuru belgeleri",
    asked: "2026-11-17",
    checked: "2026-11-17",
    short:
      "Kısa ve somut yaz: ne istediğin (Bahar 2027'de onun danışmanlığında tezli YL), neden o (CS 440, bitirme projesi ve onun bir makalesine bağlanan bir tez fikri), durumun (işin ve eksik GRE; son gün 22 Kasım) ve net bir rica (öğrenci alıyor mu, bu hafta 15 dakikalık görüşme). Laboratuvarının sitesi YL başvurularını CV ile doğrudan ona e-postayla ve iki referans mektubuyla kabul ettiğini yazıyor. Göndermeden önce iki şeye karar ver: tam zamanlı öğrenci olmak için işi bırakacak mısın, ve ABD doktora planını ona nasıl anlatacaksın.",
    body: () => (
      <>
        <h3>Hoca ve laboratuvar hakkında bilinenler</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Konu</th><th>Ne yazıyor</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Unvan, bölüm</td><td>Doçent, Yapay Zekâ ve Veri Mühendisliği. Profilde "AI, Financial Networks, Data Eng." yazıyor. E-posta emre.sefer@ozyegin.edu.tr, ofis telefonu 0216 564 90 21.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Öğrenci kabulü</td><td>Laboratuvar (MLFinBio) sitesi: iyi programlama becerisi ve sağlam matematik altyapısı olan adaylardan YL ve doktora başvurusu kabul ediliyor; ML, derin öğrenme veya finans dersi almış olmak "çok faydalı". Başvuru: CV'yi ona e-postayla gönder, iki referansın mektuplarını doğrudan ona e-postalasın.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Grup</td><td>Sayfada 3 doktora ve 13 YL öğrencisi listeleniyor; çoğu finansta makine öğrenmesi, zaman serisi ve graf modelleri üzerine. Site "yapım aşamasında" diyor, liste güncel olmayabilir. Son YL tez savunması 19 Aralık 2025.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Sana yakın eski tezler</td><td>"Finsentiment" (2022, transfer öğrenmeyle finansal duygu ve risk tahmini) ve Vision Transformer ile varlık fiyatı/yön tahmini (2023). Tez fikrin bunları tekrar etmemeli; senin farkın ufuk, emtia ve sızıntısız değerlendirme.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Son yayınlar (seçme)</td><td>Dubai'de bölge bazlı haftalık konut fiyat endeksi tahmini: uydu radarı ve haber duygusu (arXiv 2602.18572, Şubat 2026). Derin zaman serisi modelleriyle pairs trading (2025). Şirket kârı tahmini (2026). LLM ile finansal tablo hilesi tespiti (2025). SIGIR 2026'da LLM reranker makalesi.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Bağlantılı makalenin bulgusu</td><td>Özete göre 10 haftaya kadar fiyat geçmişi tek başına çok kipli modeller kadar iyi; 14 haftadan sonra haber duygusu ve uydu verisi belirleyici oluyor; 26–34 haftada ortalama mutlak hata 4,48'den 2,93'e iniyor. Haber duygusu sözcük tonu ve semantik gömmelerle birlikte ölçülmüş.</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Göndermeden önce karar ver</h3>
        <ul>
          <li><b>İş mi, tam zamanlı öğrencilik mi?</b> Ücret muafiyeti ve burs paketi (tezli YL'de A/B/C kademesinde 45.000 / 36.000 / 27.000 TL nakit burs, 12 ay boyunca; sayfa ödeme sıklığını açıkça yazmıyor) "tam-zamanlı kabul edilen" öğrenciler için. Burs yönergesi başka bir işte çalışmayı açıkça yasaklamıyor, ama burs Akademik Pratik (AP) dersine, yani asistanlık işine bağlı. AP'den iki kez kalan hem ücret muafiyetini hem burs paketini kaybediyor. Not ortalaması iki dönem üst üste 2,8'in altında kalırsa nakit burs ve yan haklar kesiliyor, ücret muafiyeti kalıyor <Src k="resmi" />. Tam zamanlı bir işle bunlar zor. Hoca bunu ilk görüşmede soracaktır; taslakta iki seçenek var (A / B), birini sil.</li>
          <li><b>ABD doktora planı.</b> Şubat'ta YL'ye başlayıp Fall 2027'de ABD'ye gitmeyi düşünüyorsan bunu ona görüşmede açıkça söyle. ABD başvurularında referans mektubunu da büyük ihtimalle o yazacak; bunu sonradan öğrenmesi güveni zedeler. Bu mailde anmak zorunda değilsin.</li>
          <li><b>Program.</b> <P k="ozu/yapay-zeka">Yapay Zekâ</P> tezli YL'de mezuniyet için tez konusunda İngilizce bir yayın gerekiyor (atlastaki program kaydına göre). <P k="ozu/bilgisayar-bilimi">Bilgisayar Mühendisliği</P> da bahar listesinde. Hangisinde danışmanlık yapacağını ona sor.</li>
        </ul>

        <h3>Mailde ne olsun, ne olmasın</h3>
        <ul>
          <li><b>Kısa olsun.</b> Seni ve projeyi biliyor; projeyi uzun uzun anlatma. Ayrıntıyı ekteki bir sayfalık katkı özetine bırak (<code>profil/referans/Muzaffer_Canan_capstone_katki_ozeti.pdf</code>).</li>
          <li><b>Onun işine bir bağ kur.</b> Taslakta Dubai makalesi seçildi, çünkü senin haber duygusu işinin bir sonraki adımına doğrudan bağlanıyor. Makalenin en azından özetini oku; okumadığın makaleyi anma.</li>
          <li><b>Tez fikrini öneri olarak yaz, karar olarak değil.</b> Hocalar çoğu zaman öğrenciyi kendi projelerine koyar. "Değiştirmeye açığım" cümlesi bunun için.</li>
          <li><b>Eksiğini kendin söyle.</b> ALES/GRE eksiğini, tarihleriyle birlikte. Not ortalamasını ilk mailde anma; derslerindeki notunu zaten biliyor (CS 333 B-, CS 440 B, CS 401 B, CS 402 B+).</li>
          <li><b>Tek bir net rica.</b> "Öğrenci alıyor musunuz" ve "bu hafta kısa bir görüşme". Hocadan enstitüye baskı yapmasını isteme; "bildiğiniz bir yol varsa" yeterli.</li>
        </ul>

        <h3>Zamanlama</h3>
        <ul>
          <li>Enstitüye yazacağın maille (<Link to="/soru-cevap?s=ozu-sinavsiz-bahar">ALES/GRE yokken Özyeğin bahar başvurusu</Link>) aynı gün gönder. Enstitüden cevap geldiyse taslaktaki köşeli paranteze yaz.</li>
          <li>Son gün 22 Kasım Pazar. Perşembe'ye kadar cevap gelmezse ofis saatinde kapısını çal ya da ofisini ara.</li>
          <li>Referans mektubu ricası henüz gitmediyse (<Link to="/soru-cevap?s=referans-mektubu">Referans mektubu nasıl istenir?</Link>) iki ricayı aynı maile koyma. Önce bu mail; yurt dışı referansını görüşmede konuş. Ne zaman ve nasıl isteneceği: <Link to="/soru-cevap?s=sefer-burs-ve-referans">Sefer'e hem burs hem referans sorulur mu?</Link></li>
        </ul>

        <h3>E-posta taslağı</h3>
        <p>Köşeli parantezleri doldur. Ek: CV ve katkı özeti (PDF). Laboratuvar sayfası iki referans istediği için son paragrafta iki hoca adı yaz; <Link to="/soru-cevap?s=ikinci-referans-hoca">Emre Sefer dışında kimden referans?</Link> cevabındaki adaylardan seçebilirsin.</p>
        <pre className="qa-mail">{MAIL_SEFER_YL}</pre>
      </>
    ),
    unverified: [
      "Emre Sefer'in Bahar 2027 için yeni YL öğrencisi alıp almadığı: laboratuvar sitesi genel olarak başvuru kabul ettiğini yazıyor ama site \"yapım aşamasında\"; dönemlik kontenjan veya öğrenci sınırı yayımlanmıyor.",
      "\"Tam zamanlı\" öğrenciliğin başka bir işte tam zamanlı çalışmayla bağdaşıp bağdaşmadığı: burs sayfası ve burs yönergesi tanım vermiyor, çalışmayı açıkça yasaklamıyor.",
      "Emre Sefer'in Bilgisayar Mühendisliği tezli YL'de de danışman olup olamayacağı: profili Yapay Zekâ ve Veri Mühendisliği bölümünde; bu bölümün dışındaki programlara bakılmadı.",
      "Laboratuvarın \"iki referans mektubu\" şartının eski öğrencisi için de geçerli olup olmadığı: sayfa genel bir talimat veriyor.",
    ],
    sources: [
      { label: "Özyeğin Yapay Zekâ ve Veri Mühendisliği: Emre Sefer profili", url: "https://ai.ozyegin.edu.tr/en/emresefer-0" },
      { label: "MLFinBio Lab: Vacancies (başvuru talimatı)", url: "https://ozu-mlfinbio-lab.github.io/vacancies.html" },
      { label: "MLFinBio Lab: People (öğrenciler ve eski tezler)", url: "https://ozu-mlfinbio-lab.github.io/people.html" },
      { label: "MLFinBio Lab: ana sayfa (tez savunması haberleri)", url: "https://ozu-mlfinbio-lab.github.io/" },
      { label: "arXiv 2602.18572: Sub-City Real Estate Price Index Forecasting at Weekly Horizons Using Satellite Radar and News Sentiment", url: "https://arxiv.org/abs/2602.18572" },
      { label: "OpenAlex: Emre Sefer'in yayınları (A5005523015)", url: "https://openalex.org/A5005523015" },
      { label: "Özyeğin FBE: Burs Olanakları 2026-27", url: "https://fbe.ozyegin.edu.tr/tr/maddi-destek" },
      { label: "Özyeğin Lisansüstü Burs Yönergesi (.docx)", url: "https://fbe.ozyegin.edu.tr/sites/default/files/upload/FenBilimleriEnstitusu/ek-2-lisansustu_burs_yonergesi.docx" },
    ],
  },
  {
    id: "sefer-burs-ve-referans",
    title: "Sefer'e hem burs hem referans sorulur mu?",
    q: "Yurt dışında da (Almanya, İtalya vb.) yüksek lisans yapmak istiyorum. Emre Hoca'ya mail atarken onunla çalışmak istediğimi, alanına ilgimi ve bitirme projesini birlikte yaptığımızı yazıp, onunla çalışabileceğim şekilde burslu kabul edilme ihtimalim olup olmadığını, şu an böyle bir kontenjanı olup olmadığını sormak istiyorum. Yoksa en azından başka üniversitelere başvurmak için referans istemek istiyorum. Ama bunu aynı mailde yazarsam hocaya isteğimi yeterince göstermemiş olur muyum?",
    topic: "Başvuru belgeleri",
    asked: "2026-11-17",
    checked: "2026-11-17",
    short:
      "Korkun kısmen haklı, ama sorun referans istemek değil, ikisini \"yer yoksa\" diye tek maile bağlamak. Öyle yazarsan hoca kolay seçeneği seçebilir (\"yer yok, mektup yazarım\"). İlk mail tek bir şey sorsun: burslu bir yerle onun danışmanlığında çalışmak. Referansı bu hafta yapacağınız görüşmede, cevabı ne olursa olsun iste. Bahar kabulün GRE'ye, mülakata ve enstitünün burs kararına bağlı; sonuç büyük ihtimalle yurt dışı mektuplarının son günlerinden (15 Aralık – 13 Ocak) önce kesinleşmez. Gerekçesi açık bir yedek başvuru isteğini zayıflatmaz. Zayıflatan şey, planını saklamak ya da gerçek olmayan bir öncelik söylemek olur.",
    body: () => (
      <>
        <h3>Korkun neden kısmen haklı</h3>
        <ul>
          <li><b>"Yer yoksa referans" cümlesi hocaya bir çıkış kapısı verir.</b> "Yer yok, mektup yazarım" demek, "sana yer açalım" demekten kolaydır. İki seçenekli bir mail kolay olanın seçilmesine yol açar.</li>
          <li><b>Mail iki ayrı karar ister.</b> Danışmanlık kararı acil (son gün 22 Kasım), referans kararı acil değil. Aynı mailde ikisi birden olunca acil olanın cevabı gecikebilir.</li>
          <li><b>Ama referans istemek tek başına olumsuz bir işaret değil.</b> Mezun öğrencisine yurt dışı için mektup yazmak bir hocanın olağan işi. Burada asıl önemli olan, istediğin şeyin gerekçesinin açık olması: bahar kabulün sınav belgesine bağlı, yedek başvuru yapman bu yüzden mantıklı. Hoca sınav sorununu senin mailinden zaten öğrenecek.</li>
          <li><b>İsteği gösteren şeyler somut olanlardır:</b> onun makalesine bağlanan bir tez fikri, makaleyi gerçekten okumuş olmak, gerekirse işi bırakmaya hazır olmak (taslakta A seçeneği), bu hafta görüşme istemek ve dönem başlamadan hazırlanmayı önermek (bu cümle taslağa eklendi). "Hayalim" gibi büyük sözler bunların yerini tutmaz.</li>
        </ul>

        <h3>Neden referansı "yer yoksa"ya bırakmamalısın</h3>
        <p>Sefer "yer var" dese bile bahar kabulün kesinleşmiş olmaz. Kabul için enstitünün GRE'yi sonradan almayı kabul etmesi, mülakat ve enstitü yönetim kurulunun burs kararı da gerekiyor. Yurt dışı mektuplarının ilk son günleri o kesinleşmeden geliyor:</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Tarih</th><th>Ne</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td className="num">22 Kas (Pazar)</td><td>Özyeğin 2026-27 Bahar lisansüstü başvurusu son gün</td><td><Src k="resmi" /></td></tr>
              <tr><td className="num">Aralık başı</td><td>GRE; resmi sonuç sınavdan 8–10 gün sonra</td><td><Src k="resmi" /></td></tr>
              <tr><td className="num">15 Ara</td><td>CU Boulder CS doktora: mektuplar dahil tüm belgeler, uzatma yok (oraya başvuracaksan)</td><td><Src k="resmi" /></td></tr>
              <tr><td className="num">1 Oca · 8 Oca</td><td>UConn CSE doktora · UVA Veri Bilimi doktora (kaç mektup istedikleri pilot raporda ayrıca yazılmadı)</td><td><Src k="resmi" /></td></tr>
              <tr><td className="num">4–13 Oca</td><td><Link to="/burs/erasmus-mundus">Erasmus Mundus</Link>: CYBERSURE 4 Ocak (iki akademik mektup öneriliyor), CoDaS 5 ve DEAI 11 Ocak (mektup isteğe bağlı), EDISS 12 Ocak (iki akademik mektup), Imaging 12 Ocak (bir mektup), IMLEX 13 Ocak (iki mektup).</td><td><Src k="resmi" /></td></tr>
              <tr><td className="num">20 Oca</td><td>Özyeğin'de lisansüstü dersleri başlıyor</td><td><Src k="resmi" /></td></tr>
              <tr><td className="num">?</td><td>Özyeğin bahar kabul ve burs sonucu: ilan sayfası tarih vermiyor; görüşme tarihleri de yazmıyor</td><td><Src k="yok" /></td></tr>
            </tbody>
          </table>
        </div>
        <p className="hint">ABD satırları 16 Kasım'da okunan resmi sayfalardan (<Link to="/soru-cevap?s=abd-hoca-maili">ABD'de doktora için hoca maili</Link>), Erasmus Mundus satırı atlastaki çağrı kayıtlarından (hepsi <i>kesin</i>). Kısa listendeki Avrupa programlarından Bochum başvuruda yalnızca iki hocanın kurumsal e-posta adresini istiyor; mektubu gerekirse en erken Ocak'ta istiyor. PoliMi kayıtlarında referans şartı yok.</p>
        <p>Yani "önce danışmanlık cevabını bekleyip sonra referans isterim" planı, cevap "evet" olsa bile çalışmaz. Yurt dışına Güz 2027 için hiç başvurmayacaksan referansa şimdi gerek yok. Başvuracaksan referansı şimdi istemen gerekiyor.</p>

        <h3>Burslu yer hocanın elinde mi?</h3>
        <ul>
          <li><b>Tam olarak değil.</b> Burs yönergesine göre burslu kabulün koşulu akademik başarı. Burslu öğrencileri her program kendisi belirliyor. Son liste Enstitü Müdürü'nün önerisi, Rektör Yardımcısı'nın görüşü ve Enstitü Yönetim Kurulu kararıyla kesinleşiyor. Ayrıca her dönem tezli programa kayıt yaptıranların program bazında en az %15'ine YÖK bursu veriliyor <Src k="resmi" />.</li>
          <li><b>Bu yüzden "kontenjanınız var mı" yerine "danışmanlığınızda burslu bir öğrenciye yer var mı" diye sor.</b> Hoca bursu tek başına veremez. Ama danışmanlığı kabul etmesi ve programda seni desteklemesi işe yarar. Bunun ne kadar etkili olduğu yazılı bir kural değil.</li>
          <li><b>Projeye bağlı bir yer var mı?</b> Laboratuvarın ana sayfasında ve "Vacancies" sayfasında projeye bağlı ücretli bir pozisyon ilanı yok; ayrı bir proje sayfası da yok <Src k="resmi" />. TÜBİTAK gibi bir proje bursiyerliği varsa bu ayrı bir yol. Görüşmede sorabilirsin.</li>
        </ul>

        <h3>Hangi cümleyi kuracaksın? Önce şuna karar ver</h3>
        <p><b>Sefer sana burslu bir yer verirse yurt dışı planın ne olur?</b> Mailde ve görüşmede söyleyeceğin şey buna bağlı. Danışmanlık maili taslağına bunun için bir "plan cümlesi" eklendi.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Planın</th><th>İlk mailde</th><th>Görüşmede referans</th></tr></thead>
            <tbody>
              <tr>
                <td>1. Burada başlarsam yurt dışından vazgeçerim</td>
                <td>Plan cümlesini sil.</td>
                <td>"Bahar kabulüm GRE'ye bağlı olduğu için yedek olarak yurt dışına da başvuracağım" de ve referansı iste. Özyeğin kesinleşirse yurt dışı başvurularını bırakırsın.</td>
              </tr>
              <tr>
                <td>2. YL'yi burada bitirip doktorayı yurt dışında yaparım</td>
                <td>Cümle 2.</td>
                <td>1'deki gibi yedek olarak iste. Doktora başvurusunda yine ondan mektup isteyeceğini de söyle. Dikkat: bu plan Güz 2027 ABD doktora başvurusuyla çelişir, çünkü Şubat'ta başlayıp Eylül'de ayrılmış olursun.</td>
              </tr>
              <tr>
                <td>3. Güz 2027'de yurt dışına gitmek de gerçek bir seçenek</td>
                <td>Cümle 3.</td>
                <td>Açıkça iste. Hoca bunu bilerek karar versin. Tezli YL bursu 4 dönem için verilir <Src k="resmi" />; Eylül'de ayrılırsan yalnızca bir dönem okumuş olursun. O sırada hoca sana bir konu ve AP görevi vermiş olur.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><b>Söylediğin öncelik gerçek önceliğin olsun.</b> Mektubu o yazacağı için hangi okullara başvurduğunu zaten görecek. Almanya ana hedefinse "önceliğim burası" deme.</li>
          <li><b>Bir dönem okuyup ayrılmanın maddi sonucu:</b> burs yönergesinde, programdan ayrılan öğrencinin aldığı bursu geri ödemesine dair bir madde yok. Kayıt dondurursan nakit burs kesiliyor, ücret muafiyeti kalıyor <Src k="resmi" />. Kayıtta ayrı bir burs taahhütnamesi imzalatılıp imzalatılmadığına bakılmadı <Src k="yok" />.</li>
          <li><b>Referansı 2 Kasım taslağıyla zaten istediysen</b> (<Link to="/soru-cevap?s=referans-mektubu">Referans mektubu nasıl istenir?</Link>) ve kabul ettiyse danışmanlık mailinde referanstan söz etme. Görüşmede program listesini ver, yeter.</li>
        </ul>

        <h3>Sıra</h3>
        <ol>
          <li><b>Bugün veya yarın:</b> danışmanlık maili (aşağıda, güncellendi) ve enstitü maili, aynı gün. Danışmanlık mailinde referanstan söz etme.</li>
          <li><b>Görüşmede:</b> önce danışmanlık ve burslu yer. Sonra planını anlat, sonra referansı iste. Referansı "yer yoksa" diye değil, "her durumda" ya da "yedek için" diye iste.</li>
          <li><b>Görüşmeden sonraki gün:</b> referans maili, program ve son tarih tablosuyla birlikte (aşağıda). Hocaya en az üç hafta süre bırakmaya çalış.</li>
          <li><b>Görüşme olmazsa:</b> Perşembe'ye kadar cevap gelmezse ofisine git ya da ara. Yine de görüşemezsen referans mailini en geç 25 Kasım'da gönder. CU Boulder'a başvuracaksan 15 Aralık'a üç hafta kalır.</li>
        </ol>
        <p className="callout">
          <b>Görüşmede söyleyebileceğin cümle (plan 1 ve 2 için):</b> "Hocam, burada sizinle çalışmayı gerçekten istiyorum. Ama bahar kabulüm GRE'ye bağlı ve sonuç Ocak'tan önce kesinleşmeyebilir. Bu yüzden Güz 2027 için yurt dışına da yedek olarak başvuracağım. Bunlar için sizden referans rica edebilir miyim?"<br />
          <b>Plan 3 için:</b> "Güz 2027 için yurt dışında da başvurular yapıyorum, burada sizinle başlamayı da çok istiyorum. Bu ikisini nasıl bağdaştırabileceğimi size danışmak istedim. Hangisi olursa olsun, başvurularım için sizden referans rica edebilir miyim?"
        </p>

        <h3>Taslak 1: danışmanlık maili (güncellendi)</h3>
        <p>Üç değişiklik var: 1. rica artık burslu yeri soruyor, bir plan cümlesi eklendi (1'de sil, 2 veya 3'te seç), ve "dönem başlamadan hazırlanırım" cümlesi eklendi. Ayrıntılar: <Link to="/soru-cevap?s=sefer-danismanlik-maili">Emre Sefer'e danışmanlık maili</Link>.</p>
        <pre className="qa-mail">{MAIL_SEFER_YL}</pre>

        <h3>Taslak 2: referans maili (görüşmeden ya da cevabından sonra)</h3>
        <p>Ek: program ve son tarih tablosu, katkı özeti (<code>profil/referans/Muzaffer_Canan_capstone_katki_ozeti.pdf</code>). Mektubun zorunlu olduğu ilk son tarih, başvuracağın yerlere göre 15 Aralık (CU Boulder) ya da 12 Ocak (EDISS, Imaging) olacak. UConn (1 Ocak) ve UVA (8 Ocak) da listendeyse onların mektup şartına bak.</p>
        <pre className="qa-mail">{MAIL_SEFER_REF}</pre>
      </>
    ),
    unverified: [
      "Özyeğin 2026-27 Bahar lisansüstü kabul ve burs sonuçlarının açıklanma tarihi: FBE ilan sayfası görüşme ve sonuç tarihi vermiyor; akademik takvimde lisansüstü sonuç tarihi olup olmadığına bu soru için yeniden bakılmadı.",
      "Emre Sefer'in projeye bağlı (ör. TÜBİTAK) bursiyer yeri olup olmadığı: laboratuvar sitesinde ilan yok; Özyeğin'in proje veritabanına ve TÜBİTAK kayıtlarına bakılmadı.",
      "Danışman desteğinin burslu kabul kararına pratikte ne kadar etki ettiği: yönerge kararı programa ve enstitüye veriyor, hocanın rolünü yazmıyor.",
      "Bir dönem burs alıp ayrılan öğrencinin geri ödeme yükümlülüğü: burs yönergesinde madde yok; kayıtta ayrı bir taahhütname veya sözleşme imzalatılıp imzalatılmadığı bilinmiyor.",
      "UConn CSE ve UVA Veri Bilimi doktora başvurularında kaç referans mektubu istendiği: 16 Kasım'daki pilot raporda son gün ve not kuralları okundu, mektup sayısı ayrıca yazılmadı.",
      "Hocanın yedek başvuruyu nasıl karşılayacağı, \"en az üç hafta süre\" ve mailin nasıl kurulacağına dair öneriler genel başvuru pratiğidir, resmi bir kaynağa dayanmaz.",
    ],
    sources: [
      { label: "Özyeğin Lisansüstü Burs Yönergesi (.docx): burslu kabul, YÖK bursu, burs süreleri, kesilme tablosu", url: "https://fbe.ozyegin.edu.tr/sites/default/files/upload/FenBilimleriEnstitusu/ek-2-lisansustu_burs_yonergesi.docx" },
      { label: "Özyeğin FBE: Burs Olanakları 2026-27", url: "https://fbe.ozyegin.edu.tr/tr/maddi-destek" },
      { label: "Özyeğin: 2026-27 akademik takvim (PDF, v5)", url: "https://studentservices.ozyegin.edu.tr/sites/default/files/upload/OgrenciHizmetleri/2026-2027_akademik_takvim_tr_v5.pdf" },
      { label: "MLFinBio Lab: ana sayfa", url: "https://ozu-mlfinbio-lab.github.io/" },
      { label: "MLFinBio Lab: Vacancies", url: "https://ozu-mlfinbio-lab.github.io/vacancies.html" },
      { label: "CU Boulder CS: How to apply (PhD)", url: "https://www.colorado.edu/cs/admissions/graduate-admissions/how-apply/how-applyphd" },
      { label: "UConn CSE: PhD admissions", url: "https://computing.engineering.uconn.edu/graduate-studies/ph-d-program/ph-d-admissions/" },
      { label: "UVA School of Data Science: PhD deadlines", url: "https://datascience.virginia.edu/degrees/phd/deadlines" },
    ],
  },
];
