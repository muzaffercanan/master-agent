// Questions asked on 11 Nov 2026. Read on 11 Nov: ODTÜ Informatics application requirements, İTÜ
// graduate application notice (2026-27 fall, "tc-vatandasi"), TOBB ETÜ FBE application page, Bilkent
// MFBE requirements, Koç GSSE requirements, EDISS FAQ, IMLEX how-to-apply, MIR application procedure,
// EMECS admission. Sabancı is from the 10 Nov reading. Other Erasmus Mundus rows are from the records.
// For the assistantship answer: § 16b AufenthG, Auswärtiges Amt FAQ and Sperrkonto page, the German
// missions in Turkey, Berlin service page 305244, Münster and Karlsruhe foreigners' offices, the TdL
// guideline on Hilfskräfte (30 Mar 2026), the BMFTR release on the BAföG cabinet decision (12 Aug 2026),
// PoliMi's 2026/27 student collaboration call, the Austrian Universities collective agreement (§§ 30, 49)
// with the 2026 pay table, and the OeAD page on the student residence permit.
// For the US PhD and no-blocked-account answers: CMU SCS admissions, UIUC Graduate College and Siebel
// School requirements, TCU CS PhD funding, the TÜBİTAK 2213-A 2026 call (PDF), ISTA PhD admission,
// Saarbrücken Graduate School of CS pages, oesterreich.gv.at on Haftungserklärung; the GPA rows are
// computed from profil/transkript.json.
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
    checked: "2026-11-13",
    short:
      "Çoğu okulda evet: hocaya her başvuru için ayrı bir bağlantı gelir ve mektubu her seferinde kendisi yükler. Ama hoca tek bir genel mektup yazar, her bağlantıya aynı dosyayı koyar; bir yükleme birkaç dakika sürer. Erasmus Mundus programları bahar değil, Eylül 2027 (güz) için öğrenci alıyor. Mektubun metni güzde yeniden kullanılır, ama yeni başvuruda hoca yeni bağlantıdan yeniden yükler.",
    body: () => (
      <>
        <h3>Önce bir düzeltme: Erasmus Mundus'ta bahar yok</h3>
        <p>
          Atlastaki Erasmus Mundus programlarının hepsi Eylül 2027'de başlıyor. Ocak–Şubat 2027'deki son günler <b>güz 2027-28</b> içindir. Bu yüzden bahar 2027'de başvurabileceğin yerler şunlar:
        </p>
        <ul>
          <li><b>Türkiye:</b> <U id="ozu" /> 22 Kasım (ilanda referans yok), <U id="sabanci" /> 27 Kasım, <U id="koc" /> 5 Aralık, <U id="odtu" /> 23 Kasım – 18 Aralık (kesin), <U id="boun" /> 14–21 Aralık (kesin), <U id="itu" /> 30 Kasım – 21 Ocak (kesin), <U id="hacettepe" /> Ocak (tahmin). <U id="bilkent" /> 9 Kasım'da, <U id="tobb" /> 13 Kasım (16.00) itibarıyla kapandı/son gününe ulaştı.</li>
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
            <tr><td><U id="itu" /></td><td>Hoca, bağlantıyla. Form doldurabilir ya da hazır mektubunu yükleyebilir. <b>Her tercih (program) için en az 2 referans</b> isteniyor ve referansı tercih seçerek giriyorsun. Senin yüklemen mümkün değil. Mülakattan önce mektubun yüklendiğini kontrol et; yüklenmemişse mektubu mülakat komisyonuna elden vermen gerekiyor. (Bahar 2026-27 başvurusu LEE duyurusuyla 30 Kasım 2026 – 21 Ocak 2027 kesin; belge akışı güz 2026-27 kılavuzundan.)</td><td><Src k="resmi" /></td></tr>
            <tr><td><U id="sabanci" /></td><td>Hoca, başvurunu tamamlayınca gelen bağlantıyla. Mektup son günden sonraki 3 gün içinde yüklenebiliyor. Senin yüklediğin mektup geçersiz.</td><td><Src k="resmi" /></td></tr>
            <tr><td><U id="tobb" /></td><td>Hoca, mektubu doğrudan basvuru@etu.edu.tr adresine e-postayla gönderiyor. Bağlantı yok.</td><td><Src k="resmi" /></td></tr>
            <tr><td><U id="koc" /></td><td>MS'te 2, doktorada 3 mektup. Koç uluslararası başvuru SSS'sine göre aday başvuruda hakem adı ve e-postasını girer girmez sistemden hakeme yükleme bağlantısı gider; adayın yüklemesi veya e-postayla göndermesi geçersiz.</td><td><Src k="resmi" /></td></tr>
            <tr><td><U id="bilkent" /></td><td>İki mektup isteniyor; nasıl gönderildiği sayfada yok.</td><td><Src k="yok" /></td></tr>
            <tr><td><U id="boun" /></td><td>En az 2 referans hakem bağlantısıyla alınır; gönderildikten sonra hakem e-postası değiştirilemez. Bilgisayar Müh. Boğaziçi BM öğrenci ve mezunlarından referans istemez.</td><td><Src k="resmi" /></td></tr>
            <tr><td><U id="hacettepe" /></td><td>Online ön kayıt belgelerinden ayrı olarak 2 akademik referans mektubu kapalı zarf içinde mülakata giderken elden teslim edilir (2026-27 Güz Başvuru Koşulları PDF'i).</td><td><Src k="resmi" /></td></tr>
            <tr><td><Em id="emai">EMAI</Em>, <Em id="smaccs">SMACCS</Em>, <Em id="ifros">IFROS</Em>, <Em id="ipcv-ai">IPCV ai</Em></td><td>Hoca portala kendisi yüklüyor. IFROS'ta kişisel e-postadan gelen mektup geçersiz. IPCV ai'da mektup yalnız 2. aşamaya geçilirse istenir; eMundus hakeme tek seferlik kilitli link yollar.</td><td><Src k="resmi" /></td></tr>
            <tr><td><Em id="ediss">EDISS</Em></td><td><b>Mektubu sen yüklüyorsun</b>, hocanın iletişim bilgisini de veriyorsun. Yalnızca akademik mektup, imzalı olmalı.</td><td><Src k="resmi" /></td></tr>
            <tr><td><Em id="mir">MIR</Em></td><td>Profesörlerden antetli ve mavi mürekkepli imzalı 2 mektup: adayın kendisi eCandidat'a PDF olarak yükler YA DA hakem başvuru numarasını yazarak doğrudan mir-candidate@univ-tln.fr'ye gönderir (aday not ekler).</td><td><Src k="resmi" /></td></tr>
            <tr><td><Em id="imlex">IMLEX</Em></td><td>Şablon yok. İki referans mektubu Studyinfo.fi başvurusuna PDF ek olarak yüklenir veya üçüncü kişi doğrudan Doğu Finlandiya Üniversitesi'ne (UEF Joensuu) posta ile gönderebilir.</td><td><Src k="resmi" /></td></tr>
            <tr><td><Em id="emecs">EMECS</Em></td><td>Hoca veya işverenden elektronik gönderilen 2 mektup (en az biri akademik); adayın mı hakemin mi yüklediği sitede açık yazmıyor.</td><td><Src k="resmi" /></td></tr>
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
      "Bilkent'in referans mektubunun hakeme nasıl gönderildiğine dair adımı MFBE sayfasında yer almıyor (yalnızca 2 referans yazıyor).",
      "İTÜ'nün bahar 2026-27 penceresi LEE duyurusuyla 30 Kasım 2026 – 21 Ocak 2027 olarak kesinleşti; belge akışı güz 2026-27 kılavuzundan alındı ve 'her tercih için' kuralının hakeme tercih başına ayrı link gönderip göndermediği SİS bahar kılavuzu açılınca teyit edilecek.",
      "Hacettepe'nin kapalı zarfla 2 referans kuralı güz 2026-27 başvuru koşulları PDF'inden; bahar 2026-27 ilanı henüz yayımlanmadı.",
      "EMECS'te iki elektronik referans mektubunu adayın mı hakemin mi yüklediği program sayfasında belirtilmiyor (MIR, IMLEX, IPCV ai, Koç ve Boğaziçi resmi sayfalardan netleşti).",
      "Hiçbir sayfada mektubun geçerlilik süresi veya önceki başvurudan aktarılması hakkında kural bulunamadı. 'Güzde aynı metin kullanılabilir' ifadesi genel pratiktir.",
      "Almanya'da isteğe bağlı mektubun 'diğer belgeler' alanında puanlanıp puanlanmadığı programdan programa değişir; tek tek bakılmadı.",
    ],
    sources: [
      { label: "ODTÜ Enformatik – Application Requirements", url: "https://ii.metu.edu.tr/application-requirements" },
      { label: "İTÜ – T.C. vatandaşı lisansüstü başvurusu", url: "https://www.sis.itu.edu.tr/onkayitlar/lisansustu/basvuru/tc-vatandasi.php" },
      { label: "İTÜ LEE – Bahar 2026-27 Başvuru Tarihleri Duyurusu", url: "https://lee.itu.edu.tr/haber-detay/2026/11/04/y%C3%BCksek-lisans-ve-doktora-ba%C5%9Fvuru-tarihleri" },
      { label: "Boğaziçi – Lisansüstü Başvuru Belgeleri", url: "https://adaylar.bogazici.edu.tr/tr-TR/Sayfa/Basvuru/Lisansustu/BasvuruBelgeleri" },
      { label: "Boğaziçi – Bilgisayar Mühendisliği Lisansüstü Başvurusu", url: "https://adaylar.bogazici.edu.tr/tr-TR/Sayfa/Basvuru/Lisansustu/Bilgisayar_Muhendisligi" },
      { label: "Hacettepe FBE – 2026-27 Güz Başvuru Koşulları (PDF)", url: "https://fs.hacettepe.edu.tr/fenbilimleri/dosyalar/basvuru_kontenjan_kesinkayit/26-27guzbasvurukosullari25.pdf" },
      { label: "TOBB ETÜ FBE – Başvuru Bilgileri", url: "https://www.etu.edu.tr/tr/enstitu/fen-bilimleri-enstitusu/basvuru-bilgileri" },
      { label: "Bilkent MFBE – Application Requirements", url: "https://mfbe.bilkent.edu.tr/?page_id=17" },
      { label: "Koç GSSE – Application Requirements", url: "https://gsse.ku.edu.tr/en/application/application-requirements/" },
      { label: "Koç International – Graduate Application FAQs", url: "https://international.ku.edu.tr/graduate-programs/application-faqs/" },
      { label: "Sabancı – Graduate Applications Requirements 2026-27", url: "https://www.sabanciuniv.edu/en/academic/university-registration-scholarships-and-fees/graduate-applications-requirements-2026-2027" },
      { label: "EDISS – FAQ", url: "https://www.master-ediss.eu/faq/" },
      { label: "IMLEX – How to apply", url: "https://www.imlex.org/how-to-apply/" },
      { label: "IMLEX – FAQ", url: "https://www.imlex.org/faq/" },
      { label: "MIR – Application procedure", url: "https://www.master-mir.eu/application-procedure/" },
      { label: "MIR – FAQ", url: "https://www.master-mir.eu/faq/" },
      { label: "IPCV ai – FAQ", url: "https://ipcv.eu/how-to-apply/faq/" },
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
      "Çalışabilirsin ama doktoradaki gibi değil. Almanya, İtalya ve Avusturya'da master öğrencisine ücret muafiyeti ve maaş veren bir asistanlık yok. Var olan şey saatlik öğrenci işi: Almanya'da HiWi (lisans mezununa en fazla 15,81 €/saat), Avusturya'da studentische Mitarbeiter (2026'da haftada 10 saat için ayda 689,80 € brüt, 1 Ocak 2027'den 704,80 €, yılda 14 kez), İtalya'da saatlik 'collaborazioni studentesche' (yılda 150–200 saat, PoliMi'de 13–16 €/saat ve ≤ 3.500 €/yıl; PoliTo'da 9,50–12,50 €/saat; UniBo, Sapienza, Padova, Pisa ve Trento/OperaUni'de 6,00–9,00 €/saat; öğrenci vizesiyle haftada 20 saat, yılda 1.040 saat). Almanya'da vize için bloke hesabın yerini tutmaz: Türkiye'deki temsilcilik yalnızca bloke hesabı ve taahhütnameyi sayıyor, iş de genelde ancak geldikten sonra bulunuyor. Almanya'ya gidince, örneğin Berlin'de, iş sözleşmesi oturum izninde geçim kanıtına sayılabiliyor. Avusturya'da iş geliri hem ilk başvuruda hem oturum uzatmada (≥16 ECTS akademik başarıyla birlikte) resmen geçim kanıtı sayılıyor. Ayrıca bloke hesap bir ücret değil: para senin, her ay 992 €'su sana geri ödeniyor.",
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
                <td>Studentische Mitarbeiter (C grubu): araştırma/öğretim veya idari destek</td>
                <td>2026'da haftada 20 saat için ayda 1.379,60 € brüt, 10 saat için 689,80 €; 1 Ocak 2027'den itibaren 20 saatte 1.409,60 €, 10 saatte 704,80 € (yılda 14 maaş: 4 çeyrekte yarım aylık ikramiye; TU Graz 2026 ilanı ve Uni Wien canlı doğrulandı).</td>
                <td>Ders döneminde haftada en fazla 20 saat (Uni-KV § 30 Abs. 2). Araştırma ve öğretimdeki bilimsel öğrenci işleri (§ 1 Abs. 2 lit. i AuslBG, ör. <i>Studienassistent/in</i>) AMS çalışma izninden muaftır; idari/bilimsel olmayan üniversite görevleri ile dış işlerde işveren AMS'ten Beschäftigungsbewilligung alır (20 saate dek iş piyasası testi aranmaz).</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td>İtalya</td>
                <td>"Collaborazioni studentesche" (150/200 saat): idari, kütüphane veya ders desteği</td>
                <td>PoliMi'de 13 €/saat (idari) veya 16 €/saat (ders desteği), ≤ 200 saat ve ≤ 3.500 €/yıl. Diğer devlet okullarında: PoliTo 9,50 €/saat (hizmet) veya 12,50 €/saat (ders desteği, ≤ 200 saat); UniBo 8,50 €/saat (≤ 150 saat, en fazla 1.275 €, ER.GO DSU ile uyumlu); Sapienza 150 saat toplam 1.295 € (engelli/DSA desteği 1.500 €); Padova 7,02 € (çalışma salonu) veya 8,26 € net/saat (diğer işler, ≤ 200 saat); Pisa 7,75 €/saat (150 saat = 1.162,50 €); Trento All. 5 uzmanlık 9,00 €/saat (150 saat) ve OperaUni 6,00–9,00 €/saat. D.Lgs. 68/2012 uyarınca ≤ 3.500 €/yıl tutarlar IRPEF gelir vergisinden muaftır.</td>
                <td>D.P.R. 394/1999 md. 14/4 (Normattiva) ve Çalışma Müfettişliği INL 24.05.2022 tarihli 1074 sayılı Notası: öğrenci izniyle haftada en fazla 20 saat, yılda en fazla 1.040 saat (52 haftada toplanabilir olsa da haftalık 20 saat sınırı yaz aylarında dahi aşılamaz).</td>
                <td><Src k="resmi" /></td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="small">
          <li>Almanya'daki üst tablo tutarları Länder tarifesine bağlı eyaletler (TdL) için. Eyalete göre tarife değişiyor: Berlin (TV Stud III) 1 Ocak 2026'dan beri 15,08 €/saat (2027'de 15,90 €, 2028'de 16,06 €); Bavyera / TUM lisans mezununa Kış 2026/27 itibarıyla 16,70 €/saat (Yaz 2027'den 17,44 €), lisanssız 15,20 € (Yaz 2027'den 15,90 €) ödüyor. Hessen'in (TV-H) de ayrı tarifesi var.</li>
          <li>PoliMi'de sıralama "not ortalaması × alınan AKTS" ile yapılıyor ve önceki eğitimden gelen krediler sayılmıyor; bu yüzden ilk dönem master öğrencisi sıfır puanla giriyor. PoliTo, UniBo, Sapienza, Padova, Pisa ve Trento ilk yıl master öğrencilerine de açık (UniBo'da ISEE ≤ 35.000 €, ISPE ≤ 77.500 € ile 60 CFU sayılıyor), ancak pratik kısıtlar var: PoliTo ilanı akıcı İtalyanca şartı arıyor; Sapienza DIAG ilk yıl yabancı diplomalılar için SAT şartı koyabiliyor; Pisa ise DSU bursu veya &gt; 516,46 € ihtiyaç bursu alanları 150 ore hakkından açıkça hariç tutuyor.</li>
          <li>Almanya'da üniversite dışında Werkstudent olarak çalışanlar yasal asgari ücret tabanına tabi (2026'da 13,90 €/saat, 2027'de 14,60 €/saat); o iş 140 gün sınırına sayılıyor. Federal Çalışma Ajansı'nın Entgeltatlas'ı yalnız tam zamanlı çalışanları izlediği için Werkstudent saat ücretini HiWi tarifeleriyle kıyaslayan resmi bir federal veri seti yok.</li>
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
          <li><b>Vize başvurusunda: hayır, iş sözleşmesiyle olmaz.</b> Almanya Dışişleri'nin listesi şunlar: ebeveyn gelir ve mal varlığı, Almanya'dan taahhütname, bloke hesap, Alman bankasından yıllık banka teminatı, tanınan bir kurumun bursu. İş sözleşmesi listede yok. Türkiye'deki temsilciliklerin Türkçe sayfası yalnızca bloke hesabı ve Almanya'dan alınan taahhütnameyi sayıyor. Üstelik HiWi çalıştırma esasları (ör. RWTH SHK/WHK rehberi) yükseköğretim kurumunda aktif öğrenci kaydını (Immatrikulation) ve işe başlamadan önce yazılı sözleşme imzalanmasını zorunlu kılıyor; Türkiye'deyken kayıt öncesi elinde sözleşme bulunması bu yüzden fiilen işlemiyor.</li>
          <li><b>Almanya'ya geldikten sonra: şehre göre değişiyor.</b> Berlin (Service 305244 ve VAB 2.3.5) yan iş/staj/tütör sözleşmesini kabul ediyor, uzatmada son 6 ayın hesap dökümlerini de sayıyor. Dresden açıkça <b>aylık en az 1.075 € brüt iş sözleşmesini</b> (veya iş sözleşmesi + 3 maaş bordrosunu) geçim kanıtı sayıyor. Darmstadt durumun yerel yabancılar dairesine bağlı olduğunu yazıyor. Buna karşılık <b>Münih</b> listesinde iş sözleşmesini saymıyor (yalnız bloke hesap, taahhütname, burs veya noter onaylı ebeveyn desteği); <b>StädteRegion Aachen</b> ise yalnız yan işlerden gelen gelirleri (<i>alleinige Einkünfte aus Nebentätigkeiten</i>) açıkça reddediyor. Münster ve Karlsruhe de listelerinde iş sözleşmesini ("örneğin" diyerek) saymıyor. Bu yüzden ikinci yıl bloke hesabı yenilemeden iş sözleşmesiyle uzatma için okul şehrinin yabancılar dairesine önceden sor.</li>
          <li><b>Bloke hesap bir ücret değil.</b> Yatırdığın para senin; Almanya'ya gelince her ay 992 € olarak sana geri ödeniyor. Gerçek maliyet sağlayıcının hesap açma ve aylık ücreti. Sorun parayı peşin bulmak; onu da <Link to="/soru-cevap?s=garantor-baba">taahhütname</Link> veya bloke hesabın yerini tutan burslar çözüyor.</li>
          <li><b>Tutar 2027'de artabilir.</b> Hükümet 12 Ağustos 2026'da BAföG reformunu kabul etti: kira payı 1 Nisan 2027'de 380 €'dan 440 €'ya, temel ihtiyaç kış 2027/28'de 475 €'dan 503 €'ya çıkacak. Bloke hesap BAföG azami oranına bağlı olduğu için, sigorta payları değişmezse ayda yaklaşık 1.052 € (Nisan 2027'den) ve 1.080 € (kış 2027/28'den), yani yılda yaklaşık 12.960 € olur <Src k="hesap" />. Yasa henüz Meclis'ten geçmedi; vize başvurundan önce temsilciliğin güncel tutarına bak.</li>
        </ul>

        <h3>Senin için gerçekçi yollar</h3>
        <ul>
          <li><b>Bloke hesabın yerini tutan burs:</b> <Link to="/burs/erasmus-mundus">Erasmus Mundus</Link> ücreti ve geçimi karşılıyor, bloke hesabın yerine geçiyor. TEV-DAAD GNO 3,00 istediği için sana kapalı. <Link to="/burs/deutschlandstipendium">Deutschlandstipendium</Link> (300 €/ay) tek başına yetmez. Ayrıntılar <Link to="/burslar">Burslar</Link> sayfasında.</li>
          <li><b>İtalya + DSU bursu:</b> bloke hesap yok; burs çıkarsa ücret muafiyeti, nakit ve yurt veya kira desteği geliyor. Vizede 10.179,85 €'yu yine de göstermen gerekebilir, çünkü burs sonuçları geç çıkıyor.</li>
          <li><b>Avusturya:</b> bloke hesap şart değil, iş geliri resmen geçim kanıtı sayılıyor (iş sözleşmesi + son 6 maaş bordrosu + ödeme dekontu) ve farklı kaynaklar birleştirilebiliyor. İlk başvuruda 12 aylık tutar önceden gösterilir. <b>Oturum izni uzatılırken (Verlängerung):</b> OeAD, <i>oesterreich.gv.at</i>, Stadt Wien (MA 35) ve BMI belgelerine göre geçim kanıtı (2026'da 24 yaş altı 722,58 €, 24+ 1.308,39 € + 386,43 € üzeri kira farkı) her uzatmada yeniden istenir; buna ek olarak önceki öğrenim yılında en az 16 ECTS / 8 SSt akademik başarı (<i>Studienerfolgsnachweis</i>), devam eden kayıt belgesi, güncel KSV 1870 kredi raporu ve 218 € harç (2026) gerekir — üniversite/yan iş geliri uzatmada doğrudan geçim kanıtı olarak sunulabilir.</li>
          <li><b>Almanya'da ilk yıl bloke hesap veya taahhütname, sonra iş:</b> ilk yılı bloke hesapla ya da babanın taahhütnamesiyle geç; Almanya'da HiWi veya Werkstudent işi bulunca uzatmada iş gelirini göster.</li>
          <li><b>Türkiye'de vakıf okulunda tezli master:</b> ücret muafiyeti ve aylık burs veya asistanlık burada var. GNO şartları okul sayfalarında.</li>
        </ul>
      </>
    ),
    unverified: [
      "Trento Üniversitesi 150 ore ana sayfası (unitn.it) Cloudflare Turnstile korumalı olduğu için idari/BT/rehberlik alt ekleri (Allegati 1–4) açılamadı; genel UniTn 2026/27 çağrısı (150 saat), All. 5 uzmanlık ücreti (9,00 €/saat) ve Opera Universitaria ücretleri (6,00–9,00 €/saat) OperaUni üzerinden resmen doğrulandı.",
      "Almanya'da Berlin, Dresden, Darmstadt, Münih, Aachen, Münster ve Karlsruhe dışındaki belediyelerde uzatmada yan iş sözleşmesinin kabul edilip edilmeyeceği o şehrin yabancılar dairesine bağlı.",
      "2027 bloke hesap tutarı (≈ 1.052 € ve ≈ 1.080 €/ay) benim hesabım: BAföG reformu kabine aşamasında, yasa henüz çıkmadı; sağlık ve bakım sigortası payları da değişebilir.",
      "Almanya'daki özel sektör Werkstudent saat ücretlerini HiWi tarifeleriyle karşılaştıran resmi bir federal istatistik yok (BA Entgeltatlas yalnızca tam zamanlı çalışanları kapsıyor; bilinen yasal alt sınır 2026'da 13,90 €/saat).",
    ],
    sources: [
      { label: "§ 16b AufenthG (öğrenci izni ve çalışma)", url: "https://www.gesetze-im-internet.de/aufenthg_2004/__16b.html" },
      { label: "Almanya Dışişleri SSS: öğrenci vizesinde finansman", url: "https://www.auswaertiges-amt.de/de/service/fragenkatalog-node/08-finanzierung-606220" },
      { label: "Almanya Dışişleri: Sperrkonto", url: "https://www.auswaertiges-amt.de/de/sperrkonto-375488" },
      { label: "Almanya'nın Türkiye temsilcilikleri: eğitim amaçlı ikametler", url: "https://tuerkei.diplo.de/tr-tr/service/05-visaeinreise/2728636-2728636" },
      { label: "Berlin: Aufenthaltserlaubnis zum Studium (305244)", url: "https://service.berlin.de/dienstleistung/305244/" },
      { label: "Berlin: Verfahrenshinweise VAB 2.3.5 (31.08.2026, PDF)", url: "https://www.berlin.de/einwanderung/_assets/20191129.pdf" },
      { label: "Dresden ABH: Studium (1.075 € brüt iş sözleşmesi)", url: "https://www.dresden.de/de/rathaus/dienstleistungen/abh/ba/studium.php" },
      { label: "Münih ABH: Aufenthaltserlaubnis für Studenten", url: "https://stadt.muenchen.de/service/info/studenten/1089339/" },
      { label: "StädteRegion Aachen: Studenten Merkblatt (PDF)", url: "https://www.staedteregion-aachen.de/fileadmin/user_upload/A_33/Dateien/333_Studenten_Neueinreise_Merkblatt_012021.pdf" },
      { label: "Darmstadt ABH: Merkblatt Studium (PDF)", url: "https://rathaus.darmstadt.de/public/getfile.php?iID=5979&cHash=ae909d0d37fa47fe361f98ba9fe07b04" },
      { label: "Münster yabancılar dairesi: Während des Studiums", url: "https://www.stadt-muenster.de/auslaenderamt/waehrend-des-studiums" },
      { label: "Karlsruhe: öğrenci oturum izninin uzatılması", url: "https://web1.karlsruhe.de/service/Buergerdienste/leistung.php?id=1846" },
      { label: "TdL: Hilfskräftelerin çalışma koşulları yönergesi, 30 Mart 2026 (Siegen Üniversitesi kopyası, PDF)", url: "https://www.uni-siegen.de/files/default/media/documents/2026-04/2026-04-01__rl__tdl_arbeitsbedingungen_whk_shk_april_2026.pdf" },
      { label: "FU Berlin: TV Stud III saat ücretleri (15,08 €/saat, 2026)", url: "https://www.fu-berlin.de/informationen-fuer/beschaeftigte/aktuelles/news/260805-tvlstud/index.html" },
      { label: "TUM: SHK/WHK saat ücretleri (16,70 €/saat lisanslı, WiSe 2026/27)", url: "https://www.zv.tum.de/personal/aktuelles/article/anpassung-der-verguetungssaetze-fuer-studentische-hilfskraefte/" },
      { label: "TUM: Yasal asgari ücret (13,90 €/saat, 2026)", url: "https://www.zv.tum.de/personal/aktuelles/article/erhoehung-des-mindestlohns-und-anpassung-der-geringfuegigkeitsgrenze/" },
      { label: "RWTH Aachen: Info-Reader für SHK/WHK (aktif kayıt şartı, PDF)", url: "https://www.rwth-aachen.de/global/show_document.asp?id=aaaaaaaaabczqdw&download=1" },
      { label: "BA Entgeltatlas Yardım (Werkstudent kapsam dışı)", url: "https://www.arbeitsagentur.de/hilfe-entgeltatlas" },
      { label: "BMFTR: BAföG kabine kararı (12 Ağustos 2026)", url: "https://www.bmftr.bund.de/SharedDocs/Kurzmeldungen/DE/2026/08/120826-bafoeg-kabinettsbeschluss.html" },
      { label: "PoliMi: öğrenci işbirlikleri ilanı, 2026/27 I. dönem (PDF)", url: "https://www.polimi.it/fileadmin/user_upload/campus-e-servizi/lavoro-e-collaborazioni/bando_collaborazioni_studentesche_I_sem_26_27_eng.pdf" },
      { label: "İtalya D.P.R. 394/1999 md. 14/4 (Normattiva)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:presidente.repubblica:decreto:1999-08-31;394~art14" },
      { label: "İtalya INL Nota prot. n. 1074 (24.05.2022, haftada 20 / yılda 1.040 saat sınırı, PDF)", url: "https://www.ispettorato.gov.it/files/2023/01/INL-DCGiuridica-nota-24052022-permesso-soggiorno-per-studio-e-attivita-lavorativa.pdf" },
      { label: "PoliTo: 2026/27 part-time öğrenci işleri ilanı (PDF)", url: "https://www.polito.it/sites/default/files/2026-06/Traduzione%20cortesia%20Bando%20collaborazioni%20%20part-time%20I%20pd%2026_27_AGGIORNATO.pdf" },
      { label: "UniBo Bologna: 2026/27 150 ore ilanı (PDF)", url: "https://bandi.unibo.it/s/abis1/bando-collaborazione-biblioteche-strutture-campus-bologna-2026-2027/bando/bando-150-ore-bib_servizi-26_27.pdf/@@download/file/Bando%20150%20ore%20bib_servizi%2026_27.pdf" },
      { label: "Sapienza: Borse di collaborazione (1.295 € / 1.500 €)", url: "https://www.uniroma1.it/it/pagina/borse-di-collaborazione" },
      { label: "Sapienza DIAG: 2026/27 borsa di collaborazione ilanı (PDF)", url: "https://web.uniroma1.it/trasparenza/sites/default/files/DIAG_bando-35borse_collaborazione_2026_2027_Via-Ariosto-signed.pdf" },
      { label: "Padova: 2026/27 200 ore ilanı (PDF)", url: "https://wwwassets.unipd.it/sites/default/files/2026-07/1.Bando%20Collaborazioni%20Studenti_ok%202026-27.pdf" },
      { label: "Pisa: 2025/26 150 ore ilanı (PDF)", url: "https://alboufficiale.unipi.it/wp-content/uploads/2026/01/Bando-ordinario-2025_26-2-1.pdf" },
      { label: "Trento OperaUni: 2026/27 150 ore ilanı (PDF)", url: "https://www.operauni.tn.it/wp-content/uploads/Opera-Universitaria_Bando-per-attivita-di-collaborazione-a-tempo-parziale-a.a.-26_27.pdf" },
      { label: "UniTrento 2026/27 150 ore & All. 5 specialistico (OperaUni kopyaları, PDF)", url: "https://www.operauni.tn.it/wp-content/uploads/All.-5-Attivita-di-tipo-specialistico.pdf" },
      { label: "Avusturya üniversiteler toplu sözleşmesi 2026–2027 (§§ 30, 49 Abs. 5, 54; Uni Wien PDF)", url: "https://www.univie.ac.at/fileadmin/user_upload/univie/dokumente/Kollektivvertrag/2026_2027_Uni-Kollektivvertrag.pdf" },
      { label: "TU Graz – Studentische Mitarbeiter:innen ilanı (10 saat = 689,80 € brüt, PDF)", url: "https://www.tugraz.at/fileadmin/user_upload/Institute/BWL/Home/Startseite_Topics/Stellenausschreibung_Studasss2026.pdf" },
      { label: "Uni Wien – Studienassistent*in ilanı (20 saat = 1.379,60 €)", url: "https://blog.univie.ac.at/people/studienassistentinnen-gesucht/" },
      { label: "OeAD – Çalışma kuralları bilgi notu (AuslBG bilimsel faaliyet muafiyeti, 04/2025 PDF)", url: "https://oead.at/fileadmin/Dokumente/oead.at/OeAD_Stamm/Nach_Oesterreich/Einreise_und_Aufenthalt/Datenbank_Einreise_Aufenthalt/Infoblaetter/Englisch/Allgemeine_Info_-_Arbeiten_en.pdf" },
      { label: "TU Wien – Leitfaden Fremdenrecht (Studienassistent AMS muafiyeti & idari işler)", url: "https://tiss.tuwien.ac.at/mbl/main/mbl_anhang?a=29&n=714" },
      { label: "OeAD – Oturum izni (öğrenci) ve geçim/uzatma belgeleri", url: "https://oead.at/en/to-austria/entry-and-residence/residence-permit-student-no-mobility-programme" },
      { label: "oesterreich.gv.at – Aufenthaltsbewilligung Student uzatma (Verlängerungsantrag)", url: "https://www.oesterreich.gv.at/de/themen/menschen_aus_anderen_staaten/aufenthalt/3/2/1/1/Seite.120121" },
      { label: "Stadt Wien (MA 35) – Aufenthaltsbewilligung Student & uzatma (218 € / 16 ECTS)", url: "https://www.wien.gv.at/amtswege/aufenthaltsbewilligung-student" },
    ],
  },
  {
    id: "abd-dogrudan-doktora",
    title: "ABD'de lisanstan doğrudan doktora",
    q: "Bir yakınım bana Amerika'daki hocalara mail atmamı söyledi: mezun olduktan sonra doğrudan girilen (tümleşik) doktora programları varmış. Orada asistan olarak çalışırsan bloke hesap gibi bir şey olmazmış, kalacak yer dahil her şeyini karşılıyorlar, üstüne harçlık da veriyorlarmış. Bunu da düşünüyorum. Master atlasında bununla ilgili hiçbir şey yapmadık herhalde?",
    topic: "Finansman",
    asked: "2026-11-11",
    checked: "2026-11-13",
    short:
      "Yakının büyük ölçüde haklı. ABD'de bilgisayar bilimi doktorasına lisanstan sonra doğrudan giriliyor ve kabul edilen öğrenciye genelde harç muafiyeti, aylık maaş ve sağlık sigortası veriliyor (CMU böyle yazıyor; TCU'da 2026–27 için yıllık 30.000 $). Bloke hesap yok; vize belgesi (I-20) için istenen para kanıtını bölümün asistanlık veya burs mektubu karşılıyor. Kalacak yeri ayrıca vermiyorlar, kirayı maaştan ödüyorsun. Senin için üç engel var: birçok okul son iki yıl için en az 3,0/4 not ortalaması istiyor (UIUC), seninki benim hesabıma göre 2,3–2,6 arası; Güz 2027'nin son günleri çok yakın (CMU 9 Aralık 2026); ABD'de doktora kabulleri 2026 güzünde %15 düştü. Atlasta ABD ve doktora yok; yalnızca YLSY bursu ABD'yi kapsıyor. GNO'n TÜBİTAK 2213-A ve YLSY'ye yetiyor ama ikisi de ALES 75 istiyor.",
    body: () => (
      <>
        <h3>Yakının söylediği doğru mu?</h3>
        <ul>
          <li><b>Lisanstan doğrudan doktora:</b> ABD'de normal yol bu. CMU: "Doktora programına başvurmak için yüksek lisans gerekmez." <Src k="resmi" /> Yüksek lisans çoğu zaman doktoranın yolunda kendiliğinden alınıyor.</li>
          <li><b>Para:</b> CMU doktora öğrencilerine "harç, ücretler ve aylık maaş" veriyor; kaynak araştırma asistanlığı, dış burslar veya devlet projeleri <Src k="resmi" />. TCU 2026–27'de her doktora öğrencisine harç muafiyeti ve yıllık 30.000 $ veriyor <Src k="resmi" />. Tutar okula ve şehre göre değişir.</li>
          <li><b>"Kalacak yer dahil her şey":</b> tam doğru değil. Okullar yurt veya kira vermiyor; maaşın içinden ödüyorsun. Sağlık sigortası çoğu zaman pakete dahil.</li>
          <li><b>Bloke hesap:</b> ABD'de yok. Vize için okul sana I-20 belgesi düzenliyor; bunun için ilk yılın masraflarını kanıtlaman gerekiyor. Bölümün asistanlık mektubu bu kanıt yerine geçiyor, ama maaş okulun hesapladığı yaşam maliyetinin altında kalırsa farkı banka dökümüyle göstermen istenebiliyor (Minnesota, Portland State resmî sayfaları) <Src k="resmi" />.</li>
          <li><b>Asistanlık bir iş:</b> haftada belli saat ders asistanlığı (TA) veya bir hocanın projesinde araştırma (RA) yapıyorsun. Fon çoğu zaman bir hocanın projesinden geliyor; bu yüzden hoca seçimi önemli.</li>
        </ul>

        <h3>Senin profilinde asıl engel: not ortalaması</h3>
        <p>
          UIUC Graduate College'ın kuralı: lisansın <b>son iki yılında en az 3,0/4,0</b> <Src k="resmi" />. TCU de üst düzey derslerde 3,0 bekliyor. Mezuniyet GNO'n 2,75; ama ABD okulları son yıllara bakıyor ve senin son yılların ortalamanın altında. Transkriptinden hesapladım <Src k="hesap" />:
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Dönemler</th><th>Yalnızca son notlar</th><th>Bütün denemeler (F dahil)</th></tr></thead>
            <tbody>
              <tr><td>2024-25 ve 2025-26 (son iki akademik yıl)</td><td className="num">2,45 (60 AKTS)</td><td className="num">2,30 (64 AKTS)</td></tr>
              <tr><td>2023-24 Bahar'dan sonrası</td><td className="num">2,59 (96 AKTS)</td><td className="num">2,49 (100 AKTS)</td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li>Her okul son iki yılı farklı hesaplıyor; bazıları WES gibi bir kuruluşun not çevirisini istiyor. Rakamlar yaklaşık, ama 3,0'ın altında olduğu açık.</li>
          <li>UIUC'de istisna yolu var: bir şartı karşılamayan aday bölümün desteği ve Graduate College onayıyla "sınırlı statüde" alınabiliyor. Bunu güçlü bir araştırma geçmişi ya da seni çok iyi tanıyan bir hocanın mektubu sağlar.</li>
          <li>Gerçekçi yorum: üst sıradaki fonlu CS doktoralarına bu notla doğrudan kabul çok zor. Şans, araştırma uyumunun güçlü olduğu ve bir hocanın seni kendi projesine istediği orta sıradaki okullarda daha yüksek. Bu benim değerlendirmem, kaynak değil.</li>
        </ul>

        <h3>Takvim ve maliyet: Güz 2027 başvuruları şimdi</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Okul</th><th>Son gün</th><th>Başvuru ücreti</th><th>GRE</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Carnegie Mellon (SCS)</td><td className="num">Erken 18 Kasım 2026, son 9 Aralık 2026 (15:00 EST)</td><td className="num">100 $ (erken başvuruda 80 $); maddi zorluk muafiyeti var</td><td>Programa göre</td><td><Src k="resmi" /></td></tr>
              <tr><td>Purdue CS</td><td className="num">Güz: 1 Aralık · Bahar: 1 Ekim</td><td>—</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td>UIUC Siebel CS</td><td>Okulun tarih sayfasında</td><td className="num">90 $; muafiyet var</td><td>İstenmiyor, önerilir</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li><b>Dil:</b> CMU F-1 vizesiyle gelen ve anadili İngilizce olmayan herkesten TOEFL, IELTS veya Duolingo istiyor, muafiyet vermiyor; ABD dışı lisansta puan en fazla 2 yıllık olmalı. UIUC'de TOEFL konuşma puanı 22'nin altındaysa kabul şansı düşük.</li>
          <li><b>Bahar alımı:</b> ABD doktoralarında neredeyse yok; bir sonraki gerçek tur Güz 2028 (başvurular Aralık 2027).</li>
          <li><b>Fulbright Türkiye:</b> 2027–28 yüksek lisans ve doktora bursunun son günü <b>10 Nisan 2026</b>'ydı (kapandı; yıllık 60.000 $'a kadar, YL GNO ≥ 3,00 / doktora ≥ 3,50, 3 İngilizce referans, TOEFL iBT ≥ 75 [Home Edition dahil] / IELTS ≥ 6,0 ve J-1 vizesiyle 2 yıl geri dönüş kuralı var) <Src k="resmi" />. Sonraki tur Güz 2028 için.</li>
        </ul>

        <h3>Hocalara mail atmak işe yarar mı?</h3>
        <ul>
          <li>ABD'de CS doktorasına kabulü genelde bölümün komitesi veriyor; hocaya mail başvurunun yerine geçmiyor, ama hocanın senin başvurunu fark etmesini sağlayabilir.</li>
          <li>İşe yarayan mail kısa ve somut: hocanın son bir makalesine atıf, o konuda yaptığın iş (bitirme projen, iş deneyimin), "bu yıl hangi öğrenci alıyor musunuz?" sorusu ve CV. Herkese aynı metni toplu gönderme.</li>
          <li>Bitirme projesi danışmanının mektubu burada çok önemli; zayıf notu dengeleyebilecek tek belge o.</li>
          <li>Bu bölüm genel tavsiye; resmi bir kaynağa dayanmıyor.</li>
        </ul>

        <h3>2026'daki ortam</h3>
        <ul>
          <li><b>Kabuller düştü:</b> AAU'nun 55 üye kurumdan derlediği AAUDE verisine göre (7 Temmuz 2026) Güz 2026 doktora kabulleri bir önceki yıla göre genel olarak <b>%15</b> azaldı (ikinci yıl üst üste); yerli başvurular %3 artarken uluslararası doktora başvuruları <b>%21</b> düştü <Src k="resmi" />.</li>
          <li><b>Seyahat kısıtlamaları:</b> 1 Ocak 2026'da genişleyen giriş kısıtlamaları listesinde Türkiye yok (Washington Üniversitesi ISS, Aralık 2025) <Src k="ozet" />.</li>
          <li><b>Vize randevusu:</b> Ankara ve İstanbul'daki F-1 randevu bekleme süreleri için <code>travel.state.gov</code> Cloudflare doğrulaması arkasında olduğundan güncel resmi veri okunamadı.</li>
        </ul>

        <h3>Türk devlet bursuyla yurt dışında doktora</h3>
        <p>Senin GNO'n (2,75) iki devlet bursunun alt sınırını geçiyor. İkisinde de mecburi hizmet var.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Burs</th><th>Şartlar</th><th>Ne veriyor</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr>
                <td>TÜBİTAK 2213-A (yurt dışı doktora)</td>
                <td>Lisans mezunu başvurabilir. GNO 2,50/4'ün üstünde; ALES en az 75 (veya eşdeğer GRE); dil için %100 İngilizce lisans diploması yetiyor. Alanında THE veya QS sıralamasında ilk 100'deki bir üniversiteden <b>şartsız</b> doktora kabulü ve danışmanın yazdığı konu özeti. Desteklenen alanlardan biri olmalı: yapay zekâ ve veri bilimi, siber güvenlik, nesnelerin interneti, robotik ve diğerleri. Başvuru yıl boyu açık; kayıttan sonra en fazla 12 ay içinde.</td>
                <td>Yol, aylık yaşam gideri, öğrenim harcı, sağlık sigortası; başvuru, vize ve GRE ücretleri. <b>6 yıllık doktoranın en fazla 2 yılı</b> destekleniyor. Mecburi hizmet burs süresi kadar.</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><Link to="/burs/ylsy">YLSY</Link> (MEB)</td>
                <td>GNO en az 2,50; ALES en az 75. ABD dahil birçok ülke; 2026'da bilişim kontenjanlarının çoğu yalnız doktora.</td>
                <td>Okul ücreti ve aylık burs devletten. Mecburi hizmet okuduğun sürenin iki katı.</td>
                <td><Src k="kayit" /></td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li>YLSY'nin 2026 çağrısı açık (14 Aralık 2026'da güncellendi): son gün 22 Aralık 2026. Üniversite kontenjanlarının neredeyse hepsi bu yıl yalnız doktora.</li>
          <li>ALES'in yoksa: ÖSYM 2026 Yılı Sınav Takvimi'ne göre 2026-ALES/3 <b>29 Kasım 2026</b>'da (sonuçlar <b>17 Aralık 2026</b>); başvurusu 7–15 Ekim (geç başvuru 21 Ekim) 2026'da kapandı <Src k="resmi" />. Bir sonraki ALES 2027 takviminde.</li>
          <li>2213-A ve YLSY birlikte kullanılamıyor; YLSY'li öğrenci 2213-A'ya başvuramaz.</li>
        </ul>

        <h3>Avrupa'da da lisansla doktora var</h3>
        <p>Avrupa'da doktora çoğunlukla maaşlı bir iş; iş sözleşmesi veya tam burs olduğu için bloke hesap derdi kalmıyor. Lisansla başvurulabilen iki örnek:</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>Ne</th><th>Son gün</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr>
                <td>ISTA (Avusturya, Klosterneuburg)</td>
                <td>Lisans veya yüksek lisanslılara açık doktora programı; bilgisayar bilimi ve veri bilimi izleri var. ISTA tarafından iş sözleşmesiyle istihdam edilir (yaklaşık 5 yıl, ÖGK tam sosyal/sağlık sigortalı, harç 0 €). 2026 brüt maaşı <b>3.053–3.673 €/ay (yılda 14 maaş</b> — Haziran ve Kasım'da çift ödeme); başlangıç lisans/YL girişine bağlı, ~1,5. yıldaki Qualifying Exam sonrası artar. Başlangıç her yıl 15 Eylül.</td>
                <td className="num">8 Ocak 2027, 15:00 CET; referans mektupları 12 Ocak 2027</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td>Saarbrücken Graduate School of Computer Science (<U id="saarland" />)</td>
                <td>Güçlü lisans derecesiyle gelenler için 1,5 yıllık hazırlık aşaması, sonra yeterlik sınavı ve doktora. Kabul edilen herkese hazırlık aşamasında 18 aya kadar ayda 992 € burs; harç yok, dönem ücreti yaklaşık 350 €.</td>
                <td className="num">30 Nisan (Ekim başlangıcı), 31 Ekim (Nisan başlangıcı)</td>
                <td><Src k="resmi" /></td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li>İkisi de seçici; Saarbrücken açıkça "mükemmel bir lisans derecesi" diyor. Notun burada da engel; araştırma deneyimi ve mektuplar belirleyici olur.</li>
          <li>Saarbrücken'in 992 €'luk hazırlık bursu Almanya'daki 2026 bloke hesap tutarıyla aynı. Almanya Dışişleri Bakanlığı SSS'sine göre Alman kamu kaynaklarından veya Almanya'da tanınan bir kuruluştan sağlanan burslar vizede geçim kanıtı olarak kabul ediliyor; yine de okuldan verilen burs belgesinin vize formatını okul ve temsilcilikle teyit etmekte fayda var.</li>
        </ul>

        <h3>Atlasta durum</h3>
        <p>
          Atlas yalnızca Türkiye, Almanya, İtalya ve Avusturya'daki yüksek lisans programlarını tutuyor; ABD ve doktora programları yok. ABD'yi kapsayan tek kayıt <Link to="/burs/ylsy">YLSY</Link>. TÜBİTAK 2213-A, ISTA ve Saarbrücken Graduate School da atlasta yok.
        </p>
      </>
    ),
    unverified: [
      "Son iki yıl not ortalaması (2,30–2,59) benim hesabım; ABD okulları ve WES gibi kuruluşlar farklı hesaplayabilir.",
      "I-20'de asistanlık mektubunun yeterliliği Minnesota ve Portland State resmi sayfalarından doğrulandı; Buffalo sayfası yalnızca arama özetinden okundu.",
      "Seyahat kısıtlaması listesi Aralık 2025 tarihli Washington Üniversitesi ISS sayfasından; güncel travel.state.gov Cloudflare doğrulaması nedeniyle canlı okunamadı.",
      "Saarbrücken Graduate School'un hazırlık bursu resmi doktora bursu olsa da konsoloslukta sunulacak bireysel hibe belgesinin vize formatı temsilciliğe/okula sorularak netleştirilebilir.",
      "2026-ALES/3 (29 Kasım 2026, sonuç 17 Aralık 2026) ÖSYM 2026 takviminden doğrulandı; 2027 ALES takvimi henüz açıklanmadı.",
      "Hocalara mail ve 'orta sıradaki okullarda şans daha yüksek' yorumları genel değerlendirme; kaynak yok.",
      "ABD F-1 vize randevusu bekleme süreleri (Ankara, İstanbul) için travel.state.gov sayfası Cloudflare Turnstile/challenge koruması nedeniyle açılamadı.",
    ],
    sources: [
      { label: "CMU School of Computer Science – Graduate Admissions (Güz 2027)", url: "https://www.cs.cmu.edu/education/graduate-admissions" },
      { label: "UIUC Graduate College – Admission requirements", url: "https://grad.illinois.edu/admissions/apply/requirements" },
      { label: "UIUC Siebel School – Application process and requirements", url: "https://siebelschool.illinois.edu/admissions/graduate/applications-process-requirements" },
      { label: "TCU – PhD in Computer Science (2026–27 fon)", url: "https://cse.tcu.edu/computer-science/graduate/phd-in-cs.php" },
      { label: "Purdue CS – Application FAQ", url: "https://www.cs.purdue.edu/graduate/admission/faq-application.html" },
      { label: "University of Minnesota ISSS – Financial documentation policies", url: "https://isss.umn.edu/new-students/request-your-i20-ds2019/financial-documentation-policies" },
      { label: "Portland State University – Financial Document Policy for I-20 Issuance", url: "https://www.pdx.edu/admissions/acceptable-documents" },
      { label: "AAU – New PhD Admissions Data (7 Temmuz 2026)", url: "https://www.aau.edu/newsroom/new-phd-admissions-data-show-threat-us-stem-workforce" },
      { label: "Washington Post – Top PhD programs' admissions down 15% (6 Temmuz 2026)", url: "https://www.washingtonpost.com/education/2026/07/06/admissions-top-phd-programs-down-15-amid-federal-funding-cuts-uncertainty/" },
      { label: "University of Washington ISS – Expanded U.S. entry restrictions", url: "https://iss.washington.edu/presidential-proclamation-expanding-u-s-entry-restrictions/" },
      { label: "Fulbright Türkiye – Yüksek Lisans Bursu", url: "https://www.fulbright.org.tr/burs/3/Y%C3%BCksek-Lisans-Bursu" },
      { label: "Fulbright Türkiye – Doktora Bursu", url: "https://www.fulbright.org.tr/tr/burslarimiz/doktora-bursu" },
      { label: "ÖSYM – 2026 Yılı Sınav Takvimi (2026-ALES/3)", url: "https://www.osym.gov.tr/TR,33447/2026.html" },
      { label: "TÜBİTAK 2213-A Yurt Dışı Doktora Burs Programı 2026 çağrı duyurusu (PDF)", url: "https://tubitak.gov.tr/sites/default/files/2026-10/2213_A_Programi_cagri_duyurusu_2026.pdf" },
      { label: "ISTA – PhD application and admission", url: "https://phd.pages.ista.ac.at/phd-application-admission/" },
      { label: "ISTA – Funding & Awards (2026 doktora maaşı ve istihdam)", url: "https://phd.pages.ista.ac.at/funding-and-awards/" },
      { label: "ISTA – PhD Program FAQ (ÖGK sigorta & 0 € harç)", url: "https://phd.pages.ista.ac.at/phd-program-faq-2/" },
      { label: "Saarbrücken Graduate School of CS – Financial matters", url: "https://www.graduateschool-computerscience.de/financial-matters/" },
      { label: "Saarbrücken Graduate School of CS – Preparatory phase", url: "https://www.graduateschool-computerscience.de/preparatory-phase/" },
      { label: "Saarbrücken Graduate School of CS – Admission & Deadlines", url: "https://www.graduateschool-computerscience.de/admission/" },
      { label: "Auswärtiges Amt – Finanzierungsnachweis (Stipendien / Sperrkonto)", url: "https://www.auswaertiges-amt.de/de/service/fragenkatalog-node/23-sperrkonto-606394" },
    ],
  },
  {
    id: "bloke-hesapsiz-yollar",
    title: "12.000 € olmadan Avrupa'ya nasıl gidilir?",
    q: "Ailemin bir anda 12.000 euro çıkarıp verebilecek durumu yok. Erasmus Mundus, İtalya bursları, DAAD bursları gibi bir sürü burs bulduk; bunlar çıkmazsa Avrupa'ya başka hangi yollarla gidebilirim?",
    topic: "Finansman",
    asked: "2026-11-11",
    checked: "2026-11-13",
    short:
      "Parayı peşin bulmadan gitmenin yedi yolu var. En güçlüsü babanın Almanya'daki geliri: Almanya için taahhütname (Verpflichtungserklärung), Avusturya için AB'de ikamet eden babanın Avusturya'daki bir noter veya mahkemede imzalayıp onaylatacağı kefalet beyanı (Haftungserklärung; yabancı noter veya konsolosluk onayı § 2 Abs. 1 Z 15 NAG'a uymaz). Bunlar olmazsa: bloke hesabın yerini tutan burslar; İtalya ve Avusturya gibi bloke hesap istemeyen ülkeler (para kilitlenmiyor ama gösterilmesi gerekiyor); GNO'nun yettiği devlet bursları (YLSY, TÜBİTAK 2213-A; ALES 75 şart); Almanya'ya öğrenci değil yazılımcı olarak gitmek (Mavi Kart); Türkiye'de burslu tezli yüksek lisans yapıp maaşlı doktoraya geçmek; bir yıl çalışıp biriktirmek.",
    body: () => (
      <>
        <h3>Yollar bir bakışta</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Yol</th><th>Geçim kanıtına ne olur</th><th>Senin için şart</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>1. Babanın taahhütnamesi (Almanya)</td><td>Bloke hesaba hiç gerek kalmaz.</td><td>Babanın haczedilebilir geliri ayda 992 €'yu karşılamalı (bakmakla yükümlü kimse yoksa yaklaşık 3.010 € net).</td><td><Src k="kayit" /></td></tr>
              <tr><td>2. Babanın kefalet beyanı (Avusturya)</td><td>Kendi hesabında para göstermen gerekmez (sağlık sigortası ayrıca kanıtlanır).</td><td>AB ikameti yeterli; belge bizzat <b>Avusturyalı noter veya Avusturya mahkemesinde</b> onaylanmalı (≥ 5 yıl geçerli). 2026 net gelir eşiği: babanın kendi/hane tutarı (tek 1.308,39 €, evli hane 2.064,12 €) + senin tutarın (722,58 € &lt;24 / 1.308,39 € ≥24) + 386,43 € üzeri düzenli kira/kredi.</td><td><Src k="resmi" /></td></tr>
              <tr><td>3. Bloke hesabın yerini tutan burs</td><td>Burs belgesi geçim kanıtı olur.</td><td>Burstan burs değişir; aşağıda liste var.</td><td><Src k="kayit" /></td></tr>
              <tr><td>4. Bloke hesap istemeyen ülke</td><td>Para hesapta serbest durur, harcanmaz; yalnızca gösterilir.</td><td>İtalya: yılda 10.179,85 €. Avusturya: 24 yaş altı ayda 722,58 € × 12.</td><td><Src k="kayit" /></td></tr>
              <tr><td>5. Devlet bursu (YLSY, 2213-A)</td><td>Masrafları devlet öder.</td><td>GNO'n yetiyor; ALES en az 75; mecburi hizmet.</td><td><Src k="resmi" /></td></tr>
              <tr><td>6. Almanya'da iş (Mavi Kart)</td><td>Maaş geçimini kanıtlar; öğrenci vizesi değil.</td><td>İş teklifi; BT için 2026'da yıllık en az 45.934,20 € (3.827,85 €/ay) brüt.</td><td><Src k="resmi" /></td></tr>
              <tr><td>7. Türkiye'de burslu master, sonra doktora</td><td>Doktora yurt dışında maaşlı iş olunca sorun kalmaz.</td><td>Tezli YL kabulü ve araştırma.</td><td><Src k="kayit" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>1–2. Babanın Almanya'daki geliri</h3>
        <ul>
          <li><b>Almanya:</b> baban oturduğu şehrin yabancılar dairesinde taahhütname verirse bloke hesap gerekmiyor. Şartlar ve gereken maaş <Link to="/soru-cevap?s=garantor-baba">babanın garantörlüğü</Link> cevabında. Türkiye'deki temsilcilik bu yolu açıkça kabul ediyor.</li>
          <li><b>Avusturya:</b> öğrenci oturum izninde "Haftungserklärung" (kefalet beyanı) resmen kabul ediliyor. OeAD ve 2026 BMI Unterhaltsberechnung broşürüne göre (VwGH <i>Ra 2019/22/0165</i>) kefilin Avusturya vatandaşı olması veya Avusturya'da ikamet etmesi zorunlu değil — Almanya gibi bir AB ülkesinde yaşaması ve alacağın icra edilebilir olması yeterli. <b>Onay yeri:</b> § 2 Abs. 1 Z 15 NAG ve BMI Formu (029_2025) belgenin bizzat <b>Avusturyalı bir noter (ÖNK) veya Avusturya mahkemesi (<i>inländisches Gericht</i>)</b> tarafından onaylanmasını zorunlu kılar; Alman noteri veya Almanya'daki Avusturya konsolosluğu bu maddede yetkili onay mercii olarak yer almıyor. Belge en az 5 yıl geçerli ve geri alınamaz (ödeme gücü olmadan imza atanlara § 77 Abs. 2 NAG uyarınca 1.000–5.000 € idari para cezası uygulanır; tam kapsamlı sağlık sigortası ayrıca kanıtlanır). <b>Gereken net gelir (2026 BMI formülü):</b> icra haciz sınırı (§ 291a EO) değil ASVG eşikleri esas alınır: kefil kendisi için 1.308,39 € (eşle ortak hanede 2.064,12 €, her çocuk için +201,88 €) + senin için 722,58 € (&lt;24 yaş) veya 1.308,39 € (≥24 yaş) ve varsa tarafların 386,43 €'yu aşan düzenli kira/kredi/nafaka giderlerini net geliriyle (13./14. maaş dahil ×14/12) karşılamalıdır (ör. tek yaşayan baba ve &lt;24 yaş öğrenci için en az 2.030,97 € net; eşle ortak hanede 2.786,70 € net + 386,43 € üzeri gider farkı).</li>
          <li>Avusturya'da kaynaklar birleştirilebiliyor: biraz kendi paran, biraz babanın kefaleti olabilir (OeAD).</li>
        </ul>

        <h3>3. Bloke hesabın yerini tutan burslar</h3>
        <ul>
          <li><Link to="/burs/erasmus-mundus">Erasmus Mundus</Link>: ücret ve geçim; son günler çoğunlukla Ocak–Şubat 2027.</li>
          <li><Link to="/burs/dsu-italy">İtalya DSU</Link>: aile gelirine göre; ücret muafiyeti, nakit, yurt. Sonuçlar geç çıkıyor.</li>
          <li><Link to="/burs/kas">Konrad-Adenauer-Stiftung</Link>: ayda 992 €, ama Almanca B2 istiyor; son gün 15 Temmuz.</li>
          <li><Link to="/burs/stipendium-hungaricum">Stipendium Hungaricum</Link> (Macaristan): Türkiye'ye açık, son gün 15 Ocak 2027 (kayıtta).</li>
          <li>Kısmi burslar (Deutschlandstipendium, PoliMi ve Padova başarı bursları) tek başına yetmiyor; farkı başka yolla göstermen gerekir.</li>
          <li>DAAD'ın Türkiye'ye açık tek CS yüksek lisans bursu <Link to="/burs/daad-tev">TEV-DAAD</Link>; GNO 3,00 istediği için sana kapalı. Diğer DAAD yüksek lisans bursları Türkiye için açık değil.</li>
        </ul>

        <h3>4. Bloke hesap istemeyen ülkeler</h3>
        <ul>
          <li><b>İtalya:</b> yılda 10.179,85 €'yu yasal ve izlenebilir bir kaynaktan göstermen gerekiyor; kendi ya da ailenin hesabı olabilir. Para kilitlenmiyor. Ücret aile gelirine göre; ISEE parificato ile düşük olabilir.</li>
          <li><b>Avusturya:</b> 12 aylık tutar önceden gösterilir (24 yaş altı ayda 722,58 €, yani yaklaşık 8.671 €). Kendi hesabın, kefalet beyanı, burs veya iş geliri sayılıyor. <P k="tuwien/data-science">TU Wien</P>'de AB dışı ücret 726,72 €/dönem.</li>
          <li>Almanya'daki 11.904 € ile karşılaştırınca İtalya ve Avusturya daha az para istiyor, ama ikisinde de parayı göstermen gerekiyor; "hiç para yok" sorununu tek başına çözmüyorlar.</li>
        </ul>

        <h3>5. Devlet bursları: GNO'n yetiyor</h3>
        <ul>
          <li><Link to="/burs/ylsy">YLSY</Link>: GNO 2,50 ve ALES 75. Yüksek lisans ve doktora; Almanya, İtalya, Avusturya ve ABD dahil. Mecburi hizmet okuduğun sürenin iki katı. 2026 çağrısı açık, son gün 22 Aralık 2026 (14 Aralık 2026'da güncellendi).</li>
          <li>TÜBİTAK 2213-A: yalnızca doktora, en fazla 2 yıl destek. Ayrıntılar <Link to="/soru-cevap?s=abd-dogrudan-doktora">ABD'de doğrudan doktora</Link> cevabında.</li>
          <li>İkisi için de ALES en az 75 lazım. ÖSYM 2026 takvimine göre 2026-ALES/3 29 Kasım'da (sonuçlar 17 Aralık 2026) ve başvurusu Ekim'de kapandı; puanın yoksa 2027'nin ilk ALES'ini hedefle.</li>
        </ul>

        <h3>6. Öğrenci olarak değil, yazılımcı olarak gitmek</h3>
        <ul>
          <li>Junior backend geliştiricisin. Almanya'da bir şirketten iş teklifi alırsan AB Mavi Kartı'yla gidebilirsin; maaşın geçimini kanıtladığı için bloke hesap yok.</li>
          <li>2026 sınırları (§ 18g AufenthG): yıllık brüt en az 50.700 € (4.225 €/ay); BT gibi darboğaz meslekleri, son 3 yılda mezun olanlar ve 3 yıl deneyimli derecesiz BT uzmanları için 45.934,20 €/yıl (3.827,85 €/ay) brüt <Src k="resmi" />. Diplomanın Almanya'da tanınması gerekiyor (anabin'de okulun "H+" olması gibi; Özyeğin'in durumuna bu cevapta bakmadım).</li>
          <li><b>Mavi Kartla yüksek lisans okuma:</b> AB Mavi Kart (§ 18g AufenthG) oturum hakkını nitelikli tam zamanlı işten alır; göç mevzuatında işin yanında yüksek lisans okumanı yasaklayan bir engel yoktur. Buna karşılık yalnızca § 16b öğrenci iznine geçip yarı zamanlı (Teilzeit) okumak zordur: Berlin VAB 16b.5.1.1c bölümüne göre § 16b Abs. 5 kapsamında Teilzeitstudium yalnız ≥ %50 yüz yüze programlarda ve çocuk bakımı/engellilik/hamilelik gibi ağır gerekçelerle verilir (çalışma gerekçesiyle verilmez). İş yanında okumak üniversite yönetmeliğine bağlıdır (ör. TUM'un %50 / %66 / %100 Teilzeit modeli); ayrıca tam zamanlı çalışan öğrenci § 6 Abs. 1 Nr. 3 SGB V uyarınca ucuz öğrenci yasal sağlık sigortasından muaf sayılamaz, normal çalışan sigortası öder.</li>
        </ul>

        <h3>7. Türkiye'de burslu tezli yüksek lisans, sonra maaşlı doktora</h3>
        <ul>
          <li>Kendi okulun <U id="ozu" /> tam zamanlı tezli yüksek lisans öğrencilerine genelde %100 ücret muafiyeti, çoğuna ek olarak burs veriyor; <Link to="/burs/tubitak-2210">TÜBİTAK 2210</Link> da eklenebilir <Src k="kayit" />.</li>
          <li>İki yılda yayın, araştırma deneyimi ve yüksek lisans notu, lisans notunun zayıflığını kapatır. Sonra Avrupa'da doktora maaşlı bir iş olduğu için bloke hesap sorunu kalmaz; ABD'de de fonlu doktora şansın artar.</li>
          <li><b>Erasmus+ değişim dönemi ve para kanıtı:</b> Türkiye'deki yüksek lisansın sırasında Erasmus+ ile Almanya'ya bir dönem değişim veya staja gidersen ulusal vizeyi Konsolosluk Hizmet Portalı (<a href="https://digital.diplo.de/studium" target="_blank" rel="noreferrer">digital.diplo.de/studium</a>) üzerinden alırsın: aylık ≥ 992 € kuralı burada da geçerli ama resmi portal farklı finansman biçimlerinin birleştirilmesini kabul eder. Türkiye temsilciliklerinin Bilgi Notu 46F (Erasmus Stajı) sayfası da alınan aylık Erasmus bursu/maaşı ile BAföG tutarı arasındaki eksik kalan kısmın bloke hesap ya da §§ 66–68 taahhütnamesiyle kapatılabildiğini açıkça yazar (halihazırda başka bir AB ülkesinden öğrenci oturumu varsa ≤ 360 güne kadar § 16c AufenthG BAMF hareketlilik bildirimi uygulanır).</li>
        </ul>

        <h3>Ve en sade yol: bir yıl çalışıp biriktirmek</h3>
        <p>Türkiye'de bir yıl çalışıp Güz 2028'e başvurmak da gerçek bir seçenek; o arada ALES, TOEFL/IELTS ve referansları tamamlarsın. Bloke hesap ücret değil, senin paran; Almanya'ya gidince ayda 992 € olarak sana geri ödeniyor.</p>

        <h3>Önümüzdeki aylar için sıralama</h3>
        <ul>
          <li><b>Hemen:</b> babanla taahhütname (Almanya) ve kefalet beyanı (Avusturya) için gelirinin yetip yetmediğini konuş. Bu, en çok kapı açan tek adım.</li>
          <li><b>Aralık 2026 – Ocak 2027:</b> YLSY (son gün 22 Aralık); ISTA (8 Ocak), Stipendium Hungaricum (15 Ocak) ve Erasmus Mundus başvuruları.</li>
          <li><b>2027 ilkbahar:</b> ALES; Türkiye'de tezli yüksek lisans ilanları; Almanya ve Avusturya yaz/kış başvuruları.</li>
          <li><b>2027 yaz:</b> İtalya DSU başvurusu.</li>
        </ul>
      </>
    ),
    unverified: [
      "Stipendium Hungaricum'un bloke hesap benzeri bir para kanıtı isteyip istemediği atlas kaydında 'bilinmiyor'.",
      "2026-ALES/3 (29 Kasım 2026, sonuç 17 Aralık 2026) ÖSYM 2026 takviminden doğrulandı; 2027 ALES takvimi henüz açıklanmadı.",
    ],
    sources: [
      { label: "OeAD: oturum izni (öğrenci)", url: "https://oead.at/en/to-austria/entry-and-residence/residence-permit-student-no-mobility-programme" },
      { label: "oesterreich.gv.at: Haftungserklärung", url: "https://www.oesterreich.gv.at/de/themen/menschen_aus_anderen_staaten/aufenthalt/3/Seite.120230" },
      { label: "BMI: Haftungserklärung formu (§ 2 Abs. 1 Z 15 NAG, 07/2025 PDF)", url: "https://www.bmi.gv.at/312/60a/files/b/029_2025_haftungserklaerung_v20250626_bf.pdf" },
      { label: "BMI: 2026 NAG Unterhaltsberechnung broşürü (Bölüm 5 & 6.1, PDF)", url: "https://www.bmi.gv.at/312/files/Broschuere_Unterhaltsberechnung_Publikation_A4_2026_converted_webBF.pdf" },
      { label: "Stadt Wien (MA 35): Gesicherter Lebensunterhalt (2026 hesaplama)", url: "https://www.wien.gv.at/zusammenleben/einwanderung-aufenthalt-gesicherter-lebensunterhalt" },
      { label: "Almanya'nın Türkiye temsilcilikleri: eğitim amaçlı ikametler", url: "https://tuerkei.diplo.de/tr-tr/service/05-visaeinreise/2728636-2728636" },
      { label: "Almanya'nın Türkiye temsilcilikleri: Bilgi Notu 46F (Erasmus stajı eksik tutar tamamlama)", url: "https://tuerkei.diplo.de/tr-tr/service/05-visaeinreise/2769646-2769646" },
      { label: "Konsolosluk Hizmet Portalı: Studies (finansman birleştirme)", url: "https://digital.diplo.de/studium" },
      { label: "Almanya Dışişleri SSS: öğrenci vizesinde finansman", url: "https://www.auswaertiges-amt.de/de/service/fragenkatalog-node/08-finanzierung-606220" },
      { label: "Bundesanzeiger: BMI Bekanntmachung zu § 18g AufenthG (2026)", url: "https://www.bundesanzeiger.de/pub/publication/REViP4bN6jVdpGxPaiQ/content/REViP4bN6jVdpGxPaiQ/BAnz%20AT%2018.12.2025%20B3.pdf?inline=" },
      { label: "BAMF: The EU Blue Card (§ 18g AufenthG)", url: "https://www.bamf.de/EN/Themen/MigrationAufenthalt/ZuwandererDrittstaaten/Migrathek/BlaueKarteEU/blauekarteeu-node.html" },
      { label: "§ 18g & § 16c AufenthG / § 6 Abs. 1 Nr. 3 SGB V", url: "https://www.gesetze-im-internet.de/sgb_5/__6.html" },
      { label: "Berlin: Verfahrenshinweise VAB 16b.5.1.1c & 18g (31.08.2026, PDF)", url: "https://www.berlin.de/einwanderung/_assets/20191129.pdf" },
      { label: "TUM: Teilzeitstudium (%50 / %66 / %100 modeli)", url: "https://www.tum.de/studium/studienangebot/studiengaenge/teilzeit" },
      { label: "TÜBİTAK 2213-A 2026 çağrı duyurusu (PDF)", url: "https://tubitak.gov.tr/sites/default/files/2026-10/2213_A_Programi_cagri_duyurusu_2026.pdf" },
      { label: "ÖSYM – 2026 Yılı Sınav Takvimi (2026-ALES/3)", url: "https://www.osym.gov.tr/TR,33447/2026.html" },
    ],
  },
];
