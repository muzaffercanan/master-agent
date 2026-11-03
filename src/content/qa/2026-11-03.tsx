// Questions asked on 3 Nov 2026. Legal texts (EU directive, German and Italian law, Austrian
// migration portal) were read in full; the other countries come from search excerpts of their
// immigration offices' pages, marked "özet" in the table.
import { Link } from "react-router-dom";
import type { QaEntry } from "./index";

/** How a row was checked: official page read in full, search excerpt of an official page, or not confirmed. */
function Src({ k }: { k: "resmi" | "ozet" | "yok" }) {
  if (k === "resmi") return <span className="pill kesin" title="Resmi sayfa okundu">resmi</span>;
  if (k === "ozet") return <span className="pill tahmin" title="Resmi sayfanın arama özeti okundu; sayfanın kendisi açılamadı">özet</span>;
  return <span className="pill na" title="Resmi kaynaktan teyit edilemedi">doğrulanamadı</span>;
}

const yes = <b className="qa-yes">Evet</b>;
const no = <b className="qa-no">Hayır</b>;
const maybe = (t: string) => <b className="qa-maybe">{t}</b>;

/** Erasmus Mundus program detail page in the app. */
function Em({ id, children }: { id: string; children: string }) {
  return <Link to={`/burs/erasmus-mundus/${id}`}>{children}</Link>;
}

