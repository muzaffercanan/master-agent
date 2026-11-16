// Questions asked on 17 Nov 2026. Read in full on 17 Nov: the 2026/27 DSU calls of PoliMi, ER.GO,
// Lazio DiSCo, DSU Toscana, EDISU Piemonte, UniPd/ESU and Opera Universitaria Trento (payment,
// merit, housing and foreign-income articles); the Istanbul consulate's July 2026 study-visa
// checklist; the MAECI consular fee table; the UniBo health-cover page; the UniPd residence-permit
// page; the Agenzia delle Entrate rental guide; the Regione Lazio press release of 28 Apr 2026.
// Rent averages, agency fees, iDATA delays, housing scams and Reddit comments are from search
// excerpts only (Reddit is blocked in the in-app browser).
import { Link } from "react-router-dom";
import type { QaEntry } from "./index";
import { U } from "./links";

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
];
