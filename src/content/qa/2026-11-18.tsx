// Questions asked on 18 Nov 2026. Read in full on 18 Nov: Waterloo's graduate references page,
// Reading's references help page, Stanford's graduate recommendations page, Ontario Tech's letters of
// recommendation page and the DAAD scholarship database entry for the study scholarship (50026200).
// Oxford's referee page returned 403; its rule is from a search excerpt. Program rules come from the
// atlas records (school files and data/scholarships/*.json), read on the dates in their verifiedAt.
import { Link } from "react-router-dom";
import type { QaEntry } from "./index";
import { U } from "./links";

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

export const QA_2026_11_18: QaEntry[] = [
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
              <tr><td>DAAD Study Scholarship (atlasta yok)</td><td>Bir güncel mektup, üniversite hocasından, DAAD formunda</td><td>DAAD'ın kendi bursunda işveren mektubu geçmiyor.</td><td><Src k="resmi" /></td></tr>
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
