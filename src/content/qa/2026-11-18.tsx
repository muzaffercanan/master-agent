// Questions asked on 18 Nov 2026. Read in full on 18 Nov: Waterloo's graduate references page,
// Reading's references help page, Stanford's graduate recommendations page, Ontario Tech's letters of
// recommendation page and the DAAD scholarship database entry for the study scholarship (50026200).
// Oxford's referee page returned 403; its rule is from a search excerpt. Program rules come from the
// atlas records (school files and data/scholarships/*.json), read on the dates in their verifiedAt.
// referans-matematik-hocalari: Özyeğin math staff page, Bilkent math faculty page and Edemen's Özyeğin
// profile read on 18 Nov; exam facts from the ÖSYM and MEB documents in profil/belgeler/.
// niyet-mektubu-brainstorm: the three career brainstorm transcripts in MUZO-BELGELER/yüksek lisans belgeler/
// read in full on 18 Nov and checked against the CV, both transcripts, the ÖSYM and MEB documents, the
// TOEFL score report (page rendered as an image; its text layer swaps the Writing/Speaking labels), the
// existing Özyeğin statement draft and Emre Sefer's Özyeğin profile page (read on 18 Nov).
import { Link } from "react-router-dom";
import type { QaEntry } from "./index";
import { P, U } from "./links";

/** How a row was checked: official page read in full, search excerpt, or the atlas record. */
function Src({ k }: { k: "resmi" | "ozet" | "kayit" | "yok" }) {
  if (k === "resmi") return <span className="pill kesin" title="Resmi sayfa bugün okundu">resmi</span>;
  if (k === "kayit") return <span className="pill kesin" title="Atlastaki kayıttan; resmi sayfa kaydın verifiedAt tarihinde okundu">kayıt</span>;
  if (k === "ozet") return <span className="pill tahmin" title="Resmi sayfa açılamadı; arama özeti">özet</span>;
  return <span className="pill na" title="Resmi kaynaktan teyit edilemedi">doğrulanamadı</span>;
}

/** Erasmus Mundus program detail page in the app. */
function Em({ id, children }: { id: string; children: string }) {
  return <Link to={`/burs/erasmus-mundus/${id}`}>{children}</Link>;
}

/** Verdict cell for the TOEFL table. */
function V({ k }: { k: "ok" | "moi" | "no" | "?" }) {
  if (k === "ok") return <span className="pill kesin">Yeter</span>;
  if (k === "moi") return <span className="pill tahmin">MOI ile</span>;
  if (k === "no") return <span className="pill na">Yetmez</span>;
  return <span className="pill na">Belirsiz</span>;
}

/** Shared paragraph on pre-university math results, checked against the ÖSYM and MEB documents. */
const MATH_BG = `Matematik altyapım üniversiteden önce de güçlüydü. Konya Meram Fen Lisesi'nden mezun oldum. 2020 YKS'de AYT Matematik ve Fen testlerinin 80 sorusunun hepsini doğru yaptım (Matematik 40/40); sayısal puan türünde Türkiye sıralamam 2.419 oldu ve Özyeğin Bilgisayar Mühendisliği'ne tam bursla yerleştim.`;

const MAIL_OZ = `Konu: Yüksek lisans başvurularım için referans mektubu ricası (MATH 104, 2021-22 Bahar)

Sayın Doç. Dr. Mehmet Öz,

Ben Muzaffer Canan. 2021-22 Bahar döneminde sizden MATH 104 Mühendislik için Yüksek Matematik II dersini (C şubesi) aldım ve B+ ile geçtim. Temmuz 2026'da Özyeğin Bilgisayar Mühendisliği'nden mezun oldum. Şu an yazılım mühendisi olarak çalışıyorum ve yapay zekâ, veri bilimi ve nicel finans alanlarında yüksek lisans başvurularına hazırlanıyorum (Özyeğin, Almanya, İtalya ve Erasmus Mundus programları).

Başvurduğum programların çoğu matematik altyapısına ayrıca bakıyor. Bölüm derslerindeki notlarım matematik derslerimdeki kadar güçlü değil; bu yüzden matematik tarafımı görmüş bir hocamdan referans almak benim için çok önemli. Olasılık ve stokastik süreçler alanınız, finansta makine öğrenmesi üzerine yaptığım bitirme projesiyle de örtüşüyor.

${MATH_BG}

Kalabalık bir dersti; beni hatırlamamanız çok doğal. Uygun görürseniz 15 dakikalık bir görüşmede kendimi tanıtmak isterim. Mektup yazacak kadar tanımadığınızı düşünürseniz bunu da tamamen anlarım.

Ekte CV'm ve transkriptim var. Mektuplar, portalların size e-postayla göndereceği bağlantıyla yükleniyor. İlk son tarihler Ocak 2027 başında; mektubu [15 Aralık] civarına yetiştirebilirseniz çok rahat ederim. Kabul ederseniz programları ve son tarihleri tek bir tabloda göndereceğim.

Vakit ayırdığınız için teşekkür ederim.

Saygılarımla,
Muzaffer Canan
[Telefon]`;

const MAIL_SALDI = `Konu: Özyeğin'deki MATH 103 dersinizden bir öğrenciniz: referans mektubu ricası

Sayın Doç. Dr. Naci Saldı,

Ben Muzaffer Canan. 2021-22 Güz döneminde Özyeğin'de sizden MATH 103 Mühendislik için Yüksek Matematik I dersini (D şubesi) aldım ve A ile geçtim. Bilkent'e geçtiğinizi gördüm; yeni görevinizde başarılar dilerim.

Temmuz 2026'da Özyeğin Bilgisayar Mühendisliği'nden mezun oldum. Şu an yazılım mühendisi olarak çalışıyorum ve yapay zekâ, veri bilimi ve nicel finans alanlarında yüksek lisans başvurularına hazırlanıyorum (Almanya, İtalya, Erasmus Mundus ve Türkiye). Pekiştirmeli öğrenme ve stokastik kontrol üzerine çalışmalarınız ilgilendiğim alana çok yakın.

Başvurduğum programların çoğu matematik altyapısına ayrıca bakıyor. Bölüm derslerindeki notlarım matematik derslerimdeki kadar güçlü değil; bu yüzden matematik tarafımı görmüş bir hocamdan referans almak benim için çok önemli. Sizin dersiniz üniversitedeki ilk dönemimdi ve transkriptimdeki en yüksek notlardan biri.

${MATH_BG}

Aradan dört yıl geçti; beni hatırlamamanız çok doğal. Uygun görürseniz kısa bir çevrimiçi görüşmede kendimi tanıtmak isterim. Mektup yazacak kadar tanımadığınızı düşünürseniz bunu da tamamen anlarım.

Ekte CV'm ve transkriptim var. Mektuplar, portalların size e-postayla göndereceği bağlantıyla yükleniyor. İlk son tarihler Ocak 2027 başında; mektubu [15 Aralık] civarına yetiştirebilirseniz çok rahat ederim.

Vakit ayırdığınız için teşekkür ederim.

Saygılarımla,
Muzaffer Canan
[Telefon]`;

const MAIL_ERBAY = `Konu: Yüksek lisans başvurularım için referans mektubu ricası (MATH 212, 2022-23 Güz)

Sayın Prof. Dr. Saadet Erbay,

Ben Muzaffer Canan. 2022-23 Güz döneminde sizden MATH 212 Diferansiyel Denklemler dersini (B şubesi) aldım ve B ile geçtim. Temmuz 2026'da Özyeğin Bilgisayar Mühendisliği'nden mezun oldum. Şu an yazılım mühendisi olarak çalışıyorum ve yapay zekâ, veri bilimi ve nicel finans alanlarında yüksek lisans başvurularına hazırlanıyorum (Özyeğin, Almanya, İtalya ve Erasmus Mundus programları).

Başvurduğum programların çoğu matematik altyapısına ayrıca bakıyor. Bölüm derslerindeki notlarım matematik derslerimdeki kadar güçlü değil; bu yüzden matematik tarafımı görmüş bir hocamdan referans almak benim için çok önemli.

${MATH_BG}

Kalabalık bir dersti; beni hatırlamamanız çok doğal. Uygun görürseniz 15 dakikalık bir görüşmede kendimi tanıtmak isterim. Mektup yazacak kadar tanımadığınızı düşünürseniz bunu da tamamen anlarım.

Ekte CV'm ve transkriptim var. Mektuplar, portalların size e-postayla göndereceği bağlantıyla yükleniyor. İlk son tarihler Ocak 2027 başında; mektubu [15 Aralık] civarına yetiştirebilirseniz çok rahat ederim.

Vakit ayırdığınız için teşekkür ederim.

Saygılarımla,
Muzaffer Canan
[Telefon]`;

const MAIL_EDEMEN = `Konu: Yüksek lisans başvurularım için referans mektubu ricası (MATH 217, 2022-23 Yaz)

Sayın Dr. Öğr. Üyesi Çağatay Edemen,

Ben Muzaffer Canan. 2022-23 yaz okulunda sizden MATH 217 Olasılık ve İstatistik dersini (A şubesi) aldım ve B ile geçtim. Bu dersi bahar döneminde geçememiştim; yazın sizin dersinizde tekrar alıp konuyu asıl orada oturttum. Olasılık ve istatistik, sonradan bitirme projemde (finansta makine öğrenmesi) en çok kullandığım konu oldu.

Temmuz 2026'da Özyeğin Bilgisayar Mühendisliği'nden mezun oldum. Şu an yazılım mühendisi olarak çalışıyorum ve yapay zekâ, veri bilimi ve nicel finans alanlarında yüksek lisans başvurularına hazırlanıyorum (Özyeğin, Almanya, İtalya ve Erasmus Mundus programları). Bu programların çoğu matematik altyapısına ayrıca bakıyor; bu yüzden matematik tarafımı görmüş bir hocamdan referans almak benim için çok önemli.

${MATH_BG}

Beni hatırlamamanız çok doğal. Uygun görürseniz 15 dakikalık bir görüşmede kendimi tanıtmak isterim. Mektup yazacak kadar tanımadığınızı düşünürseniz bunu da tamamen anlarım.

Ekte CV'm ve transkriptim var. Mektuplar, portalların size e-postayla göndereceği bağlantıyla yükleniyor. İlk son tarihler Ocak 2027 başında; mektubu [15 Aralık] civarına yetiştirebilirseniz çok rahat ederim.

Vakit ayırdığınız için teşekkür ederim.

Saygılarımla,
Muzaffer Canan
[Telefon]`;

const MAIL_KIRAC = `Konu: Yüksek lisans başvurularım için referans mektubu ricası (CS 401/402 bitirme projesi)

Furkan Hocam merhaba,

Ben Muzaffer Canan. Bitirme projemi sizin CS 401 (2024-25 Bahar, B) ve CS 402 (2025-26 Güz, B+) derslerinizde, Emre Sefer Hoca'nın danışmanlığında yaptım. Olaylara dayalı finansal tahmin üzerine bir projeydi: teknik gösterge görsellerinden ViT ve ConvMixer modelleri, haber başlıklarından da FinBERT tabanlı bir topluluk modeli kurduk. Öneri, ara rapor, sunum ve demo sizin dersinizde değerlendirildi.

Temmuz 2026'da mezun oldum. Şu an yazılım mühendisi olarak çalışıyorum ve yapay zekâ, veri bilimi ve nicel finans alanlarında yüksek lisans başvurularına hazırlanıyorum (Özyeğin, Almanya, İtalya ve Erasmus Mundus programları). Programların çoğu iki akademik referans istiyor; birini Emre Hoca'dan istedim. Projeyi farklı bir açıdan, sunum ve demo tarafından gördüğünüz için ikinci mektubu sizden rica etmek istiyorum.

Bölüm derslerindeki notlarım matematik derslerimdeki kadar güçlü değil. ${MATH_BG}

Projedeki katkılarımı özetleyen bir sayfalık notu, CV'mi, transkriptimi ve bitirme raporumuzu ekte paylaşıyorum. Mektuplar, portalların size e-postayla göndereceği bağlantıyla yükleniyor. İlk son tarihler Ocak 2027 başında; mektubu [15 Aralık] civarına yetiştirebilirseniz çok rahat ederim. Uygun görürseniz kısa bir görüşme de yapabiliriz. Güçlü bir mektup yazabileceğinizi düşünmüyorsanız bunu da tamamen anlarım.

Vakit ayırdığınız için teşekkür ederim.

Saygılarımla,
Muzaffer Canan
[Telefon]`;

const MAIL_SOZER = `Konu: Yüksek lisans başvurularım için referans mektubu ricası (CS 320, 2023-24 Bahar)

Sayın Prof. Dr. Hasan Sözer,

Ben Muzaffer Canan. 2023-24 Bahar döneminde sizden CS 320 Yazılım Mühendisliği dersini aldım ve B ile geçtim. Dersin projesinde [ekip, proje konusu ve senin rolün: bir cümle] üzerinde çalıştım. Temmuz 2026'da mezun oldum; şu an Eurtifact'te backend ağırlıklı yazılım mühendisi olarak çalışıyorum (Python, FastAPI, PostgreSQL, Kubernetes) ve derste öğrendiklerimi her gün kullanıyorum.

Yapay zekâ, veri bilimi ve yazılım alanlarında yüksek lisans başvurularına hazırlanıyorum (Özyeğin, Almanya, İtalya ve Erasmus Mundus programları). Programların çoğu iki akademik referans istiyor; birini bitirme projesi danışmanım Emre Sefer Hoca'dan istedim. İkinci mektubu, yazılım mühendisliği tarafımı görmüş bir hocam olarak sizden rica etmek istiyorum.

Bölüm derslerindeki notlarım matematik derslerimdeki kadar güçlü değil. ${MATH_BG}

Kalabalık bir dersti; beni hatırlamamanız çok doğal. Uygun görürseniz 15 dakikalık bir görüşmede kendimi tanıtmak isterim. Ekte CV'm ve transkriptim var. İlk son tarihler Ocak 2027 başında; mektubu [15 Aralık] civarına yetiştirebilirseniz çok rahat ederim. Mektup yazacak kadar tanımadığınızı düşünürseniz bunu da tamamen anlarım.

Vakit ayırdığınız için teşekkür ederim.

Saygılarımla,
Muzaffer Canan
[Telefon]`;

