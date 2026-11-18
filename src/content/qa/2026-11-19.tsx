// Questions asked on 19 Nov 2026. Read in full on 19 Nov: DEAI's news post on the first scholarship
// selection (7 Feb 2026), its tuition fees & scholarships, admission and FAQ pages, the DEAI application
// manual (PDF), the Erasmus+ Programme Guide page on Erasmus Mundus (funding rules), the EACEA EMJM info
// session slides of 20 Jan 2025 (2025 call: max 50 scholarships per project) and OeAD's list of the
// 2025 central-action results (DEAI among the selected EMJMs). BDMA cohort figures come from one former
// student's blog post (third party).
import type { QaEntry } from "./index";
import { Link } from "react-router-dom";

/** How a row was checked: official page read in full, search excerpt or third party, or my own calculation. */
function Src({ k }: { k: "resmi" | "ozet" | "hesap" | "yok" }) {
  if (k === "hesap") return <span className="pill tahmin" title="Resmi rakamlardan ve benim varsayımlarımdan hesap">hesap</span>;
  if (k === "resmi") return <span className="pill kesin" title="Resmi sayfa bugün okundu">resmi</span>;
  if (k === "ozet") return <span className="pill tahmin" title="Resmi sayfa açılamadı; arama özeti veya üçüncü taraf">özet</span>;
  return <span className="pill na" title="Resmi kaynaktan teyit edilemedi">doğrulanamadı</span>;
}