export const QA_2026_11_03: QaEntry[] = [
  {
    id: "erasmus-mundus-sonrasi-is",
    q: "Erasmus Mundus sonrası Avrupa'da çalışma imkânları nasıl? Böyle bir olanak var mı, programdan programa, ülkeden ülkeye değişir mi?",
    topic: "Erasmus Mundus",
    asked: "2026-11-03",
    checked: "2026-11-03",
    short:
      "Var. Burs geri dönme şartı koymuyor. AB kuralına göre öğrenci oturum iznini veren ülke, mezuna iş aramak için en az 9 ay kalma izni vermek zorunda. Süre ülkeye göre değişiyor: Almanya 18 ay, Finlandiya 2 yıl, İspanya 24 ay (ama bu sürede çalışılamıyor), çoğu ülke 12 ay. Programa göre de değişiyor: hak genellikle son yılını geçirdiğin ülkede doğuyor ve hareketlilikle geçtiğin ülkenin bu hakkı tanıması zorunlu değil. Hollanda, nerede okursan oku, Erasmus Mundus mezunlarına 1 yıllık arama izni veriyor.",
    body: () => (
      <>
        <h3>Temel kurallar</h3>
        <ul>
          <li><b>Geri dönme zorunluluğu yok.</b> Avrupa Komisyonu'nun 2025 bilgilendirme sunumu bunu bursun avantajları arasında sayıyor.</li>
          <li>
            <b>AB kuralı (Direktif 2016/801, madde 25):</b> öğrenci oturum iznini veren ülke, mezun olduğunda iş aramak veya şirket kurmak için sana <b>en az 9 ay</b> oturum izni vermek zorunda. Ülkeler şu ek şartları koyabiliyor:
            <ul>
              <li>Asgari bir derece seviyesi (en fazla yüksek lisans).</li>
              <li>İzin bitmeden en az 30 gün önce başvurma.</li>
              <li>3 ay sonra iş bulma şansının gerçek olduğunu kanıtlama.</li>
              <li>Aranan işin eğitim seviyene uygun olması.</li>
            </ul>
          </li>
          <li><b>Erasmus Mundus için kilit nokta (madde 25/9):</b> öğrenci hareketliliğiyle (madde 31) geçtiğin "ikinci" ülkeler bu hakkı vermek zorunda değil; isterlerse veriyorlar. Almanya veriyor: yasası, hareketlilikle okuyanları (§16c) da açıkça sayıyor.</li>
          <li>Danimarka ve İrlanda bu direktife bağlı değil; Norveç AB üyesi değil. Üçünün de kendi kuralı var.</li>
        </ul>

        <h3>Ülke ülke mezuniyet sonrası iş arama izni</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Ülke</th><th>Süre</th><th>Ararken çalışabilir misin?</th><th>Şart / not</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td>Almanya</td><td className="num">18 ay</td><td>{yes}. Yasa kısıtlamıyor.</td><td>Almanya'da okuyarak mezun olmuş olmalısın; öğrenci izni (§16b) veya hareketlilik (§16c) fark etmiyor. Geçimini kanıtlaman gerekiyor. Uzatılamıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Avusturya</td><td className="num">12 ay</td><td>{maybe("Yazmıyor")}</td><td>Öğrenci izni bu süre için uzatılıyor. Bu sürede eğitimine uygun bir iş teklifi alırsan, işgücü piyasası testi olmadan Kırmızı-Beyaz-Kırmızı Kart alabilirsin; maaş yerel yeni mezun seviyesinde olmalı.</td><td><Src k="resmi" /></td></tr>
              <tr><td>İtalya</td><td className="num">9–12 ay</td><td>{maybe("İş bulunca izne çevrilir")}</td><td>Derece İtalya'da alınmış olmalı. İş bulma merkezine (Centro per l'Impiego) kayıt ve geçim kanıtı gerekiyor. Uzatılamıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>Finlandiya</td><td className="num">2 yıla kadar</td><td>{yes}. Kısıtsız, alandan bağımsız.</td><td>Mezuniyetten sonraki 5 yıl içinde, yurt dışından da başvurulabiliyor. Süre üç parçaya bölünebiliyor. Ayda en az 800 € geçim istiyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Hollanda</td><td className="num">12 ay</td><td>{yes}. Çalışma izni gerekmiyor.</td><td><b>Hollanda'da okumuş olman şart değil:</b> son 3 yılda Erasmus Mundus ortak yüksek lisansını bitirenler de başvurabiliyor. Nuffic'ten diploma değerlendirmesi gerekiyor. Sonra daha düşük maaş eşiğiyle "highly skilled migrant" iznine geçilebiliyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Belçika</td><td className="num">12 ay</td><td>{yes}. Her işverende kısıtsız.</td><td>Belediyeye, öğrenci izni bitmeden en az 15 gün önce başvuruluyor. Programının bir kısmını Belçika'da okuyan AB programı mezunları da uygun olabiliyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Fransa</td><td className="num">12 ay, yenilenmez</td><td>{maybe("Koşullu")}</td><td>Hareketlilik öğrencisi kartı (étudiant-programme de mobilité) olanlar da başvurabiliyor. Başvuru öğrenci kartı bitmeden önceki 2 ay içinde yapılıyor; Fransız diploması varsa 4 yıl içinde yurt dışından da yapılabiliyor. Özete göre bu sürede ancak eğitimle ilgili ve aylık brütü 2.800,53 €'yu aşan bir işte çalışılabiliyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>İsveç</td><td className="num">12 ay</td><td>{maybe("Önce izin başvurusu")}</td><td>Programın tamamını bitirmiş olmalısın; başvuru öğrenci izni bitmeden yapılıyor. İş bulunca çalışma izni başvurusu yapmadan işe başlanamıyor. Kurallar 11 Haziran 2026'da sıkılaştı.</td><td><Src k="ozet" /></td></tr>
              <tr><td>İspanya</td><td className="num">24 ay</td><td>{no}. İş bulunca ayrı izin gerekiyor.</td><td>En az lisans derecesi gerekiyor. Başvuru öğrenci izninin bitişinden önceki 60 gün içinde yapılıyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Estonya</td><td>Ayrı izin yok</td><td>{yes}</td><td>Öğrenci izni bittikten sonra 270 gün daha kalınabiliyor ve bu sürede çalışılabiliyor. İş bulunca çalışma iznine geçiliyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Norveç (AB dışı)</td><td className="num">12 ay</td><td>{yes}. Tam veya yarı zamanlı; serbest meslek yok.</td><td>Derece Norveç'te tamamlanmış olmalı. Ayda yaklaşık 28.448 NOK geçim istiyor.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Danimarka (direktif dışı)</td><td className="num">3 yıla kadar</td><td>{maybe("Sınırlı")}</td><td>Devlet onaylı programlar için geçerli. Çalışma süresi öğrencilikteki kadar; kaynaklar saat sınırında çelişiyor. Ayrıca "Establishment Card" yolu var.</td><td><Src k="ozet" /></td></tr>
              <tr><td>Portekiz</td><td className="num">1 yıl (?)</td><td>—</td><td>Yalnızca haber ve blog kaynakları bulundu.</td><td><Src k="yok" /></td></tr>
              <tr><td>Slovenya, Hırvatistan, Macaristan, Çekya, Yunanistan, Lüksemburg</td><td className="num">en az 9 ay</td><td>—</td><td>Direktif gereği en az 9 ay olmalı; bu ülkelere bu oturumda bakılmadı.</td><td><Src k="yok" /></td></tr>
            </tbody>
          </table>
        </div>

        <h3>Programdan programa neden değişiyor?</h3>
        <p>
          Erasmus Mundus'ta her yıl ya da dönem başka bir ülkedesin. İş arama hakkı genellikle mezun olduğun sırada oturum iznin olan ülkede, yani son yılını ve tezini geçirdiğin ülkede doğuyor. Hangi ülkede bitireceğin programa ve seçtiğin yola (track) bağlı. Aşağıdaki liste uygulamadaki Erasmus Mundus kayıtlarından alındı.
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>Son yıl / son dönem ülkeleri</th><th>Not</th></tr></thead>
            <tbody>
              <tr><td><Em id="codas">CoDaS</Em></td><td>Finlandiya, Almanya (TU Braunschweig), İspanya, Portekiz veya Fransa</td><td>Almanya yolu: 18 ay</td></tr>
              <tr><td><Em id="multicom">MULTICOM</Em></td><td>3. dönem Almanya (FAU); tez istenen yerde</td><td>Almanya'da bitirirsen 18 ay</td></tr>
              <tr><td><Em id="maths-disc">MATHS-DISC</Em></td><td>İtalya, Almanya, Portekiz, Fransa (ve Ukrayna)</td><td></td></tr>
              <tr><td><Em id="emecs">EMECS</Em></td><td>Almanya, İtalya, Norveç veya BK (Southampton)</td><td>BK yolu AB dışı</td></tr>
              <tr><td><Em id="cybermacs">CyberMACS</Em></td><td>2. yıl Almanya (SRH Berlin) veya Kuzey Makedonya</td><td>1. yıl İstanbul; Kuzey Makedonya yolu AB dışı</td></tr>
              <tr><td><Em id="ediss">EDISS</Em></td><td>2. yıl İsveç, İspanya veya İtalya</td><td>İspanya'da 24 ay ama çalışma izni ayrı</td></tr>
              <tr><td><Em id="deai">DEAI</Em></td><td>3. dönem Avusturya, İtalya veya Fransa; 4. dönem tez</td><td></td></tr>
              <tr><td><Em id="emai">EMAI</Em></td><td>İspanya, İtalya, Hollanda veya Slovenya</td><td></td></tr>
              <tr><td><Em id="aiss">AISS</Em></td><td>4. dönem Estonya, Portekiz veya Finlandiya</td><td>Finlandiya yolu: 2 yıl</td></tr>
              <tr><td><Em id="imaging">Imaging</Em></td><td>2. yıl İsveç veya Finlandiya</td><td></td></tr>
              <tr><td><Em id="cybersure">CYBERSURE</Em></td><td>Norveç, Finlandiya, Danimarka, Estonya, Fransa, İsveç veya Avusturya</td><td>Yola göre çok farklı</td></tr>
              <tr><td><Em id="mir">MIR</Em></td><td>2. yıl Norveç, İspanya veya Portekiz</td><td></td></tr>
              <tr><td><Em id="ifros">IFROS</Em></td><td>3. dönem Hırvatistan veya Macaristan; tez üçünden birinde</td><td></td></tr>
              <tr><td><Em id="smaccs">SMACCs</Em></td><td>3. dönem İspanya veya Finlandiya</td><td></td></tr>
              <tr><td><Em id="cde">CDE</Em></td><td>2. yıl Fransa veya Çekya</td><td></td></tr>
              <tr><td><Em id="cyberus">CYBERUS</Em></td><td>2. yıl Belçika veya Lüksemburg</td><td></td></tr>
              <tr><td><Em id="imlex">IMLEX</Em></td><td>3. dönem Japonya, 4. dönem tez</td><td>Tezin yerine bağlı</td></tr>
              <tr><td><Em id="neurodata">NeuroData</Em></td><td>İsrail, Portekiz, Finlandiya, İtalya, Hollanda veya Hırvatistan</td><td></td></tr>
            </tbody>
          </table>
        </div>
        <p className="callout warn">
          Ortak derece (joint degree) birkaç ülkenin üniversitesinin ortak diploması. "Derece bu ülkede alınmış olmalı" diyen ülkelerin (İtalya, Norveç, İsveç) ortak dereceyi nasıl saydığını bulamadım. Son yılını geçireceğin ülkenin göç dairesine bunu programın ilk yılında sor.
        </p>

        <h3>İş bulunca</h3>
        <ul>
          <li>Arama izni bir köprü. İş bulunca çalışma iznine geçiyorsun: AB Mavi Kart, Avusturya'da Kırmızı-Beyaz-Kırmızı Kart, Hollanda'da kalifiye göçmen izni gibi.</li>
          <li>Almanya'da 2026 Mavi Kart maaş eşiği 50.700 €. Son 3 yılda mezun olanlar ve BT uzmanları için indirimli eşik 45.934,20 €. Bu iki sayı üçüncü taraf kaynaklardan; resmi sayfadan doğrulamadım.</li>
        </ul>

        <h3>Gerçekte ne oluyor?</h3>
        <p>
          Avrupa Komisyonu adına yapılan Erasmus Mundus mezun anketine (2022/23) göre:
        </p>
        <ul>
          <li>Mezuniyetten hemen sonra mezunların yaklaşık yarısı, okudukları ülkelerden birinde yaşıyor. 11 yıl sonra bu oran altıda bire iniyor.</li>
          <li>İlk 6 ayda mezunların %40'ı işe başlamış, %23'ü okumaya devam etmiş.</li>
          <li>İlk 6 ayda iş bulamayanların en sık söylediği ikinci neden vize ve çalışma izni sorunları; bu sorun en çok AB'de iş arayanlarda görülüyor.</li>
        </ul>

        <h3>Senin için</h3>
        <ul>
          <li><b>Ana hedefin Almanya ise:</b> son yılı Almanya'da geçen bir yol seç: CoDaS'ta 2. yıl Braunschweig, MULTICOM'da 3. dönem FAU, CyberMACS'te 2. yıl SRH Berlin. Böylece 18 aylık arama izni alırsın; Alman yasası hareketlilikle okuyanları da kapsıyor. MATHS-DISC (Wuppertal) ve EMECS'te (Kaiserslautern) de Alman ortak var, ama hangi yılın orada geçtiği uygulamadaki kayıtta yazmıyor.</li>
          <li><b>Program seçerken</b> yalnızca okula değil, son yılı hangi ülkede geçireceğine bak. Yol seçimi çoğu programda ilk yılın sonunda yapılıyor.</li>
          <li><b>Para:</b> arama izinlerinin çoğu geçim kanıtı istiyor (Almanya, Finlandiya ayda 800 €, Norveç). Burs mezuniyetle bitiyor; bu birikimi kendin karşılaman gerekecek.</li>
          <li><b>Zamanlama:</b> başvuru çoğu ülkede öğrenci iznin bitmeden yapılmalı (Fransa son 2 ay, Belçika en geç 15 gün önce). Son dönemin başında o ülkenin kuralını öğren.</li>
          <li><b>Hollanda yedek yol:</b> Erasmus Mundus diploman, Hollanda'da okumamış olsan bile 3 yıl içinde 1 yıllık arama izni için yeterli görünüyor; başvurmadan önce IND'den teyit et.</li>
        </ul>
      </>
    ),
    unverified: [
      "Finlandiya, Hollanda, Belçika, Fransa, İsveç, İspanya, Estonya, Norveç ve Danimarka satırları resmi göç dairesi sayfalarının arama özetinden; sayfaların kendisi açılmadı.",
      "Hollanda: Erasmus Mundus mezunlarının Hollanda'da okumadan arama yılı alabildiği IND form ve rehberlerinin özetinden. Güncel IND sayfasında teyit edilmeli.",
      "Fransa: arama izni sırasındaki çalışma koşulu (eğitimle ilgili iş, aylık brüt 2.800,53 €) yalnızca özetten; netleştirilmeli.",
      "İtalya: yasa metni (TUI madde 39-bis.1) Brocardi'deki kopyadan okundu, Normattiva'dan değil. Ortak derecenin 'İtalya'da alınmış' sayılıp sayılmadığı bilinmiyor.",
      "Avusturya: 12 aylık arama süresinde çalışılıp çalışılamayacağı migration.gv.at sayfasında yazmıyor.",
      "Portekiz: yalnızca haber ve blog kaynakları; resmi AIMA sayfası bulunamadı.",
      "Slovenya, Hırvatistan, Macaristan, Çekya, Yunanistan ve Lüksemburg'a bakılmadı.",
      "Hareketlilikle geçilen ülkelerin (madde 25/9) iş arama hakkı tanıyıp tanımadığı yalnızca Almanya (resmi) ve Belçika (özet) için kontrol edildi.",
      "Almanya Mavi Kart 2026 eşikleri (50.700 € / 45.934,20 €) üçüncü taraf kaynaklardan.",
      "'Geri dönme zorunluluğu yok' bilgisi Komisyon'un bir bilgilendirme sunumundan; EACEA burs sözleşmesi okunmadı.",
      "Program tablosundaki ülkeler uygulamanın Erasmus Mundus kayıtlarından; bu soru için program sayfaları yeniden açılmadı.",
    ],
    sources: [
      { label: "EUR-Lex – Direktif (AB) 2016/801, madde 25 ve 31", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016L0801" },
      { label: "Almanya – § 20 AufenthG", url: "https://www.gesetze-im-internet.de/aufenthg_2004/__20.html" },
      { label: "Almanya – § 4a AufenthG", url: "https://www.gesetze-im-internet.de/aufenthg_2004/__4a.html" },
      { label: "Avusturya – migration.gv.at, Graduates", url: "https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/graduates/" },
      { label: "İtalya – TUI madde 39-bis.1 (Brocardi)", url: "https://www.brocardi.it/testo-unico-immigrazione/titolo-v/capo-ii/art39bis1.html" },
      { label: "Finlandiya – Migri, Seeking work after graduation", url: "https://migri.fi/en/seeking-work-after-graduation-or-completion-of-research" },
      { label: "Hollanda – IND, Orientation year form 7523", url: "https://ind.nl/en/forms/7523.pdf" },
      { label: "Belçika – DOFI, Search year after higher studies", url: "https://dofi.ibz.be/en/themes/third-country-nationals/study/search-year-after-higher-studies" },
      { label: "Fransa – Service-Public, Recherche d'emploi/création d'entreprise", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17319?lang=en" },
      { label: "İsveç – Migrationsverket, Look for work after studies", url: "https://www.migrationsverket.se/en/you-want-to-extend/study/look-for-work-after-completing-your-studies-in-sweden.html" },
      { label: "İspanya – Hoja 20, búsqueda de empleo", url: "https://www.inclusion.gob.es/en/web/migraciones/w/20.-autorizacion-de-residencia-para-busqueda-de-empleo-o-inicio-de-proyecto-empresarial" },
      { label: "Estonya – PPA, residence permit expiry", url: "https://www.politsei.ee/en/instructions/residence-permit-for-study-for-a-foreigner/residence-permit-expires-or-is-revoked" },
      { label: "Norveç – UDI, Job seekers", url: "https://www.udi.no/en/want-to-apply/work-immigration/job-seekers/" },
      { label: "Danimarka – SIRI, 3 years job seeking", url: "https://nyidanmark.dk/pl-PL/You-want-to-apply/Study/Study---job-seeking/Study---3-years-job-seeking" },
      { label: "Avrupa Komisyonu – Erasmus Mundus bilgilendirme sunumu (Ocak 2025, PDF)", url: "https://erasmus-networks.ec.europa.eu/system/files/2025-02/02b%20-%20Erasmus%20Mundus%20Pakistan%20-%20Mauritius%20E%2B%20infosession%20-2025-01-20.pdf" },
      { label: "Erasmus Mundus Graduate Impact Survey 2022/23 (PDF)", url: "https://erasmus-networks.ec.europa.eu/system/files/2024-05/EMA-GIS%202023_final%20version_May24.pdf" },
    ],
  },
];