/** How a brainstorm note was checked against the user's own documents. */
function B({ k }: { k: "belge" | "beyan" | "celiski" }) {
  if (k === "belge") return <span className="pill kesin" title="Belgelerinle (CV, transkript, ÖSYM, MEB, TOEFL, bitirme raporu) karşılaştırıldı">belgede var</span>;
  if (k === "beyan") return <span className="pill tahmin" title="Yalnızca kayıttaki anlatımın; elde belge yok">yalnızca anlatım</span>;
  return <span className="pill na" title="Kayıttaki hâli belgelerinle çelişiyor; mektuba belgedeki hâlini yaz">belgeyle çelişiyor</span>;
}

/** Mail link for an instructor address. */
function M({ e }: { e: string }) {
  return <a className="mono" href={`mailto:${e}`}>{e}</a>;
}

export const QA_2026_11_18: QaEntry[] = [
  {
    id: "niyet-mektubu-brainstorm",
    title: "Niyet mektubu için brainstorm notları",
    q: "Belge klasöründeki (MUZO-BELGELER/yüksek lisans belgeler) kariyer brainstorming'lerini çok dikkatli incele. Niyet mektubu yazarken kullanmanın avantaj olduğu notları liste halinde kaydet.",
    topic: "Başvuru belgeleri",
    asked: "2026-11-18",
    checked: "2026-11-18",
    short:
      "Üç kayıttan niyet mektubunda işe yarayan 14 not çıktı. En güçlüleri şunlar: YKS derecesi ve tam burs, Emre Sefer'le bir yıl süren bitirme projesi, Dream Games case'i için 10 günde sıfırdan yaptığın oyun, en zorlandığın ders olan algoritmaya mezuniyetten sonra kendi başına dönmen ve finans ilginin projeden önce de var olması. Kayıttaki bazı cümleler belgelerinle çelişiyor. Notların ilk yıl değil, ikinci ve üçüncü yıl düştü. Bazı dersleri F veya W'den sonra tekrar aldın. İngilizcen TOEFL'de B2 çıktı. Eurtifact'in CV'deki başlangıç tarihi de kayıtlarla uyuşmuyor. Mektuba her zaman belgedeki hâli yaz.",
    body: () => (
      <>
        <h3>Kayıtlar ve nasıl okudum</h3>
        <p>
          Üç dosya da TurboScribe ile yazıya dökülmüş ses kaydı (dosya tarihi 14 Haziran 2026). İçerikten Madlen'den sonra ve mezuniyetten hemen önce kaydedildikleri anlaşılıyor. Birinci kayıt 30. dakikada kesiliyor, devamı yazıya geçmemiş. Her cümleyi
          CV'n, Türkçe ve İngilizce transkript, ÖSYM ve MEB belgeleri, TOEFL sonuç belgesi, bitirme raporu ve Özyeğin niyet mektubu taslağınla (<span className="mono">profil/basvuru/ozyegin-niyet-mektubu.md</span>) karşılaştırdım.
          Döküm özel adları bozuyor. Mektupta bunların doğru hâlini kullan:
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Dökümde</th><th>Doğrusu</th></tr></thead>
            <tbody>
              <tr><td>"Meranfen Lisesi"</td><td>Meram Fen Lisesi, Konya</td></tr>
              <tr><td>"YKSY"</td><td>YKS (2020)</td></tr>
              <tr><td>"Madden", "Mudland"</td><td>Madlen</td></tr>
              <tr><td>"Keyes"</td><td>case (şirketin verdiği ödev proje)</td></tr>
              <tr><td>"Özge'yi tam burslu kazandı", "öz yayınlar"</td><td>Özyeğin, Özyeğinliler</td></tr>
              <tr><td>"Otlu", "Otlu Tekno Kent"</td><td>ODTÜ, ODTÜ Teknokent</td></tr>
              <tr><td>"Peak"</td><td>Peak Games</td></tr>
              <tr><td>"Arkitekt", "Architect"</td><td>Bilinmiyor. Madlen'den sonra referansla hazırlandığın backend işi. Kayıtlarda Eurtifact adı hiç geçmiyor; bu şirket o olabilir.</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Mektupta kullanılacak 14 not</h3>
        <p>
          Her maddede üç şey var: kayıtta ne dedin, belgede ne yazıyor, mektupta nasıl kullanırsın. Etiketlerin anlamı: <B k="belge" /> belgelerinle doğrulandı, <B k="beyan" /> yalnızca kendi anlatımın, <B k="celiski" /> kayıttaki hâli belgeyle uyuşmuyor.
          İngilizce örnek cümleler yalnızca öneri. Mektubu kendi cümlelerinle yaz.
        </p>
        <ol>
          <li>
            <b>Giriş derecesi ve tam burs.</b> <B k="belge" /> Kayıtta "iki buçuk milyon kişi arasından 2.400'üncü, AYT'yi fullemiştim" diyorsun. ÖSYM belgesine göre Y-SAY başarı sıran 2.419. AYT'de Matematik 40/40, Fizik 14/14, Kimya 13/13, Biyoloji 13/13. Yerleştiğin program "Bilgisayar Mühendisliği (İngilizce) (Burslu)".
            Lise: Meram Fen Lisesi, MEB diploma puanı 97,56. Aday sayısını CV'ndeki gibi "more than two million" diye yaz; kesin sayıya bakmadım.
            <br /><span className="small">Kullanım: not ortalaması paragrafında, kapasiteni gösteren tek bir cümle. Açılış cümlesi yapma.</span>
            <br /><i lang="en">"I entered Özyeğin on a full merit scholarship after ranking 2,419th among more than two million candidates in the national entrance exam, with all 80 mathematics and science questions correct."</i>
          </li>
          <li>
            <b>İngilizce: bir yıl hazırlık ve sınav sonucu.</b> <B k="belge" /> Kayıtta "B2–C1 seviyesinde" diyorsun. Transkriptte 2020-21'de ENG B1 ve ENG B2 hazırlık kurları var. TOEFL iBT (14 Kasım 2026) sonucun: genel 4,0 (80), Okuma 4,0, Dinleme 4,5, Yazma 2,0, Konuşma 5,0, CEFR B2.
            <br /><span className="small">Kullanım: mektupta dil düzeyini iddia etme, bunu sınav sonucu gösterir. Yazma puanın düşük olduğu için mektubun dili de dikkatle okunur: sade, kısa cümleler kur ve göndermeden önce birine okut. CV'ndeki "English — C1" yerine "B2 (TOEFL iBT 80)" yaz.</span>
          </li>
          <li>
            <b>Work and Travel, ABD, 2025 yazı.</b> <B k="beyan" /> Kayıtta staj yerine Work and Travel'ı seçtiğini, İngilizcenin çok geliştiğini, çok sosyalleştiğini ve hayata dair çok şey öğrendiğini söylüyorsun. Bu deneyim CV'nde yok, klasörde de belgesi yok. TOEFL'de en yüksek puanın Konuşma'da (5,0); bu, anlattığınla uyumlu.
            <br /><span className="small">Kullanım: yurt dışındaki programlarda, özellikle ülke değiştirmeyi gerektiren Erasmus Mundus'ta tek cümle: başka bir ülkede kendi başına yaşadın ve çalıştın. Mektupta anarsan CV'ne de ekle (yer, aylar, iş).</span>
            <br /><i lang="en">"In summer 2025 I lived and worked in the United States on the Work and Travel program, my first experience of living on my own abroad."</i>
          </li>
          <li>
            <b>Bitirme projesi: Emre Sefer'le bir yıl, finansta makine öğrenmesi.</b> <B k="belge" /> Kayıtta "bir sene boyunca ETF fiyat tahmini, biraz da duygu analizi" diyorsun. Transkriptte CS 401 B (2024-25 Bahar), CS 402 B+ (2025-26 Güz) ve aynı yıl CS 440 Finansta Makine Öğrenmesi B var. Bitirme raporu ve katkı özeti senin payını gösteriyor: emtia veri hattı, haber duygu topluluğu, walk-forward ve purged CV.
            <br /><span className="small">Kullanım: mektubun merkezi. Özyeğin taslağın bunu iyi kullanıyor. Sayı yazarken hangisi olduğunu belirt: CV'ndeki Sharpe 0,89 standart backtest sonucu, 0,47 ise walk-forward (örneklem dışı). Mektupta 0,47 ve "27 dönemin 22'si kârlı" daha güvenilir okunur.</span>
          </li>
          <li>
            <b>Danışmanının sektör geçmişi.</b> <Src k="resmi" /> Kayıtta "Goldman Sachs'ta, J.P. Morgan'da çalışmış bir hoca" diyorsun. Özyeğin profili de bunu yazıyor: 2015 sonundan sonra Goldman Sachs ve J.P. Morgan'da "quantitative strategist and applied ML researcher" olarak çalışmış. Doktorası Carnegie Mellon'dan.
            <br /><span className="small">Kullanım: Özyeğin mektubunda "neden bu hoca" sorusunun gerekçesi. Yurt dışı mektuplarında projeyi kimin yönettiğini bir yan cümleyle söyle. Hocanın sana ne kattığını yazarken yalnızca gerçekten olanı yaz.</span>
          </li>
          <li>
            <b>Finans ilgin bitirme projesinden ibaret değil.</b> <B k="beyan" /> Kayıtta üç şey anlatıyorsun. Yapı Kredi'nin backend mülakatında backend yerine finansla ilgilendiğini anlattın. Dubai merkezli bir nicel finans şirketinin mülakatına girdin ve matematik ile kod sorularında takıldın. Ayrıca "kendime en çok güvendiğim alan Quantitative Finance" diyorsun.
            <br /><span className="small">Kullanım: nicel finans programlarında (<P k="goethe/quantitative-finance-msq">Goethe MSQ</P>, <P k="kiel/quantitative-finance">Kiel</P>, <P k="ulm/finance">Ulm</P>, <P k="konstanz/mathematical-finance">Konstanz</P>) "neden yüksek lisans" sorusunun cevabı: bir sektör mülakatı sana nicel temelindeki eksiği gösterdi. Şirketin adını ve reddedildiğini yazma; gördüğün eksiği yaz.</span>
            <br /><i lang="en">"Interviewing for a quantitative role showed me that my project work had moved ahead of my mathematical foundations. I want a master's to close that gap."</i>
          </li>
          <li>
            <b>Yeni bir alanı hızlı öğrenmek: 10 günde sıfırdan oyun.</b> <B k="beyan" /> Kayıtta, oyun geliştirme deneyimin yokken Dream Games'in case'i için Unity ile 10 günde bir oyun yaptığını ve case aşamasını geçtiğini anlatıyorsun. CV'ndeki "Boom Boom Cube" bu proje.
            <br /><span className="small">Kullanım: bilgisayar bilimi ve yazılım programlarında öğrenme hızını gösteren bir cümle. Makine öğrenmesi ya da finans mektubunda oyunu ana hikâye yapma; yönün belirsizmiş gibi okunur.</span>
          </li>
          <li>
            <b>Algoritmaya ve backend'e kendi başına dönmek.</b> <B k="beyan" /> Kayıtta Madlen'den sonra bir backend mülakatı için 30–40 gün çalıştığını anlatıyorsun: SQL'i sıfırdan öğrendin, LeetCode'da SQL ve veri yapıları/algoritma soruları çözdün, kodu elle yazdın, .NET, C# ve katmanlı mimari çalıştın. Bunu "yaptığım en sıkı çalışmalardan biri" diye anıyorsun. CV'ndeki .NET 8 projesi (Nomisma) bu döneme uyuyor.
            Transkriptte CS 201 Veri Yapıları ve Algoritmalar beşinci denemede C- ile geçilmiş.
            <br /><span className="small">Kullanım: zayıf notu tek başına bırakma, sonra ne yaptığını göster. Not paragrafının en güçlü cümlesi bu olabilir. Abartma; mülakatta sorulabilir.</span>
            <br /><i lang="en">"Data structures and algorithms was the course I struggled with most. In 2026 I went back to it on my own and spent six weeks solving algorithm and SQL problems by hand."</i>
          </li>
          <li>
            <b>Yapay zekâ araçlarının senin öğrenmeni nasıl etkilediğini fark etmek.</b> <B k="beyan" /> Kayıtta, iki yıl yapay zekâyı yoğun kullandıktan sonra canlı kodlama becerinin zayıfladığını fark ettiğini ve bilerek elle yazmaya döndüğünü söylüyorsun.
            <br /><span className="small">Kullanım: yapay zekâ ve yazılım mühendisliği programlarında öz farkındalık örneği. Araştırma ilgine de giriş olabilir: bu araçlar ne zaman yardım eder, ne zaman zarar verir? "Artık kimse kod yazmıyor" gibi kesin hükümler yazma.</span>
          </li>
          <li>
            <b>İşte öğrendiğin mühendislik alışkanlıkları.</b> <B k="belge" /> (CV) Kayıtta Madlen'de case'i ve CEO görüşmesini geçip işe alındığını, bir ayda frontend, backend ve Python modülleri yazdığını anlatıyorsun. Öğrendiklerinin çoğunu case'lerden ve işten öğrendiğini de söylüyorsun. Gözden geçirilmeden üretime giden bir değişikliğin iki gün hatalı kaldığını da orada gördün.
            <br /><span className="small">Kullanım: test, sürüm kontrolü ve yeniden üretilebilirlik alışkanlıklarını anlatan paragraf (Özyeğin taslağındaki mühendislik paragrafı gibi). İşten çıkarıldığını mektupta anlatma. Mülakatta sorulursa kısa ve dürüst cevap ver: çalışma kısa sürdü; o hatadan sonra neyi farklı yaptığını söyle.</span>
          </li>
          <li>
            <b>Genişlikten derinliğe.</b> <B k="beyan" /> Kayıtta frontend, backend, veri bilimi, makine öğrenmesi, oyun geliştirme ve oyunda product rolünü denediğini, ama hiçbirinde derinleşmediğini söylüyorsun. "Yeter ki bir şeye başlayayım, kendimi tamamen vermeye hazırım" diyorsun.
            <br /><span className="small">Kullanım: "neden şimdi yüksek lisans" sorusunun dürüst cevabı: işte ve case'lerde geniş deneyim kazandın, şimdi tek bir alanda derinleşmek istiyorsun. Mektup kararsız görünmesin. Her program için tek bir yön seç ve o yönün geçmişteki izini göster. Finansta makine öğrenmesi için bu iz: bitirme projesi, CS 440 ve nicel finans mülakatı.</span>
          </li>
          <li>
            <b>Not ortalaması: dürüst ve kısa.</b> <B k="celiski" /> Kayıtta "ilk 1–2 seneyi iyi değerlendirmedim", "sınavlarımın hepsini geçtim, derslerimin hepsini verdim" ve "son 2 yıl beni ben yapan süreçti" diyorsun. Transkript başka bir şey gösteriyor:
            <ul>
              <li>En iyi yılın ilk yıl: 2,97 · 2,93 · yaz okulu 4,00.</li>
              <li>En düşük dönemler 2022-23 Bahar (1,63) ve 2023-24 Güz (1,55).</li>
              <li>Birçok dersi F veya W'den sonra tekrar aldın. CS 201'i beşinci denemede geçtin.</li>
              <li>Son iki yılın ilk üç döneminde ortalama 2,13 ile 2,83 arasında. Asıl yükseliş son tam dönemde: 2025-26 Güz, 3,00.</li>
            </ul>
            <span className="small">Kullanım: "ikinci ve üçüncü yılda notlarım düştü, bazı temel dersleri tekrarladım, en iyi dönemim son dönemdi" yaz. Özyeğin taslağın bunu doğru yazıyor. "Son iki yılda notlarım düzenli yükseldi" deme; transkript bunu göstermiyor. Son iki yılı notlarla değil, yönünü bulmanla anlat: proje, CS 440, iş. Kayıtta düşüşün nedeni olarak yalnızca "keyfime göre takıldığım bir dönem" var. Mektupta bahane arama, tek cümleyle kabul et.</span>
          </li>
          <li>
            <b>Kariyer hedefi: programa uygun ve gerçekten inandığın bir hedef.</b> <B k="beyan" /> Kayıtta yüksek lisansın değerinden şüphe ediyorsun ("akademiyle piyasa çok farklı", "26 yaşında olacağım"). Bu şüphe doğal, ama mektuptaki hedef net olmalı.
            <br /><span className="small">Kullanım: tezli ve araştırma programlarında (Özyeğin, <Link to="/soru-cevap?s=abd-hoca-maili">ABD doktora mailleri</Link>) hedefin doktora ya da araştırma olsun. Almanya ve İtalya'daki uygulamalı MSc'lerde nicel araştırma ya da makine öğrenmesi mühendisliği olabilir. Aynı okula iki farklı hedef yazma. Referans mektuplarındaki hedef de aynı olsun.</span>
          </li>
          <li>
            <b>Burs gerekçesi.</b> <B k="beyan" /> Kayıtta ancak hem öğrenim ücreti hem yaşam masrafı karşılanırsa gidebileceğini ve aileden destek alamayacağını söylüyorsun. Kayıtta Almanya bloke hesabı "13.000 €" geçiyor; atlastaki 2026 tutarı yılda 11.904 € (ayda 992 €).
            <br /><span className="small">Kullanım: burs mektubunda (Erasmus Mundus, DAAD, İtalya'daki bölgesel DSU bursları) ihtiyacını tek ve sade bir cümleyle söyle. Aile ve miras ayrıntısı yazma.</span>
          </li>
        </ol>

        <h3>Mektuba yazma</h3>
        <ul>
          <li>Torpil ve tanıdık şikâyetleri; okul arkadaşların ve aileleri hakkındaki yorumlar; kişi adları.</li>
          <li>Ailenin maddi durumu, ev ve araba satma planı, babanla ilgili konular (güvenlik soruşturması dahil).</li>
          <li>Maaş beklentileri ve iş piyasasının kötülüğü. "İş bulamadığım için yüksek lisans" diye okunabilecek her cümle zarar verir; gerekçen akademik olmalı.</li>
          <li>Ret listesi (Dream Games, Peak, Yapı Kredi, Singapur, Hollanda ve Dubai'deki şirketler) ve Madlen'den çıkarılman.</li>
          <li>ML veya finans programına yazıyorsan oyun ve product yönelimin.</li>
          <li>"Hiçbirinde kendimi tam özgüvenli hissetmiyorum" gibi iç ses cümleleri. Kayıtta dürüst olman iyi. Mektupta bunun yerine ne bildiğini ve ne öğrenmek istediğini yaz.</li>
        </ul>

        <h3>Başvurudan önce düzelt: CV ve belgeler aynı şeyi söylemeli</h3>
        <p>
          Kayıtta "CV'mi biraz şişirdim" diyorsun. Komisyon niyet mektubunu, CV'yi, transkripti ve referans mektuplarını yan yana okur. Sefer ve işverenin yalnızca gördüklerini yazar. Mektupta belgeyle desteklenemeyen hiçbir sayı ya da tarih olmamalı.
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Konu</th><th>CV veya kayıt</th><th>Belge veya öbür kaynak</th><th>Ne yapmalı</th></tr></thead>
            <tbody>
              <tr><td>Lise ortalaması</td><td>CV: 98,7 / 100</td><td>MEB diploma puanı 97,56</td><td>CV'yi 97,56 yap.</td></tr>
              <tr><td>İngilizce</td><td>CV: C1 · kayıt: B2–C1</td><td>TOEFL: CEFR B2, Yazma 2,0</td><td>CV'ye "B2 (TOEFL iBT 80)" yaz.</td></tr>
              <tr><td>Eurtifact</td><td>CV: "Mar 2026 – Present"</td><td>Kayıtlarda Madlen'den sonra iş aradığını, referansla girdiğin backend mülakatından ret aldığını ve "40.000 liraya her pozisyona razıyım" dediğini anlatıyorsun. Eurtifact adı hiç geçmiyor.</td><td>Mektupta, CV'de ve işveren referansında gerçek başlangıç tarihi olsun. Bu tarih sorulursa iş yerinin yazısıyla kanıtlanabilmeli.</td></tr>
              <tr><td>Quick and Quality Coding</td><td>CV: Haziran 2024 – Mayıs 2025 (11 ay)</td><td>Kayıtta "3. sınıfın yazında Kayseri'de bir staj" ve "üniversitede uzun dönem bir yerde çalışmadım" diyorsun.</td><td>Süre gerçekse kalsın. Yalnızca yaz stajıysa tarihi düzelt.</td></tr>
              <tr><td>Sharpe oranı</td><td>CV: 0,89</td><td>Rapor: 0,89 standart backtest, 0,47 walk-forward</td><td>Mektupta hangi sonuç olduğunu yaz.</td></tr>
              <tr><td>Notlar</td><td>Kayıt: "hepsini geçtim", "ilk yıllar zayıftı"</td><td>Transkript: F/W tekrarları var; zayıf olan 2. ve 3. yıl</td><td>Mektupta transkriptteki hâli yaz.</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Hangi programda hangi notlar</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program türü</th><th>Öne çıkacak notlar</th></tr></thead>
            <tbody>
              <tr><td>Özyeğin tezli YL, Emre Sefer'le (<P k="ozu/yapay-zeka">Yapay Zekâ</P>)</td><td>1, 4, 5, 8, 10, 12, 13</td></tr>
              <tr><td>Almanya ve İtalya'da bilgisayar bilimi, veri bilimi, yapay zekâ</td><td>2, 4, 7, 8, 9, 10, 11, 12</td></tr>
              <tr><td>Nicel finans ve matematiksel finans</td><td>1, 4, 6, 12, 13; matematik notlarından MATH 103 A</td></tr>
              <tr><td>Erasmus Mundus ve burslu programlar</td><td>2, 3, 4, 11, 14</td></tr>
              <tr><td>ABD doktora (hoca maili ve SOP)</td><td>4, 5, 12, 13</td></tr>
            </tbody>
          </table>
        </div>
        <p className="small">
          Özyeğin taslağın şu an 1, 4, 10, 12 ve 13'ü kullanıyor ve belgelerle uyumlu. Ekleyebileceğin en güçlü cümle 8 (CS 201'den sonra algoritmaya kendi başına dönmen). Taslaktaki "since March 2026 I have worked as a software engineer" cümlesi, yukarıdaki Eurtifact sorusunun cevabına bağlı.
          Dil şartları: <Link to="/soru-cevap?s=toefl-80-nereye">TOEFL 4,0 (80) ile nereye başvurabilirim?</Link> · Referanslar: <Link to="/soru-cevap?s=referans-matematik-hocalari">Matematik hocalarından referans</Link>
        </p>
      </>
    ),
    unverified: [
      "Work and Travel (ABD, 2025 yazı): klasörde belgesi yok, CV'de de yok. Yer, tarih ve yaptığın iş bilinmiyor.",
      "Dream Games case'ini geçmen, Yapı Kredi, Singapur (AI Multiple), Hollanda ve Dubai süreçleri ve 30–40 günlük çalışma: yalnızca kayıttaki anlatım; belge yok.",
      "Eurtifact'e başlangıç tarihi: CV Mart 2026 diyor, kayıtlar o dönemde iş aradığını anlatıyor. Kayıtların tam tarihi bilinmiyor (dosya tarihi 14 Haziran 2026). Dökümdeki \"Arkitekt\"in hangi şirket olduğu da bilinmiyor.",
      "Quick and Quality Coding'deki çalışma süresi: CV 11 ay diyor, kayıt bir yaz stajı anlatıyor.",
      "2020 YKS aday sayısı: ÖSYM istatistiğine bakılmadı; \"more than two million\" yazıldı.",
      "Birinci kayıt 30. dakikada kesiliyor; devamı yazıya dökülmemiş, okunamadı.",
    ],
    sources: [
      { label: "Özyeğin Yapay Zekâ ve Veri Mühendisliği: Emre Sefer profili (18 Kasım 2026)", url: "https://ai.ozyegin.edu.tr/en/emresefer-0" },
      { label: "ÖSYM 2020-YKS sonuç ve yerleştirme belgeleri, MEB lise mezuniyet belgesi (profil/belgeler/)", url: "https://sonuc.osym.gov.tr/BelgeKontrol.aspx" },
      { label: "TOEFL iBT sonuç belgesi, 14 Kasım 2026 (profil/belgeler/)", url: "https://www.ets.org/toefl/test-takers/ibt/scores/get-scores.html" },
    ],
  },
  {
    id: "referans-matematik-hocalari",
    title: "Matematik hocalarından referans: taslaklar",
    q: "CS notlarım düşük ve bölüm hocaları beni tanımıyor; şansımı artırmak için birden fazla hocaya yazmak istiyorum. Matematik notlarım genelde yüksekti; TEOG'da yüksek derece yapıp Meram Fen Lisesi'ni kazandım, YKS'de 80'de 80 yapıp Özyeğin'e tam bursla girdim. Bunu anlatıp matematiğimi göstermek için temel bilimlerden referans istemek istiyorum. Emre Sefer'e ve Reyhan Hoca'ya zaten yazdım. Her hoca için ayrı bir mail taslağı hazırla.",
    topic: "Başvuru belgeleri",
    asked: "2026-11-18",
    checked: "2026-11-18",
    short:
      "Altı hoca için taslak hazır: dört matematik hocası (Mehmet Öz, Naci Saldı, Saadet Erbay, Çağatay Edemen) ve iki bölüm hocası (Furkan Kıraç, Hasan Sözer). Naci Saldı artık Bilkent'te; onun adresi değişti. Söylediklerinden ikisini belgelerine göre düzelttim: lise Meram Fen Lisesi (Konya), \"80'de 80\" AYT Matematik ve Fen'in toplamı. Matematik notların her derste yüksek değil: Doğrusal Cebir D. Taslaklar yalnızca belgelenen notları anıyor.",
    body: () => (
      <>
        <h3>Önce belgelerle kontrol</h3>
        <p>Söylediklerini ÖSYM sonuç belgesi, yerleştirme belgesi, MEB mezuniyet belgesi ve transkriptle karşılaştırdım.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Söylediğin</th><th>Belgede</th><th>Taslakta</th></tr></thead>
            <tbody>
              <tr><td>"Berenfer Lisesi"</td><td>Meram Fen Lisesi, Konya (19.06.2020 mezun, diploma puanı 97,56)</td><td>"Konya Meram Fen Lisesi"</td></tr>
              <tr><td>"Türkiye'nin en iyi liselerinden"</td><td>Belgelerde böyle bir bilgi yok.</td><td>Yazılmadı. Okul adı yeterli.</td></tr>
              <tr><td>TEOG'da yüksek derece</td><td>Belgelerde TEOG sonucu yok.</td><td>Yazılmadı (aşağıya bak).</td></tr>
              <tr><td>YKS'de "80'de 80"</td><td>AYT Matematik 40 doğru 0 yanlış; Fizik 14, Kimya 13, Biyoloji 13, hepsi yanlışsız. Yani AYT sayısalın 80 sorusunun hepsi doğru. TYT Temel Matematik 34 doğru 5 yanlış.</td><td>"AYT Matematik ve Fen testlerinin 80 sorusunun hepsini doğru yaptım (Matematik 40/40)"</td></tr>
              <tr><td>Sıralama</td><td>SAY başarı sırası 2.674; okul puanıyla Y-SAY 2.419.</td><td>"sayısal puan türünde Türkiye sıralamam 2.419"</td></tr>
              <tr><td>Tam burs</td><td>Yerleştirme: "Bilgisayar Mühendisliği (İngilizce) (Burslu)", 6. tercih.</td><td>"tam bursla yerleştim"</td></tr>
              <tr><td>Matematik notları genelde yüksek</td><td>MATH 103 A · MATH 104 B+ · MATH 212 B · MATH 217 B (ikinci denemede) · MATH 211 Doğrusal Cebir D (ikinci denemede) · CS 112 Ayrık Matematik C+</td><td>Her mailde yalnızca o hocanın dersi ve notu var.</td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><b>CV'nde lise ortalaman 98,7 / 100 yazıyor; MEB belgesinde diploma puanın 97,56.</b> Başvurudan önce CV'yi düzelt; komisyon iki belgeyi yan yana görür.</li>
          <li><b>Doğrulanmış en güçlü kozun Doğrusal Cebir değil, Analiz (MATH 103 A).</b> Makine öğrenmesi programları doğrusal cebire ayrıca bakar ve D notu transkriptte görünür. Mektup bunu silemez. Bu yüzden taslaklarda "matematik notlarım hep yüksekti" gibi genel bir cümle yok.</li>
          <li><b>TEOG'u yazmamanı öneririm.</b> Ortaokul sınavı yüksek lisans komisyonu için zayıf bir bilgi; YKS sonucu hem daha yeni hem belgeli. Yine de eklemek istersen puanını ya da yüzdeliğini belgeden alıp tek cümle ekle.</li>
          <li><b>ÖSYM sonuç belgesini hocaya gönderme.</b> Belgede T.C. kimlik numaran yazıyor. Sınav sonucu CV'nde zaten var. Hoca isterse gönderirsin.</li>
        </ul>

        <h3>Kime yazmalı</h3>
        <p>Kadroya 18 Kasım 2026'da baktım. Matematik bölümü bugün Mühendislik Fakültesi altında "Matematik Mühendisliği" adıyla duruyor.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Hoca</th><th>Ders ve not</th><th>Bugün</th><th>E-posta</th><th>Değerlendirme</th></tr></thead>
            <tbody>
              <tr className="qa-group"><td colSpan={5}>Matematik</td></tr>
              <tr><td>Doç. Dr. Mehmet Öz</td><td>MATH 104 B+ · 2021-22 Bahar</td><td>Özyeğin, olasılık ve stokastik süreçler <Src k="resmi" /></td><td className="mono">mehmet.oz@ozyegin.edu.tr</td><td><b>İlk sıra.</b> Hâlâ Özyeğin'de ve alanı finans ve makine öğrenmesine en yakın olan hoca.</td></tr>
              <tr><td>Doç. Dr. Naci Saldı</td><td>MATH 103 A · 2021-22 Güz</td><td>Bilkent Matematik <Src k="resmi" /></td><td className="mono">naci.saldi@bilkent.edu.tr</td><td><b>En yüksek notun onun dersinde.</b> Alanı pekiştirmeli öğrenme ve stokastik kontrol. Eski Özyeğin adresine yazma.</td></tr>
              <tr><td>Prof. Dr. Saadet Erbay</td><td>MATH 212 B · 2022-23 Güz</td><td>Özyeğin, uygulamalı matematik <Src k="resmi" /></td><td className="mono">saadet.erbay@ozyegin.edu.tr</td><td>Not orta. Profesör imzası ağırlık taşır, ama seni hatırlaması zor.</td></tr>
              <tr><td>Dr. Öğr. Üyesi Çağatay Edemen</td><td>MATH 217 B · 2022-23 Yaz (baharda F)</td><td>Özyeğin, Elektrik-Elektronik Müh. <Src k="resmi" /></td><td className="mono">cagatay.edemen@ozyegin.edu.tr</td><td>Yaz okulu sınıfı genelde küçük olur; seni hatırlıyor olabilir. Tekrar alıp geçtiğin ders, taslakta bunu açıkça yazdım.</td></tr>
              <tr className="qa-group"><td colSpan={5}>Bilgisayar Mühendisliği</td></tr>
              <tr><td>Doç. Dr. Furkan Kıraç</td><td>CS 401 B · CS 402 B+ · CS 321 D+</td><td>Özyeğin (kadro sayfası, 16 Kasım)</td><td className="mono">furkan.kirac@ozyegin.edu.tr</td><td>Projeni değerlendirdi. İkinci akademik referans için hâlâ en güçlü aday.</td></tr>
              <tr><td>Prof. Dr. Hasan Sözer</td><td>CS 320 B · 2023-24 Bahar</td><td>Özyeğin, bölüm başkanı (kadro sayfası, 16 Kasım)</td><td className="mono">hasan.sozer@ozyegin.edu.tr</td><td>Taslakta CS 320 projesini senin doldurman gereken bir boşluk var.</td></tr>
            </tbody>
          </table>
        </div>
        <p className="small">
          Taslak yazmadıklarım: Handan Borluk (bölüm başkanı; MATH 103/104 syllabuslarında adı var, ama SIS'e göre senin şubelerine girmedi), Can Deha Karıksız (MATH 211 D) ve Koray Düztaş (PHYS 101 B; fizik bu programlar için matematik kadar işe yaramaz). Bölüm hocaları için ayrıntılı değerlendirme: <Link to="/soru-cevap?s=ikinci-referans-hoca">Emre Sefer dışında kimden referans?</Link>
        </p>

        <h3>Çok hocaya yazmak: nasıl yapılır</h3>
        <ul>
          <li><b>Hepsine aynı gün yazabilirsin, ama her mail o hocaya özel olmalı.</b> Taslaklarda ders, dönem, şube ve not hocaya göre değişiyor. Bir hocanın adını başka bir hocanın mailinde unutmamak için göndermeden önce kontrol et.</li>
          <li><b>Hocaya "hayır" deme yolu bırak.</b> Taslaklarda "mektup yazacak kadar tanımadığınızı düşünürseniz anlarım" cümlesi bunun için var. Zorla alınan bir mektup, mektup olmamasından kötü olabilir.</li>
          <li><b>Hoca yalnızca kendi gördüğünü yazabilir.</b> YKS sonucunu mektuba geçirmesi beklenmez; o bilgi, hocanın seni neden ciddiye alması gerektiğini anlatmak için mailde. Mektubun değeri, "derste matematiği iyi kavradı" demesinden gelir.</li>
          <li><b>Kabul eden hoca sayısı ihtiyacından fazla olursa programlara dağıt.</b> Çoğu program iki, bazıları üç mektup istiyor. İstenenden fazla mektup yükleme. Matematik hocasının mektubunu matematik ağırlıklı programlara ver: <P k="heidelberg/mmlds">Heidelberg MMLDS</P>, <P k="lmu/statistics-and-data-science">LMU Statistics &amp; DS</P>, <P k="tum/mathematics-in-data-science">TUM Math. in DS</P>, <P k="goethe/quantitative-finance-msq">Goethe MSQ</P>, <P k="kiel/quantitative-finance">Kiel Quant. Finance</P>, <P k="ulm/finance">Ulm Finance</P>, <P k="konstanz/mathematical-finance">Konstanz Math. Finance</P>, <Em id="maths-disc">MathS-DiSC</Em>. Bilgisayar ve yapay zekâ programlarında Sefer ve bir bölüm hocası öne geçsin.</li>
          <li><b>Sefer'e yazdığın maile göre Özyeğin Yapay Zekâ başvurusu bu pazar kapanıyor.</b> Yeni hocalardan bu kadar kısa sürede mektup isteme. Taslaklardaki son tarih Ocak 2027'deki yurt dışı başvuruları için.</li>
          <li><b>Ekler:</b> CV ve transkript (İngilizce). Kıraç'a ayrıca katkı özeti ve bitirme raporu; özetin "Prepared for" satırını değiştir.</li>
        </ul>

        <h3>Mehmet Öz</h3>
        <p className="small">Alıcı: <span className="mono">mehmet.oz@ozyegin.edu.tr</span></p>
        <pre className="qa-mail">{MAIL_OZ}</pre>

        <h3>Naci Saldı</h3>
        <p className="small">Alıcı: <span className="mono">naci.saldi@bilkent.edu.tr</span> (Bilkent Matematik kadro sayfası). Syllabustaki Özyeğin adresi artık geçerli olmayabilir.</p>
        <pre className="qa-mail">{MAIL_SALDI}</pre>

        <h3>Saadet Erbay</h3>
        <p className="small">Alıcı: <span className="mono">saadet.erbay@ozyegin.edu.tr</span></p>
        <pre className="qa-mail">{MAIL_ERBAY}</pre>

        <h3>Çağatay Edemen</h3>
        <p className="small">Alıcı: <span className="mono">cagatay.edemen@ozyegin.edu.tr</span> (Özyeğin profil sayfası)</p>
        <pre className="qa-mail">{MAIL_EDEMEN}</pre>

        <h3>Furkan Kıraç</h3>
        <p className="small">Alıcı: <span className="mono">furkan.kirac@ozyegin.edu.tr</span></p>
        <pre className="qa-mail">{MAIL_KIRAC}</pre>

        <h3>Hasan Sözer</h3>
        <p className="small">Alıcı: <span className="mono">hasan.sozer@ozyegin.edu.tr</span>. Göndermeden önce köşeli parantezdeki CS 320 projesini doldur.</p>
        <pre className="qa-mail">{MAIL_SOZER}</pre>
      </>
    ),
    unverified: [
      "TEOG sonucu ve derecesi: belgelerinde yok; taslaklara yazılmadı.",
      "Meram Fen Lisesi'nin \"Türkiye'nin en iyi liselerinden\" olduğu: resmi bir sıralamaya bakılmadı; taslaklara yazılmadı.",
      "Mehmet Öz, Saadet Erbay, Furkan Kıraç ve Hasan Sözer'in e-postaları syllabuslardan; kişiler kadro sayfasında var, ama adresler profil sayfalarında tek tek açılmadı. Kıraç ve Sözer'in kadroda olduğu 16 Kasım'da okundu.",
      "Hocaların seni hatırlayıp hatırlamadığı ve sınıf büyüklükleri belgelerden çıkmıyor.",
      "Hasan Sözer'in bugün hâlâ bölüm başkanı olduğu 16 Kasım'daki kadro okumasına dayanıyor.",
    ],
    sources: [
      { label: "Özyeğin Matematik Mühendisliği – Academic Staff (18 Kasım 2026)", url: "https://math.ozyegin.edu.tr/en/academic-staff" },
      { label: "Bilkent Üniversitesi Matematik Bölümü – Faculty (Naci Saldı)", url: "https://math.bilkent.edu.tr/faculty.html" },
      { label: "Özyeğin – Çağatay Edemen profil sayfası", url: "https://www.ozyegin.edu.tr/en/faculty/cagatayedemen" },
      { label: "Özyeğin Bilgisayar Mühendisliği – Akademik Kadro (16 Kasım 2026)", url: "https://cs.ozyegin.edu.tr/tr/akademik-kadro" },
      { label: "ÖSYM 2020-YKS sonuç ve yerleştirme belgeleri, MEB lise mezuniyet belgesi (profil/belgeler/)", url: "https://sonuc.osym.gov.tr/BelgeKontrol.aspx" },
    ],
  },
  {
    id: "ders-notlari-hocalar",
    title: "Derslerim: not, dönem, hoca ve e-posta",
    q: "Aldığım dersleri en yüksek notumdan en düşüğüne doğru sırala; her dersin hangi notla geçtiğimi, hangi dönem aldığımı, hocanın adını ve e-posta adresini yaz.",
    topic: "Başvuru belgeleri",
    asked: "2026-11-18",
    checked: "2026-11-18",
    short:
      "Transkriptteki 51 dersin tamamı aşağıda. 42'si harf notlu: 5 A, 2 A-, 6 B+, 9 B, 7 B-, 3 C+, 5 C, 3 C-, 1 D+, 1 D. Sekizi S (geçti), biri U (PE 121, geçilmedi). Aynı nottaki dersler dönem sırasıyla dizildi. Hoca adı SIS'teki şube hocasından, e-posta o dönemin syllabusundan. Altı dersin syllabusu yok, onların hocası bilinmiyor.",
    body: () => (
      <>
        <h3>Nasıl okunur</h3>
        <ul>
          <li><b>Not ve dönem:</b> resmi mezuniyet transkriptinden (14.09.2026). Birden fazla denemesi olan derslerde son deneme yazılı; öncekiler dersin altında.</li>
          <li><b>Şube ve hoca:</b> SIS → Dersler, Notlar ve Transkript ekranındaki şube ve o şubenin SIS'teki hocası (13 Kasım 2026'da indirilen syllabus dizininden).</li>
          <li><b>E-posta:</b> dersi aldığın dönemin syllabusunda yazan adres. Hocanın hâlâ Özyeğin'de olup olmadığı ve adresin bugün çalışıp çalışmadığı kontrol edilmedi. Birkaç ders yıllar önce; mektup ya da soru için yazmadan önce Özyeğin'in kadro sayfasına bak.</li>
          <li><b>Ortalama:</b> 2,75 / 4,00. S/U notlu dersler ortalamaya girmiyor.</li>
        </ul>

        <h3>Bütün dersler, nottan nota</h3>
        <div className="tbl-wrap">
          <table className="qa-table wide">
            <thead><tr><th>Not</th><th>Ders</th><th>AKTS</th><th>Dönem · şube</th><th>Hoca ve e-posta</th></tr></thead>
            <tbody>
              <tr><td className="num">A</td><td><b>MATH 103</b> Mühendislik için Yüksek Matematik I<div className="small muted">Ortak syllabusta iki ders hocası var: Handan Borluk ve Naci Saldı. D şubesi SIS'te Naci Saldı.</div></td><td className="num">8</td><td>2021-22 Güz · D</td><td>Naci Saldı<div><M e="naci.saldi@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">A</td><td><b>TLL 101</b> Türk Dili ve Edebiyatı I</td><td className="num">4</td><td>2021-22 Güz · B</td><td>Egem Atik Çetin<div><M e="egem.atik@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">A</td><td><b>HIST 201</b> Atatürk İlkeleri ve İnkılap Tarihi I</td><td className="num">4</td><td>2021-22 Yaz · A</td><td>Önder Uçar<div><M e="onder.ucar@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">A</td><td><b>TLL 102</b> Türk Dili ve Edebiyatı II</td><td className="num">4</td><td>2021-22 Yaz · A</td><td>Murat Narcı<div><M e="murat.narci@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">A</td><td><b>HIST 202</b> Atatürk İlkeleri ve İnkılap Tarihi II</td><td className="num">4</td><td>2022-23 Bahar · D</td><td>Ali Sipahi<div><M e="ali.sipahi@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">A-</td><td><b>ENG 102</b> İngilizce II</td><td className="num">3</td><td>2021-22 Bahar · AC</td><td>Ayla Yalçın Duman<div><M e="ayla.duman@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">A-</td><td><b>PSY 100</b> Genel Psikoloji</td><td className="num">6</td><td>2022-23 Yaz · A</td><td>Pınar Kurdoğlu Ersoy<div><M e="pinar.ersoy@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B+</td><td><b>MATH 104</b> Mühendislik için Yüksek Matematik II<div className="small muted">Ortak syllabusta Handan Borluk da var. C şubesi SIS'te Mehmet Öz.</div></td><td className="num">8</td><td>2021-22 Bahar · C</td><td>Mehmet Öz<div><M e="mehmet.oz@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B+</td><td><b>ECON 210</b> İktisada Giriş</td><td className="num">6</td><td>2022-23 Bahar · C</td><td>Mehmet Reşat Kayalı<div><M e="resat.kayali@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B+</td><td><b>ENG 303</b> Teknik İletişim</td><td className="num">2</td><td>2023-24 Güz · G</td><td>Selen Yıldız<div><M e="selen.yildiz@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B+</td><td><b>HIST 104</b> Dünya Tarihi II</td><td className="num">6</td><td>2023-24 Bahar · B</td><td>Oya İklil Selçuk<div><M e="iklil.selcuk@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B+</td><td><b>HIST 103</b> Dünya Tarihi I</td><td className="num">6</td><td>2023-24 Bahar · A</td><td>Feray Coşkun<div><M e="feray.coskun@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B+</td><td><b>CS 402</b> Bilgisayar Mühendisliği Bitirme Projesi II</td><td className="num">4</td><td>2025-26 Güz · A</td><td>Mustafa Furkan Kıraç<div><M e="furkan.kirac@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B</td><td><b>PHYS 101</b> Fizik I</td><td className="num">8</td><td>2021-22 Güz · A</td><td>Koray Düztaş<div><M e="koray.duztas@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B</td><td><b>BUS 101</b> İşletmeye Giriş I (Karar Verme)</td><td className="num">4</td><td>2021-22 Bahar · B</td><td>Jason Nick Shing Lau<div><M e="jason.lau@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B</td><td><b>MATH 212</b> Diferansiyel Denklemler</td><td className="num">6</td><td>2022-23 Güz · B</td><td>Saadet Erbay<div><M e="saadet.erbay@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B</td><td><b>MATH 217</b> Olasılık ve İstatistik<div className="small muted">2. denemede geçti. Öncekiler: F (2022-23 Bahar).</div></td><td className="num">6</td><td>2022-23 Yaz · A</td><td>Çağatay Edemen<div><M e="cagatay.edemen@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B</td><td><b>CS 320</b> Yazılım Mühendisliği</td><td className="num">6</td><td>2023-24 Bahar · A</td><td>Hasan Sözer<div><M e="hasan.sozer@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B</td><td><b>SEC 210</b> Herkes için Veri Bilimi<div className="small muted">Syllabusta adres "ozyegin.edu,tr" diye yazım hatalı; burada düzeltildi.</div></td><td className="num">6</td><td>2023-24 Bahar · A</td><td>Pelin Atahan Demirciler<div><M e="pelin.atahan@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B</td><td><b>CS 401</b> Bilgisayar Mühendisliği Bitirme Projesi I</td><td className="num">4</td><td>2024-25 Bahar · A</td><td>Mustafa Furkan Kıraç<div><M e="furkan.kirac@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B</td><td><b>CS 440</b> Finansta Makine Öğrenmesi</td><td className="num">6</td><td>2025-26 Güz · A</td><td>Emre Sefer<div><M e="emre.sefer@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B</td><td><b>FE 301</b> Mühendis Olmak<div className="small muted">3. denemede geçti. Öncekiler: F (2024-25 Bahar, FE 101 olarak), F (2025-26 Bahar).</div><div className="small muted">Ders "TD" şubesinde (tek ders sınavı) geçildi; o şubenin hocası bilinmiyor. Hoca ve e-posta aynı dönemin A şubesinden.</div></td><td className="num">2</td><td>2025-26 Bahar · TD</td><td>Derya Deniz<div><M e="derya.deniz@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B-</td><td><b>PHYS 102</b> Fizik II</td><td className="num">8</td><td>2021-22 Bahar · C</td><td>Veli Ongun Özçelik<div><M e="ongun.ozcelik@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B-</td><td><b>EE 203</b> Sayısal Sistemler</td><td className="num">6</td><td>2022-23 Güz · A</td><td>Turgut Feyiz<div><M e="turgut.feyiz@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B-</td><td><b>SEC 250</b> Öğrenmeyi Öğrenmek</td><td className="num">6</td><td>2023-24 Bahar · A</td><td>Ebru Kılıç Bebek<div><M e="ebru.kilicbebek@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B-</td><td><b>CS 395</b> Bilgisayar Mühendisliğinin Mutfağı<div className="small muted">Syllabusta ozu.edu.tr uzantısıyla yazılmış.</div></td><td className="num">4</td><td>2024-25 Güz · A</td><td>Zafer Gürel<div><M e="zafer.gurel@ozu.edu.tr" /></div></td></tr>
              <tr><td className="num">B-</td><td><b>CS 434</b> Yazılım Tasarım Örüntüleri</td><td className="num">6</td><td>2024-25 Güz · A</td><td>Emre Kaplan<div><M e="emre.kaplan@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B-</td><td><b>CS 333</b> Algoritma Analizi</td><td className="num">6</td><td>2024-25 Bahar · A</td><td>Emre Sefer<div><M e="emre.sefer@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">B-</td><td><b>BUS 102</b> İşletmeye Giriş II (Girişimcilik)</td><td className="num">4</td><td>2025-26 Güz · A</td><td>Bochra Idris<div><M e="bochra.idris@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">C+</td><td><b>CS 102</b> Nesneye Dayalı Programlama</td><td className="num">6</td><td>2021-22 Bahar · A</td><td>Yaşar Safkan<div><M e="yasar.safkan@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">C+</td><td><b>CS 112</b> Bilgisayar Bilimi için Ayrık Matematik</td><td className="num">6</td><td>2022-23 Güz · A</td><td>Mehmet Reha Civanlar<div><M e="reha.civanlar@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">C+</td><td><b>CS 240</b> Bilgisayar Mimarisi<div className="small muted">2. denemede geçti. Öncekiler: W (2022-23 Bahar).</div></td><td className="num">6</td><td>2023-24 Güz · A</td><td>İsmail Aktürk<div><M e="ismail.akturk@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">C</td><td><b>CS 202</b> Veritabanı Yönetim Sistemleri<div className="small muted">2. denemede geçti. Öncekiler: F (2022-23 Bahar).</div></td><td className="num">6</td><td>2023-24 Güz · A</td><td>Reyhan Aydoğan<div><M e="reyhan.aydogan@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">C</td><td><b>CS 394</b> Android OS ve Mobil Uygulamalar (Sertifika Seçmeli)<div className="small muted">Courses Offered'da çıkmıyor; syllabus yok; hoca bilinmiyor.</div></td><td className="num">4</td><td>2023-24 Güz · A</td><td>—</td></tr>
              <tr><td className="num">C</td><td><b>CS 410</b> Otomat Kuramı ve Biçimsel Diller</td><td className="num">6</td><td>2024-25 Güz · A</td><td>Olcay Taner Yıldız<div><M e="olcay.yildiz@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">C</td><td><b>CS 350</b> İşletim Sistemleri</td><td className="num">6</td><td>2024-25 Bahar · A</td><td>İsmail Arı<div><M e="ismail.ari@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">C</td><td><b>CS 447</b> Bilgisayar Ağları</td><td className="num">6</td><td>2024-25 Bahar · A</td><td>Mehmet Reha Civanlar<div><M e="reha.civanlar@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">C-</td><td><b>CS 101</b> Bilgisayar Programlama</td><td className="num">6</td><td>2021-22 Güz · B</td><td>Kübra Kalkan Çakmakçı<div><M e="kubra.kalkan@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">C-</td><td><b>ENG 101</b> İngilizce I<div className="small muted">SIS'te hoca Azra Nihal Yılmaz, syllabusta Sedef Erdoğan Gioanelli.</div></td><td className="num">4</td><td>2021-22 Güz · K</td><td>Azra Nihal Yılmaz (SIS) · Sedef Erdoğan Gioanelli (syllabus)<div><M e="sedef.erdogan@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">C-</td><td><b>CS 201</b> Veri Yapıları ve Algoritmalar<div className="small muted">5. denemede geçti. Öncekiler: F (2022-23 Güz), W (2022-23 Bahar), F (2022-23 Yaz), F (2023-24 Güz).</div></td><td className="num">6</td><td>2023-24 Bahar · A</td><td>Olcay Taner Yıldız<div><M e="olcay.yildiz@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">D+</td><td><b>CS 321</b> Programlama Paradigmaları</td><td className="num">6</td><td>2024-25 Güz · A</td><td>Mustafa Furkan Kıraç<div><M e="furkan.kirac@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">D</td><td><b>MATH 211</b> Doğrusal Cebir<div className="small muted">2. denemede geçti. Öncekiler: W (2021-22 Bahar).</div></td><td className="num">6</td><td>2023-24 Güz · A</td><td>Can Deha Karıksız<div><M e="deha.kariksiz@ozyegin.edu.tr" /></div></td></tr>
              <tr className="qa-group"><td colSpan={5}>Ortalamaya girmeyen dersler (S = geçti, U = kaldı)</td></tr>
              <tr><td className="num">S</td><td><b>ENG B1</b> B1 Düzey (hazırlık)<div className="small muted">Hazırlık; syllabus yok; hoca bilinmiyor.</div></td><td className="num">0</td><td>2020-21 Güz · M3</td><td>—</td></tr>
              <tr><td className="num">S</td><td><b>ENG B2</b> B2 Düzey (hazırlık)<div className="small muted">Hazırlık; syllabus yok; hoca bilinmiyor.</div></td><td className="num">0</td><td>2020-21 Bahar · M29</td><td>—</td></tr>
              <tr><td className="num">S</td><td><b>SEC 101</b> Üniversite Yaşamına Giriş<div className="small muted">Syllabus yok; hoca bilinmiyor.</div></td><td className="num">1</td><td>2020-21 Bahar · A</td><td>—</td></tr>
              <tr><td className="num">S</td><td><b>SEC 201</b> Sektörlere Giriş<div className="small muted">2. denemede geçti. Öncekiler: U (2021-22 Yaz).</div></td><td className="num">2</td><td>2022-23 Güz · A</td><td>Dudu Yeşim İnce<div><M e="yesim.ince@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">S</td><td><b>SEC 202</b> Yetkinlik Yönetimi<div className="small muted">2. denemede geçti. Öncekiler: U (2021-22 Yaz).</div></td><td className="num">2</td><td>2022-23 Güz · A</td><td>Ebru Kılıç Bebek<div><M e="ebru.kilicbebek@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">S</td><td><b>CS 300</b> Staj I<div className="small muted">2. denemede geçti. Öncekiler: U (2023-24 Güz).</div><div className="small muted">Staj; syllabus yok; hoca bilinmiyor.</div></td><td className="num">2</td><td>2023-24 Yaz · A</td><td>—</td></tr>
              <tr><td className="num">S</td><td><b>PE 123</b> Temel Afet Eğitimi ve İlkyardım</td><td className="num">2</td><td>2025-26 Güz · A</td><td>Ali Tümay<div><M e="ali.tumay@ozyegin.edu.tr" /></div></td></tr>
              <tr><td className="num">S</td><td><b>CS 400</b> Staj II<div className="small muted">2. denemede geçti. Öncekiler: U (2025-26 Güz).</div><div className="small muted">Staj; syllabus yok; hoca bilinmiyor.</div></td><td className="num">4</td><td>2025-26 Bahar · A</td><td>—</td></tr>
              <tr><td className="num">U</td><td><b>PE 121</b> Suda Hayat Kurtarma ve İlk Yardım<div className="small muted">Geçilmedi, tekrarlanmadı; mezuniyete sayılmadı.</div></td><td className="num">2</td><td>2024-25 Bahar · A</td><td>Şahin Özen<div><M e="sahin.ozen@ozyegin.edu.tr" /></div></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Referans için öne çıkanlar</h3>
        <ul>
          <li><b>Emre Sefer:</b> CS 440 (B, 2025-26 Güz) ve CS 333 (B-, 2024-25 Bahar). Bitirme projenin danışmanı.</li>
          <li><b>Mustafa Furkan Kıraç:</b> CS 402 (B+), CS 401 (B), CS 321 (D+). İki bitirme dersinin SIS hocası; CS 321 notu düşük.</li>
          <li><b>Hasan Sözer:</b> CS 320 (B, 2023-24 Bahar).</li>
          <li>En yüksek notların (A, A-) genel eğitim derslerinde; alan derslerindeki en yüksek not CS 402'deki B+.</li>
        </ul>
        <p className="small">
          Kimden mektup isteneceği: <Link to="/soru-cevap?s=referans-kimden">Referans mektubunu kimler yazmalı?</Link> · <Link to="/soru-cevap?s=ikinci-referans-hoca">Emre Sefer dışında kimden referans?</Link>
        </p>
      </>
    ),
    unverified: [
      "E-posta adreslerinin bugün geçerli olup olmadığı: hepsi dersin alındığı dönemin syllabusundan; Özyeğin kadro sayfalarında tek tek kontrol edilmedi.",
      "ENG 101: SIS şube hocası Azra Nihal Yılmaz, syllabusu Sedef Erdoğan Gioanelli hazırlamış. Yazılan e-posta syllabustaki hocanın; Azra Nihal Yılmaz'ın adresi dosyalarda yok.",
      "FE 301: ders TD (tek ders sınavı) şubesinde geçildi; o şubenin hocası bilinmiyor. Tabloda aynı dönemin A şubesi hocası var.",
      "ENG B1, ENG B2, SEC 101, CS 300, CS 394, CS 400: syllabus yok, hoca bilinmiyor. SIS'te şube ayrıntısından bakılabilir.",
    ],
    sources: [
      { label: "Özyeğin SIS: mezuniyet transkripti, 14.09.2026 (profil/transkript.json) ve Courses Offered syllabusları, 13 Kasım 2026'da indirildi (profil/syllabus/)", url: "https://sis.ozyegin.edu.tr" },
    ],
  },
  {
    id: "toefl-80-nereye",
    title: "TOEFL 4,0 (80) ile nereye başvurabilirim?",
    q: "TOEFL iBT sonucum geldi (14 Kasım 2026): genel 4,0 / 6 (120'lik ölçekte 80), Okuma 4,0, Dinleme 4,5, Konuşma 5,0, Yazma 2,0, CEFR B2. Hangi programlara başvurabilirim, hangilerine başvuramam?",
    topic: "Dil şartı",
    asked: "2026-11-18",
    checked: "2026-11-18",
    short:
      "Türkiye'de ODTÜ, Koç, Sabancı, İTÜ ve Özyeğin'e bu puanla başvurabilirsin; Bilkent ve Boğaziçi'ne başvuramazsın. Yurt dışında puanın tek başına B2 isteyen programlara (Heidelberg, Mannheim, Kiel, Passau, RPTU, Ulm, Deggendorf, Pisa, Sapienza, UniBo AI) yetiyor. C1 isteyen ya da yeni ölçekte 4,5 isteyen programların çoğunda yetmiyor. Bir kısmında Özyeğin'in İngilizce eğitim yazısı (MOI) sınavın yerine geçiyor. En büyük sorun Yazma 2,0: yalnızca yazmayı 3,5'e çıkarırsan genel puanın 4,5 olur ve Bilkent, TU Wien, TU Berlin, RWTH, Padova açılır.",
    body: () => (
      <>
        <h3>Puanını okumak</h3>
        <ul>
          <li><b>Genel puan, dört bölümün ortalamasının en yakın yarım puana yuvarlanmışıdır.</b> Senin ortalaman (4,0 + 4,5 + 5,0 + 2,0) / 4 = 3,875, bu da 4,0'a yuvarlanıyor. <Src k="resmi" /></li>
          <li><b>Belgedeki "80 / 120" bir karşılık,</b> gerçek bir sınav puanı değil. ETS'nin tablosunda genel 4,0 eski ölçekte 72–85 aralığına denk geliyor. Eşiğini yalnızca eski ölçekte yazan okullar çoğunlukla belgedeki bu 80'e bakıyor (ODTÜ bunu açıkça yazıyor). <Src k="resmi" /></li>
          <li><b>Yazma 2,0, eski ölçekte 7–10'a denk geliyor.</b> Eski sistemde bölüm başına 17–22 isteyen programlar vardı; bu puan onların hepsinin altında. Diğer bölümlerin: Okuma 4,0 ≈ 18–21, Dinleme 4,5 ≈ 20–21, Konuşma 5,0 ≈ 25–26. <Src k="resmi" /></li>
          <li><b>CEFR B2.</b> B2 isteyen programlar için yeterli; C1 isteyenler için yetmiyor.</li>
          <li>MyBest puanın tek sınavla aynı olduğu için "MyBest kabul edilmez" kuralı seni etkilemiyor. Puan iki yıl geçerli (Kasım 2028'e kadar).</li>
        </ul>
        <p className="callout">
          <b>Türk okulları için iki şart:</b> ODTÜ, Koç, İTÜ, Sabancı, Özyeğin ve GSÜ, Türkiye'de girilen TOEFL'ın devlet üniversitesi binasındaki bir merkezde yapılmış olmasını istiyor. Home Edition'ı ise ODTÜ, Koç, İTÜ, Sabancı, Özyeğin, Boğaziçi ve Bilkent kabul etmiyor. Sınava evden ya da özel bir merkezde girdiysen aşağıdaki Türkiye satırları senin için geçersiz olabilir.
        </p>

        <h3>Türkiye</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Okul / program</th><th>Eşik</th><th>Senin puanınla</th><th>Not</th></tr></thead>
            <tbody>
              <tr><td><U id="odtu" /> (bütün programlar)</td><td className="num">79</td><td><V k="ok" /></td><td>Belgedeki 120'lik puana bakıyor; 80 ≥ 79. IELTS ve YDS kabul edilmiyor. Program eşiği yükseltebilir.</td></tr>
              <tr><td><U id="koc" /> (bütün programlar)</td><td className="num">4 (eski 80)</td><td><V k="ok" /></td><td>Tam sınırda. İngilizce lisans muafiyeti yok.</td></tr>
              <tr><td><U id="sabanci" /></td><td className="num">Tezli 80 · tezsiz 78</td><td><V k="ok" /></td><td>Tezli programlarda tam sınırda.</td></tr>
              <tr><td><U id="itu" /> (Bilgisayar Müh., Bilgisayar Bilimleri, Büyük Veri)</td><td className="num">78 (yeni ölçekte 4)</td><td><V k="ok" /></td><td>Diğer İTÜ programlarının kaydında dil eşiği yok; enstitü kuralı aynıysa onlar da geçer.</td></tr>
              <tr><td><U id="ozu" /></td><td className="num">66</td><td><V k="ok" /></td><td>Zaten iki yıl içindeki İngilizce lisansınla muafsın.</td></tr>
              <tr><td><P k="hacettepe/yapay-zeka">Hacettepe Yapay Zekâ</P>, <P k="hacettepe/sistem-muhendisligi">Sistem Müh.</P>, <P k="hacettepe/bilgisayar-animasyonu-ve-oyun-teknolojileri">Animasyon ve Oyun</P></td><td className="num">YDS 55 / 55 / 60</td><td><V k="ok" /></td><td>ÖSYM tablosunda TOEFL 78–83 = YDS 65. Yeni ölçeğin nasıl çevrileceği belirsiz (aşağıya bak).</td></tr>
              <tr><td>Hacettepe'de dil şartı aranmayan programlar (Yazılım, Veri ve Bilgi, Bilgi Güvenliği…)</td><td className="num">—</td><td><V k="ok" /></td><td>Kayıtta "aranmıyor".</td></tr>
              <tr><td><U id="tobb" /></td><td className="num">YDS 60 / 65 / 75</td><td><V k="?" /></td><td>YDS 65 karşılığıyla ücretli (60) ve proje burslu (65) olur; tam, araştırma ve %50 burs (75) olmaz.</td></tr>
              <tr><td><U id="bilkent" /></td><td className="num">87 / 4,5</td><td><V k="no" /></td><td>MOI muafiyeti yok.</td></tr>
              <tr><td><U id="boun" /></td><td className="num">4,5 ve her bölüm ≥ 4,5</td><td><V k="no" /></td><td>Yazma ve okuma da yetmiyor. Yazma için TWE yolu var, ama genel puan yine düşük.</td></tr>
              <tr><td><P k="hacettepe/bilgisayar-muhendisligi">Hacettepe Bilgisayar Müh.</P>, <P k="hacettepe/saglik-bilisimi">Sağlık Bilişimi</P></td><td className="num">84 · YDS 70</td><td><V k="no" /></td><td></td></tr>
              <tr><td><U id="gsu" /></td><td className="num">84</td><td><V k="no" /></td><td>YDS 70 ile de girilebilir.</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Yurt dışı: puanın yetiyor</h3>
        <p>Atlas kaydında bölüm alt sınırı olmayan, B2 düzeyinde eşik koyan programlar. Çoğu MOI'yi de kabul ediyor, yani TOEFL'ı hiç vermesen de olurdu.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>Eşik</th><th>Durum</th><th>Dikkat</th></tr></thead>
            <tbody>
              <tr><td><P k="heidelberg/data-and-computer-science">Heidelberg Data and Computer Science</P>, <P k="heidelberg/mmlds">MMLDS</P></td><td className="num">72</td><td><V k="ok" /></td><td></td></tr>
              <tr><td><P k="mannheim/data-science">Mannheim Data Science</P>, <P k="mannheim/business-informatics">Business Informatics</P></td><td className="num">72</td><td><V k="ok" /></td><td>Data Science'ta AB dışı adaylara GRE zorunlu (Q 162, V 151).</td></tr>
              <tr><td><P k="kiel/quantitative-finance">Kiel Quantitative Finance</P></td><td className="num">79</td><td><V k="ok" /></td><td></td></tr>
              <tr><td><P k="passau/computer-science">Passau CS</P></td><td className="num">72–94 / 4,0–4,5</td><td><V k="ok" /></td><td>İlk yıl sonuna kadar A1 Almanca.</td></tr>
              <tr><td><P k="rptu/actuarial-and-financial-mathematics">RPTU Actuarial</P></td><td className="num">80</td><td><V k="ok" /></td><td>Tam sınırda. İlk yıl içinde bir Almanca sınavı.</td></tr>
              <tr><td><P k="ulm/finance">Ulm Finance</P></td><td className="num">72</td><td><V k="ok" /></td><td></td></tr>
              <tr><td><P k="th-deggendorf/artificial-intelligence-and-data-science">TH Deggendorf AI &amp; DS</P></td><td className="num">72–94</td><td><V k="ok" /></td><td>Home Edition kabul edilmiyor; MOI de kabul edilmiyor.</td></tr>
              <tr><td><P k="frankfurt-uas/general-informatics">Frankfurt UAS</P> (iki program)</td><td className="num">B2</td><td><V k="ok" /></td><td></td></tr>
              <tr><td><P k="pisa/computer-science">Pisa CS</P></td><td className="num">72–94 (B2)</td><td><V k="ok" /></td><td>MOI kesinlikle kabul edilmiyor; TOEFL'ın burada işe yarıyor.</td></tr>
              <tr><td><U id="sapienza" /> (5 program)</td><td className="num">80</td><td><V k="ok" /></td><td>Tam sınırda; MOI kabul edilmiyor.</td></tr>
              <tr><td><P k="unibo/artificial-intelligence">UniBo AI</P></td><td className="num">80</td><td><V k="ok" /></td><td>Tam sınırda; MOI kabul edilmiyor.</td></tr>
              <tr><td><U id="polito" /> (3 program)</td><td className="num">B2 (IELTS 5,5)</td><td><V k="?" /></td><td>TOEFL karşılığı PoliTo'nun dil merkezi tablosunda; atlasta yok. B2 olduğu için büyük ihtimalle yeter.</td></tr>
              <tr><td><Em id="deai">DEAI</Em>, <Em id="ifros">IFROS</Em>, <Em id="cyberus">CYBERUS</Em></td><td className="num">72</td><td><V k="ok" /></td><td>CYBERUS kaydı 2025 kuralı.</td></tr>
              <tr><td><Em id="maths-disc">MathS-DiSC</Em>, <Em id="cde">CDE</Em></td><td className="num">80 · B2</td><td><V k="ok" /></td><td></td></tr>
              <tr><td><P k="hu-berlin/statistics">HU Berlin Statistics</P></td><td className="num">İngilizce B1</td><td><V k="no" /></td><td>İngilizce yeter, ama Almanca B1 zorunlu.</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Yurt dışı: TOEFL yetmiyor, MOI ile olur</h3>
        <p>Bu programların puan eşiğini geçemiyorsun, ama Özyeğin'den "eğitim dili İngilizce" yazısı (MOI) sınavın yerine geçiyor. Yazıyı Özyeğin Öğrenci İşleri'nden al.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>TOEFL eşiği</th><th>MOI kuralı</th></tr></thead>
            <tbody>
              <tr><td><P k="fu-berlin/data-science">FU Berlin Data Science</P></td><td className="num">95 / 5</td><td>Tamamen İngilizce lisans C1 kanıtı sayılıyor.</td></tr>
              <tr><td><P k="goethe/quantitative-finance-msq">Goethe MSQ</P></td><td className="num">93</td><td>En az bir yıl İngilizce eğitim yazıyla belgelenirse sınav gerekmez.</td></tr>
              <tr><td><P k="heidelberg/scientific-computing">Heidelberg Scientific Computing</P></td><td className="num">90</td><td>Kısa bir kişisel beyan bile kabul.</td></tr>
              <tr><td><P k="kit/computer-science">KIT CS</P>, <P k="kit/computational-and-data-science">CDS</P></td><td className="num">90</td><td>Diploma Supplement ya da transkriptte İngilizce yazmalı.</td></tr>
              <tr><td><P k="konstanz/mathematical-finance">Konstanz Math. Finance</P></td><td className="num">4,5</td><td>Tamamen İngilizce lisans kabul.</td></tr>
              <tr><td><P k="lmu/statistics-and-data-science">LMU Statistics &amp; DS</P></td><td className="num">B2</td><td>Resmî yazı kabul.</td></tr>
              <tr><td><P k="mannheim/social-data-science">Mannheim Social Data Science</P></td><td className="num">90</td><td>Derslerin en az %50'si İngilizce olan lisans.</td></tr>
              <tr><td><U id="tu-darmstadt" /> (CS, AI &amp; ML, IT Security)</td><td className="num">95 / 5–5,5</td><td>Resmî üniversite yazısı kabul.</td></tr>
              <tr><td><P k="tum/mathematics-in-data-science">TUM Math. in DS</P>, <P k="tum/mathematical-finance-and-actuarial-science">MFAS</P>, <P k="tum/finance-and-information-management">FIM</P></td><td className="num">88</td><td>Lisansta en az 10–12 AKTS İngilizce ders ya da İngilizce bitirme tezi.</td></tr>
              <tr><td><P k="wuerzburg/computer-science">Würzburg CS</P>, <P k="fau/data-science">FAU Data Science</P>, <P k="fau/artificial-intelligence">FAU AI</P></td><td className="num">C1 / B2</td><td>MOI kabul.</td></tr>
              <tr><td><P k="tu-braunschweig/data-science">TU Braunschweig DS</P></td><td className="num">95</td><td>Otomatik değil; son üç yılda en az iki yıl tamamen İngilizce okuyanlar talep ederse muaf tutulabilir.</td></tr>
              <tr><td><U id="polimi" /> (CSE, Mathematical Eng.)</td><td className="num">4,5 (eski 78)</td><td>Derslerin en az %75'i İngilizce ise Türkiye'den lisansa muafiyet. Yeni ölçekte 4,5 istediği için TOEFL'ın burada yetmiyor.</td></tr>
              <tr><td><U id="trento" /> (2 program), <P k="unibo/quantitative-finance">UniBo Quant. Finance</P></td><td className="num">B2</td><td>Üniversite yazısı yeterli.</td></tr>
              <tr><td><Em id="mir">MIR</Em>, <Em id="ipcv-ai">IPCV-AI</Em>, <Em id="smaccs">SMACCs</Em></td><td className="num">90</td><td>Resmî yazı kabul (SMACCs "genelde" diyor).</td></tr>
              <tr><td><Em id="re-play">RE-PLAY</Em></td><td className="num">Her bölüm ≥ 4,0</td><td>Yazma 2,0 yüzünden TOEFL geçmiyor; son iki yılda İngilizce mezuniyet yazısı kabul.</td></tr>
              <tr><td><Em id="neurodata">NeuroData</Em></td><td className="num">85</td><td>Muafiyet yazıyor, başvuru sayfası sınavı zorunlu diyor. Çelişkili, sor.</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Yurt dışı: başvuramazsın</h3>
        <p>Puan yetmiyor ve Türkiye'deki İngilizce lisansı kabul etmiyorlar.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>Eşik</th><th>Ne lazım</th></tr></thead>
            <tbody>
              <tr className="qa-group"><td colSpan={3}>Genel 4,5 yetiyor (bölüm şartı yok ya da düşük)</td></tr>
              <tr><td><U id="tuwien" /> (Logic &amp; AI, Data Science)</td><td className="num">4,5</td><td rowSpan={5}>Genel 4,5</td></tr>
              <tr><td><U id="tu-berlin" /> (CS, ISM)</td><td className="num">4,5</td></tr>
              <tr><td><U id="rwth" /> (Data Science, SSE, Media Informatics, HCIS)</td><td className="num">4,5</td></tr>
              <tr><td><U id="padova" /> (CS, Computer Eng.)</td><td className="num">4,5</td></tr>
              <tr><td><P k="tu-dresden/computational-modeling-and-simulation">TU Dresden CMS</P>, <Em id="imlex">IMLEX</Em>, <Em id="imaging">IMAGING</Em></td><td className="num">4,5</td></tr>
              <tr><td><Em id="ediss">EDISS</Em>, <Em id="codas">CoDaS</Em>, <Em id="aiss">AISS</Em></td><td className="num">4,5 / 4,5 / 4</td><td>Genel puan ve yazma ≥ 4 (EDISS ve AISS'te her bölüm ≥ 4)</td></tr>
              <tr className="qa-group"><td colSpan={3}>Her bölüm 4,5</td></tr>
              <tr><td><P k="jku/artificial-intelligence">JKU AI</P>, <Em id="cybersure">CYBERSURE</Em></td><td className="num">4,5</td><td>Okuma ve yazma da ≥ 4,5 (JKU'da konuşma ≥ 4)</td></tr>
              <tr className="qa-group"><td colSpan={3}>Genel 5 ya da üstü (C1)</td></tr>
              <tr><td><U id="bonn" /> (3 program), <U id="freiburg" />, <U id="hannover" />, <U id="saarland" />, <U id="stuttgart" /> (CS, INFOTECH), <U id="tuebingen" /></td><td className="num">95 / 5</td><td>Genel 5</td></tr>
              <tr><td><P k="tu-dresden/computer-science">TU Dresden CS</P></td><td className="num">5 (bölümler ≥ 4)</td><td>Genel 5, yazma ≥ 4</td></tr>
              <tr><td><U id="wu" />, <U id="bochum" />, <P k="fau/international-information-systems">FAU IIS</P></td><td className="num">100 / 5</td><td>Genel 5</td></tr>
              <tr><td><Em id="emai">EMAI</Em>, <Em id="cybermacs">CyberMACS</Em>, <Em id="emecs">EMECS</Em>, <Em id="multicom">MULTICOM</Em></td><td className="num">90–105</td><td>Bölüm ≥ 22 (EMAI) veya yazma ≥ 22; MULTICOM ~5,5</td></tr>
              <tr className="qa-group"><td colSpan={3}>Dil dışı engel</td></tr>
              <tr><td><P k="rwth/computer-science">RWTH CS</P>, <P k="stuttgart/artificial-intelligence-and-data-science">Stuttgart AI &amp; DS</P></td><td className="num">—</td><td>Almanca C1 zorunlu</td></tr>
            </tbody>
          </table>
        </div>
        <p className="hint">
          TUM'un Informatics, DEA, Games Engineering, Information Systems ve Heilbronn programlarında atlasta dil eşiği yok; TUM'u zaten ücret yüzünden eledin.
        </p>

        <h3>Yazmayı yükseltirsen</h3>
        <p>Diğer üç bölümün aynı kalsa bile, yalnızca yazma puanı genel puanı değiştiriyor:</p>
        <ul>
          <li><b>Yazma 3,0:</b> ortalama 4,125, genel yine 4,0. Hiçbir şey değişmez.</li>
          <li><b>Yazma 3,5:</b> ortalama 4,25, genel <b>4,5</b>. Bilkent, TU Wien, TU Berlin, RWTH (dört İngilizce program), Padova, TU Dresden CMS, IMLEX ve IMAGING açılır; PoliMi ve Konstanz'a MOI'siz de girersin.</li>
          <li><b>Yazma 4,0:</b> yukarıdakilere ek olarak EDISS, CoDaS ve AISS.</li>
          <li><b>Boğaziçi, JKU, CYBERSURE</b> için okuma da 4,5 olmalı.</li>
          <li><b>Genel 5</b> için ortalama en az 4,75 gerekir: ör. Okuma 5, Dinleme 5, Konuşma 5, Yazma 4. Bu, mevcut puanından büyük bir sıçrama.</li>
        </ul>
        <p>Tekrar girmeyi düşünüyorsan hedefi yazma ≥ 4 koy: genel 4,5'i garanti eder ve bölüm şartı 4 olan programları da açar.</p>

        <h3>Özet</h3>
        <ol>
          <li><b>Türkiye:</b> ODTÜ, Koç, Sabancı, İTÜ, Özyeğin ve Hacettepe'nin düşük eşikli programları açık; sınav merkezinin devlet üniversitesi binası olması şartıyla.</li>
          <li><b>Almanya:</b> Asıl yolun MOI. TOEFL'ın yalnızca Heidelberg, Mannheim, Kiel, Passau, RPTU, Ulm, Deggendorf ve Frankfurt UAS'ta işe yarıyor; Darmstadt, KIT, FU Berlin, LMU, Würzburg ve FAU'ya MOI ile girersin.</li>
          <li><b>İtalya:</b> Pisa, Sapienza ve UniBo AI MOI kabul etmiyor; TOEFL 80'in burada asıl değeri var. PoliMi ve Trento'ya MOI ile.</li>
          <li><b>Avusturya:</b> TU Wien, JKU ve WU'nun hiçbiri bu puanla olmuyor; MOI de kabul etmiyorlar.</li>
          <li><b>Erasmus Mundus:</b> DEAI, IFROS, CYBERUS, MathS-DiSC ve CDE puanla; MIR, IPCV-AI, SMACCs ve RE-PLAY MOI ile.</li>
        </ol>
      </>
    ),
    unverified: [
      "Program satırlarının tamamı okul kayıtlarındaki dil şartlarından; resmi sayfalar bugün yeniden açılmadı (kayıtların çoğu 30 Ekim – 16 Kasım 2026 arasında okundu).",
      "TOBB ETÜ, Hacettepe ve GSÜ'nün yeni ölçekteki (1–6) TOEFL'ı nasıl çevireceği: ÖSYM'nin 11.03.2025 tablosu yalnızca 0–120 ölçeğini içeriyor (TOEFL 78–83 = YDS 65). Belgedeki 80'in kullanılacağı varsayıldı.",
      "PoliTo'nun TOEFL için B2 eşiği: PoliTo dil merkezi tablosu atlasa girilmedi; 'büyük ihtimalle yeter' bir tahmin.",
      "Bölüm alt sınırı yazmayan programların gerçekten bölüm şartı koymadığı: atlas kayıtları resmi sayfadan alındı, ama bazı okullar yazma puanını ayrıca değerlendirebilir.",
      "NeuroData'da MOI'nin kabul edilip edilmediği: program sayfası ile başvuru sayfası çelişiyor.",
    ],
    sources: [
      { label: "ETS – TOEFL iBT score scale update (1–6 ve 0–120 karşılık tablosu)", url: "https://toeflaccess.ets.org/help/en/articles/11758616-toefl-ibt-score-scale-update-what-you-need-to-know" },
      { label: "ÖSYM – Uluslararası Yabancı Dil Sınavları Eşdeğerlikleri, 11.03.2025 (Akdeniz Üniv. kopyası)", url: "https://webis.akdeniz.edu.tr/uploads/1053/content/esdegerlikdokuman_14032025.pdf" },
    ],
  },
  {
    id: "referans-kimden",
    title: "Referans kimden alınır, kimden alınmaz?",
    q: "Yüksek lisanslar için başvururken referans mektupları kimlerden alınmalı? 1. Kendi mezun olduğum okuldaki hocalardan mı almak zorundayım? 2. İş yerinde beni tanıyan, birlikte çalıştığım insanlardan mı? 3. Kendi çevremden mi? 4. Başka okuldaki hocalardan mı? 5. Sektörde beni tanıyan yöneticilerden mi? Bu konuda yazılı olmayan ama arka planda dikkat edilen kurallar neler?",
    topic: "Başvuru belgeleri",
    asked: "2026-11-18",
    checked: "2026-11-18",
    short:
      "Kendi okulun şart değil, ama programların çoğu \"akademik referans\" istiyor: sana ders vermiş ya da projeni yönetmiş bir öğretim üyesi. Bu da pratikte Özyeğin'deki hocaların demek. İş yerindeki doğrudan yöneticin, işvereni kabul eden programlarda ikinci ya da üçüncü referans olabilir. İş arkadaşı, aile, arkadaş ve tanıdık kabul edilmez. Başka okuldan bir hoca ya da sektörden bir yönetici ancak seninle bizzat çalıştıysa işe yarar. Belirleyici olan unvan değil, seni ne kadar yakından tanıdığı.",
    body: () => (
      <>
        <h3>Beş seçenek</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Kimden</th><th>Geçer mi?</th><th>Ne zaman işe yarar, nelere dikkat etmeli</th></tr></thead>
            <tbody>
              <tr>
                <td>1. Mezun olduğun okuldaki hocalar</td>
                <td><b>Evet, asıl kaynak bu.</b> Zorunlu değil.</td>
                <td>Kurallar "mezun olduğun okul" demiyor, "akademik referans" diyor: akademik kadroda olan ve sana ders vermiş ya da araştırmanı yönetmiş biri (Waterloo). Senin için bu, Özyeğin hocaları demek. Ders asistanı ya da doktora öğrencisi akademik referans sayılmıyor (Waterloo).</td>
              </tr>
              <tr>
                <td>2. İş yerinde birlikte çalıştıkların</td>
                <td><b>Yalnızca doğrudan yöneticin.</b></td>
                <td>Profesyonel referans "amir ya da üst düzey işveren" demek (Waterloo). Aynı seviyedeki iş arkadaşından gelen mektup kabul edilmiyor (Waterloo; Reading bunu "karakter referansı" sayıyor). İşveren mektubu, akademik referans isteyen programlarda hocanın yerini tutmaz.</td>
              </tr>
              <tr>
                <td>3. Kendi çevren</td>
                <td><b>Hayır.</b></td>
                <td>Aile, arkadaş ve komşudan gelen "karakter referansı" kabul edilmiyor (Reading, Waterloo; Oxford da aynı kuralı koyuyor <Src k="ozet" />). Tek istisna gibi görünen <Link to="/burs/heinrich-boell">Heinrich Böll</Link> bursundaki "toplumsal katılım referansı" da toplumsal katılımını bilen birinden (ör. gönüllü çalıştığın bir kuruluştan) beklenir, bir yakınından değil.</td>
              </tr>
              <tr>
                <td>4. Başka okuldaki hocalar</td>
                <td><b>Yalnızca seninle bizzat çalıştıysa.</b></td>
                <td>Değişim dönemi, yaz okulu, araştırma stajı ya da ortak bir proje olabilir. Bir tanıdık aracılığıyla, seni hiç görmemiş bir hocadan mektup alamazsın; alsan bile somut bir şey yazamaz. Senin belgelerinde böyle bir bağlantı yok. Not: <Em id="mir">MIR</Em> konsorsiyumun ortak kurumlarından gelen olumlu mektuba +5 puan veriyor; gerçek bir çalışma ilişkisi varsa bu bir avantaj.</td>
              </tr>
              <tr>
                <td>5. Sektörde seni tanıyan yöneticiler</td>
                <td><b>Yalnızca seni yönettiyse.</b></td>
                <td>Kural "seninle yakından çalışmış ya da seni denetlemiş kişi" diyor (Ontario Tech, Waterloo). Bir etkinlikte tanıştığın, LinkedIn'den bildiğin ya da yalnızca adı tanınan bir yönetici bu şartı karşılamaz. Unvanı ne kadar yüksek olursa olsun, seni tanımıyorsa mektubu zayıf olur.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Atlastaki programlar kimden istiyor?</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>Kural</th><th>Senin için anlamı</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr className="qa-group"><td colSpan={4}>Yalnızca akademik</td></tr>
              <tr><td><U id="sabanci" /> (tezli)</td><td>2 referans, ikisi de öğretim üyesi</td><td>İşveren kullanılamaz.</td><td><Src k="kayit" /></td></tr>
              <tr><td><U id="bochum" /></td><td>İki öğretim üyesinin kurumsal e-posta adresi</td><td>İki hoca gerekli.</td><td><Src k="kayit" /></td></tr>
              <tr><td><U id="konstanz" /> (Mathematical Finance)</td><td>Bir akademisyenden mektup</td><td>Bir hoca yeter.</td><td><Src k="kayit" /></td></tr>
              <tr><td><Em id="ediss">EDISS</Em></td><td>İki akademik referans</td><td>İki hoca.</td><td><Src k="kayit" /></td></tr>
              <tr><td><Em id="mir">MIR</Em></td><td>Profesörlerden iki mektup; antetli, imzalı</td><td>İki hoca.</td><td><Src k="kayit" /></td></tr>
              <tr><td><Link to="/burs/avicenna">Avicenna</Link></td><td>İki akademik referans</td><td>İki hoca.</td><td><Src k="kayit" /></td></tr>
              <tr><td>DAAD Study Scholarship (Türkiye'ye açık değil)</td><td>Bir güncel mektup, üniversite hocasından, DAAD formunda</td><td>DAAD'ın kendi bursunda işveren mektubu geçmiyor.</td><td><Src k="resmi" /></td></tr>
              <tr className="qa-group"><td colSpan={4}>En az biri akademik</td></tr>
              <tr><td><U id="itu" /></td><td>En az 2 referans, biri akademik</td><td>İkincisi yöneticin olabilir.</td><td><Src k="kayit" /></td></tr>
              <tr><td><U id="saarland" /></td><td>2 değerlendirme formu, en az biri akademik</td><td>İkincisi yöneticin olabilir. Ama GNO alt sınırı 3,00.</td><td><Src k="kayit" /></td></tr>
              <tr><td><Em id="smaccs">SMACCs</Em></td><td>İki referans, en az biri akademik</td><td>İkincisi yöneticin olabilir.</td><td><Src k="kayit" /></td></tr>
              <tr><td><Link to="/burs/heinrich-boell">Heinrich Böll</Link></td><td>Bir akademik referans ve bir toplumsal katılım referansı</td><td>İkincisi toplumsal katılımını bilen birinden.</td><td><Src k="kayit" /></td></tr>
              <tr className="qa-group"><td colSpan={4}>Hoca veya işveren</td></tr>
              <tr><td><Em id="emecs">EMECS</Em></td><td>Profesör veya işverenden iki mektup</td><td>Hoca + yönetici olabilir.</td><td><Src k="kayit" /></td></tr>
              <tr><td><Em id="neurodata">NeuroData</Em></td><td>Akademisyen veya kurumlardan iki mektup</td><td>Hoca + yönetici olabilir.</td><td><Src k="kayit" /></td></tr>
              <tr><td><Em id="deai">DEAI</Em></td><td>0–3 mektup, isteğe bağlı, akademik tercih ediliyor</td><td>Hoca ver.</td><td><Src k="kayit" /></td></tr>
              <tr className="qa-group"><td colSpan={4}>Tür belirtilmemiş</td></tr>
              <tr><td><U id="odtu" />, <U id="boun" />, <U id="bilkent" />, <U id="koc" />, <U id="tobb" />, <U id="hacettepe" /></td><td>2 referans; kayıtlarda kimden olacağı yazmıyor</td><td>İki hoca ver; en güvenlisi bu.</td><td><Src k="kayit" /></td></tr>
            </tbody>
          </table>
        </div>
        <p className="hint">
          "Kayıt" etiketli satırlar atlastaki okul ve burs kayıtlarından alındı; resmi sayfalar kaydın doğrulama tarihinde okundu, bugün yeniden açılmadı. Almanya, İtalya ve Avusturya'daki programların çoğu referans istemiyor. Ayrıntılı liste: <Link to="/soru-cevap?s=referans-mektubu">Referans mektubu nasıl istenir?</Link>
        </p>

        <h3>Yazılı kurallar</h3>
        <p>Aşağıdakiler okulların resmi sayfalarında açıkça yazıyor. Okuduğum sayfalar Kanada, İngiltere ve ABD'den; Türkiye ve Avrupa'daki programlarda aynı kurallar çoğu zaman yazılı olmasa da geçerli.</p>
        <ul>
          <li><b>Kabul edilmeyenler:</b> aile, arkadaş, öğrenciler, eski ya da şimdiki sınıf arkadaşları, çalışanların, iş arkadaşların ve ders asistanları (Waterloo). Reading, arkadaş, iş arkadaşı ve aileden gelen mektupları "karakter referansı" sayıp kabul etmiyor. <Src k="resmi" /></li>
          <li><b>Akademik referans,</b> akademik kadroda olan ya da olmuş, sana ders vermiş veya araştırmanı yönetmiş kişi. <b>Profesyonel referans,</b> amirin ya da üst düzey işverenin (Waterloo). <Src k="resmi" /></li>
          <li><b>Kurumsal e-posta.</b> Gmail, Hotmail gibi kişisel adreslerden gelen mektubu Reading ve Ontario Tech kabul etmiyor; Waterloo bu adresleri ayrıca doğruluyor. Hocanın <code>@ozyegin.edu.tr</code> adresini, yöneticinin şirket adresini ver. <Src k="resmi" /></li>
          <li><b>Mektubu sen yazma, çevirme, yükleme.</b> Stanford bunu, hoca istese bile başvuru şartlarının ihlali sayıyor ve hocayı bu kuraldan haberdar etmeyi adaya bırakıyor. Ontario Tech mektubun hakemin kendi sözleriyle yazılmasını istiyor, şablon metni kabul etmiyor. <Src k="resmi" /></li>
          <li><b>Doğrulama yapılıyor.</b> Waterloo her formu doğruluyor; sahte ya da yanıltıcı mektup kabulün ve bursun iptaline yol açabiliyor ve diğer üniversitelere bildirilebiliyor. Ontario Tech hakemi arayabiliyor. <Src k="resmi" /></li>
          <li><b>Güncel olmalı.</b> DAAD "güncel" bir mektup istiyor; Ontario Tech son dört yıl içindeki çalışmanı bilen hakemi tercih ediyor. Temmuz 2026'da mezun olduğun için bu senin için sorun değil. <Src k="resmi" /></li>
        </ul>

        <h3>Yazılı olmayan kurallar</h3>
        <p className="callout">Bu bölüm genel başvuru pratiğidir; resmi bir kaynağa dayanmaz. Komisyonların mektubu nasıl okuduğunu kimse yazılı olarak açıklamıyor.</p>
        <ol>
          <li><b>Seni ne kadar tanıdığı unvanından önemli.</b> Komisyon somut örnek arar: hangi derste, hangi projede, ne yaptın. "Derste vardı, notu B" mektubu hiç mektup olmamasından kötü okunabilir.</li>
          <li><b>Karşılaştırma cümlesi aranır.</b> "Ders verdiğim öğrencilerin ilk %10'u" gibi bir sıralama güçlü bir sinyaldir. Bu cümle yoksa ya da "iyi, düzgün bir öğrenci" gibi ölçülü bir dil varsa, komisyon bunu çoğu zaman olumsuz okur. Hocaya "güçlü bir mektup yazabilir misiniz?" diye sor, emin değilse çekilme fırsatı ver.</li>
          <li><b>Mektuplar birbirini tamamlamalı.</b> İki hoca aynı projeyi aynı açıdan anlatırsa ikinci mektup bir şey eklemez. Sefer bitirme projesini, ikinci hoca başka bir dersi ya da yönünü, yöneticin iş performansını anlatsın.</li>
          <li><b>Mektup, CV ve niyet mektubu tutarlı olmalı.</b> Rolün, tarihlerin, projedeki payın üç belgede de aynı görünmeli. Hocaya CV'ni ve katkı özetini vermenin bir nedeni bu.</li>
          <li><b>Tezli yüksek lisans ve doktora için araştırma potansiyeli öne çıkar.</b> Bunu ancak bir hoca anlatabilir. Bu yüzden işveren mektubu, bu programlarda en iyi ihtimalle üçüncü sırada kalır.</li>
          <li><b>Hakemin tanınırlığı ve ağı etki eder.</b> Hedef okulda hakemini tanıyan biri varsa mektup daha çok ağırlık taşır. Bu, akademide küçük ağlar olduğu için böyledir; MIR bunu açıkça puana çevirmiş.</li>
          <li><b>Akrabalık ve çıkar ilişkisi gizlenmez.</b> Akrabanın yönettiği bir şirketteki amirin ya da aile şirketindeki yöneticin "aile" sayılır. Komisyon bunu bir gün öğrenirse mektubun tamamen güvenilirliğini yitirir.</li>
          <li><b>Kısa süreli işin mektubu sınırlıdır.</b> Mart 2026'dan beri çalışıyorsun, yani yaklaşık sekiz ay. Yöneticin bunu süresiyle birlikte, somut işlerle yazmalı: hangi servisi geliştirdin, hangi sorunu çözdün, ne kadar bağımsız çalıştın. "Çalışkan bir ekip üyesi" demekle yetinen işveren mektubu akademik bir programda işe yaramaz.</li>
          <li><b>Taslağı sen yazma.</b> Türkiye'de ve Avrupa'da bazı hocalar öğrenciden taslak ister. ABD'de bu, Stanford örneğindeki gibi açık bir ihlal sayılabiliyor; ABD doktora planın olduğu için bu yoldan uzak dur. Hocaya taslak değil, madde madde bir hatırlatma notu ver (hangi ders, hangi proje, hangi sonuç).</li>
          <li><b>Mektubu görme hakkından feragat et.</b> Portal "mektubu görmek istiyor musun?" diye sorarsa "hayır" de. ABD'de bu FERPA feragatidir; komisyon, adayın görmediği mektuba daha çok güvenir.</li>
          <li><b>Hedef okulda çalışmak istediğin hoca referans değildir.</b> İTÜ ve Hacettepe'nin istediği "kabul" ya da "danışman destek" mektubu ayrı bir belgedir; onu kendi hocalarından değil, başvurduğun okuldaki hocadan alırsın.</li>
        </ol>

        <h3>Senin için</h3>
        <ol>
          <li><b>Emre Sefer:</b> ana referans. Bitirme danışmanın.</li>
          <li><b>İkinci hoca:</b> Furkan Kıraç ya da Hasan Sözer. Seçim için: <Link to="/soru-cevap?s=ikinci-referans-hoca">Emre Sefer dışında kimden referans?</Link></li>
          <li><b>Eurtifact'teki doğrudan yöneticin:</b> yalnızca işvereni kabul eden programlarda üçüncü ya da ikinci referans (İTÜ, Saarland, SMACCs, EMECS, NeuroData). Sabancı, Bochum, EDISS, MIR, Avicenna ve DAAD için iki hoca şart.</li>
          <li><b>Çevrenden, iş arkadaşlarından ve seni yönetmemiş sektör tanıdıklarından</b> mektup isteme.</li>
        </ol>
        <p className="small">
          Ne zaman ve nasıl isteneceği: <Link to="/soru-cevap?s=referans-ne-zaman">Referans mektubu ne zaman istenmeli?</Link> · Çok sayıda başvuruda yükleme: <Link to="/soru-cevap?s=referans-cok-basvuru">20–30 başvuruda hoca her portala mı yükler?</Link>
        </p>
      </>
    ),
    unverified: [
      "Oxford'un \"aile, arkadaş, komşudan kişisel referans kabul edilmez\" kuralı: sayfa 403 verdi, yalnızca arama özetinden.",
      "Türk okullarının (ODTÜ, Boğaziçi, Bilkent, Koç, TOBB ETÜ, Hacettepe) iki referansın kimden olacağını yazıp yazmadığı: atlas kayıtlarında tür yok; bu soru için ilan sayfaları yeniden açılmadı.",
      "Yazılı olmayan kurallar bölümü genel başvuru pratiğidir; komisyonların mektupları nasıl tarttığını gösteren resmi bir kaynak yok.",
      "Program satırları (Sabancı, İTÜ, Saarland, Bochum, Konstanz, Erasmus Mundus, Avicenna, Heinrich Böll) atlas kayıtlarından; resmi sayfalar bugün yeniden açılmadı.",
    ],
    sources: [
      { label: "University of Waterloo – References (graduate admissions)", url: "https://uwaterloo.ca/future-graduate-students/admissions/how-to-apply/application-documents-and-materials/references" },
      { label: "University of Reading – References help", url: "https://www.reading.ac.uk/admissions/Help-index/Referenceshelp" },
      { label: "Stanford Graduate Admissions – Recommendations", url: "https://gradadmissions.stanford.edu/apply/recommendations" },
      { label: "Ontario Tech – Letters of recommendation", url: "https://gradstudies.ontariotechu.ca/future_students/application_process_and_requirement/step%203/letters-of-recommendation.php" },
      { label: "DAAD – Study Scholarships for Graduates of All Disciplines", url: "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/?detail=50026200" },
      { label: "University of Oxford – Registering referees (403; arama özeti)", url: "https://www.ox.ac.uk/admissions/graduate/application-guide/references/registering-referees" },
    ],
  },
];