export const QA_2026_11_19: QaEntry[] = [
  {
    id: "deai-3000-basvuru-25-burs",
    title: "DEAI: 3.000 başvuru, 25 burs ne demek?",
    q: "3000'den 25 kişiye Erasmus Mundus bursu verildiği söyleniyor. Bu bütün programlar için yapılan toplam başvuru sayısı mı, yoksa sırf DEAI programı için mi? Bir de farklı kabul tipleri var: tam burs, sadece eğitim bursu, bursuz ücretli. Bunların hepsine toplam mı 25 kişi kabul alıyor?",
    topic: "Erasmus Mundus",
    asked: "2026-11-19",
    checked: "2026-11-19",
    short:
      "İkisi de yalnızca DEAI'ye ait. DEAI'nin Ocak 2026'da kapanan burs turuna yaklaşık 3.000 başvuru geldi ve bunlardan 25 kişi tam Erasmus Mundus bursu aldı. 25, yalnızca tam burslu öğrenci sayısı. Sadece ücreti karşılayan kısmi burs ve bursuz ücretli kabul bu sayının dışında. Bunlar Mart–Mayıs'taki ikinci turda ayrıca veriliyor ve sayıları yayımlanmadı. Yani sınıfın toplamı 25'ten büyük; ama kaç kişi olduğu belli değil.",
    body: () => (
      <>
        <h3>3.000 başvuru kimin?</h3>
        <ul>
          <li>
            <b>Yalnızca DEAI'nin.</b> DEAI konsorsiyumunun 7 Şubat 2026 tarihli duyurusu, Barselona'daki iki günlük seçim toplantısında "close to 3,000 applications" incelendiğini ve ilk alım için 25 burslu öğrenci seçildiğini yazıyor. Duyuru yalnızca DEAI'nin ilk dönemiyle (Güz 2026) ilgili. <Src k="resmi" />
          </li>
          <li>
            <b>Bütün Erasmus Mundus programlarının toplamı değil.</b> Katalogda 200'den fazla program var ve her birinin kendi başvuru portalı, kendi seçimi var. Erasmus Mundus genelinde toplam başvuru sayısı bu duyuruda geçmiyor. <Src k="resmi" />
          </li>
          <li>
            <b>3.000, burs turunun başvurusu.</b> DEAI'de iki ayrı başvuru dönemi var: birincisi Erasmus Mundus bursu için (Ekim–Ocak), ikincisi kendi finansmanıyla ve kısmi bursla okuyacaklar için (Mart–Mayıs). Seçim toplantısı Şubat başında yapıldığına göre 3.000 başvuru birinci dönemin. İkinci döneme yapılan başvurular bu sayıya girmiyor. <Src k="resmi" />
          </li>
          <li>
            Kabaca hesap: 25 / 3.000 ≈ %0,8. Bu bir <b>tam burs oranı</b>, kabul oranı değil; ücretli kabul edilenler bunun dışında. <Src k="hesap" />
          </li>
        </ul>

        <h3>Üç kabul türü ve 25'in hangisi olduğu</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Tür</th><th>Ne karşılanıyor</th><th>Hangi turda</th><th>Kaç kişi</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr>
                <td>Tam DEAI bursu (Erasmus Mundus)</td>
                <td>Katılım bedeli ve sigorta %100 + 24 aya kadar 1.400 €/ay</td>
                <td>1. tur (2027 için son gün 11 Ocak 2027, 12:00 GMT)</td>
                <td className="num"><b>25</b> (2026 ilk alım); 2027 için yayımlanmadı</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td>Kısmi DEAI bursu</td>
                <td>Yalnızca katılım bedeli (öğrenim, kayıt, sigorta); aylık yok</td>
                <td>2. tur, "self-funded and partial grant period" (1 Mart – 15 Mayıs 2027, AB dışı)</td>
                <td className="num">Yayımlanmadı</td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td>Bursuz ücretli kabul</td>
                <td>Hiçbiri. Türk vatandaşı 4.500 €/yıl öder (program ülkesi), partner ülke 9.000 €/yıl</td>
                <td>2. tur</td>
                <td className="num">Yayımlanmadı</td>
                <td><Src k="resmi" /></td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li>
            <b>25, üç türün toplamı değil.</b> Duyuru "25 scholarship holders" diyor; bu yalnızca tam burslular. Ücretler sayfası da akademik olarak seçilip burs alamayanların "self-funded" öğrenci olarak programa davet edildiğini, ders, diploma ve haklar bakımından burslularla aynı olduklarını yazıyor. <Src k="resmi" />
          </li>
          <li>
            <b>Asil ve yedek liste.</b> Kabul sayfasına göre puan sıralamasından bir asil liste ve bir yedek liste çıkıyor, seçilenlerin listesi burs onayı için Avrupa Komisyonu'na gönderiliyor. Bursu alan biri vazgeçerse yedekten biri bursa geçebiliyor. Bu yüzden 25 burs, 25'ten fazla kişiye teklif edilmiş olabilir. <Src k="resmi" />
          </li>
          <li>
            <b>"Kısmi burs" AB bursu değil.</b> Programme Guide, Erasmus Mundus bursunun "yalnızca tam olarak" verilebileceğini yazıyor. Yani aylığı olmayan kısmi burs, AB'nin verdiği Erasmus Mundus bursu olamaz. Benim çıkarımım: bu, konsorsiyumun ücretten vazgeçmesi (ücret muafiyeti). Parasının nereden geldiği sitede yazmıyor. <Src k="hesap" />
          </li>
          <li>
            <b>Sınıfın toplam büyüklüğü yayımlanmadı.</b> DEAI'nin öncülü BDMA için tek kaynak, eski bir öğrencinin blog yazısı: yılda yaklaşık 1.000 başvuru, dönem başına yaklaşık 25 burslu; bir dönemde 24 burslu + 2 ücretli, sonrakinde 25 burslu + 15 ücretli. Bu üçüncü taraf bir anlatım; DEAI için de geçerli olduğunu gösteren resmi bir sayı yok. <Src k="ozet" />
          </li>
        </ul>

        <h3>2027'de de 25 burs olur mu?</h3>
        <ul>
          <li>
            DEAI, 2025 çağrısında fon alan 37 programdan biri (OeAD'nin 2025 sonuç listesi). EACEA'nın 2025 çağrı sunumuna göre bu çağrıda <b>proje başına en fazla 50 burs</b> veriliyor (2024'te 60'tı), artı hedef bölgelerden öğrenciler için en fazla 20 ek burs. Bu bütçe <b>en az 4 dönemi</b> (alımı) karşılamak zorunda. DEAI de 2026–2029 arasında 4 alım planlıyor. <Src k="resmi" />
          </li>
          <li>
            Hesap: 50 ana burs 4 alıma eşit dağılsa dönem başına yaklaşık 12–13 eder. İlk alımda 25 verilmiş olması iki şekilde açıklanabilir: ya 25'in bir kısmı hedef bölgelere ayrılmış ek burslardı, ya da konsorsiyum bursların büyük kısmını ilk yıla koydu. İkincisiyse 2027'de daha az burs olabilir. DEAI'nin sözleşmesindeki burs sayısı ve dağılımı yayımlanmadığı için hangisi olduğunu bilmiyorum. <Src k="hesap" />
          </li>
          <li>
            <b>Ek burslar Türk vatandaşına açık değil.</b> Programme Guide, bu ek bursları Erasmus+'a ortak olmayan üçüncü ülkelere (Afrika, Asya, Latin Amerika gibi hedef bölgeler) ayırıyor. Türkiye Erasmus+ programına katılan bir ülke; yani sen yalnızca ana bursa, en fazla 50'lik havuza girebilirsin. <Src k="resmi" />
          </li>
          <li>
            <b>%10 kuralı.</b> AB kuralı: projenin tüm ömrü boyunca verilen bursların en fazla %10'u aynı uyruktan olabilir (ek burslar hariç). DEAI ise bunu her seçimde uyguluyor ("no more 10% of the selected applicants"). Hesap: 25 burslu bir alımda en fazla 2 Türk; 50 bursun tamamı dağıtılırsa 4 alım boyunca en fazla 5 Türk. <Src k="hesap" />
          </li>
        </ul>

        <h3>Senin için ne anlama geliyor</h3>
        <ol>
          <li>Burs turuna 11 Ocak 2027'ye kadar başvur. Tam burs için tek yol bu.</li>
          <li>
            Burs çıkmazsa Mart–Mayıs'taki ikinci turda kısmi burs ve ücretli kabul için ayrıca başvurman gerekebilir. Birinci turdaki başvurunun ikinci turda kendiliğinden değerlendirilip değerlendirilmediği yazmıyor; <code>deai_admissions@cs.ulb.ac.be</code> adresine sor.
          </li>
          <li>
            Ücretli kabul yıllık 4.500 € + Brüksel ve Barselona'da yaşam masrafı demek. Belçika vizesi için ayda 666 € ödeyebilecek bir kefil (garantör) de gerekiyor. Ayrıntılar <Link to="/burs/erasmus-mundus/deai">DEAI sayfasında</Link>.
          </li>
        </ol>
      </>
    ),
    unverified: [
      "Kısmi burs ve ücretli kabul sayısı: DEAI ne 2026'daki ilk alım için ne de 2027 için yayımlamış. Sınıfın toplam büyüklüğü de yazmıyor.",
      "2027 alımındaki tam burs sayısı ve DEAI'nin AB sözleşmesindeki toplam burs sayısı (en fazla 50 + 20 ek): yayımlanmadı. İlk alımdaki 25'in kaçının ek burs olduğu da bilinmiyor.",
      "Kısmi bursun parasının kimden geldiği (konsorsiyum ücret muafiyeti olduğu benim çıkarımım; Programme Guide AB bursunun yalnızca tam verilebileceğini yazıyor).",
      "Birinci turda burs alamayan ama sıralamaya giren adayın ikinci tur için yeniden başvurması gerekip gerekmediği: ücretler sayfası 'davet edilir' diyor, kabul sayfası ikinci turu ayrı bir başvuru dönemi olarak gösteriyor.",
      "3.000'in tam başvuru sayısı mı, eksik başvurular dahil mi olduğu: duyuru yalnızca 'close to 3,000 applications' diyor.",
      "BDMA'nın dönem başına burslu/ücretli sayıları yalnızca eski bir öğrencinin blog yazısından (üçüncü taraf).",
    ],
    sources: [
      { label: "DEAI – First DEAI Erasmus Mundus scholarship recipients selected (7 Şubat 2026)", url: "https://deai.ulb.be/first-deai-erasmus-mundus-scholarship-recipients-selected/" },
      { label: "DEAI – Tuition fees & scholarships (tam, kısmi, ücretli)", url: "https://deai.ulb.be/home/students/tuition-fees-scholarships/" },
      { label: "DEAI – Admission (seçim, yedek liste, %10 kuralı, iki başvuru dönemi)", url: "https://deai.ulb.be/home/students/admission/" },
      { label: "DEAI – FAQ (program ülkesi: Türkiye dahil)", url: "https://deai.ulb.be/home/learn-more-deai/faq/" },
      { label: "DEAI – Application manual (PDF, üç başvuru dönemi)", url: "https://deai.ulb.be/files/application_manual_deai.pdf" },
      { label: "Erasmus+ Programme Guide – Erasmus Mundus (finansman kuralları)", url: "https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-2/erasmus-mundus" },
      { label: "EACEA – EMJM bilgilendirme sunumu, 20 Ocak 2025 (2025 çağrısı: en fazla 50 + 20 burs)", url: "https://erasmus-networks.ec.europa.eu/system/files/2025-02/02a%20-%20Erasmus%20Mundus%20-%20Mauritius%20E%2B%20infosession%20-2025-01-20.pdf" },
      { label: "OeAD – Ergebnisse der zentralen Aktionen 2025 (DEAI seçilen EMJM'ler arasında)", url: "https://erasmusplus.oead.at/fileadmin/Dokumente/erasmusplus.at/Hochschulbildung/Ergebnisse_Zentrale_Aktionen/Ergebinisse_der_zentralen_Aktionen_2025.pdf" },
      { label: "Üçüncü taraf: eski BDMA öğrencisinin blog yazısı (2023)", url: "https://lorenc1o.github.io/posts/en/BDMA" },
    ],
  },
];
