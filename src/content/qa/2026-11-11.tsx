// Questions asked on 11 Nov 2026. Read on 11 Nov: ODTÜ Informatics application requirements, İTÜ
// graduate application notice (2026-27 fall, "tc-vatandasi"), TOBB ETÜ FBE application page, Bilkent
// MFBE requirements, Koç GSSE requirements, EDISS FAQ, IMLEX how-to-apply, MIR application procedure,
// EMECS admission. Sabancı is from the 10 Nov reading. Other Erasmus Mundus rows are from the records.
// For the assistantship answer: § 16b AufenthG, Auswärtiges Amt FAQ and Sperrkonto page, the German
// missions in Turkey, Berlin service page 305244, Münster and Karlsruhe foreigners' offices, the TdL
// guideline on Hilfskräfte (30 Mar 2026), the BMFTR release on the BAföG cabinet decision (12 Aug 2026),
// PoliMi's 2026/27 student collaboration call, the Austrian Universities collective agreement (§§ 30, 49)
// with the 2026 pay table, and the OeAD page on the student residence permit.
import { Link } from "react-router-dom";
import type { QaEntry } from "./index";
import { P, U } from "./links";

/**
 * How a row was checked: official page read in full, search excerpt or page summarizer, taken from
 * the app's own record without reopening the source, or not confirmed.
 */
function Src({ k }: { k: "resmi" | "ozet" | "kayit" | "hesap" | "yok" }) {
  if (k === "hesap") return <span className="pill tahmin" title="Resmi rakamlardan benim hesabım">hesap</span>;
  if (k === "kayit") return <span className="pill tahmin" title="Uygulamadaki kayıttan; kaynak bu soru için yeniden açılmadı">kayıt</span>;
  if (k === "resmi") return <span className="pill kesin" title="Resmi sayfa okundu">resmi</span>;
  if (k === "ozet") return <span className="pill tahmin" title="Resmi sayfa açılamadı; arama özeti veya sayfa özetleyicisi">özet</span>;
  return <span className="pill na" title="Resmi kaynaktan teyit edilemedi">doğrulanamadı</span>;
}

/** Erasmus Mundus program detail page in the app. */
function Em({ id, children }: { id: string; children: string }) {
  return <Link to={`/burs/erasmus-mundus/${id}`}>{children}</Link>;
}

