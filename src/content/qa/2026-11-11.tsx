// Questions asked on 11 Nov 2026. Read on 11 Nov: ODTÜ Informatics application requirements, İTÜ
// graduate application notice (2026-27 fall, "tc-vatandasi"), TOBB ETÜ FBE application page, Bilkent
// MFBE requirements, Koç GSSE requirements, EDISS FAQ, IMLEX how-to-apply, MIR application procedure,
// EMECS admission. Sabancı is from the 10 Nov reading. Other Erasmus Mundus rows are from the records.
import { Link } from "react-router-dom";
import type { QaEntry } from "./index";
import { U } from "./links";

/**
 * How a row was checked: official page read in full, search excerpt or page summarizer, taken from
 * the app's own record without reopening the source, or not confirmed.
 */
function Src({ k }: { k: "resmi" | "ozet" | "kayit" | "yok" }) {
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
];
