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

/** Status words for the per-school table. */
const req = <b className="qa-no">Gerekli</b>;
const notReq = <b className="qa-yes">Gerekli değil</b>;
const byProgram = <b className="qa-maybe">Programa göre</b>;
const unclear = (t: string) => <b className="qa-maybe">{t}</b>;
const must = <b className="qa-no">Zorunlu</b>;
const mustNot = <b className="qa-yes">Zorunlu değil</b>;
const unknown = <b className="qa-maybe">Bilinmiyor</b>;

export const QA_2026_11_12: QaEntry[] = [
  {
    id: "toefl-ucretsiz-rapor",
    title: "TOEFL'ın 4 ücretsiz raporu nereye gitmeli?",
    q: "Cumartesi TOEFL'a gireceğim. Girmeden önce 4 kuruma TOEFL sonucumu ücretsiz gönderme hakkım var, ama hangi üniversitelere göndermem gerektiği konusunda kararsızım. Bölümümü İngilizce okuduğum için beni zaten TOEFL'sız kabul edecek okullar da var. Elimizdeki programlara göre TOEFL nerelerde gerekli, tam liste ver.",
    topic: "Dil şartı",
    asked: "2026-11-12",
    checked: "2026-11-13",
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

        <h3>Okul okul: TOEFL gerekli mi, ETS raporu zorunlu mu?</h3>
        <p>
          <b>TOEFL</b> sütunu: İngilizce okunmuş lisans yazısı (MOI) yetiyorsa "Gerekli değil". Türkiye'de bazı okullar TOEFL yerine YDS de alıyor; bunu şartlarda yazdım. <b>ETS raporu</b> sütunu: puanın ETS'den okula resmi olarak gönderilmesi şart mı? "Bilinmiyor" olanlarda programın sayfasına bu soru için bakılmadı. TOEFL gerekmeyen okullarda bu sütun boş.
        </p>
        <p>
          Kaynak sütunu satırın en zayıf bilgisini gösteriyor. Türk okullarının ve rapor kurallarının çoğu bugün resmi sayfadan okundu; yurt dışındaki eşikler ve MOI kuralları atlasın daha önce resmi sayfalardan doldurulmuş kayıtlarından (<i>kayıt</i>).
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Okul</th><th>TOEFL</th><th>Şartlar</th><th>ETS raporu</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr className="qa-group"><td colSpan={5}>Türkiye</td></tr>
              <tr><td><U id="odtu" /></td><td>{req}</td><td>TOEFL iBT 79 (EPE 65 karşılığı); PTE ya da ODTÜ'nün EPE sınavı da olur. YDS, IELTS ve İngilizce lisans geçmiyor. Türkiye'de devlet üniversitesi binasında alınmış olmalı; Home Edition ve MyBest kabul edilmiyor. 2 yıl geçerli.</td><td>{unclear("Yazmıyor")} Kod <b>0692</b>. ODTÜ sonucu ETS'nin sisteminden doğruluyor; raporun zorunlu olduğu yazmıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="bilkent" /></td><td>{req}</td><td>TOEFL iBT 87 / 4,5, IELTS Academic 6,5 (her bölüm 5,5) ya da Bilkent'in PAE sınavı (C). Home Edition ve MyBest kabul edilmiyor. Devlet üniversitesi binası şartı yalnızca doktorada. Bahar başvurusu 9 Kasım'da kapandı.</td><td>{must} Kod <b>0620</b>. Puansız başvurulabiliyor; resmi puanlar en geç kayıtta gelmeli.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="boun" /></td><td>{req}</td><td>TOEFL iBT genel 4,5 ve her bölüm 4,5 (eski ölçekte 79); IELTS Academic 6,5 ve yazma 6,5 ya da BUEPT. Yazma düşükse YADYOK'un TWE sınavı. Home Edition ve IELTS Online kabul edilmiyor.</td><td>{mustNot} Sonuç belgesi yükleniyor. Doğrudan gönderim yalnızca GRE (3205) ve GMAT (0796) için.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="koc" /></td><td>{req}</td><td>TOEFL iBT 4 (21 Ocak 2026 öncesi 80) ya da YDS/e-YDS/YÖKDİL 80. Türkiye'de devlet üniversitesi binasında alınmış olmalı; Home Edition kabul edilmiyor. ALES 75 / GRE 155.</td><td>{must} TOEFL/GMAT kodu <b>0163</b> (ETS dizininde Koc University; Koç uluslararası SSS sayfası GRE için 0668 yazsa da ETS dizininde 0668 Meksika'da bir üniversiteye ait — gönderirken adı doğrula). Öğrenci kopyası geçersiz.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="sabanci" /></td><td>{req}</td><td>Tezli: TOEFL 80 / 4, YDS/e-YDS/YÖKDİL/e-YÖKDİL 67, PTE 69, e-TEP 54. Tezsiz: TOEFL 78, YDS 65. IELTS kabul edilmiyor. Best Score ve Home Edition yok; devlet üniversitesi binası şart. Belgesizsen başvurudan sonra yapılan ELAE sınavına girebilirsin.</td><td>{mustNot} Puan sisteme yazılıyor, sonuç belgesi yükleniyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="itu" /></td><td>{req}</td><td>Bilgisayar programlarında TOEFL iBT 78 (yeni ölçekte *4; ayrıca OTE 111, e-TEP 50, PTE 67, YDS 65). Başvuruda zorunlu değil; ama İngilizce programda belge vermeden ders alınamıyor. Home Edition yok; sınav devlet üniversitesindeki merkezde olmalı.</td><td>{mustNot} İnternet çıktısı + ETS "View Order Confirmation" yükleniyor; ETS dizinindeki YDY kodu 7117 başvuru kılavuzunda geçmiyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="gsu" /></td><td>{req}</td><td><P k="gsu/bilgisayar-muhendisligi">Bilgisayar Müh.</P> (Türkçe program): TOEFL iBT 84 (devlet üniversitesi + tarih/yer şartı; IELTS yok), YDS 70 ya da DALF C1; başvuruda zorunlu.</td><td>{mustNot} Başvuruda sisteme çevrimiçi yükleniyor; ETS dizininde kod <b>0067</b> var ama doğrudan ETS gönderim şartı yazmıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="hacettepe" /></td><td>{byProgram}</td><td><P k="hacettepe/bilgisayar-muhendisligi">Bilgisayar Müh.</P>: TOEFL 84 (Dr. 96) ya da YDS 70 (Dr. 80). <P k="hacettepe/yapay-zeka">Yapay Zekâ</P> ve <P k="hacettepe/sistem-muhendisligi">Sistem Müh.</P>: YDS 55. <P k="hacettepe/bilgisayar-animasyonu-ve-oyun-teknolojileri">Animasyon ve Oyun</P>: YDS 60. <P k="hacettepe/saglik-bilisimi">Sağlık Bilişimi</P>: YDS 70. Dil şartı yok: <P k="hacettepe/yazilim-muhendisligi">Yazılım Müh.</P>, <P k="hacettepe/veri-ve-bilgi-muhendisligi">Veri ve Bilgi Müh.</P>, <P k="hacettepe/bilgi-guvenligi">Bilgi Güvenliği</P>, <P k="hacettepe/bilisim-sistemleri-bilgi-yonetimi">Bilişim Sistemleri</P>, <P k="hacettepe/istatistik-veri-bilimi">İstatistik–Veri Bilimi</P>, <P k="hacettepe/egitim-teknolojisi-bilisim-ve-fikri-mulkiyet-huk">Eğitim Teknolojisi</P>.</td><td>{mustNot} Başvuruda sisteme yükleniyor (mülakata form ve belgelerle gidilir); ETS dizininde <b>8812</b> (YDYO) / <b>G370</b> (FBE) var ama doğrudan ETS gönderimi yazmıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="tobb" /></td><td>{req}</td><td>YDS, e-YDS, YÖKDİL ya da TOBB ETÜ sınavı (doktorada geçmez): tam ve %50 burs için 75, proje bursu 65, ücretli 60. TOEFL yalnızca iBT, ÖSYM eşdeğeriyle. IELTS kabul edilmiyor.</td><td>{unclear("Yazmıyor")} ETS dizininde kod <b>0453</b>; başvuru sayfası doğrudan ETS gönderimi yazmıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="ozu" /></td><td>{notReq}</td><td>Yalnızca M.Sc. kayıtlarında bir yükseköğretim kurumunun İngilizce programından son 2 yıl içinde mezuniyet muafiyeti var (Doktora hariç). Temmuz 2026 mezunusun; M.Sc. için 2028 yazına kadar geçerli. Home Edition kabul edilmiyor.</td><td>— ETS dizininde 5991 / 7615.</td><td><Src k="resmi" /></td></tr>

              <tr className="qa-group"><td colSpan={5}>Almanya</td></tr>
              <tr><td><P k="bochum/computer-science">Bochum CS</P></td><td>{req}</td><td>C1: TOEFL 100, IELTS 7. Muafiyet yalnızca İngilizce konuşulan ülkelerde okunan lisanslar için.</td><td>{unknown}</td><td><Src k="kayit" /></td></tr>
              <tr><td><U id="bonn" /></td><td>{req}</td><td><P k="bonn/computer-science">CS</P>, <P k="bonn/artificial-intelligence">AI</P>, <P k="bonn/cyber-security">Cyber Security</P>: C1; TOEFL 95 (yeni ölçekte 5), IELTS 7, PTE 76. Lisansın İngilizce olduğunu gösteren yazı yetmiyor.</td><td>{unknown}</td><td><Src k="kayit" /></td></tr>
              <tr><td><U id="fau" /></td><td>{byProgram}</td><td><P k="fau/artificial-intelligence">AI</P>: gerekmez, üniversite yazısı yetiyor. <P k="fau/data-science">Data Science</P>: belge istenmiyor, sınav öneriliyor. <P k="fau/international-information-systems">IIS</P>: TOEFL 100 / IELTS 7; MOI'den söz edilmiyor.</td><td>{unknown}</td><td><Src k="kayit" /></td></tr>
              <tr><td><U id="frankfurt-uas" /></td><td>{unclear("Belirsiz")}</td><td>B2, kayıtta isteniyor; sınav ve puan yazmıyor.</td><td>{mustNot} Başvuru uni-assist üzerinden; uni-assist TOEFL belgesini çevrimiçi doğruluyor.</td><td><Src k="kayit" /></td></tr>
              <tr><td><P k="freiburg/computer-science">Freiburg CS</P></td><td>{req}</td><td>C1: TOEFL 95 (yeni ölçek 5,0; Home dahil), IELTS Academic/Online 7,0, PTE 76. MOI sayılmıyor.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="fu-berlin/data-science">FU Berlin DS</P></td><td>{notReq}</td><td>C1: lisansın İngilizce olduğunu gösteren diploma/Diploma Supplement kaydı veya üniversite yazısı yeterli. Sınav yolu: TOEFL 95 / 5, IELTS 7, PTE 76.</td><td>{mustNot} VPD için uni-assist kullanılıyor; dil belgesi FU'ya/ön incelemeye gider.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="goethe/quantitative-finance-msq">Goethe MSQ</P></td><td>{notReq}</td><td>En az bir yıl İngilizce üniversite eğitimi resmi yazıyla yetiyor. Sınav yolu: TOEFL 93, IELTS 7.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="hannover/computer-science">Hannover CS</P></td><td>{req}</td><td>İngilizce yolu C1: IELTS 7, TOEFL yeni ölçekte 5. Lisans yazısı yerine sınav belgesi isteniyor. Almanca C1 yolu da var.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="heidelberg" /></td><td>{notReq}</td><td><P k="heidelberg/mmlds">MMLDS</P> (İngilizce lisans yeter; sınav TOEFL 72), <P k="heidelberg/data-and-computer-science">DCS</P> (20 Mart 2024 ZO: İngilizce lisans mezuniyeti kabul; sınav TOEFL 90 / IELTS 6,5) ve <P k="heidelberg/scientific-computing">Scientific Computing</P> (kişisel beyan kabul; sınav TOEFL 90 / IELTS 6,5).</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="hu-berlin/statistics">HU Berlin Statistics</P></td><td>{unclear("Belirsiz")}</td><td>İngilizce en az B1; sınav yazmıyor.</td><td>{mustNot} Başvuru uni-assist üzerinden.</td><td><Src k="kayit" /></td></tr>
              <tr><td><P k="kiel/quantitative-finance">Kiel QF</P></td><td>{notReq}</td><td>İngilizce lisans yetiyor. Sınav yolu: TOEFL 79, IELTS 6,5.</td><td>—</td><td><Src k="kayit" /></td></tr>
              <tr><td><U id="kit" /></td><td>{notReq}</td><td><P k="kit/computer-science">CS</P>, <P k="kit/computational-and-data-science">CDS</P>: lisans yalnızca İngilizceyse ve bu Diploma Supplement, transkript ya da diplomada yazıyorsa sınav gerekmiyor. Sınav yolu: TOEFL 90 (kurumsal kod <b>0683</b>), IELTS 6,5.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="konstanz/mathematical-finance">Konstanz</P></td><td>{notReq}</td><td>Tamamen İngilizce lisans yetiyor. Sınav yolu: TOEFL 4,5, IELTS 6.</td><td>—</td><td><Src k="kayit" /></td></tr>
              <tr><td><P k="lmu/statistics-and-data-science">LMU</P></td><td>{notReq}</td><td>B2; lisansın İngilizce öğretildiğini gösteren resmi yazı yetiyor.</td><td>—</td><td><Src k="kayit" /></td></tr>
              <tr><td><U id="mannheim" /></td><td>{notReq}</td><td><P k="mannheim/data-science">Data Science</P>, <P k="mannheim/business-informatics">Business Informatics</P>, <P k="mannheim/social-data-science">Social Data Science</P>: derslerin en az %50'si İngilizce olan lisans yetiyor. Sınav yolu: TOEFL 72, IELTS 6.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="passau/computer-science">Passau CS</P></td><td>{notReq}</td><td>Tamamen İngilizce lisans yetiyor. Sınav yolu: TOEFL 72 (4,0), IELTS 6.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="rptu/actuarial-and-financial-mathematics">RPTU</P></td><td>{notReq}</td><td>PO § 2(4): ağırlıklı/tamamen İngilizce eğitim belgesi yetiyor. Sınav yolu: TOEFL 80, IELTS 6.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="rwth" /></td><td>{byProgram}</td><td><P k="rwth/software-systems-engineering">SSE</P>, <P k="rwth/media-informatics">Media Informatics</P>, <P k="rwth/human-centred-intelligent-systems">HCIS</P>: gerekli; TOEFL 90 / 4,5, IELTS 6; MyBest yok; belge kayıtta (MOI yok). <P k="rwth/data-science">Data Science</P> ve <P k="rwth/computer-science">Informatik</P> (ayrıca Almanca C1): genel MOI yok, Dipnot 3 uyarınca İngilizce bitirme tezi/seminer çalışması sınav kuruluna sunulabilir.</td><td>{must} RWTHonline'da puan raporu PDF'i + çevrimiçi doğrulama isteniyor (GRE için kod <b>8504</b> doğrulandı).</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="saarland/computer-science">Saarland CS</P></td><td>{req}</td><td>C1: TOEFL 95 (2026 ölçeği 5/6; Home dahil), IELTS 7, PTE 76. MOI kabul edilmiyor.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="stuttgart" /></td><td>{byProgram}</td><td><P k="stuttgart/infotech">INFOTECH</P> ve <P k="stuttgart/computer-science">CS</P>: gerekli; TOEFL 95 / 5, IELTS 7; MOI yok, belge başvuruda. <P k="stuttgart/artificial-intelligence-and-data-science">AI &amp; DS</P> Almanca, İngilizce istemiyor.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="th-deggendorf/artificial-intelligence-and-data-science">TH Deggendorf</P></td><td>{req}</td><td>B2 (resmi tablo 04.11.2026): TOEFL iBT 72–94 (Home Edition yok), IELTS 5,5–6,5 her bölümde. MOI kabul edilmiyor.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="tu-berlin" /></td><td>{req}</td><td><P k="tu-berlin/computer-science">CS</P>, <P k="tu-berlin/information-systems-management">ISM</P>: TOEFL 86 / 4,5 (Home Edition dahil), IELTS 6,5 (Academic Online dahil). Türkiye'deki İngilizce lisans sayılmıyor; MyBest yok; belge başvuruda hazır olmalı.</td><td>{mustNot} Başvuruda belge yükleniyor; uni-assist test kodu <b>2727</b>, ETS doğrudan kodu <b>6528</b>.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tu-braunschweig/data-science">TU Braunschweig DS</P></td><td>{unclear("Talep üzerine")}</td><td>Son 3 yılda tamamen İngilizce, en az 2 yıllık programı bitirenler isterse muaf tutulabilir; otomatik değil. Sınav yolu: TOEFL 95 (Ağustos 2024 yönetmeliğinde bölüm şartı yok), IELTS 6,5.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="tu-darmstadt" /></td><td>{notReq}</td><td><P k="tu-darmstadt/computer-science">CS</P>, <P k="tu-darmstadt/artificial-intelligence-and-machine-learning">AIML</P>, <P k="tu-darmstadt/it-security">IT Security</P>: üniversiteden İngilizce eğitim yazısı kabul. Sınav yolu: TOEFL 95, IELTS 7.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="tu-dresden" /></td><td>{byProgram}</td><td><P k="tu-dresden/computer-science">CS</P>: gerekli; TOEFL 100 (bölümler 20; yeni ölçek 5, bölümler 4), IELTS 7. <P k="tu-dresden/computational-modeling-and-simulation">CMS</P>: gerekli; TOEFL 80 (4,5), IELTS 6. İkisinde de Türkiye'deki İngilizce lisans sayılmıyor.</td><td>{mustNot} Başvuru uni-assist üzerinden; TOEFL belgesini uni-assist çevrimiçi doğruluyor (ETS dizininde C531).</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tuebingen/machine-learning">Tübingen ML</P></td><td>{req}</td><td>TOEFL 100 (yeni ölçekte 5), IELTS 7. MOI kabul edilmiyor; sertifika son günden sonra eklenemiyor.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="tum" /></td><td>{byProgram}</td><td><P k="tum/mathematics-in-data-science">MMDS</P> ve <P k="tum/mathematical-finance-and-actuarial-science">MathFinance</P> (FPSO § 36): lisansta ≥ 10 ECTS İngilizce modül veya İngilizce bitirme tezi yeterli; sınav yolu TOEFL 88 (Home Edition dahil), IELTS 6,5. (Diğer TUM programlarına ücret nedeniyle bakılmadı.)</td><td>{unclear("Kod 7806")} Belge yükleniyor; doğrulama için ETS kurumsal kodu <b>7806</b> verilmeli.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="ulm/finance">Ulm Finance</P></td><td>{notReq}</td><td>İngilizce lisans yetiyor. Sınav yolu: TOEFL 72, IELTS 5,5.</td><td>—</td><td><Src k="kayit" /></td></tr>
              <tr><td><P k="wuerzburg/computer-science">Würzburg CS</P></td><td>{notReq}</td><td>Tamamen İngilizce lisansı gösteren MOI belgesi yetiyor. Sınav yolu: C1 (eşik yazmıyor).</td><td>—</td><td><Src k="kayit" /></td></tr>

              <tr className="qa-group"><td colSpan={5}>Avusturya</td></tr>
              <tr><td><U id="tuwien" /></td><td>{req}</td><td><P k="tuwien/data-science">Data Science</P>, <P k="tuwien/logic-and-artificial-intelligence">Logic and AI</P>: TOEFL 87 / 4,5, IELTS 6,5. Türkiye'deki İngilizce lisans sayılmıyor.</td><td>{unknown} ETS dizininde kod <b>4465</b>.</td><td><Src k="kayit" /></td></tr>
              <tr><td><P k="jku/artificial-intelligence">JKU AI</P></td><td>{req}</td><td>TOEFL 88 ve her bölüm 22 (yeni ölçekte 4,5: okuma/dinleme/yazma ≥ 4,5, konuşma ≥ 4; Home Edition dahil), IELTS 6,5 (her bölüm ≥ 6,5), PTE 70 (her bölüm ≥ 70). Belge 2 yıldan yeni olmalı.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="wu/quantitative-finance">WU QF</P></td><td>{req}</td><td>C1: TOEFL 100 / 5, IELTS 7. MyBest kabul edilmiyor.</td><td>{unknown}</td><td><Src k="kayit" /></td></tr>

              <tr className="qa-group"><td colSpan={5}>İtalya</td></tr>
              <tr><td><U id="padova" /></td><td>{req}</td><td>CS ve CE: TOEFL 86 / 4,5, IELTS 6. Türkiye'deki İngilizce lisans muaf tutmuyor. Belge 31 Temmuz 2027'ye kadar yüklenebilir.</td><td>{unknown}</td><td><Src k="kayit" /></td></tr>
              <tr><td><P k="pisa/computer-science">Pisa CS</P></td><td>{req}</td><td>B2: TOEFL iBT 72–94, IELTS 5,5–7,0 (CLI Equipollenze, 05.08.2025). MOI kesinlikle kabul edilmiyor ("A MOI will not be accepted").</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="polimi" /></td><td>{notReq}</td><td>Derslerin en az %75'inin İngilizce olduğunu gösteren resmi belge yetiyor. <b>Ama Türk adaydan GNO 3,00 isteniyor.</b> Sınav yolu: TOEFL 78 / 4,5, IELTS 6.</td><td>—</td><td><Src k="kayit" /></td></tr>
              <tr><td><U id="polito" /></td><td>{req}</td><td>Üç program: B2 (IELTS 5,5 karşılığı). Türkiye'deki İngilizce lisans sayılmıyor.</td><td>{mustNot} Kayıtta C285 girersen puan okula geçer; girmezsen taranmış belgeyi yüklersin.</td><td><Src k="kayit" /></td></tr>
              <tr><td><U id="sapienza" /></td><td>{req}</td><td>Beş program: TOEFL 80 (Home Edition dahil), IELTS 5,5. Türkiye'deki İngilizce lisans sayılmıyor.</td><td>{unknown}</td><td><Src k="kayit" /></td></tr>
              <tr><td><U id="trento" /></td><td>{notReq}</td><td>Lisansın İngilizce verildiğini gösteren üniversite yazısı yetiyor.</td><td>—</td><td><Src k="kayit" /></td></tr>
              <tr><td><U id="unibo" /></td><td>{byProgram}</td><td><P k="unibo/artificial-intelligence">AI</P>: gerekli; TOEFL 80, IELTS 5,5; belge 3 yıldan eski olmamalı; MOI yazısı kabul edilmiyor. <P k="unibo/quantitative-finance">QF</P>: gerekmez, tamamen İngilizce lisans yetiyor.</td><td>{unknown}</td><td><Src k="kayit" /></td></tr>

              <tr className="qa-group"><td colSpan={5}>Erasmus Mundus</td></tr>
              <tr><td><Em id="emai">EMAI</Em></td><td>{req}</td><td>TOEFL 90 ve her bölüm 22, IELTS 6,5 (her bölüm 6,5). Home Edition kabul edilmiyor.</td><td>{unknown} UPF genel belgesinde ön kayıt ücreti 30,21 €, genel ETS kodunda 0208; EMAI özelinde kullanımı yazmıyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td><Em id="ediss">EDISS</Em></td><td>{req}</td><td>TOEFL 93 / 4,5 (bölümler 4), IELTS 6,5. Home Edition kabul edilmiyor.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="cybersure">CYBERSURE</Em></td><td>{req}</td><td>TOEFL 92 / her bölüm 4,5, IELTS 6,5. Home Edition 2027'de kabul.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="aiss">AISS</Em></td><td>{req}</td><td>TOEFL 92 / 4 (her bölüm 4), IELTS 6,5 (Online dahil).</td><td>{must} Tallinn Üniversitesi DI kodu <b>0449</b> ile çevrimiçi gönderilmeli.</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="codas">CoDaS</Em></td><td>{req}</td><td>TOEFL 92 / 4,5 (yazma 4), IELTS 6,5. Home Edition kabul.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="imlex">IMLEX</Em></td><td>{req}</td><td>TOEFL 92 / 4,5, IELTS 6,5. Home Edition ve MyBest kabul.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="imaging">Imaging</Em></td><td>{req}</td><td>TOEFL 78 / 4,5 (Home Edition kabul), IELTS 6, PTE 59. Türkiye'deki İngilizce lisans sayılmıyor.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="emecs">EMECS</Em></td><td>{req}</td><td>TOEFL 95, IELTS 6,5 (her bölüm 6). MOI yetmiyor.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="multicom">MULTICOM</Em></td><td>{req}</td><td>TOEFL 105, IELTS 7,5. Home Edition kabul edilmiyor.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="deai">DEAI</Em></td><td>{notReq}</td><td>Üniversite yazısı kabul, ama sınav belgesi tercih ediliyor. Sınav yolu: TOEFL 72, IELTS 5,5.</td><td>— Başvuru el kitabında ULB TOEFL ETS kodu <b>0550</b>.</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="mir">MIR</Em></td><td>{notReq}</td><td>Tamamen İngilizce lisans için üniversite yazısı (mezuniyet 3 yıldan yeniyse). Sınav yolu: TOEFL 90.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="ifros">IFROS</Em></td><td>{notReq}</td><td>Lisans %100 İngilizceyse resmi yazı yetiyor. Sınav yolu: TOEFL 72–94; Home Edition yok.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="maths-disc">MATHS-DISC</Em></td><td>{notReq}</td><td>İngilizce lisans için resmi yazı yetiyor. Sınav yolu: TOEFL 80.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="cde">CDE</Em></td><td>{notReq}</td><td>En az dört dönem İngilizce okunmuş program için kurum yazısı yetiyor (veya Duolingo dahil B2/C1).</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="smaccs">SMACCS</Em></td><td>{notReq}</td><td>İngilizce okunmuş derece için üniversite yazısı "genelde" kabul. Sınav yolu: TOEFL 90, IELTS 6,5.</td><td>{must} TOEFL verirsen sonuç doğrudan UMONS'a gitmeli, kod <b>C194</b>.</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="ipcv-ai">IPCV ai</Em></td><td>{notReq}</td><td>Tamamen İngilizce lisans için resmi üniversite yazısı kabul. Sınav yolu: TOEFL 90, IELTS 6,5 (alt ≥ 6).</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="re-play">RE_PLAY</Em></td><td>{notReq}</td><td>Programdan önceki 2 yıl içinde %100 İngilizce mezuniyet için resmi yazı kabul. Sınav yolu: TOEFL 80 / 4,0 (bölümler 4,0), IELTS 6,0 (bölümler 6,0), DET 110.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="neurodata">NeuroData</Em></td><td>{unclear("Çelişkili")}</td><td>13 Kasım kontrolünde çelişki sürdü: şartlar/SSS sayfası İngilizce dereceyi muaf sayıyor, online başvuru sayfası sınavı zorunlu yazıyor. Sınav yolu: TOEFL 85, IELTS 6,5.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="cybermacs">CyberMACS</Em></td><td>{req}</td><td>TOEFL 92 (yazma ≥ 22; 2024'te Home Edition kabul, MyBest yok), PTE 67 (yazma ≥ 54), CAE/CPE A–C. IELTS listede yok; Türkiye'deki İngilizce lisans muaf değil.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
              <tr><td><Em id="cyberus">CYBERUS</Em></td><td>{unclear("Belirsiz")}</td><td>2025'te dil belgesi mülakattan sonra, seçilenlerden isteniyordu; 2027 yeni adla dönecek. TOEFL 72, IELTS 5,5.</td><td>{unknown}</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Kısacası TOEFL, Türkiye'de Özyeğin (M.Sc.) dışında her okulda (bazılarında yerine YDS), yurt dışında ise İngilizce lisansı saymayan programlarda gerekiyor. ETS raporunu açıkça isteyen yerler Bilkent (0620), Koç (0163), RWTH (RWTHonline yüklemesi + çevrimiçi doğrulama / GRE için kod 8504), AISS (Tallinn DI 0449) ve TOEFL verirsen SMACCS (C194); ODTÜ (0692) ve TUM (7806) kodla doğrulama kullanıyor.
        </p>

        <h3>Önerim: 4 rapor</h3>
        <ol>
          <li><b>ODTÜ, 0692.</b> İngilizce lisansı saymıyor, YDS ve IELTS'i almıyor; yalnızca TOEFL, PTE ya da ODTÜ'nün kendi sınavı EPE geçiyor. Bahar başvurusu 23 Kasım – 18 Aralık 2026.</li>
          <li><b>Bilkent, 0620.</b> Resmi puanı açıkça ETS'den istiyor. Bahara yetişmedi ama güz 2027 başvurusunda aynı puan geçerli olacak; şimdi gönderirsen 25 $ ödemezsin.</li>
          <li><b>Koç, 0163</b> (5 Aralık bahar son günü), başvurmayı düşünüyorsan. ETS dizininde Koç Üniversitesi <b>0163</b> ile kayıtlı; Koç'un uluslararası SSS sayfası GRE için 0668 yazsa da ETS dizininde 0668 Meksika'daki başka bir kuruma ait görünüyor. Bu nedenle alıcı eklerken listeden kurum adını "Koc University" olarak kontrol et, emin olamazsan Koç Fen Bilimleri Enstitüsü'ne sor.</li>
          <li><b>RWTH, 8504</b>, Almanya'da RWTH'nin İngilizce programlarından birini (Data Science, SSE, Media Informatics, HCIS) düşünüyorsan (not: resmi rehber 8504 kodunu özellikle GRE için ve çevrimiçi doğrulamayı tüm testler için anıyor). Yoksa dördüncü hakkı AISS (0449), TUM (7806), PoliTo (C285) ya da EMAI'ye (UPF 0208) ver.</li>
        </ol>
        <p>
          Sabancı, Boğaziçi, İTÜ, Hacettepe, GSÜ, Özyeğin ve uni-assist üzerinden başvurulan Alman okullarına ücretsiz hak harcama: yüklediğin belgeyle yetiniyorlar ya da hiç istemiyorlar. Hakkı boş bırakmak da bir seçenek; sonradan gereken her okul için 25 $ ödersin.
        </p>

        <h3>Sınavdan önce iki kontrol</h3>
        <ul>
          <li>
            <b>Sınav yeri:</b> ÖSYM kuralına göre Türkiye'de girilen TOEFL'ın Türk okullarında sayılması için sınavın <b>devlet üniversitesine ait binada</b> yapılması gerekiyor. ODTÜ, Koç, İTÜ, Bilkent (doktora), Özyeğin ve Sabancı bunu açıkça yazıyor; Sabancı özel test merkezlerini ve vakıf üniversitelerini kabul etmediğini de söylüyor. Sınav yerin özel bir merkezse puanın yurt dışında geçer ama Türk üniversitelerinde geçmeyebilir.
          </li>
          <li>
            <b>MyBest:</b> ODTÜ, Bilkent, Sabancı ve Koç farklı sınavların en iyi bölümlerini birleştiren MyBest puanını kabul etmiyor. Eşiği tek oturumda geçmen gerekiyor. Boğaziçi her bölümde 4,5 istiyor.
          </li>
        </ul>
      </>
    ),
    unverified: [
      "Koç'un GRE kodu çelişkisi: Koç uluslararası başvuru SSS sayfası GMAT/TOEFL için 0163, GRE için 0668 yazıyor; resmi ETS DI dizininde ise 0163 Koc University iken 0668 Meksika'daki başka bir üniversiteye (University Auto De Durango Cculiacan) çıkıyor. Fen Bilimleri sayfası kod yazmıyor.",
      "ODTÜ'nün lisansüstü başvuruda ETS raporunu zorunlu tutup tutmadığı: YDYO sayfası 0692 kodunu ve ETS doğrulamasını yazıyor; başvuru aşamasında yükleme/kayıt ayrıntısı için FBE duyurusu esas alınır.",
      "RWTH 8504 kodu GRE sayfasında doğrulandı; dil belgelerinde ise RWTHonline yükleme + çevrimiçi doğrulama esası geçerli ('asıl TOEFL raporu ETS'den gelmeli' ve Bonn b-it 404 bağlantısı eski özetten).",
      "UPF'nin 0208 kodu UPF'nin genel ETS kurumsal listesinde görünüyor; EMAI'nin kendi sayfasında ve Cloudflare korumalı UPF genel şart sayfasında bu kodun EMAI başvurusu için kullanımı doğrulanmadı.",
      "TU Wien (ETS DI 4465), JKU, WU, Padova, Sapienza, UniBo, Pisa ile ayrı ETS kodu belirtmeyen Erasmus Mundus programlarının (AISS Tallinn DI 0449, DEAI ULB 0550 ve SMACCs UMONS C194 dışında) resmi ETS raporu isteyip istemediği açıkça teyit edilmedi.",
      "TOBB ETÜ başvuru sayfasında ETS DI kodu 0453 veya doğrudan resmi rapor gönderimi zorunluluğu yazmıyor (Hacettepe ve GSÜ ise sisteme belge yükleme istiyor).",
    ],
    sources: [
      { label: "ETS – Sending your TOEFL iBT scores", url: "https://www.ets.org/toefl/test-takers/ibt/scores/send-scores.html" },
      { label: "ETS – TOEFL iBT Destinations Search", url: "https://www.ets.org/toefl/test-takers/ibt/where-to-study/destinations-search.html" },
      { label: "ODTÜ YDYO – TOEFL iBT Center (kod 0692)", url: "https://ydyom.metu.edu.tr/en/toefl-ibt-center" },
      { label: "ODTÜ ÖİDB – İngilizce sınav denklik tablosu", url: "https://oidb.metu.edu.tr/en/equivalence-table-english-language-exams-recognized-metu-undergraduate-and-graduate-students" },
      { label: "Bilkent MFBE – Application Requirements & Dates", url: "https://mfbe.bilkent.edu.tr/?page_id=17" },
      { label: "Koç GSSE – Application Requirements", url: "https://gsse.ku.edu.tr/en/application/application-requirements/" },
      { label: "Sabancı – Graduate Applications Requirements 2026-27", url: "https://www.sabanciuniv.edu/en/academic/admissions/graduate-applications-requirements" },
      { label: "Boğaziçi – Lisansüstü Programlara Başvuru Belgeleri", url: "https://adaylar.bogazici.edu.tr/tr-TR/Sayfa/BasvuruBelge/Lisansustu" },
      { label: "İTÜ – T.C. vatandaşı lisansüstü başvuruları", url: "https://www.sis.itu.edu.tr/onkayitlar/lisansustu/basvuru/tc-vatandasi.php" },
      { label: "Hacettepe FBE – 2026-27 Güz Başvuru Koşulları (PDF)", url: "https://fs.hacettepe.edu.tr/fenbilimleri/dosyalar/basvuru_kontenjan_kesinkayit/26-27guzbasvurukosullari25.pdf" },
      { label: "GSÜ FBE – Yüksek Lisans Programları", url: "https://fbe.gsu.edu.tr/tr/basvuru/yuksek-lisans-programlari" },
      { label: "TOBB ETÜ FBE – Başvuru Bilgileri", url: "https://www.etu.edu.tr/tr/enstitu/fen-bilimleri-enstitusu/basvuru-bilgileri" },
      { label: "Özyeğin FBE – Application and Admission", url: "https://www.ozyegin.edu.tr/en/graduate-school-engineering-and-science/application-and-admission" },
      { label: "uni-assist – Language certificates", url: "https://www.uni-assist.de/en/how-to-apply/plan-your-application/language-certificates/" },
      { label: "Freiburg – M.Sc. Computer Science", url: "https://www.tf.uni-freiburg.de/en/study-programs/computer-science/m-sc-computer-science" },
      { label: "FU Berlin – Foreign language admission requirements", url: "https://www.fu-berlin.de/en/studium/bewerbung/master/konsekutive-masterstudiengaenge/sprachliche-zugangsvoraussetzungen/index.html" },
      { label: "Goethe GSEFM – Admission requirements", url: "https://www.gsefm.eu/applicants/requirements-and-deadlines.html" },
      { label: "Passau – English as an admission requirement", url: "https://www.uni-passau.de/en/apply/requirements-for-study/english" },
      { label: "Passau – M.Sc. Computer Science FAQ", url: "https://www.uni-passau.de/en/msc-computer-science/faq-application-msc-computer-science" },
      { label: "RPTU Matematik – M.Sc. application", url: "https://math.rptu.de/en/studies/study-programmes/msc/application-master" },
      { label: "RWTH – GRE Requirements (ETS kodu 8504, PDF)", url: "https://www.rwth-aachen.de/global/show_document.asp?id=aaaaaaaacuuhvtx" },
      { label: "RWTH – Language requirements overview (ÜPO PDF)", url: "https://www.rwth-aachen.de/global/show_document.asp?id=aaaaaaaaabpixuo&download=1" },
      { label: "Saarland Informatics Campus – Application Guide", url: "https://saarland-informatics-campus.de/en/studium-studies/master-english/application-guide/" },
      { label: "KIT International – FAQ (TOEFL kodu 0683)", url: "https://www.intl.kit.edu/istudies/7392.php" },
      { label: "TH Deggendorf – Language requirements (04.11.2026, PDF)", url: "https://www.th-deg.de/Studieninteressierte/Bewerbung/language_requirements_German-English_DEG.pdf" },
      { label: "TU Braunschweig – Data Science admission regulations (PDF)", url: "https://www.tu-braunschweig.de/fileadmin/Redaktionsgruppen/Fakultaeten/FK1/Data_Science/Admission_Regulations_Master_Data_Science_en_web.pdf" },
      { label: "TUM – Mathematics in Data Science (FPSO § 36)", url: "https://www.tum.de/en/studies/degree-programs/detail/mathematics-in-data-science-master-of-science-msc" },
      { label: "CyberMACS – Admission requirements (TOEFL 92 / PTE 67)", url: "https://cybermacs.eu/admission-requirements-and-documents/" },
      { label: "AISS – English language requirements (DI 0449)", url: "https://aissprogram.eu/english-language-requirements/" },
      { label: "DEAI – Application manual (ULB TOEFL 0550, PDF)", url: "https://deai.ulb.be/files/application_manual_deai.pdf" },
      { label: "JKU – Language Proficiency in English", url: "https://www.jku.at/en/degree-programs/students/start-your-studies/proof-of-language-proficiency/language-proficiency-in-english/" },
      { label: "IPCV ai – Admission criteria", url: "https://ipcv.eu/application-and-selection/application/" },
      { label: "RE_PLAY – Admissions and Requirements", url: "https://replaymasters.eu/admissions-and-requirements.html" },
      { label: "NeuroData – Online application", url: "https://www.neurodata-master.org/online-application" },
      { label: "Pisa Bilgisayar Bölümü – Degrees offered in English (MOI kuralı)", url: "https://didattica.di.unipi.it/en/internazionale/degrees-offered-in-english/" },
      { label: "Pisa CLI – Certificazioni internazionali (Equipollenze, 05.08.2025)", url: "https://www.cli.unipi.it/certificazioni-internazionali" },
      { label: "TU Berlin – English proficiency FAC IV", url: "https://www.tu.berlin/en/eecs/academics-teaching/study-offer/masters-programs/english-proficiency-fac-iv-masters-programs" },
      { label: "Boğaziçi – Senato tarafından kabul edilen dil yeterlik sınavları (DOCX)", url: "https://mediastore.cc.bogazici.edu.tr/web/userfiles/files/Assets/Documents/Dosyalar/senato_tarafindan_kabul_edilen_dil_yeterlik_sinavlari.docx" },
      { label: "MULTICOM – How to apply", url: "https://multicom-em.eu/how-to-apply/" },
    ],
  },
];