export const QA_2026_11_11: QaEntry[] = [
  {
    id: "referans-cok-basvuru",
    title: "20–30 başvuruda hoca her portala mı yükler?",
    q: "Bahar dönemi için Erasmus Mundus ve farklı üniversitelerden 20–30 programa başvurabilirim. Bazıları referans mektubu istiyor, bazıları istemiyor; ben istemeyenlere de garanti olsun diye göndermeyi düşünüyorum. Hocamın her başvuru için portala tek tek girip mektubu yüklemesi mi gerekecek? Bahar için yazılan mektupları, baharda kabul alamazsam bir sonraki güz döneminde kullanabilir miyim?",
    topic: "Başvuru belgeleri",
    asked: "2026-11-11",
    checked: "2026-11-11",
    short:
      "Çoğu okulda evet: hocaya her başvuru için ayrı bir bağlantı gelir ve mektubu her seferinde kendisi yükler. Ama hoca tek bir genel mektup yazar, her bağlantıya aynı dosyayı koyar; bir yükleme birkaç dakika sürer. Erasmus Mundus programları bahar değil, Eylül 2027 (güz) için öğrenci alıyor. Mektubun metni güzde yeniden kullanılır, ama yeni başvuruda hoca yeni bağlantıdan yeniden yükler.",
    body: () => (
      <>
        <h3>Önce bir düzeltme: Erasmus Mundus'ta bahar yok</h3>
        <p>
          Atlastaki Erasmus Mundus programlarının hepsi Eylül 2027'de başlıyor. Ocak–Şubat 2027'deki son günler <b>güz 2027-28</b> içindir. Bu yüzden bahar 2027'de başvurabileceğin yerler şunlar:
        </p>
        <ul>
          <li><b>Türkiye:</b> <U id="ozu" /> 22 Kasım (ilanda referans yok), <U id="sabanci" /> 27 Kasım, <U id="koc" /> 5 Aralık, <U id="odtu" /> ~19 Aralık (tahmin), <U id="boun" /> 14–21 Aralık, <U id="itu" /> 30 Kasım – 21 Ocak, <U id="hacettepe" /> Ocak (tahmin), <U id="tobb" /> 2–26 Şubat. <U id="bilkent" /> 9 Kasım'da kapandı.</li>
          <li><b>Almanya ve Avusturya (yaz dönemi, Nisan 2027 başlangıç):</b> son günlerin çoğu 15 Kasım ile 15 Ocak arasında. Bu programların çoğu referans istemiyor.</li>
        </ul>
        <p>Yani bahar listesi büyük olasılıkla 20–30 değil, Türkiye'de 6–7 okul ve birkaç Alman programı. Çok sayıda başvuru güz 2027-28'de birikecek.</p>

        <h3>Hoca her portala ayrı mı yükler?</h3>
        <p>Okulların çoğunda evet. Sen başvuru formuna hocanın e-postasını girersin, sistem hocaya o başvuruya özel bir bağlantı gönderir. Senin yüklediğin mektubu çoğu okul kabul etmiyor.</p>
        <div className="tbl-wrap">
        <table className="qa-table">
          <thead><tr><th>Okul / program</th><th>Mektubu kim gönderiyor</th><th>Kaynak</th></tr></thead>
          <tbody>
            <tr><td><U id="odtu" /></td><td>Hoca, sistemden gelen bağlantıyla. <b>Bağlantı 48 saat geçerli.</b> Süre dolarsa isteği son güne kadar yenileyebilir ya da başka hoca girebilirsin. Sistem dışından gelen mektup kabul edilmiyor. Mektup Türkçe veya İngilizce olabilir.</td><td><Src k="resmi" /></td></tr>
            <tr><td><U id="itu" /></td><td>Hoca, bağlantıyla. Form doldurabilir ya da hazır mektubunu yükleyebilir. <b>Her tercih (program) için en az 2 referans</b> isteniyor ve referansı tercih seçerek giriyorsun. Senin yüklemen mümkün değil. Mülakattan önce mektubun yüklendiğini kontrol et; yüklenmemişse mektubu mülakat komisyonuna elden vermen gerekiyor. (Güz 2026-27 ilanı; bahar ilanı henüz yok.)</td><td><Src k="resmi" /></td></tr>
            <tr><td><U id="sabanci" /></td><td>Hoca, başvurunu tamamlayınca gelen bağlantıyla. Mektup son günden sonraki 3 gün içinde yüklenebiliyor. Senin yüklediğin mektup geçersiz.</td><td><Src k="resmi" /></td></tr>
            <tr><td><U id="tobb" /></td><td>Hoca, mektubu doğrudan basvuru@etu.edu.tr adresine e-postayla gönderiyor. Bağlantı yok.</td><td><Src k="resmi" /></td></tr>
            <tr><td><U id="koc" /></td><td>İki mektup isteniyor. Yöntem GSSE sayfasında yazmıyor. Koç'un uluslararası başvuru SSS'sinin arama özetine göre hoca, sistemden gelen bağlantıyla yüklüyor; e-postayla mektup kabul edilmiyor.</td><td><Src k="ozet" /></td></tr>
            <tr><td><U id="bilkent" /></td><td>İki mektup isteniyor; nasıl gönderildiği sayfada yok.</td><td><Src k="yok" /></td></tr>
            <tr><td><U id="boun" />, <U id="hacettepe" /></td><td>Bahar ilanında okunacak; şu an bilinmiyor.</td><td><Src k="yok" /></td></tr>
            <tr><td><Em id="emai">EMAI</Em>, <Em id="smaccs">SMACCS</Em>, <Em id="ifros">IFROS</Em></td><td>Hoca portala kendisi yüklüyor. IFROS'ta kişisel e-postadan gelen mektup geçersiz; kurumsal adres şart.</td><td><Src k="kayit" /></td></tr>
            <tr><td><Em id="ediss">EDISS</Em></td><td><b>Mektubu sen yüklüyorsun</b>, hocanın iletişim bilgisini de veriyorsun. Yalnızca akademik mektup, imzalı olmalı.</td><td><Src k="resmi" /></td></tr>
            <tr><td><Em id="mir">MIR</Em></td><td>Profesörlerden 2 mektup, üniversitenin antetli kâğıdında ve imzalı. Hocaların kurumsal e-posta adresleri isteniyor. Mektubu kimin yüklediği sayfada yazmıyor.</td><td><Src k="resmi" /></td></tr>
            <tr><td><Em id="imlex">IMLEX</Em></td><td>Şablon yok. Ekler başvuru formuna PDF olarak yükleniyor; sayfa üçüncü kişinin ayrıca gönderebileceğini de yazıyor. Mektup için ayrı bir kural yok.</td><td><Src k="resmi" /></td></tr>
            <tr><td><Em id="emecs">EMECS</Em></td><td>Hoca veya işverenden 2 mektup (en az biri akademik); belgeler elektronik. Kimin yüklediği yazmıyor.</td><td><Src k="resmi" /></td></tr>
          </tbody>
        </table>
        </div>
        <p>
          <b>Hesap:</b> Türkiye'de bahar için 6 okula başvurursan her hocaya 6 civarında bağlantı gelir. İTÜ'de birden fazla tercih yaparsan her tercih ayrı sayılabilir. Güzde Erasmus Mundus ile 10–15 başvuru daha eklenirse her hoca 15–25 kez yükleme yapar. Hazır bir PDF'i yüklemek birkaç dakikalık iş, ama bu kadar bağlantı takibi hocayı yorar. Aşağıdaki düzen bu yükü azaltır.
        </p>

        <h3>Hocanın yükünü nasıl azaltırsın</h3>
        <ol>
          <li><b>Tek, genel bir mektup iste.</b> Hitap "Dear Admissions Committee" olsun, okul adı geçmesin. Hoca dosyayı saklar ve her bağlantıya aynı PDF'i yükler. Okula özel cümle isteyen olursa yalnızca o okul için ayrıca sorarsın.</li>
          <li><b>Bağlantıları toplu tetikle.</b> Birkaç okulun formunda hoca bilgisini aynı gün gir ve önceden haber ver: "Bu hafta 4 bağlantı gelecek, listesi ekte." ODTÜ'nün bağlantısı 48 saatte kapandığı için ODTÜ'yü hocanın o hafta müsait olduğu bir güne denk getir.</li>
          <li><b>Bir takip tablosu paylaş.</b> Sütunlar: okul, bağlantının geleceği tarih, son gün, bağlantının ne kadar açık kaldığı, durum. ODTÜ ve İTÜ'de mektubun yüklenip yüklenmediğini portaldan görebiliyorsun; hocaya sormadan kontrol et.</li>
          <li><b>Sen yükleyebileceğin yerler için imzalı bir kopya iste.</b> EDISS gibi programlar mektubu senden istiyor. Hocadan bir kez, antetli kâğıtta, imzalı ve tarihli bir PDF iste. Bunu bu programlarda kendin kullanırsın. Bu kopyayı ODTÜ, İTÜ ve Sabancı gibi okullara yükleme; orada geçerli değil.</li>
        </ol>

        <h3>Referans istemeyen programlara da göndermeli misin?</h3>
        <p>Çoğu zaman gönderemezsin, ya da gönderdiğin mektup bir şey kazandırmaz:</p>
        <ul>
          <li><b>Almanya'daki programların çoğunda</b> mektup için bir yükleme alanı yok. Olsa da "diğer belgeler" alanına konan bir mektup puanlanmayabilir. Almanya'da seçim çoğunlukla not, ders uyumu ve niyet mektubuna dayanıyor.</li>
          <li><Em id="multicom">MULTICOM</Em> niyet ve referans mektubunu açıkça istemiyor. İstemeyen bir programa göndermek fayda sağlamaz.</li>
          <li><b>"İsteğe bağlı" yazan yerler ise fırsat.</b> Bunlara gönder:
            <ul>
              <li><Em id="deai">DEAI</Em>: 0–3 mektup, akademik olanı tercih ediliyor.</li>
              <li><Em id="cybersure">CYBERSURE</Em>: iki mektup öneriliyor.</li>
              <li><Em id="codas">CODAS</Em>: en az bir mektup, isteğe bağlı.</li>
              <li><U id="polito" /> ve <U id="sapienza" />: isteğe bağlı.</li>
            </ul>
            Bu programlarda mektup değerlendirmeye girer ve 2,75 GNO'yu dengelemeye yardım edebilir.
          </li>
        </ul>

        <h3>Baharın mektubu güzde kullanılır mı?</h3>
        <ul>
          <li><b>Metin: evet.</b> Okuduğum sayfaların hiçbiri (ODTÜ, İTÜ, TOBB ETÜ, Bilkent, EDISS, IMLEX) mektup için bir geçerlilik süresi koymuyor. Hoca dosyayı saklar, güzde tarihi ve gerekirse birkaç cümleyi günceller. Örneğin Eurtifact'teki çalışma süren uzamış olur, yeni bir proje eklenebilir.</li>
          <li><b>Yükleme: yeniden.</b> Güz başvurusu yeni bir başvurudur ve yeni bağlantı gelir. Örneğin uygulamadaki kayda göre <Em id="ediss">EDISS</Em>'in aynı yılın turları arasında bile başvuru aktarılmıyor; ücret muafiyeti turu için yeni başvuru gerekiyor. Aynı okula baharda başvurduysan, güzde eski mektubun otomatik geleceğini varsayma.</li>
          <li><b>Hocaya baştan söyle.</b> İlk e-postanda şöyle bir cümle ekle: "Baharda olmazsa güz 2027-28'de de başvuracağım; aynı mektubu o zaman da kullanabilir miyim?" Böylece hoca güzdeki ikinci tur bağlantılara şaşırmaz.</li>
        </ul>
        <p>
          Emre Hoca'ya gidecek e-posta taslağı <Link to="/soru-cevap?s=referans-mektubu">"Referans mektubu nasıl istenir?"</Link> sayfasında. Zamanlama için <Link to="/soru-cevap?s=referans-ne-zaman">"Referans mektubu ne zaman istenmeli?"</Link> sayfasına bak.
        </p>
      </>
    ),
    unverified: [
      "Koç: mektubun hocanın bağlantısıyla yüklendiği yalnızca arama özetinden (uluslararası başvuru SSS'si); sayfa 404 verdi, GSSE sayfası yöntemi yazmıyor.",
      "Bilkent, Boğaziçi ve Hacettepe'de mektubun nasıl gönderildiği bilinmiyor. Bilkent sayfası yalnızca sayıyı (2) veriyor; Boğaziçi ve Hacettepe bahar ilanı okunmadı.",
      "İTÜ kuralı güz 2026-27 ilanından; bahar 2026-27 ilan sayfası henüz yok (202720 adresi 404). 'Her tercih için' ifadesinin hocaya tercih başına ayrı bağlantı mı gönderdiği yazmıyor.",
      "MIR, IMLEX ve EMECS'te mektubu adayın mı hocanın mı yüklediği sayfalarda açık değil.",
      "EMAI, SMACCS, IFROS, DEAI, CYBERSURE, CODAS ve MULTICOM satırları program kayıtlarından; sayfalar bu soru için yeniden açılmadı.",
      "Hiçbir sayfada mektubun geçerlilik süresi veya önceki başvurudan aktarılması hakkında kural bulunamadı. 'Güzde aynı metin kullanılabilir' ifadesi genel pratiktir.",
      "Almanya'da isteğe bağlı mektubun 'diğer belgeler' alanında puanlanıp puanlanmadığı programdan programa değişir; tek tek bakılmadı.",
    ],
    sources: [
      { label: "ODTÜ Enformatik – Application Requirements", url: "https://ii.metu.edu.tr/application-requirements" },
      { label: "İTÜ – T.C. vatandaşı lisansüstü başvurusu (Güz 2026-27)", url: "https://www.sis.itu.edu.tr/duyuru_ekler/lisansustu/202710/lu-basvurular/tc-vatandasi.php" },
      { label: "TOBB ETÜ FBE – Başvuru Bilgileri", url: "https://www.etu.edu.tr/tr/enstitu/fen-bilimleri-enstitusu/basvuru-bilgileri" },
      { label: "Bilkent MFBE – Application Requirements", url: "https://mfbe.bilkent.edu.tr/?page_id=17" },
      { label: "Koç GSSE – Application Requirements", url: "https://gsse.ku.edu.tr/en/application/application-requirements/" },
      { label: "Sabancı – Graduate Applications Requirements 2026-27", url: "https://www.sabanciuniv.edu/en/academic/university-registration-scholarships-and-fees/graduate-applications-requirements-2026-2027" },
      { label: "EDISS – FAQ", url: "https://www.master-ediss.eu/faq/" },
      { label: "IMLEX – How to apply", url: "https://www.imlex.org/how-to-apply/" },
      { label: "MIR – Application procedure", url: "https://www.master-mir.eu/application-procedure/" },
      { label: "EMECS – Admission", url: "https://emecs.eit.uni-kl.de/admission" },
    ],
  },
  {
    id: "master-asistanlik",
    title: "Master'da asistanlık bloke hesabın yerini tutar mı?",
    q: "Almanya'da veya Avrupa'daki farklı üniversitelerde master'da asistanlık yapabilir miyim? Çünkü okul ücretleri çok yüksek. Almanya'daki bloke hesap ücreti de çok yüksek. Dolayısıyla sanki doktorada asistanlık yapıp para alıyormuş gibi bunu master için de yapabilir miyim? Bu şekilde mesela bloke hesaptan kurtulabilir miyim?",
    topic: "Finansman",
    asked: "2026-11-11",
    checked: "2026-11-11",
    short:
      "Çalışabilirsin ama doktoradaki gibi değil. Almanya, İtalya ve Avusturya'da master öğrencisine ücret muafiyeti ve maaş veren bir asistanlık yok. Var olan şey saatlik öğrenci işi: Almanya'da HiWi (lisans mezununa en fazla 15,81 €/saat), Avusturya'da studentische Mitarbeiter (haftada 10 saat için ayda 689,80 € brüt, yılda 14 kez), İtalya'da PoliMi'de yılda en fazla 200 saat ve 3.500 €. Almanya'da vize için bloke hesabın yerini tutmaz: Türkiye'deki temsilcilik yalnızca bloke hesabı ve taahhütnameyi sayıyor, iş de genelde ancak geldikten sonra bulunuyor. Almanya'ya gidince, örneğin Berlin'de, iş sözleşmesi oturum izninde geçim kanıtına sayılabiliyor. Avusturya'da iş geliri resmen geçim kanıtı. Ayrıca bloke hesap bir ücret değil: para senin, her ay 992 €'su sana geri ödeniyor.",
    body: () => (
      <>
        <h3>Doktoradaki asistanlık ile master'daki iş aynı şey değil</h3>
        <ul>
          <li><b>Doktora:</b> Almanya ve Avusturya'da doktora öğrencisi çoğu zaman üniversitenin tam ya da yarı zamanlı çalışanıdır. Örneğin Avusturya'da doktora asistanının (PraeDoc, B1 grubu) tam zamanlı brüt maaşı ayda 3.776,10 € (2026). İş sözleşmesi geçimini zaten kanıtladığı için bloke hesap gerekmiyor.</li>
          <li><b>Master:</b> ABD'deki gibi ücret muafiyeti ve aylık maaş veren "teaching assistantship" bu üç ülkede yok. Master öğrencisi en fazla saatlik bir yan işte çalışabiliyor: ders asistanlığı (tutor), laboratuvar veya projede yardımcılık, idari destek. Bunlar okula kabul ile birlikte gelmiyor; kabul aldıktan sonra açılan ilanlara ayrıca başvuruyorsun.</li>
          <li><b>Türkiye istisna:</b> vakıf üniversiteleri tezli master öğrencisine de ücret muafiyeti ve aylık burs ya da asistanlık veriyor (<U id="koc" />, <U id="sabanci" />, <U id="ozu" />, <U id="bilkent" />, <U id="tobb" />). Senin "doktoradaki gibi" dediğin düzen master'da en çok Türkiye'de var.</li>
        </ul>

        <h3>"Okul ücretleri çok yüksek" her yerde doğru değil</h3>
        <ul>
          <li><b>Almanya:</b> devlet üniversitelerinin çoğu öğrenim ücreti almıyor; yalnızca dönem katkı payı ödeniyor (çoğunlukla 200–450 €/dönem). İstisnalar: Baden-Württemberg AB dışından 1.500 €/dönem alıyor, TUM de ücretli <Src k="kayit" />. Asıl yük ücret değil, geçim kanıtı.</li>
          <li><b>Avusturya:</b> <P k="tuwien/data-science">TU Wien</P>'de AB dışı öğrenci 726,72 €/dönem ödüyor <Src k="kayit" />.</li>
          <li><b>İtalya:</b> ücret aile gelirine (ISEE parificato) göre değişiyor; <Link to="/burs/dsu-italy">bölgesel DSU bursu</Link> çıkarsa ücretten tamamen muaf oluyorsun.</li>
        </ul>

        <h3>Ülke ülke master öğrencisi işleri</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Ülke</th><th>İş</th><th>Ücret</th><th>Çalışma sınırı</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr>
                <td>Almanya</td>
                <td>HiWi: "wissenschaftliche Hilfskraft mit Bachelor" (lisans mezunu) veya "studentische Hilfskraft"</td>
                <td>Lisans mezunu: en fazla 15,81 €/saat (Yaz 2027'den 16,51 €), üniversite %10'a kadar aşabilir. Taban: 15,20 €/saat (Yaz 2027'den 15,90 €). Sözleşme genelde 1 yıllık.</td>
                <td>Öğrenci izni yılda 140 tam gün çalışmaya izin veriyor; ders döneminde haftada en fazla 20 saatlik iş 2,5 gün sayılıyor. Üniversitedeki öğrenci işleri (studentische Nebentätigkeit) bu sınıra hiç sayılmıyor.</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td>Avusturya</td>
                <td>Studentische Mitarbeiter (C grubu): ders, araştırma veya idari destek</td>
                <td>Haftada 20 saat için ayda 1.379,60 € brüt; 10 saat için 689,80 € (yılda 14 maaş).</td>
                <td>Ders döneminde haftada en fazla 20 saat (Uni-KV § 30). AB dışı öğrenciye işveren AMS'ten çalışma izni alıyor; haftada 20 saate kadar iş piyasası testi yok.</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td>İtalya</td>
                <td>"Collaborazioni studentesche" (PoliMi örneği): idari destek veya ders desteği</td>
                <td>Master öğrencisine 13 €/saat (idari) ya da 16 €/saat (ders desteği). Yılda en fazla 200 saat ve 3.500 €; vergiden muaf, DSU bursuyla birlikte alınabiliyor. Ödeme iş bitince tek seferde.</td>
                <td>Öğrenci izniyle haftada 20 saat, yılda 1.040 saat.</td>
                <td><Src k="resmi" /> ücret · <Src k="ozet" /> sınır</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="small">
          <li>Almanya'daki tutarlar Länder tarifesine bağlı üniversiteler için. Hessen (TV-H) ve Berlin'in (TV Stud III) kendi tarifeleri var.</li>
          <li>PoliMi'de sıralama "not ortalaması × alınan AKTS" ile yapılıyor ve önceki eğitimden gelen krediler sayılmıyor. Yani ilk dönemindeki master öğrencisi listeye sıfır puanla giriyor; bu iş ilk yıl için gerçekçi değil.</li>
          <li>Almanya'da üniversite dışında Werkstudent olarak çalışmak (yazılım işi) genelde HiWi'den daha iyi ödüyor; o iş 140 gün sınırına sayılıyor.</li>
        </ul>

        <h3>Ne kadar çalışırsan bloke hesap tutarına ulaşırsın?</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Durum</th><th>Aylık gelir (brüt)</th><th>Gereken aylık tutar</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Almanya, HiWi, haftada 10 saat, 15,81 €</td><td className="num">≈ 685 €</td><td className="num">992 €</td><td><Src k="hesap" /></td></tr>
              <tr><td>Almanya, HiWi, haftada 20 saat, 15,81 €</td><td className="num">≈ 1.370 €</td><td className="num">992 €</td><td><Src k="hesap" /></td></tr>
              <tr><td>Avusturya, haftada 10 saat (14 maaşın aylık ortalaması)</td><td className="num">≈ 805 €</td><td className="num">722,58 € (24 yaş altı) · 1.308,39 € (24 ve üstü)</td><td><Src k="hesap" /></td></tr>
              <tr><td>İtalya, PoliMi, yıllık tavan</td><td className="num">≤ 3.500 €/yıl</td><td className="num">10.179,85 €/yıl</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li>Almanya'da 992 €'ya ulaşmak için 15,81 €'yla haftada yaklaşık 14,5 saat çalışman gerekiyor (15,20 €'yla 15 saat). Hesap brüt; vergi ve kesintiler düşülmedi. Hesap: saat ücreti × haftalık saat × 52/12.</li>
          <li>Avusturya'da 24 yaşından küçüksen haftada 10 saatlik bir öğrenci işi gereken tutarı karşılıyor; 24 ve üstünde yaklaşık 16,3 saat gerekiyor.</li>
          <li>İtalya'daki öğrenci işi gereken tutarın üçte birini bile karşılamıyor.</li>
        </ul>

        <h3>Almanya: bloke hesaptan kurtulabilir misin?</h3>
        <ul>
          <li><b>Vize başvurusunda: hayır, iş sözleşmesiyle olmaz.</b> Almanya Dışişleri'nin listesi şunlar: ebeveyn gelir ve mal varlığı, Almanya'dan taahhütname, bloke hesap, Alman bankasından yıllık banka teminatı, tanınan bir kurumun bursu. İş sözleşmesi listede yok. Türkiye'deki temsilciliklerin Türkçe sayfası yalnızca bloke hesabı ve Almanya'dan alınan taahhütnameyi sayıyor. Üstelik HiWi ilanları genelde öğrenci kaydından sonra açılıyor; Türkiye'deyken elinde sözleşme olması zor.</li>
          <li><b>Almanya'ya geldikten sonra: kısmen evet.</b> Berlin'in oturum izni sayfası ilk izinde geçim kanıtı olarak bloke hesap, taahhütname, burs ve ebeveyn belgelerinin yanında "Arbeitsvertrag über Nebenjob" (yan iş sözleşmesi) sayıyor. Uzatmada son 6 ayın hesap dökümlerini ve "diğer gelir" belgelerini de kabul ediyor. Münster ve Karlsruhe ise sayfalarında iş sözleşmesini saymıyor ("örneğin" diyerek). Yani ikinci yıl bloke hesabı yenilemek yerine HiWi veya Werkstudent sözleşmesiyle uzatma mümkün olabilir, ama şehrin yabancılar dairesine önceden sor.</li>
          <li><b>Bloke hesap bir ücret değil.</b> Yatırdığın para senin; Almanya'ya gelince her ay 992 € olarak sana geri ödeniyor. Gerçek maliyet sağlayıcının hesap açma ve aylık ücreti. Sorun parayı peşin bulmak; onu da <Link to="/soru-cevap?s=garantor-baba">taahhütname</Link> veya bloke hesabın yerini tutan burslar çözüyor.</li>
          <li><b>Tutar 2027'de artabilir.</b> Hükümet 12 Ağustos 2026'da BAföG reformunu kabul etti: kira payı 1 Nisan 2027'de 380 €'dan 440 €'ya, temel ihtiyaç kış 2027/28'de 475 €'dan 503 €'ya çıkacak. Bloke hesap BAföG azami oranına bağlı olduğu için, sigorta payları değişmezse ayda yaklaşık 1.052 € (Nisan 2027'den) ve 1.080 € (kış 2027/28'den), yani yılda yaklaşık 12.960 € olur <Src k="hesap" />. Yasa henüz Meclis'ten geçmedi; vize başvurundan önce temsilciliğin güncel tutarına bak.</li>
        </ul>

        <h3>Senin için gerçekçi yollar</h3>
        <ul>
          <li><b>Bloke hesabın yerini tutan burs:</b> <Link to="/burs/erasmus-mundus">Erasmus Mundus</Link> ücreti ve geçimi karşılıyor, bloke hesabın yerine geçiyor. TEV-DAAD GNO 3,00 istediği için sana kapalı. <Link to="/burs/deutschlandstipendium">Deutschlandstipendium</Link> (300 €/ay) tek başına yetmez. Ayrıntılar <Link to="/burslar">Burslar</Link> sayfasında.</li>
          <li><b>İtalya + DSU bursu:</b> bloke hesap yok; burs çıkarsa ücret muafiyeti, nakit ve yurt veya kira desteği geliyor. Vizede 10.179,85 €'yu yine de göstermen gerekebilir, çünkü burs sonuçları geç çıkıyor.</li>
          <li><b>Avusturya:</b> bloke hesap şart değil, iş geliri resmen geçim kanıtı sayılıyor (iş sözleşmesi + son 6 maaş bordrosu) ve farklı kaynaklar birleştirilebiliyor. İlk başvuruda 12 aylık tutarı yine önceden göstermen gerekiyor.</li>
          <li><b>Almanya'da ilk yıl bloke hesap veya taahhütname, sonra iş:</b> ilk yılı bloke hesapla ya da babanın taahhütnamesiyle geç; Almanya'da HiWi veya Werkstudent işi bulunca uzatmada iş gelirini göster.</li>
          <li><b>Türkiye'de vakıf okulunda tezli master:</b> ücret muafiyeti ve aylık burs veya asistanlık burada var. GNO şartları okul sayfalarında.</li>
        </ul>
      </>
    ),
    unverified: [
      "İtalya'da öğrenci izniyle haftada 20 saat ve yılda 1.040 saat sınırı: INPS ve Çalışma Müfettişliği (INL) belgeleri indirilemedi; arama özetinden ve ikincil sitelerden.",
      "İtalya'da PoliMi dışındaki okulların öğrenci işi ücretleri (UniBo, PoliTo, Padova, Sapienza, Pisa, Trento) okunmadı.",
      "Avusturya'da üniversitenin öğrenci işi için de AMS çalışma izninin gerekip gerekmediği (AuslBG'deki bilim istisnası) incelenmedi; OeAD genel olarak 20 saate kadar izin gerektiğini yazıyor.",
      "Avusturya'da oturum izni uzatılırken geçim kanıtının yeniden istenip istenmediği: OeAD sayfası uzatma bölümünde bunu yazmıyor.",
      "Almanya'da Berlin dışındaki yabancılar dairelerinin (ör. Münih, Karlsruhe, Dresden) uzatmada iş sözleşmesini kabul edip etmediği: yalnızca Berlin açıkça yazıyor.",
      "2027 bloke hesap tutarı (≈ 1.052 € ve ≈ 1.080 €/ay) benim hesabım: BAföG reformu kabine aşamasında, yasa henüz çıkmadı; sağlık ve bakım sigortası payları da değişebilir.",
      "Almanya'daki Werkstudent ücretlerinin HiWi'den yüksek olduğu genel gözlem; kaynakla teyit edilmedi.",
      "HiWi ilanlarının çoğunun kayıttan sonra açıldığı ve kabul ile birlikte gelmediği genel gözlem; resmi bir kural değil.",
    ],
    sources: [
      { label: "§ 16b AufenthG (öğrenci izni ve çalışma)", url: "https://www.gesetze-im-internet.de/aufenthg_2004/__16b.html" },
      { label: "Almanya Dışişleri SSS: öğrenci vizesinde finansman", url: "https://www.auswaertiges-amt.de/de/service/fragenkatalog-node/08-finanzierung-606220" },
      { label: "Almanya Dışişleri: Sperrkonto", url: "https://www.auswaertiges-amt.de/de/sperrkonto-375488" },
      { label: "Almanya'nın Türkiye temsilcilikleri: eğitim amaçlı ikametler", url: "https://tuerkei.diplo.de/tr-tr/service/05-visaeinreise/2728636-2728636" },
      { label: "Berlin: Aufenthaltserlaubnis zum Studium (305244)", url: "https://service.berlin.de/dienstleistung/305244/" },
      { label: "Münster yabancılar dairesi: Während des Studiums", url: "https://www.stadt-muenster.de/auslaenderamt/waehrend-des-studiums" },
      { label: "Karlsruhe: öğrenci oturum izninin uzatılması", url: "https://web1.karlsruhe.de/service/Buergerdienste/leistung.php?id=1846" },
      { label: "TdL: Hilfskräftelerin çalışma koşulları yönergesi, 30 Mart 2026 (Siegen Üniversitesi kopyası, PDF)", url: "https://www.uni-siegen.de/files/default/media/documents/2026-04/2026-04-01__rl__tdl_arbeitsbedingungen_whk_shk_april_2026.pdf" },
      { label: "BMFTR: BAföG kabine kararı (12 Ağustos 2026)", url: "https://www.bmftr.bund.de/SharedDocs/Kurzmeldungen/DE/2026/08/120826-bafoeg-kabinettsbeschluss.html" },
      { label: "PoliMi: öğrenci işbirlikleri ilanı, 2026/27 I. dönem (PDF)", url: "https://www.polimi.it/fileadmin/user_upload/campus-e-servizi/lavoro-e-collaborazioni/bando_collaborazioni_studentesche_I_sem_26_27_eng.pdf" },
      { label: "Avusturya üniversiteler toplu sözleşmesi 2026 (§§ 30, 49; Vetmeduni kopyası, PDF)", url: "https://www.vetmeduni.ac.at/fileadmin/v/betriebsrat/Dokumente/KVUni_2026.pdf" },
      { label: "Uni-KV maaş tabloları, 1 Ocak 2026 (Innsbruck Tıp Üniv. personel temsilciliği, PDF)", url: "https://www.i-med.ac.at/betriebsrat1/info/2026-Uni-KV-Gehaltstabelle-ab-1.1.2026.pdf" },
      { label: "OeAD: oturum izni (öğrenci)", url: "https://oead.at/en/to-austria/entry-and-residence/residence-permit-student-no-mobility-programme" },
    ],
  },
];
