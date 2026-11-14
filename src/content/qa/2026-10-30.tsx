// Questions asked on 30 Oct 2026. Every figure was read from the page named in `sources`
// on that day unless the row or the `unverified` list says otherwise.
import { Link } from "react-router-dom";
import type { QaEntry } from "./index";
import { P, U } from "./links";

/** How a row was checked: official page read in full, search excerpt of an official page, or not confirmed. */
function Src({ k }: { k: "resmi" | "ozet" | "yok" }) {
  if (k === "resmi") return <span className="pill kesin" title="Resmi sayfa okundu">resmi</span>;
  if (k === "ozet") return <span className="pill tahmin" title="Resmi sayfanın arama özeti okundu; sayfanın kendisi açılamadı">özet</span>;
  return <span className="pill na" title="Resmi kaynaktan teyit edilemedi">doğrulanamadı</span>;
}

const yes = <b className="qa-yes">Evet</b>;
const no = <b className="qa-no">Hayır</b>;
const maybe = (t: string) => <b className="qa-maybe">{t}</b>;

export const QA_2026_10_30: QaEntry[] = [
  {
    id: "istanbul-yurt-burs",
    title: "İstanbul'da yurt ve burs veren okullar",
    q: "İstanbul'da yüksek lisans yapacaksam hangi okullar yurt karşılıyor ve burs veriyor?",
    topic: "Türkiye",
    asked: "2026-10-30",
    checked: "2026-11-13",
    short:
      "Listedeki İstanbul okullarından yurt ile aylık bursu birlikte veren üç vakıf okulu var: Sabancı, Özyeğin ve Koç. Boğaziçi ve İTÜ devlet okulu; aylık burs vermiyorlar, yurtları ücretli ve gelir puanıyla dağıtılıyor. Galatasaray Üniversitesi'nin ise kendi yurdu bulunmuyor; KYK/GSB yoluna bakılıyor.",
    body: () => (
      <>
        <p>
          Bu paketler <b>tam zamanlı tezli yüksek lisans</b> içindir; tezsiz programlarda burs yok. Bursu jüri kabul sırasında verir, otomatik değildir. Rakamlar 2026–27 yılı içindir.
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead>
              <tr><th>Okul</th><th>Ücret</th><th>Aylık burs (tezli YL)</th><th>Yurt</th><th>Kaynak</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><U id="sabanci" /><span className="sub">Vakıf · Tuzla</span></td>
                <td>%100 muafiyet <span className="sub">Liste ücreti 1.499.500 TL/yıl</span></td>
                <td className="num">43.500 TL × 10 ay<span className="sub">TÜBİTAK projesinde en az 47.850 TL; TÜBİTAK 2210 bursluya +5.000 TL</span></td>
                <td><b>Ücretsiz iki kişilik oda.</b> Yurtta kalmayana 10.000 TL/ay ulaşım desteği.<span className="sub">Ayrıca özel sağlık sigortası ve dizüstü bilgisayar.</span></td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><U id="ozu" /><span className="sub">Vakıf · Çekmeköy</span></td>
                <td>%100 muafiyet</td>
                <td className="num">A: 45.000 · B: 36.000 · C: 27.000 TL<span className="sub">12 ay</span></td>
                <td><b>Ücretsiz tek veya çift kişilik oda (yer varsa)</b> ya da 12.000 TL/ay ulaşım desteği.<span className="sub">Özel sağlık sigortası, bilgisayar, tez bildirisi için konferans desteği.</span></td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><U id="koc" /><span className="sub">Vakıf · Sarıyer (Rumelifeneri)</span></td>
                <td>%100 muafiyet <span className="sub">Liste ücreti yaklaşık 25.000 $/yıl</span></td>
                <td className="num">39.000 TL<span className="sub">KU Graduate Fellowship. Presidential MS Fellowship: 57.500 TL.</span></td>
                <td><b>YL'de oda sınırlı sayıda öğrenciye;</b> verilmezse 6.700 TL/ay konut yardımı. Presidential bursunda oda ücretsiz (veya 6.700 TL).<span className="sub">Yemek kartı, sınırlı sağlık sigortası. Ekim 2026'dan geçerli.</span></td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><U id="boun" /><span className="sub">Devlet · Bebek / Sarıyer</span></td>
                <td>Devlet okulu</td>
                <td>Okulun otomatik YL bursu yok<span className="sub">Burs Ofisi'nin ihtiyaç bursları, TÜBİTAK 2210, proje bursiyerliği, araştırma görevliliği</span></td>
                <td>Lisansüstüne açık, ücretli. Başvuru YBS'den, aile geliri belgeleriyle puanlanıyor. 2026–27 için 19 Ekim'de 4. ek tur sonucu bile ilan edildi.<span className="sub">2026–27 aylık lisansüstü 4.400–9.000 TL (1. Kilyos 4 kişilik 4.400 TL – 4. Kuzey 2 kişilik 9.000 TL); depozito 9.000 TL.</span></td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><U id="itu" /><span className="sub">Devlet · Maslak</span></td>
                <td>Devlet okulu</td>
                <td>Okulun otomatik YL bursu yok<span className="sub">TÜBİTAK 2210, proje, araştırma görevliliği</span></td>
                <td>Lisans ve lisansüstü öğrencilere açık, ücretli. Ayazağa, Gümüşsuyu ve Tuzla'da 13 yurt, yaklaşık 3.683 yatak.<span className="sub">01.11.2026+ aylık 2.300–17.800 TL (teminat 3.600–17.800 TL); Yönerge mad. 12(2) %40 engelli hariç 35 yaşını dolduran alınmaz, MasterBee en fazla +2 dönem.</span></td>
                <td><Src k="resmi" /></td>
              </tr>
              <tr>
                <td><U id="gsu" /><span className="sub">Devlet · Ortaköy</span></td>
                <td>Devlet okulu</td>
                <td>Okulun otomatik YL bursu yok</td>
                <td>Üniversitenin kendi yurdu bulunmuyor (SKS barınma sayfası kaldırılmış, 404); KYK yoluna bak.</td>
                <td><Src k="resmi" /></td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>Devlet okulları için yurt yolu</h3>
        <ul>
          <li><b>Okulun kendi yurdu:</b> Boğaziçi ve İTÜ'de lisansüstü öğrenci başvurabiliyor. Yer az, aile geliri belgeleri isteniyor.</li>
          <li><b>KYK (GSB) yurtları:</b> resmî KYGM duyurularına göre lisansüstü öğrenciler <b>7–9 Ekim 2026</b> ek kontenjan döneminde e-Devlet üzerinden başvurdu (12 Kasım 2026 tarihli yurt yedek yerleştirmeleri sürüyor). KYGM burs/kredi sonuçları <b>6 Kasım 2026</b>'da açıklandı: yurt içi taahhütname onayı son günü <b>11 Kasım</b>, yurt dışı taahhütname/kefaletname son günü <b>5 Aralık</b>, yurt dışı belge yükleme <b>30 Kasım</b>'a uzatıldı.</li>
          <li><b>Burs:</b> devlet okulunda aylık gelir için gerçekçi yollar <Link to="/burs/tubitak-2210">TÜBİTAK 2210-A</Link>, bir hocanın projesinde bursiyerlik veya araştırma görevliliği.</li>
        </ul>
        <h3>Senin için</h3>
        <ul>
          <li>Yurt ve burs birlikte en net Sabancı'da: tam burslu YL öğrencisine iki kişilik oda ücretsiz. Kampüs Tuzla'da, şehre uzak.</li>
          <li>Özyeğin kendi okulun; aynı enstitüde tanıdık hocaların var ve İngilizce sınavından muaf olabilirsin (4. soruya bak). Oda "yer varsa".</li>
          <li>Koç'ta burs en yüksek değil ama ücret muafiyeti büyük; YL'de oda garanti değil, yerine 6.700 TL konut yardımı var.</li>
        </ul>
      </>
    ),
    unverified: [
      "2027–28 akademik yılı KYGM yurt ve burs ek başvuru tarihleri henüz ilan edilmedi.",
      "Koç ve Özyeğin yurtlarında bahar 2027 fiilî oda kontenjanları başvuru sırasında görülüyor.",
    ],
    sources: [
      { label: "Sabancı – Graduate Scholarships 2026-27", url: "https://www.sabanciuniv.edu/en/graduate-scholarships" },
      { label: "Özyeğin FBE – Scholarship Opportunities 2026-27", url: "https://www.ozyegin.edu.tr/en/graduate-school-engineering-and-science/scholarship-opportunities" },
      { label: "Koç GSSE – Financial Aid Packages", url: "https://gsse.ku.edu.tr/en/application/financial-aid-packages/" },
      { label: "Boğaziçi Yurtlar – duyurular ve 2026-27 ücretleri", url: "https://yurtlar.bogazici.edu.tr/tr" },
      { label: "Boğaziçi – 2026-27 Aylık Yurt Ücretleri (PDF)", url: "https://mediastore.cc.bogazici.edu.tr/web/userfiles/files/2026-2027%20Akademik%20Y%C4%B1l%C4%B1%20Ayl%C4%B1k%20Yurt%20%C3%9Ccretleri.pdf" },
      { label: "Boğaziçi – Öğrenci Yurtları Başvuru Kılavuzu (PDF)", url: "https://mediastore.cc.bogazici.edu.tr/web/userfiles/files/T122608-ogrenci_yurtlari_basvuru_kilavuzu.pdf" },
      { label: "İTÜ Yurtlar ve Burslar – 2026-27 Yurt Ücretleri & Yönerge", url: "https://yurtburs.itu.edu.tr/yurt/yurt-ucretleri" },
      { label: "İTÜ SKS – Barınma Hizmetleri", url: "https://sks.itu.edu.tr/hizmetlerimiz/barinma-hizmetleri" },
      { label: "GSÜ SKS – Sağlık, Kültür ve Spor Daire Başkanlığı", url: "https://sks.gsu.edu.tr/tr" },
      { label: "KYGM (GSB) – 2026-27 Ek Kontenjan Yurt Başvuruları", url: "https://kygm.gsb.gov.tr/Duyuru/303533/2026-2027-ek-kontenjan-yurt-basvurulari-baslamistir.aspx" },
      { label: "KYGM (GSB) – 2026-27 Burs/Kredi Sonuçları", url: "https://kygm.gsb.gov.tr/HaberDetaylari/1/305251/burs-kredi-sonuclari-aciklandi.aspx" },
    ],
  },
  {
    id: "almanya-sehirler",
    title: "Almanya'da hangi şehirler mantıklı?",
    q: "Almanya'da hangi şehirlerde okumak mantıklı, hangisinde değil? Okul iyi olsa bile tavsiye edilmeyen şehirler var mı?",
    topic: "Almanya",
    asked: "2026-10-30",
    checked: "2026-10-30",
    short:
      "Okul iyiyse 'gitme' denecek şehir yok, ama üç tuzak var: Münih'in kirası (WG odası medyanı 850 €), Baden-Württemberg'in AB dışı ücreti (1.500 €/dönem) ve küçük şehirlerde İngilizce iş/staj azlığı. Saksonya gibi doğu eyaletlerinde ırkçı saldırı kayıtları daha yüksek; bu da bir etken.",
    body: () => (
      <>
        <p>Bir şehri seçerken dört şeye bak: kira, ek ücret, staj/iş imkânı ve Almanca ihtiyacı. Aşağıdaki tablo uygulamadaki Alman okullarının şehirlerini kapsıyor.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead>
              <tr><th>Şehir</th><th>WG odası, aylık</th><th>Ek ücret</th><th>Değerlendirme</th></tr>
            </thead>
            <tbody>
              <tr><td>Münih <span className="sub"><U id="tum" />, <U id="lmu" /></span></td><td className="num">850 €</td><td>TUM: 6.800 €/dönem (2027/28'den)</td><td>En pahalı şehir, en yüksek maaşlar. Ancak iş hedefin Münih'se mantıklı.</td></tr>
              <tr><td>Berlin <span className="sub"><U id="tu-berlin" />, <U id="fu-berlin" /></span></td><td className="num">650 €</td><td>—</td><td>Kira yüksek, ev ve adres kaydı (Anmeldung) bulmak zor. İngilizce çalışılan iş en çok burada.</td></tr>
              <tr><td>Frankfurt <span className="sub"><U id="goethe" />, <U id="frankfurt-uas" /></span></td><td className="num">630 €</td><td>—</td><td>Finans ve fintech merkezi; quant hedefi için tek gerçek seçenek.</td></tr>
              <tr><td>Bonn <span className="sub"><U id="bonn" /></span></td><td className="num">565 €</td><td>—</td><td>Köln–Düsseldorf bölgesine yakın; orta pahalı.</td></tr>
              <tr><td>Stuttgart <span className="sub"><U id="stuttgart" /></span></td><td className="num">≈ 580 €</td><td>BW: 1.500 €/dönem</td><td>Otomotiv yazılımı (Bosch, Mercedes, Porsche) güçlü ama Almanca beklentisi yüksek. Ücret + kira birlikte ağır.</td></tr>
              <tr><td>Heidelberg, Mannheim, Karlsruhe <span className="sub"><U id="heidelberg" />, <U id="mannheim" />, <U id="kit" /></span></td><td className="num">≈ 490–520 €</td><td>BW: 1.500 €/dönem</td><td>SAP (Walldorf) bölgesi. Okullar çok iyi; dört dönemde 6.000 € ek ücreti hesaba kat.</td></tr>
              <tr><td>Freiburg, Tübingen <span className="sub"><U id="freiburg" />, <U id="tuebingen" /></span></td><td className="num">≈ 480–500 €</td><td>BW: 1.500 €/dönem</td><td>Araştırma için iyi (Tübingen'de yapay zekâ), ama sanayi işi az; mezuniyette taşınman gerekebilir.</td></tr>
              <tr><td>Darmstadt <span className="sub"><U id="tu-darmstadt" /></span></td><td className="num">≈ 480 €</td><td>—</td><td>Frankfurt'a 20–30 dakika; ücret yok. Dengeli seçenek.</td></tr>
              <tr><td>Erlangen–Nürnberg <span className="sub"><U id="fau" /></span></td><td className="num">≈ 470 €</td><td>FAU: bazı programlarda AB dışına 4.000 €/dönem (yaz 2027'den)</td><td>Siemens ve Siemens Healthineers çevresi. Ücretli programlara dikkat.</td></tr>
              <tr><td>Aachen, Hannover, Braunschweig <span className="sub"><U id="rwth" />, <U id="hannover" />, <U id="tu-braunschweig" /></span></td><td className="num">≈ 410–470 €</td><td>—</td><td>Mühendislik ağırlıklı şehirler; kira makul. İngilizce iş sınırlı, Almanca öğrenmek gerekir.</td></tr>
              <tr><td>Würzburg, Passau, Deggendorf, Saarbrücken, Kaiserslautern <span className="sub"><U id="wuerzburg" />, <U id="passau" />, <U id="th-deggendorf" />, <U id="saarland" />, <U id="rptu" /></span></td><td className="num">≈ 400–450 €</td><td>Deggendorf: AB dışına 500 €/dönem</td><td>Ucuz ve sakin. Werkstudent ve staj için İngilizce iş çok az; büyük şehre taşınmayı ya da uzaktan çalışmayı baştan planla. Saarbrücken (Saarland) güçlü bir CS okulu, istisna sayılabilir.</td></tr>
              <tr><td>Dresden <span className="sub"><U id="tu-dresden" /></span></td><td className="num">≈ 390 €</td><td>—</td><td>Ucuz; yarı iletken sanayisi güçlü (Infineon, GlobalFoundries, Bosch). Aşağıdaki güvenlik notunu oku.</td></tr>
              <tr><td>Bochum <span className="sub"><U id="bochum" /></span></td><td className="num">385 €</td><td>—</td><td>Ruhr bölgesinde ucuz; siber güvenlik alanında Horst Görtz Enstitüsü (150+ araştırmacı, 36 profesör; DFG Mükemmeliyet Kümesi CASA) güçlü.</td></tr>
            </tbody>
          </table>
        </div>
        <p className="hint">
          Kira: Moses Mendelssohn Enstitüsü ve WG-Gesucht'un Kış 2026/27 bülteni (Münih, Berlin, Frankfurt, Bonn medyanı). "≈" işaretliler Studis Online'ın aynı enstitünün Sonbahar 2024 verisini yüzde ile güncellediği tahminlerdir; Bochum Bahar 2026. Rakamlar oda + yan giderler (sıcak kira). Yurt (Studierendenwerk) odası genelde daha ucuz ama bekleme listesi uzun.
        </p>
        <h3>Tavsiye edilmeyen durumlar</h3>
        <ul>
          <li><b>Münih + ücretli okul:</b> TUM'u ücret yüzünden zaten eledin. LMU ücretsiz ama 850 €'luk oda, bloke hesaptan çekebileceğin 992 €/ayın %85'ini yer.</li>
          <li><b>Baden-Württemberg:</b> Stuttgart, Mannheim, Karlsruhe, Heidelberg, Freiburg, Tübingen'de AB dışı öğrenci dönem başına 1.500 € öder; iki yılda 6.000 €. Bursun yoksa bu okulları yalnızca belirgin bir avantaj varsa seç.</li>
          <li><b>Küçük şehir + Almanca yok:</b> Passau, Deggendorf, Kaiserslautern gibi yerlerde okul iyi olsa da yarı zamanlı iş ve staj bulmak zor. Ders dışı gelir planın varsa sorun olur.</li>
          <li>
            <b>Güvenlik:</b> Irkçı şiddet mağdurlarına danışmanlık veren VBRG'nin 2025 raporuna göre 13 eyalette toplam 3.167 saldırıdan 1.729'u ırkçı saikli (4.298 mağdur, 604'ü çocuk ve genç). 100.000 kişi başına oranlar doğuda ve Berlin'de belirgin şekilde yüksek: Brandenburg (11,36), Saksonya-Anhalt (10,80), Berlin (10,62), Mecklenburg-Vorpommern (9,98), Thüringen (8,66), Hamburg (8,34) ve Saksonya (7,25); batıda Schleswig-Holstein (5,27), Kuzey Ren-Vestfalya (3,46), Hessen (2,85), Bavyera (2,45), Baden-Württemberg (1,24) ve Aşağı Saksonya (0,61) (Bremen, Rheinland-Pfalz ve Saarland'da bağımsız izleme merkezi yok). Büyük üniversite şehirlerinde günlük hayatta bu genelde hissedilmez; risk kırsal ve küçük doğu kasabalarında daha yüksek. Uygulamadaki okullardan doğu eyaletinde olan yalnızca TU Dresden.
          </li>
        </ul>
        <h3>Kısaca</h3>
        <p>
          Kira, ücret ve iş dengesi en iyi olanlar: Darmstadt (Frankfurt'a yakın), Berlin (iş için), Aachen/Hannover (ucuz, Almanca öğrenirsen). Okul çok iyiyse BW ve küçük şehirler de olur; sadece ek ücreti ve mezuniyet sonrası taşınmayı hesaba kat.
        </p>
      </>
    ),
    unverified: [
      "Stuttgart, Heidelberg, Mannheim, Karlsruhe, Freiburg, Tübingen, Darmstadt, Erlangen, Aachen, Hannover, Braunschweig, Würzburg, Passau, Deggendorf, Saarbrücken, Kaiserslautern ve Dresden kiraları Studis Online tahminleri; enstitünün şehir bazlı Kış 2026/27 verisi yalnızca basına veriliyor.",
    ],
    sources: [
      { label: "Moses Mendelssohn Institut – Studentische Wohnkosten WiSe 2026/27", url: "https://www.moses-mendelssohn-institut.de/aktuelles/WiSe2026" },
      { label: "Studis Online – WG-Zimmer-Kostenranking (Eylül 2026)", url: "https://www.studis-online.de/studienkosten/wg-zimmer-mietspiegel.php" },
      { label: "VBRG – Jahresbilanz 2025 (kısa özet, PDF)", url: "https://verband-brg.de/wp-content/uploads/2026/07/Kurzfassung-Jahresbericht-2025_final.pdf" },
      { label: "VBRG – Jahresbilanz 2025 grafikleri (100 bin kişi başına eyalet oranları, PDF)", url: "https://verband-brg.de/wp-content/uploads/2026/07/Grafiken-zum-Download.pdf" },
      { label: "Horst Görtz Institute for IT Security (HGI, Ruhr-Universität Bochum)", url: "https://hgi.rub.de/en/" },
      { label: "DFG Cluster of Excellence CASA (Ruhr-Universität Bochum)", url: "https://casa.rub.de/en/" },
    ],
  },
  {
    id: "almanya-is-sehirleri",
    title: "İş fırsatı en çok olan Alman şehirleri",
    q: "İş fırsatları konusunda en iyi şehirler hangileri, uluslararası firmalar en çok nerede?",
    topic: "Almanya",
    asked: "2026-10-30",
    checked: "2026-10-30",
    short:
      "Yazılım işi için Münih (en yüksek maaş, ABD teknoloji firmalarının büyük ofisleri) ve Berlin (girişimler, İngilizce çalışan ekipler) öne çıkıyor. Finans/quant için Frankfurt, otomotiv yazılımı için Stuttgart, kurumsal yazılım için SAP'nin Walldorf'u, yarı iletken için Dresden.",
    body: () => (
      <>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead>
              <tr><th>Bölge</th><th>Öne çıkan işverenler</th><th>İngilizce yeter mi?</th></tr>
            </thead>
            <tbody>
              <tr><td>Münih</td><td>Siemens, BMW, Allianz, Infineon merkezleri; Google, Microsoft, Apple, Amazon gibi ABD firmalarının büyük ofisleri; Celonis, Personio, Helsing gibi büyük girişimler.</td><td>Büyük teknoloji ofislerinde evet; geleneksel sanayide Almanca beklenir.</td></tr>
              <tr><td>Berlin</td><td>Zalando, Delivery Hero, N26, Trade Republic gibi girişim merkezleri; çok sayıda erken aşama girişim.</td><td>En rahat şehir: ekiplerin çoğunda çalışma dili İngilizce. Maaşlar Münih'ten düşük.</td></tr>
              <tr><td>Hamburg</td><td>Airbus, Otto Group, lojistik ve medya; Google ve Meta'nın Almanya şirket merkezleri.</td><td>Kısmen.</td></tr>
              <tr><td>Frankfurt</td><td>Avrupa Merkez Bankası, Deutsche Bank, Commerzbank, Deutsche Börse, fintech'ler.</td><td>Bankalarda teknik rollerde çoğu zaman evet.</td></tr>
              <tr><td>Köln – Bonn – Düsseldorf</td><td>Deutsche Telekom (Bonn), DeepL (Köln), Vodafone Almanya (Düsseldorf).</td><td>Kısmen.</td></tr>
              <tr><td>Stuttgart</td><td>Bosch, Mercedes-Benz, Porsche ve tedarikçileri: gömülü sistem, otomotiv yazılımı.</td><td>Çoğunlukla Almanca istenir.</td></tr>
              <tr><td>Ren-Neckar (Heidelberg, Mannheim, Karlsruhe)</td><td>SAP (Walldorf), bölgedeki yazılım ve araştırma şirketleri.</td><td>SAP'de evet; küçük firmalarda Almanca.</td></tr>
              <tr><td>Dresden</td><td>Infineon, GlobalFoundries, Bosch fabrikaları ("Silicon Saxony").</td><td>Mühendislik rollerinde kısmen.</td></tr>
              <tr><td>Erlangen – Nürnberg</td><td>Siemens Healthineers, Siemens, DATEV.</td><td>Kısmen.</td></tr>
            </tbody>
          </table>
        </div>
        <h3>Kalma ve çalışma kuralları</h3>
        <ul>
          <li><b>Mezuniyet sonrası:</b> 18 aylık iş arama izni (§20 AufenthG). Bu sürede iş bulup Mavi Kart'a geçmen gerekir.</li>
          <li>
            <b>Mavi Kart 2026 maaş eşiği (§ 18g AufenthG):</b> genel 50.700 €/yıl (4.225 €/ay) brüt. Son üç yıl içinde mezun olanlar, darboğaz meslekleri (BT dahil) ve derecesiz BT uzmanları için indirimli eşik 45.934,20 €/yıl (3.827,85 €/ay) brüt; bu düşük eşikte Federal İş Ajansı onayı gerekir. Eşik her yıl güncellenir.
          </li>
          <li><b>Piyasa:</b> Bitkom'un Eylül 2026 anketine göre Almanya'da yaklaşık 79.000 boş BT pozisyonu var (2025'te 109.000). Talep sürüyor ama rekabet arttı; yeni mezun için Almanca (en az B1) belirgin avantaj.</li>
        </ul>
        <p>
          <b>Kısaca:</b> Almancan zayıfken iş bulma ihtimali en yüksek şehirler Berlin ve Münih. Bu iki şehre yakın ve ucuz okullar (ör. <U id="tu-darmstadt" /> Frankfurt için, <U id="tu-berlin" /> Berlin'in kendisi) staj ve Werkstudent işi için de avantaj sağlar.
        </p>
      </>
    ),
    unverified: [
      "Şehir başına İngilizce iş ilanı sayısını veren güvenilir bir çalışma bulamadım; iş ilan sitelerinin sayıları anlık ve birbirini tutmuyor.",
    ],
    sources: [
      { label: "Bundesanzeiger – BMI Bekanntmachung zu § 18g AufenthG (2026)", url: "https://www.bundesanzeiger.de/pub/publication/REViP4bN6jVdpGxPaiQ/content/REViP4bN6jVdpGxPaiQ/BAnz%20AT%2018.12.2025%20B3.pdf?inline=" },
      { label: "Arbeitsagentur – Blaue Karte EU (2026)", url: "https://www.arbeitsagentur.de/vor-ort/zav/working-and-living-in-germany/newsletter-iss/03-2026/blaue-karte" },
      { label: "BAMF – The EU Blue Card", url: "https://www.bamf.de/EN/Themen/MigrationAufenthalt/ZuwandererDrittstaaten/Migrathek/BlaueKarteEU/blauekarteeu-node.html" },
      { label: "Google – Locations in Germany (Münih, Hamburg, Berlin)", url: "https://about.google/intl/de_ALL/company-info/locations/" },
      { label: "Bundestag Lobbyregister (BMW, Delivery Hero, N26, Trade Republic, Airbus, Meta)", url: "https://www.lobbyregister.bundestag.de/" },
      { label: "Siemens AG – Corporate Information (Münih & Erlangen)", url: "https://www.siemens.com/de-de/corporate-information/" },
      { label: "SAP SE – Impressum (Walldorf)", url: "https://www.sap.com/about/legal/impressum-se.html" },
      { label: "Robert Bosch GmbH – Impressum (Stuttgart & Dresden)", url: "https://www.bosch.de/impressum/" },
      { label: "Infineon / GlobalFoundries – Dresden tesis sayfaları", url: "https://www.infineon.com/regional/dresden" },
      { label: "Zalando SE (Berlin) & DeepL SE (Köln) – Künyeler", url: "https://www.deepl.com/de/publisher" },
      { label: "Deutsche Bank AG – Imprint (Frankfurt)", url: "https://www.db.com/imprint?language_id=3" },
    ],
  },
  {
    id: "ielts-muafiyet",
    title: "İngilizce eğitimle IELTS muafiyeti",
    q: "Hangi okullar yüzde yüz İngilizce eğitim görmemden ötürü IELTS'e girmeden beni kabul eder, hangileri etmez?",
    topic: "Dil şartı",
    asked: "2026-10-30",
    checked: "2026-11-13",
    short:
      "Türkiye'de yalnızca Özyeğin, İngilizce yükseköğretim mezuniyetini (kayıttan önceki son 2 yıl, yalnızca YL için) sınavsız kabul ediyor; diğerleri yalnızca kendi mezunlarını muaf tutuyor ya da hiç muafiyet vermiyor ve çoğu IELTS yerine YDS veya kendi sınavını kabul ediyor. Almanya'da KIT, LMU, Passau, Würzburg, FAU, Mannheim, Heidelberg, TU Darmstadt, FU Berlin DS, Goethe MSQ, RPTU AFM ve TUM (MMDS/MathFinance) kabul ediyor; TU Berlin, Bonn, Freiburg, Tübingen, Saarland, Hannover, Stuttgart, TH Deggendorf, TU Dresden (CS/CMS) ve RWTH (SSE/MI/HCIS) kabul etmiyor. PoliMi kabul ediyor ama Türk adaydan GNO 3,00 istiyor.",
    body: () => (
      <>
        <p>
          "İngilizce eğitim belgesi" (Medium of Instruction, MOI): üniversitenin, lisansın İngilizce okutulduğunu yazan resmi yazısı. Özyeğin'den alırsın; transkriptte veya Diploma Supplement'te İngilizce yazması işini kolaylaştırır.
        </p>
        <h3>Türkiye</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Okul</th><th>MOI yeter mi?</th><th>IELTS'siz başka yol</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr><td><U id="ozu" /></td><td>{yes}. Bir yükseköğretim kurumunun İngilizce programından, kayıt tarihinden önceki 2 yıl içinde mezun olan YL adayı muaf (doktora muaf değil). Temmuz 2026 mezunusun, yani 2028 yazına kadar geçerli.</td><td>Gerekirse ÖzÜ'nün TRACE sınavı (50), TOEFL iBT 66, YDS/e-YDS/YÖKDİL 55 (Finans Müh. 78/65/70).</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="sabanci" /></td><td>{no}. Yalnızca Sabancı mezunları (2 yıl içinde) muaf.</td><td>Tezli YL: YDS/e-YDS/YÖKDİL 67, TOEFL 80 / 4, PTE 69 veya e-TEP 54. Tezsiz YL: 65 / 78. Belgesizse başvuru bitiminde Sabancı ELAE.<span className="sub">10 Kasım 2026'da düzeltildi: önceki 65 / 78 yalnızca tezsiz programların eşiğiydi.</span></td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="koc" /></td><td>{no}</td><td>YDS/e-YDS/YÖKDİL 80 veya TOEFL iBT 80 (yeni ölçekte 4). Fen Bilimleri sayfasında IELTS hiç geçmiyor. Belgesiz başvurulabilir, kayıtta istenir.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="bilkent" /></td><td>{no}</td><td>Bilkent'in kendi sınavı PAE (en az C) veya TOEFL 87 / 4,5. YDS listede yok.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="odtu" /></td><td>{no}. Yalnızca son 4 dönemde ODTÜ'den mezun olanlar ve İngilizce resmi dil olan ülke vatandaşları muaf.</td><td>ODTÜ'nün kendi sınavı EPE (başvuru döneminde yapılır), TOEFL iBT veya PTE Academic. YDS, e-YDS ve IELTS kabul edilmiyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="boun" /></td><td>{no}. Yönetmelikte MOI muafiyeti yok.</td><td>Boğaziçi'nin kendi sınavı BUEPT (bahar için 24 Aralık 2026).</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="itu" /></td><td>{no}. Yalnızca İTÜ lisans mezunları, mezuniyetten sonraki 2 yarıyıl içinde başvurursa muaf.</td><td>YDS/e-YDS/YÖKDİL 65, TOEFL 78 (*4), PTE 67, OTE 111, e-TEP 50 veya İTÜ YDY 65 (YL için).</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="tobb" /></td><td>{no}</td><td>Yalnızca YDS, e-YDS, YÖKDİL, TOEFL iBT ve TOBB ETÜ sınavı (YL için; Dr hariç) geçerli; IELTS kabul edilmiyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="gsu" /></td><td>{no}. Resmî SSS mad. 2 ve 9: hazırlık yok, İngilizce üniversite mezuniyet muafiyeti yok.</td><td>YDS/YÖKDİL 70, TOEFL iBT 84 (devlet üniv. binası + tarih/yer kuralı) veya DALF C1; başvuruda zorunlu. IELTS yok.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="hacettepe" /></td><td>{no}. FBE 2026–27 koşullarında İngilizce lisans muafiyeti yer almıyor.</td><td>Bilgisayar Müh.: YDS/e-YDS/YÖKDİL 70 (Dr/Büt.Dr 70/80) veya TOEFL iBT 84 (Dr/Büt.Dr 84/96); IELTS yok. Bilişim Enstitüsü'nün Türkçe programlarında dil şartı yok.</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>
        <p className="callout">
          Türkiye için pratik sonuç: IELTS'e neredeyse hiç gerek yok. Özyeğin dışındaki okulların çoğu ÖSYM'nin <b>YDS / e-YDS</b> sınavını kabul ediyor (Bilkent ve ODTÜ hariç; onlar kendi sınavlarını yapıyor).
        </p>
        <h3>Almanya</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Durum</th><th>Programlar</th></tr></thead>
            <tbody>
              <tr>
                <td>{yes}</td>
                <td>
                  <P k="kit/computer-science">KIT CS</P> ve <P k="kit/computational-and-data-science">KIT CDS</P> (İngilizce eğitim Diploma Supplement, transkript veya diplomada açıkça yazmalı) · <P k="lmu/statistics-and-data-science">LMU Statistics and DS</P> · <P k="passau/computer-science">Passau CS</P> (tamamen İngilizce lisans; transkript, diploma veya üniversite yazısı) · <P k="wuerzburg/computer-science">Würzburg CS</P> · <P k="fau/artificial-intelligence">FAU AI</P> · <P k="fau/data-science">FAU Data Science</P> (belge istenmiyor, sınav öneriliyor) · <P k="heidelberg/data-and-computer-science">Heidelberg DCS</P> (20 Mart 2024 ZO § 2(2) Nr. 5: İngilizce yürütülen lisans mezuniyeti kabul), <P k="heidelberg/scientific-computing">Scientific Computing</P> (kısa kişisel beyan/yazı kabul), <P k="heidelberg/mmlds">MMLDS</P> · <P k="tu-darmstadt/computer-science">TU Darmstadt CS</P>, <P k="tu-darmstadt/artificial-intelligence-and-machine-learning">AIM</P>, <P k="tu-darmstadt/it-security">IT Security</P> (üniversiteden İngilizce eğitim yazısı kabul) · <P k="mannheim/data-science">Mannheim Data Science</P>, <P k="mannheim/business-informatics">Business Informatics</P>, <P k="mannheim/social-data-science">Social Data Science</P> (derslerin ve sınavların en az %50'si İngilizce yeter; Data Science'ta GRE de İngilizce belgesi sayılıyor) · <P k="fu-berlin/data-science">FU Berlin Data Science</P> (C1: diploma/Diploma Supplement kaydı veya üniversite yazısı kabul) · <P k="goethe/quantitative-finance-msq">Goethe MSQ</P> (en az 1 yıl tamamen İngilizce üniversite eğitimi resmi yazıyla kabul) · <P k="rptu/actuarial-and-financial-mathematics">RPTU AFM</P> (PO § 2(4): ağırlıklı İngilizce eğitim belgesi kabul) · <P k="tum/mathematics-in-data-science">TUM MMDS</P> ve <P k="tum/mathematical-finance-and-actuarial-science">MathFinance</P> (FPSO § 36: ≥ 10 ECTS İngilizce modül veya İngilizce tez kabul)
                </td>
              </tr>
              <tr>
                <td>{maybe("Talep üzerine")}</td>
                <td><P k="tu-braunschweig/data-science">TU Braunschweig Data Science</P>: son 3 yılda tamamen İngilizce, en az 2 yıllık programı bitirenler isterse muaf tutulabilir. <P k="rwth/computer-science">RWTH Informatik</P> ve <P k="rwth/data-science">Data Science</P> (Dipnot 3): genel MOI belgesi Data Science SSS'sinde reddediliyor, ancak lisans tezi veya seminer çalışması İngilizce yazıldıysa sınav kurulu incelemesiyle yeterli sayılabilir (CS için ayrıca Almanca C1 gerekir).</td>
              </tr>
              <tr>
                <td>{no}</td>
                <td>
                  <P k="tu-berlin/computer-science">TU Berlin</P> (yalnızca İngilizce konuşulan ülkede okunan lisans sayılıyor; TOEFL 86 / IELTS 6,5) · <P k="bonn/computer-science">Bonn</P> · <P k="freiburg/computer-science">Freiburg</P> · <P k="tuebingen/machine-learning">Tübingen ML</P> · <P k="saarland/computer-science">Saarland</P> · <P k="bochum/computer-science">Bochum</P> · <P k="tu-dresden/computer-science">TU Dresden CS</P> ve <P k="tu-dresden/computational-modeling-and-simulation">CMS</P> · <P k="hannover/computer-science">Hannover CS</P> (resmi 02/2026 listesi: MOI yok; IELTS 7 / TOEFL 95 veya 5–5,5) · <P k="stuttgart/computer-science">Stuttgart CS</P> ve <P k="stuttgart/infotech">INFOTECH</P> (yalnızca 19 İngilizce konuşulan ülkede vatandaşlık + eğitim muafiyeti, MOI yok; IELTS 7 / TOEFL 95 veya 5) · <P k="th-deggendorf/artificial-intelligence-and-data-science">TH Deggendorf AI &amp; DS</P> (başvuru sayfası MOI kabul etmiyor; B2 IELTS 5,5–6,5 / TOEFL 72–94) · <P k="rwth/software-systems-engineering">RWTH SSE</P>, <P k="rwth/media-informatics">Media Informatics</P> ve <P k="rwth/human-centred-intelligent-systems">HCIS</P> (resmi dil tablosunda Dipnot 3 yok; yalnızca İngilizce konuşulan 6 ülkeden diploma muaf)
                </td>
              </tr>
              <tr>
                <td>{maybe("Belirsiz")}</td>
                <td><P k="frankfurt-uas/general-informatics">Frankfurt UAS (General Informatics)</P> (İngilizce kanıt sayfası Aralık 2026'ya kadar site taşınması nedeniyle çevrimdışı)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>İtalya ve Avusturya</h3>
        <ul>
          <li><P k="polimi/computer-science-and-engineering">PoliMi</P>: {yes}. Türkiye satırı: derslerin en az %75'inin İngilizce olduğunu gösteren resmi belge yeterli. <b>Ama aynı satır başvuru için asgari GNO 3,00/4 istiyor; senin 2,75'in bu eşiğin altında.</b> Uygulamadaki kayıt bunu "%70 civarı" diye yazıyordu; düzelttim.</li>
          <li><P k="unibo/artificial-intelligence">UniBo AI</P>: {no}. Program sayfası yabancı üniversitelerin İngilizce eğitim (MOI) yazısını açıkça kabul etmiyor; muafiyet yalnızca İngilizce konuşulan ülkelerde okunan dereceler için. IELTS 5,5 / TOEFL iBT 80, belge 3 yıldan eski olmamalı.</li>
          <li><P k="tuwien/data-science">TU Wien</P>: {no}. İngilizce lisans yalnızca AB/AEA, İsviçre, Birleşik Krallık, ABD, Kanada, Avustralya veya Yeni Zelanda'da okunduysa sayılıyor. IELTS 6,5 / TOEFL 87.</li>
          <li><P k="jku/artificial-intelligence">JKU AI</P>: {no}. İngilizce okunmuş en az 4 dönem yalnızca AB/AEA, İsviçre, BK, ABD, Avustralya, YZ veya Kanada'daysa sayılıyor. IELTS 6,5 / TOEFL 4,5 (bkz. <Link to="/soru-cevap?s=toefl-mi">8. soru</Link>).</li>
        </ul>
      </>
    ),
    unverified: [
      "Frankfurt UAS (General Informatics): eski İngilizce kanıt sayfası Aralık 2026'ya kadar site taşınması nedeniyle 404 veriyor.",
      "RWTH CS ve Data Science (Dipnot 3): İngilizce bitirme tezi/seminer çalışmasının sınav kurulunca kabulü takdir yetkisine bağlı; Türk diploması için uygulaması belirsiz.",
    ],
    sources: [
      { label: "Özyeğin FBE – Application and Admission", url: "https://www.ozyegin.edu.tr/en/graduate-school-engineering-and-science/application-and-admission" },
      { label: "Sabancı – Graduate Applications Requirements 2026-27", url: "https://www.sabanciuniv.edu/en/admission-to-graduate-programs" },
      { label: "Koç GSSE – Application Requirements", url: "https://gsse.ku.edu.tr/en/application/application-requirements/" },
      { label: "Bilkent MFBE – Application Requirements & Dates", url: "https://mfbe.bilkent.edu.tr/?page_id=17" },
      { label: "ODTÜ Enformatik – Application Requirements", url: "https://ii.metu.edu.tr/application-requirements" },
      { label: "Boğaziçi – Lisansüstü Eğitim ve Öğretim Yönetmeliği (PDF)", url: "https://mediastore.cc.bogazici.edu.tr/web/upload/sayfalar/62-bogazici-universitesi-lisansustu-egitim-ve-og-20260105-113532.pdf" },
      { label: "İTÜ – T.C. vatandaşı lisansüstü başvurusu", url: "https://www.sis.itu.edu.tr/onkayitlar/lisansustu/basvuru/tc-vatandasi.php" },
      { label: "Hacettepe FBE – 2026-27 Güz Başvuru Koşulları (PDF)", url: "https://fs.hacettepe.edu.tr/fenbilimleri/dosyalar/basvuru_kontenjan_kesinkayit/26-27guzbasvurukosullari25.pdf" },
      { label: "TOBB ETÜ FBE – Başvuru Bilgileri", url: "https://www.etu.edu.tr/tr/enstitu/fen-bilimleri-enstitusu/basvuru-bilgileri" },
      { label: "GSÜ FBE – Bilgisayar Müh. YL", url: "https://fbe.gsu.edu.tr/tr/bm-ylisans" },
      { label: "TU Berlin – English proficiency FAC IV", url: "https://www.tu.berlin/en/eecs/academics-teaching/study-offer/masters-programs/english-proficiency-fac-iv-masters-programs" },
      { label: "Mannheim – Master's foreign language requirements", url: "https://www.uni-mannheim.de/en/academics/before-your-studies/applying/the-a-to-z-of-applying/masters-programs-foreign-language-requirements/" },
      { label: "RWTH – Language requirements overview (PDF)", url: "https://www.rwth-aachen.de/global/show_document.asp?id=aaaaaaaaabpixuo&download=1" },
      { label: "RWTH – Data Science FAQ", url: "https://sc.informatik.rwth-aachen.de/en/studium/master/master-data-science/faq/" },
      { label: "TU Braunschweig – Data Science admission regulations (PDF)", url: "https://www.tu-braunschweig.de/fileadmin/Redaktionsgruppen/Fakultaeten/FK1/Data_Science/Admission_Regulations_Master_Data_Science_en_web.pdf" },
      { label: "Stuttgart INFOTECH – FAQ", url: "https://www.infotech.uni-stuttgart.de/support/faq/" },
      { label: "Stuttgart INFOTECH – Admission requirements", url: "https://www.infotech.uni-stuttgart.de/application/requirements/" },
      { label: "Stuttgart CS – English language skills 01-2026 (PDF)", url: "https://www.uni-stuttgart.de/studium/studienangebot_assets/computer-science/pdf/English_language_skills_MSc_CS_barrierefrei_01-2026.pdf" },
      { label: "LUH Hannover – Accepted language certificates 02/2026 (PDF)", url: "https://www.llc.uni-hannover.de/fileadmin/fsz/Testen_Pruefen/Uebersicht_akzeptierte_Sprachnachweise_an_der_LUH.pdf" },
      { label: "TU Darmstadt – International admission language requirements", url: "https://www.tu-darmstadt.de/studieren/studieninteressierte/internationale_studieninteressierte/bewerbung_und_zulassung_international/index.en.jsp" },
      { label: "Heidelberg DCS – Zulassungsordnung 20.03.2024 (PDF)", url: "https://backend.uni-heidelberg.de/de/dokumente/zulassungsordnung-data-and-computer-science-ma-2024-03-20/download" },
      { label: "Heidelberg Scientific Computing – Application FAQ", url: "https://mastersc.iwr.uni-heidelberg.de/application-admission/faq-application" },
      { label: "FU Berlin – Foreign language admission requirements (Master)", url: "https://www.fu-berlin.de/en/studium/bewerbung/master/konsekutive-masterstudiengaenge/sprachliche-zugangsvoraussetzungen/index.html" },
      { label: "Goethe GSEFM – Admission requirements", url: "https://www.gsefm.eu/applicants/requirements-and-deadlines.html" },
      { label: "RPTU Matematik – M.Sc. başvuru ve PO 16.06.2025", url: "https://math.rptu.de/en/studies/study-programmes/msc/application-master" },
      { label: "TUM CIT – MMDS ve MathFinance FPSO (§ 36)", url: "https://www.tum.de/en/studies/degree-programs/detail/mathematics-in-data-science-master-of-science-msc" },
      { label: "PoliMi – List of documents required (IELTS ≥ 6 / TOEFL / MOI)", url: "https://www.polimi.it/en/prospective-students/how-to-apply/admission-to-laurea-magistrale/foreign-qualification/application/list-of-documents-required-by-the-admissions-office" },
      { label: "Passau – English as an admission requirement & M.Sc. CS FAQ", url: "https://www.uni-passau.de/en/msc-computer-science/faq-application-msc-computer-science" },
      { label: "TH Deggendorf – Language requirements (PDF)", url: "https://www.th-deg.de/Studieninteressierte/Bewerbung/language_requirements_German-English_DEG.pdf" },
      { label: "TU Dresden – CMS Application", url: "https://tu-dresden.de/ing/informatik/studium/studienangebot/master-studiengaenge/computational-modeling-and-simulation/application" },
      { label: "PoliMi – Foreign qualification requirements", url: "https://www.polimi.it/en/prospective-students/how-to-apply/admission-to-laurea-magistrale/foreign-qualification/requirements" },
      { label: "UniBo AI – How to enrol", url: "https://corsi.unibo.it/2cycle/artificial-intelligence/how-to-enrol" },
      { label: "TU Wien – Competence in English", url: "https://www.tuwien.at/en/studies/admission/masters-programmes/other-inter-national-bachelors-degree/competence-in-english" },
    ],
  },
  {
    id: "erasmus-mundus-ielts",
    title: "Erasmus Mundus'ta IELTS gerekir mi?",
    q: "Erasmus Mundus programlarında okulumun İngilizce olmasından ötürü IELTS'e girmeme gerek var mı?",
    topic: "Erasmus Mundus",
    asked: "2026-10-30",
    checked: "2026-11-13",
    short:
      "Çoğunda evet, sınav gerekiyor: 14 programın 8'i İngilizce lisansı yalnızca AB/AEA veya İngilizce konuşulan ülkelerden kabul ediyor, Türkiye bu listelerde yok. DEAI, MIR, IFROS, MATHS-DISC, SMACCs ve NeuroData Türkiye'deki İngilizce lisansı resmi yazıyla kabul ediyor.",
    body: () => (
      <>
        <p>
          Liste uygulamadaki <Link to="/burs/erasmus-mundus">Erasmus Mundus kayıtları</Link>. "MOI" sütunu, Özyeğin'in "lisans İngilizce okutuldu" yazısının sınav yerine geçip geçmediği.
        </p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>Türkiye'den MOI</th><th>Sınav eşiği</th><th>GRE</th></tr></thead>
            <tbody>
              <tr><td>DEAI</td><td>{yes}. Üniversite yazısı yeterli; sınav "tercih edilir".</td><td className="num">B2: IELTS 5,5 · TOEFL iBT 72</td><td>Yok</td></tr>
              <tr><td>MIR</td><td>{yes}. Tamamen İngilizce lisans, mezuniyet 3 yıldan yeni, resmi belge.</td><td className="num">IELTS 6,5 · TOEFL 90 · B2 First 173</td><td>Yok</td></tr>
              <tr><td>IFROS</td><td>{yes}. %100 İngilizce lisans + resmi belge.</td><td>Puan yazmıyor (TOEIC, TOEFL, IELTS, Cambridge)</td><td>Yok</td></tr>
              <tr><td>MATHS-DISC</td><td>{yes}. İngilizce okuyanlar üniversite yazısıyla; ülke sınırı yok.</td><td className="num">IELTS 6,5 · TOEFL iBT 80 · C1 Adv. 160</td><td>Yok</td></tr>
              <tr><td>SMACCs</td><td>{maybe("Genelde")}. Resmi yazıyla "genelde kabul"; otomatik muafiyet yalnızca 6 İngilizce ülke için.</td><td className="num">IELTS 6,5 (bölüm ≥ 5,5) · TOEFL 90</td><td>Yok</td></tr>
              <tr><td>NeuroData</td><td>{yes}. Tamamen İngilizce okunan derece.</td><td className="num">IELTS 6,5 · TOEFL 85</td><td>Yok</td></tr>
              <tr><td>EDISS</td><td>{no}. Yalnızca AB/AEA, İsviçre, BK, ABD, Kanada, Avustralya, YZ.</td><td className="num">IELTS 6,5 (bölüm ≥ 6) · TOEFL 93 / 4,5</td><td>Yok</td></tr>
              <tr><td>CYBERSURE</td><td>{no}. Yalnızca AB/AEA, İsviçre, BK, ABD, Kanada, Avustralya, YZ.</td><td className="num">IELTS 6,5 (yazma 6) · TOEFL 92 / 4,5</td><td>"Varsa" yükle</td></tr>
              <tr><td>EMAI</td><td>{no}. Lisans listedeki ülkelerden değilse sertifika şart.</td><td className="num">IELTS 6,5 (her bölüm 6,5)</td><td>Yok</td></tr>
              <tr><td>AISS</td><td>{no}. Tallinn: yalnızca ABD, Kanada, Avustralya, YZ, BK, İsviçre, AB/AEA. Ayrıca İngilizce mülakat.</td><td className="num">IELTS 6,5 (bölüm ≥ 5,5) · TOEFL 92 / 4 (Tallinn 0449 zorunlu)</td><td>Yok</td></tr>
              <tr><td>CoDaS</td><td>{no}. AB/AEA ve sayılı ülkeler; o ülkede yaşayarak okunmuş olmalı.</td><td className="num">IELTS 6,5 (yazma 6) · TOEFL 92 / 4,5; sınav 1 Aralık 2024'ten sonra</td><td>Yok</td></tr>
              <tr><td>IMLEX</td><td>{no}. AB/AEA ve 35 ülkelik liste; Türkiye yok.</td><td className="num">IELTS 6,5 · TOEFL 92 / 4,5 · PTE 68</td><td>Yok</td></tr>
              <tr><td>Imaging</td><td>{no}. AB/AEA, İsviçre, ABD, Kanada, BK, İrlanda, Avustralya, YZ.</td><td className="num">IELTS 6 · TOEFL iBT 78</td><td>Yok</td></tr>
              <tr><td>MULTICOM</td><td>{no}. Yalnızca ABD, BK, Kanada, İrlanda, Avustralya, YZ, Singapur. Yerine 5 yıl tamamen İngilizce iş deneyimi sayılabiliyor.</td><td className="num">IELTS 7,5 · TOEFL 105 (Home Edition yok)</td><td>GMAT 570 dil belgesi sayılıyor</td></tr>
              <tr><td>CDE, CyberMACS, CYBERUS, EMECS</td><td>{maybe("Bilinmiyor")}</td><td colSpan={2}>Siteler açılmadı veya kural yazmıyor; CYBERUS 2027'de yeni adla açılacak.</td></tr>
            </tbody>
          </table>
        </div>
        <p className="callout">
          IELTS'e girmeden başvurabileceğin en güçlü seçenek <b>DEAI</b> (bilgisayar bilimi lisansı istiyor, Türk adaya bursuz ücret 4.500 €/yıl). Ama hedef listende EDISS, CYBERSURE, EMAI, AISS gibi programlar varsa sınav kaçınılmaz. Burs turları çoğunlukla Ocak 2027'de kapanıyor (CYBERSURE 4 Ocak, CoDaS 5 Ocak, EDISS 12 Ocak; AISS 2 Şubat), CYBERSURE sınav sonucunu da 18 Ocak'a kadar istiyor; sınava en geç Aralık'ta gir. TOEFL 21 Ocak 2026'dan beri 1–6 ölçeğinde; eski ölçekteki eşikler (92 gibi) yeni ölçekte 4–4,5'e karşılık geliyor.
        </p>
      </>
    ),
    unverified: [
      "CDE (sayfa yüklenmedi), CyberMACS (site kapalı), CYBERUS (2027 şartları yayımlanmadı), EMECS (site bağlantıyı reddetti).",
      "EMAI'de GRE: resmi SSS'de geçmiyor; 'gerekmez' bilgisi MastersPortal'dan.",
      "IFROS asgari puanları sayfada yazmıyor.",
    ],
    sources: [
      { label: "DEAI – Application manual (PDF)", url: "https://deai.ulb.be/files/application_manual_deai.pdf" },
      { label: "MIR – Admission", url: "https://www.master-mir.eu/admission/" },
      { label: "IFROS – Applicants", url: "https://ifrosmaster.org/ifros-applicants" },
      { label: "MATHS-DISC – How to apply", url: "https://www.mathsdisc.eu/admission/how-to-apply/" },
      { label: "SMACCs – Admission", url: "https://www.smaccs.eu/practical/admission/" },
      { label: "NeuroData – Application requirements", url: "https://www.neurodata-master.org/application-requirments" },
      { label: "EDISS – Admission requirements", url: "https://www.master-ediss.eu/admission-requirements/" },
      { label: "CYBERSURE – Admission", url: "https://www.cybersure-master.eu/admission" },
      { label: "EMAI – FAQ", url: "https://www.upf.edu/web/emai/faqs" },
      { label: "Tallinn Üniversitesi – English language proficiency (AISS)", url: "https://www.tlu.ee/en/dt/english-language-proficiency" },
      { label: "CoDaS – Admission", url: "https://www.unite-codas-master.eu/admission.html" },
      { label: "IMLEX – Admission criteria", url: "https://imlex.org/how-to-apply/admission-criteria/" },
      { label: "Imaging – Application and admission", url: "https://www.emjm-imaging.eu/application-and-admission/" },
      { label: "MULTICOM – How to apply", url: "https://multicom-em.eu/how-to-apply/" },
    ],
  },
  {
    id: "erasmus-mundus-gre",
    title: "Erasmus Mundus'ta GRE gerekir mi?",
    q: "Erasmus Mundus için GRE gerekiyor mu? Tek tek programlara bak.",
    topic: "Erasmus Mundus",
    asked: "2026-10-30",
    checked: "2026-10-30",
    short:
      "Hayır. Kabul sayfasını okuyabildiğim 14 programın hiçbiri GRE istemiyor. CYBERSURE 'varsa' yüklemeni istiyor, MULTICOM GMAT 570'i İngilizce kanıtı sayıyor. GRE'nin zorunlu olduğu yerler Almanya'da Mannheim Data Science ve RWTH.",
    body: () => (
      <>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Program</th><th>GRE / GMAT</th></tr></thead>
            <tbody>
              <tr><td>DEAI, MIR, IFROS, MATHS-DISC, SMACCs, NeuroData, EDISS, AISS, CoDaS, IMLEX, Imaging</td><td>Kabul sayfasında ve (DEAI için) başvuru kılavuzunda geçmiyor. İstenmiyor.</td></tr>
              <tr><td>EMAI</td><td>Resmi sayfalarda geçmiyor; MastersPortal da şart olmadığını yazıyor.</td></tr>
              <tr><td>CYBERSURE</td><td>"GMAT or GRE test result (if available)": zorunlu değil, varsa avantaj.</td></tr>
              <tr><td>MULTICOM</td><td>GRE yok. GMAT 570, İngilizce yeterliği kanıtlamanın yollarından biri olarak sayılıyor.</td></tr>
              <tr><td>CDE, CyberMACS, CYBERUS, EMECS</td><td>Doğrulanamadı.</td></tr>
            </tbody>
          </table>
        </div>
        <h3>GRE yine de işine yarar mı?</h3>
        <ul>
          <li>
            Almanya'da zorunlu olanlar: <P k="mannheim/data-science">Mannheim Data Science</P> (AB dışı adaylar için Quant ≥ 162, Verbal ≥ 151; seçim yalnızca GRE ile) ve uygulamada GRE'yi zorunlu gösteren <P k="rwth/data-science">RWTH programları</P>. Mannheim'da aynı GRE İngilizce belgesi olarak da sayılıyor.
          </li>
          <li>Türkiye'de Koç (GRE 155), Sabancı, ODTÜ ve İTÜ ALES yerine GRE kabul ediyor; böylece tek sınavla iki ülkeye başvurabilirsin. Bilkent ve TOBB ETÜ'de GRE yolu yurt dışında yaşayan veya yabancı uyruklu adaylar için yazılmış; Türkiye'de yaşayana ALES gerekiyor.</li>
          <li>Erasmus Mundus'ta sıralamayı GNO, ilgili dersler, motivasyon ve referanslar belirliyor. GNO'n 2,75 olduğu için CYBERSURE gibi "varsa" diyen programlarda iyi bir GRE Quant puanı zayıf notu biraz dengeleyebilir; ama bu bir tahmin, programlar ağırlık yazmıyor.</li>
        </ul>
      </>
    ),
    unverified: ["CDE, CyberMACS, CYBERUS ve EMECS sayfaları açılmadı veya şart yazmıyor."],
    sources: [
      { label: "CYBERSURE – Admission", url: "https://www.cybersure-master.eu/admission" },
      { label: "MULTICOM – How to apply", url: "https://multicom-em.eu/how-to-apply/" },
      { label: "DEAI – Application manual (PDF)", url: "https://deai.ulb.be/files/application_manual_deai.pdf" },
      { label: "Bilkent MFBE – Application Requirements", url: "https://mfbe.bilkent.edu.tr/?page_id=17" },
      { label: "TOBB ETÜ FBE – Başvuru Bilgileri", url: "https://www.etu.edu.tr/tr/enstitu/fen-bilimleri-enstitusu/basvuru-bilgileri" },
    ],
  },
  {
    id: "ielts-turu",
    title: "Hangi IELTS türüne girmeli?",
    q: "IELTS isteyen okullar için hangi tür IELTS'e girmem lazım?",
    topic: "Dil şartı",
    asked: "2026-10-30",
    checked: "2026-11-13",
    short:
      "IELTS Academic'e gir (General Training'e değil), bir sınav merkezinde; kâğıt ya da bilgisayar fark etmez. Evden yapılan IELTS Online'ı ve tek bölüm tekrarını (One Skill Retake) seçme, bazı okullar kabul etmiyor. Hedef puan genel 7,0 ve her bölüm en az 6,5. Türkiye'de IELTS'i yalnızca Bilkent ve Boğaziçi kabul ediyor; Türkiye'ye de başvuracaksan TOEFL iBT daha çok yerde geçiyor.",
    body: () => (
      <>
        <h3>IELTS türleri</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Tür</th><th>Ne için</th><th>Senin için</th></tr></thead>
            <tbody>
              <tr><td><b>IELTS Academic</b><span className="sub">Sınav merkezinde, kâğıtla veya bilgisayarla</span></td><td>Üniversite başvurusu</td><td>{yes}. IELTS kabul eden her okul bunu kabul ediyor. Bilkent bilgisayarlı ve kâğıt sınavı açıkça kabul ediyor. Türkiye'de Kasım 2026 ücreti British Council'da 12.000 TL, IDP'de 12.210 TL.</td></tr>
              <tr><td>IELTS General Training</td><td>Göç ve iş başvurusu</td><td>{no}. CoDaS ve RWTH açıkça reddediyor; listende yalnızca PoliMi ile TH Deggendorf (AI &amp; DS) kabul ediyor. Academic'e gir.</td></tr>
              <tr><td>IELTS Academic Online</td><td>Evden, gözetmenli</td><td>{maybe("Riskli")}. TU Berlin, TU Wien, AISS, CoDaS ve IMLEX kabul ediyor; EDISS ve Boğaziçi kabul etmiyor; çoğu okul yazmıyor.</td></tr>
              <tr><td>One Skill Retake</td><td>Tek bölümü yeniden alma</td><td>{maybe("Riskli")}. IMLEX kabul ediyor, Bilkent kabul etmiyor; çoğu okul yazmıyor. IDP Türkiye merkezlerde OSR desteği sunuyor ancak çevrimiçi sabit fiyat yayımlamıyor.</td></tr>
              <tr><td>IELTS for UKVI (Academic)</td><td>İngiltere vizesi</td><td>{maybe("Gerek yok")}. Aynı sınav, daha pahalı (Türkiye'de British Council 13.220 TL, IDP 13.500 TL; Life Skills 10.000 / 10.710 TL). CoDaS ve IMLEX kabul ediyor; başka bir sebebin yoksa normal Academic'e gir.</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Okul okul IELTS kuralı</h3>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Okul / program</th><th>Kabul edilen</th><th>Eşik</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr className="qa-group"><td colSpan={4}>Türkiye</td></tr>
              <tr><td><U id="bilkent" /></td><td>Academic, bilgisayarlı veya kâğıt. One Skill Retake kabul edilmiyor.</td><td className="num">6,5, her bölüm ≥ 5,5</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="boun" /></td><td>Academic (Online yok)</td><td className="num">6,5 · Yazma 6,5 (veya TWE Pass)</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="odtu" /></td><td>{no}. Eşdeğerlik tablosunda yok; sayfa, 23 Aralık 2022'den sonra alınan IELTS'i geçersiz sayıyor.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="itu" />, <U id="koc" />, <U id="sabanci" />, <U id="ozu" />, <U id="tobb" />, <U id="gsu" />, <U id="hacettepe" /></td><td>{no}. Kabul edilen sınav listelerinde IELTS yok.</td><td>—</td><td><Src k="resmi" /></td></tr>
              <tr className="qa-group"><td colSpan={4}>Almanya ve Avusturya</td></tr>
              <tr><td><P k="tu-berlin/computer-science">TU Berlin</P></td><td>Academic veya Academic Online</td><td className="num">6,5</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tuwien/data-science">TU Wien</P></td><td>Academic veya Academic Online</td><td className="num">6,5</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="bonn/computer-science">Bonn</P></td><td>Academic; online sürüm yazmıyor</td><td className="num">7,0</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tuebingen/machine-learning">Tübingen ML</P></td><td>Academic</td><td className="num">7,0</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tu-dresden/computer-science">TU Dresden CS</P></td><td>"IELTS" (tür yazmıyor)</td><td className="num">7,0, her bölüm ≥ 6,0</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="kit/computer-science">KIT</P></td><td>"IELTS" (tür yazmıyor); süresiz geçerli sayılıyor</td><td className="num">6,5, her bölüm ≥ 5,5</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="mannheim/data-science">Mannheim Data Science</P></td><td>Academic</td><td className="num">6,0</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="rwth/data-science">RWTH</P></td><td>Academic (General reddediliyor; ÜPO § 3 Abs. 9 + SSE/MI/HCIS sayfaları). RO ID 171729 arama özetinden.</td><td className="num">6,0 (B2)</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="hannover/computer-science">Hannover</P></td><td>Academic (yüz yüze, dijital veya Academic Online)</td><td className="num">7,0</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="stuttgart/infotech">Stuttgart INFOTECH</P></td><td>Academic (Online ve One Skill Retake yazmıyor)</td><td className="num">7,0</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="freiburg/computer-science">Freiburg</P></td><td>Academic (yüz yüze, test merkezi bilgisayarı veya Academic Online; One Skill Retake yazmıyor)</td><td className="num">7,0</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="th-deggendorf/artificial-intelligence-and-data-science">TH Deggendorf (AI &amp; DS)</P></td><td>Academic veya General (kâğıt ve onaylı bilgisayar; Indicator yok)</td><td className="num">5,5–6,5 (her bölüm)</td><td><Src k="resmi" /></td></tr>
              <tr className="qa-group"><td colSpan={4}>Erasmus Mundus</td></tr>
              <tr><td>EDISS</td><td>Academic; <b>Online kabul edilmiyor</b></td><td className="num">6,5, her bölüm ≥ 6</td><td><Src k="resmi" /></td></tr>
              <tr><td>CoDaS</td><td>Academic, Academic Online, UKVI Academic; General kabul edilmiyor. 1 Aralık 2024'ten sonra alınmış olmalı.</td><td className="num">6,5, yazma ≥ 6</td><td><Src k="resmi" /></td></tr>
              <tr><td>IMLEX</td><td>Academic, Online, UKVI ve One Skill Retake</td><td className="num">6,5</td><td><Src k="resmi" /></td></tr>
              <tr><td>AISS</td><td>Academic veya Academic Online</td><td className="num">6,5, her bölüm ≥ 5,5</td><td><Src k="resmi" /></td></tr>
              <tr><td>CYBERSURE</td><td>Academic; 16 Kasım 2024'ten sonra alınmış olmalı</td><td className="num">6,5, yazma ≥ 6,0</td><td><Src k="resmi" /></td></tr>
              <tr><td>EMAI</td><td>Academic</td><td className="num">6,5, her bölüm ≥ 6,5</td><td><Src k="resmi" /></td></tr>
              <tr><td>MULTICOM</td><td>IELTS</td><td className="num">7,5</td><td><Src k="resmi" /></td></tr>
              <tr><td>SMACCs</td><td>IELTS; eski evden sınav IELTS Indicator da kabul</td><td className="num">6,5, her bölüm ≥ 5,5</td><td><Src k="resmi" /></td></tr>
              <tr><td>NeuroData, Imaging, DEAI</td><td>Academic</td><td className="num">6,5 · 6 · 5,5</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>

        <p className="callout">
          <b>Türkiye'de IELTS neden geçmiyor?</b> Türk üniversiteleri lisansüstü dil şartında ÖSYM'nin eşdeğerlik listesine bakıyor. ÖSYM'nin 11 Mart 2025 tarihli belgesinde TOEFL iBT, PTE Academic ve Cambridge C1/C2 var, IELTS yok. Bu sınavlar Türkiye'de alınıyorsa devlet üniversitesi binasında yapılmış olmalı. Bilkent ve Boğaziçi IELTS'i kendi senato kararlarıyla kabul ediyor; Bilkent doktora adaylarından IELTS'in yanında ayrıca YDS istiyor.
        </p>

        <h3>Ne yapmalısın?</h3>
        <ul>
          <li><b>Yalnızca yurt dışına başvuracaksan:</b> IELTS Academic, sınav merkezinde. Hedef genel 7,0 ve her bölüm en az 6,5; bu, MULTICOM (7,5) dışında listendeki her eşiği karşılar. Yazma bölümü ayrıca isteniyor (Boğaziçi 6,5, CoDaS ve CYBERSURE 6), onu ihmal etme.</li>
          <li><b>Türkiye'ye de başvuracaksan:</b> TOEFL iBT tek sınavla iki tarafı kapsar. ODTÜ, İTÜ, Koç, Sabancı ve Özyeğin TOEFL'ı kabul ediyor, IELTS'i etmiyor; baktığım yurt dışı programların hepsi de TOEFL kabul ediyor. TOEFL'ı devlet üniversitesindeki bir merkezde al, Home Edition'a girme. 21 Ocak 2026'dan beri TOEFL 1–6 ölçeğinde; ODTÜ değerlendirmede belgedeki eski 120'lik puanı kullanıyor.</li>
          <li><b>Zamanlama:</b> Erasmus Mundus burs turları Ocak 2027'de kapanıyor; sonucun elinde olsun diye sınava en geç Aralık başında gir. Çoğu yerde sonuç iki yıl geçerli.</li>
          <li><b>Sonuç gönderimi:</b> EDISS sonucu Åbo Akademi'ye, RWTH kendi kurum numarasına gönderilmesini istiyor; başvurduğun programın sayfasında bu satıra bak.</li>
        </ul>
      </>
    ),
    unverified: [
      "Türkiye ücretleri (British Council / IDP) Kasım 2026'da resmi Türkiye sayfalarından doğrulandı; yalnızca IDP One Skill Retake ücreti çevrimiçi yayımlanmadığından yerel merkez teyidine bağlı. Küresel sınav tanımları için ielts.org ayrıca açılmadı.",
      "Boğaziçi'nin IELTS şartı 12.06.2026 tarihinden itibaren geçerli Senato esaslarından ve Başvuru Belgeleri sayfasından doğrulandı (IELTS Online kabul edilmiyor); 2026-27 Bahar program kontenjanları ise 14–21 Aralık döneminde açılacak.",
      "RWTH: B2 6,0 eşiği ÜPO § 3 Abs. 9 PDF'inden, Academic IELTS zorunluluğu (General reddi) ise SSE/MI/HCIS resmi başvuru sayfalarından doğrulandı; yalnızca RO ID 171729 kurum numarası arama özetinden.",
      "Freiburg (IELTS Academic Online kabul; One Skill Retake yazmıyor), Hannover (Academic Online kabul; One Skill Retake yazmıyor) ve Stuttgart INFOTECH (yalnızca IELTS Academic yazıyor) için One Skill Retake kuralı resmi belgelerde anılmıyor.",
      "ÖSYM eşdeğerlik belgesi ÖSYM sunucusundan indirilemedi; aynı dosyanın Akdeniz Üniversitesi'ndeki kopyası okundu. 11 Mart 2025'ten yeni bir sürüm olup olmadığı bilinmiyor.",
      "Çoğu Alman ve Erasmus Mundus programı IELTS Online ve One Skill Retake hakkında bir şey yazmıyor; 'riskli' değerlendirmesi bu sessizliğe dayanıyor.",
    ],
    sources: [
      { label: "ÖSYM – Uluslararası Yabancı Dil Sınavları Eşdeğerlikleri, 11.03.2025 (Akdeniz Üniv. kopyası)", url: "https://webis.akdeniz.edu.tr/uploads/1053/content/esdegerlikdokuman_14032025.pdf" },
      { label: "Bilkent MFBE – Application Requirements", url: "https://mfbe.bilkent.edu.tr/?page_id=17" },
      { label: "Boğaziçi – Senato tarafından kabul edilen dil yeterlik sınavları (DOCX)", url: "https://mediastore.cc.bogazici.edu.tr/web/userfiles/files/Assets/Documents/Dosyalar/senato_tarafindan_kabul_edilen_dil_yeterlik_sinavlari.docx" },
      { label: "ODTÜ – English exam equivalence table", url: "https://oidb.metu.edu.tr/en/equivalence-table-english-language-exams-recognized-metu-undergraduate-and-graduate-students" },
      { label: "ODTÜ Enformatik – Application Requirements", url: "https://ii.metu.edu.tr/application-requirements" },
      { label: "İTÜ – Geçerli İngilizce Sınavlar ve Minimum Puanları", url: "https://www.sis.itu.edu.tr/TR/mevzuat/ingilizce-gecerli-sinavlar.php" },
      { label: "Özyeğin FBE – Application and Admission (sınav tablosu görseli)", url: "https://www.ozyegin.edu.tr/en/graduate-school-engineering-and-science/application-and-admission" },
      { label: "TU Berlin – English proficiency FAC IV", url: "https://www.tu.berlin/en/eecs/academics-teaching/study-offer/masters-programs/english-proficiency-fac-iv-masters-programs" },
      { label: "TU Wien – Competence in English", url: "https://www.tuwien.at/en/studies/admission/masters-programmes/other-inter-national-bachelors-degree/competence-in-english" },
      { label: "Bonn Informatik – Master program application", url: "https://www.informatik.uni-bonn.de/en/studies/master-programs/master-program-application" },
      { label: "Tübingen – Machine Learning admission", url: "https://uni-tuebingen.de/en/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/studium/studierende/lehre-studienorganisation/studiengaenge/machine-learning/admission-and-application/" },
      { label: "TU Dresden – M.Sc. Computer Science admission", url: "https://tu-dresden.de/ing/informatik/studium/studienangebot/master-studiengaenge/m-sc-computer-science/admission?set_language=en" },
      { label: "KIT – Master Computer Science", url: "https://www.sle.kit.edu/english/vorstudium/master-computer-science.php" },
      { label: "LUH Hannover – Accepted language certificates 02/2026 (PDF)", url: "https://www.llc.uni-hannover.de/fileadmin/fsz/Testen_Pruefen/Uebersicht_akzeptierte_Sprachnachweise_an_der_LUH.pdf" },
      { label: "Stuttgart INFOTECH – Admission requirements", url: "https://www.infotech.uni-stuttgart.de/application/requirements/" },
      { label: "EDISS – Admission requirements", url: "https://www.master-ediss.eu/admission-requirements/" },
      { label: "CoDaS – Admission", url: "https://www.unite-codas-master.eu/admission.html" },
      { label: "IMLEX – Admission criteria", url: "https://imlex.org/how-to-apply/admission-criteria/" },
      { label: "Tallinn Üniversitesi – English language proficiency (AISS)", url: "https://www.tlu.ee/en/dt/english-language-proficiency" },
      { label: "CYBERSURE – Admission", url: "https://www.cybersure-master.eu/admission" },
      { label: "UPF – Master's admission requirements (EMAI bölümü)", url: "https://www.upf.edu/web/masters/1_requisits" },
      { label: "Freiburg – M.Sc. Computer Science", url: "https://www.tf.uni-freiburg.de/en/study-programs/computer-science/m-sc-computer-science" },
      { label: "TH Deggendorf – Language requirements (04.11.2026, PDF)", url: "https://www.th-deg.de/Studieninteressierte/Bewerbung/language_requirements_German-English_DEG.pdf" },
      { label: "RWTH – Language requirements overview (ÜPO PDF)", url: "https://www.rwth-aachen.de/global/show_document.asp?id=aaaaaaaaabpixuo&download=1" },
      { label: "RWTH – Software Systems Engineering, Application for Admission", url: "https://sc.informatik.rwth-aachen.de/en/studium/master/sse/application-for-admission/" },
      { label: "Boğaziçi – Lisansüstü Programlara Başvuru Belgeleri", url: "https://adaylar.bogazici.edu.tr/tr-TR/Sayfa/BasvuruBelge/Lisansustu" },
      { label: "British Council Türkiye – IELTS Tarihleri ve Ücretleri", url: "https://www.britishcouncil.org.tr/exam/ielts/dates-fees-locations" },
      { label: "IDP IELTS Türkiye – Sınav Tarihleri ve Ücretleri", url: "https://ielts.idp.com/turkey/test-dates" },
    ],
  },
  {
    id: "toefl-mi",
    title: "IELTS yerine TOEFL olur mu?",
    q: "IELTS yerine TOEFL'a girmem mantıklı mı? TOEFL'ı kabul etmeyecek okullar var mı?",
    topic: "Dil şartı",
    asked: "2026-10-30",
    checked: "2026-11-13",
    short:
      "Evet, mantıklı. Baktığım okulların hiçbiri TOEFL iBT'yi reddetmiyor, Türkiye'de ise IELTS'ten çok daha fazla yerde geçiyor. Dikkat edeceğin iki şey var: evden yapılan Home Edition'ı Türk okulları, EMAI ve MULTICOM kabul etmiyor; birkaç sınavın en iyi bölümlerini birleştiren MyBest puanını TU Berlin, Bilkent ve Sabancı saymıyor. Sınava Türkiye'de devlet üniversitesindeki bir merkezde gir. Hedef: yeni ölçekte genel 5,0 ve her bölüm en az 4,5.",
    body: () => (
      <>
        <h3>Neden TOEFL?</h3>
        <ul>
          <li><b>Türkiye:</b> Türk üniversiteleri ÖSYM'nin eşdeğerlik listesine bakıyor; listede TOEFL iBT var, IELTS yok. Bu yüzden 10 okulun 8'i IELTS'i kabul etmiyor ama TOEFL'ı kabul ediyor. IELTS'i yalnızca Bilkent ve Boğaziçi alıyor, onlar da TOEFL'ı alıyor.</li>
          <li><b>Yurt dışı:</b> Almanya, Avusturya, İtalya ve Erasmus Mundus'ta kuralını okuyabildiğim her program TOEFL iBT'yi kabul ediyor. Saarland ve Passau'nun uygulamadaki kaydında yalnızca IELTS yazıyordu; ikisinin resmi listesinde de TOEFL var, kayıtları düzelttim.</li>
          <li>TOEFL ITP ve TOEFL Essentials başka sınavlardır. Çoğu okul (Bilkent, KIT, TH Deggendorf, EMAI, ÖSYM) yalnızca TOEFL iBT'yi kabul ediyor (Passau TOEFL ITP ≥ 543'ü, Freiburg TOEFL Essentials'ı ayrıca kabul etse de geneli kapsamaz). <b>iBT'ye gir.</b></li>
        </ul>

        <h3>Okul okul TOEFL kuralı</h3>
        <p>"Eşik" sütununda önce eski 0–120 ölçeği, sonra okulun yazdığı yeni 1–6 karşılığı var. Okul yeni ölçek yazmamışsa yalnızca eski puan var.</p>
        <div className="tbl-wrap">
          <table className="qa-table">
            <thead><tr><th>Okul / program</th><th>Eşik</th><th>Home Edition</th><th>Kaynak</th></tr></thead>
            <tbody>
              <tr className="qa-group"><td colSpan={4}>Türkiye</td></tr>
              <tr><td><U id="odtu" /></td><td className="num">79 (EPE 65 karşılığı)</td><td>{no}. Türkiye'de devlet üniversitesi binasında yapılmış olmalı. 2026 sonrası belgelerde 120'lik puana bakılıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="itu" /></td><td className="num">78 / *4 (OTE 111 · e-TEP 50)</td><td>{no}. Senato 808/838/903 gereği Home Ed. ve çevrimiçi sınavlar kabul edilmiyor; sınav devlet üniversitesindeki merkezde alınmalı, başvuruda çıktı + ETS "View Order Confirmation" yükleniyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="bilkent" /></td><td className="num">87 / 4,5</td><td>{no}. MyBest puanı da kabul edilmiyor; doktorada Türkiye'de devlet üniversitesi binası şartı var. TOEFL kodu 0620.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="boun" /></td><td className="num">Genel 4,5 · her bölüm 4,5 (veya TWE Pass)</td><td>{no}. 12.06.2026 Senato esasları ve Başvuru Belgeleri sayfasına göre Home Edition kabul edilmiyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="sabanci" /> · <U id="ozu" /></td><td className="num">80 / 4 · 66 (Finans 78)</td><td>{no}. Her iki üniversitenin resmi sayfası TOEFL Home Edition'ı açıkça reddediyor; Türkiye'de devlet üniversitesi binası şartı geçerli (Sabancı MyBest/Best Score da kabul etmiyor).</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="koc" /> · <U id="gsu" /></td><td className="num">80 / 4 · 84</td><td rowSpan={2}>{maybe("Büyük ihtimalle hayır")}. ÖSYM/ÜAK kuralına göre Türkiye'de alınan sınav devlet üniversitesi binasında yapılmış olmalı; evden sınav bu şartı karşılamaz. Koç, GSÜ, TOBB ETÜ ve Hacettepe sayfalarında ayrıca "Home Edition" kelimesi geçmiyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><U id="tobb" /> · <U id="hacettepe" /></td><td className="num">YDS karşılığı (iBT) · Bilgisayar Müh. 84 (Dr. 96)</td><td><Src k="resmi" /></td></tr>
              <tr className="qa-group"><td colSpan={4}>Almanya ve Avusturya</td></tr>
              <tr><td><P k="tu-berlin/computer-science">TU Berlin</P></td><td className="num">86 / 4,5</td><td>{yes}. MyBest kabul edilmiyor, tek oturumdaki puan sayılıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tuwien/data-science">TU Wien</P></td><td className="num">87 / 4,5</td><td>{yes}</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="jku/artificial-intelligence">JKU AI</P></td><td className="num">88 / 4,5 (konuşma ≥ 4, diğerleri ≥ 4,5)</td><td>{yes}</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="passau/computer-science">Passau</P></td><td className="num">72–94 / 4,0–4,5 (ITP ≥ 543 de kabul)</td><td>{yes} (TOEFL@home)</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="th-deggendorf/artificial-intelligence-and-data-science">TH Deggendorf AI &amp; DS</P></td><td className="num">72–94</td><td>{no}. Test Date puanı gerekli; Home Edition, ITP ve MyBest yok (&lt; 2 yıl).</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="kit/computer-science">KIT</P></td><td className="num">90</td><td>{maybe("Yazmıyor")}. Puan süresiz geçerli sayılıyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="bonn/computer-science">Bonn</P></td><td className="num">95 / 5</td><td>{maybe("Yazmıyor")}</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="saarland/computer-science">Saarland</P></td><td className="num">95 (2026 ölçeği 5/6)</td><td>{yes} (Home Edition ve süresi dolmuş belgeler kabul)</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="freiburg/computer-science">Freiburg CS</P></td><td className="num">95 / 5,0</td><td>{yes} (Home Edition ve TOEFL Essentials kabul)</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="fu-berlin/data-science">FU Berlin DS</P></td><td className="num">95 / 5</td><td>{maybe("Yazmıyor")}</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tuebingen/machine-learning">Tübingen ML</P> · <P k="tu-dresden/computer-science">TU Dresden CS</P></td><td className="num">100 / 5 (Dresden: bölümler ≥ 20 / 4)</td><td>{maybe("Yazmıyor")}</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="tu-dresden/computational-modeling-and-simulation">TU Dresden CMS</P></td><td className="num">80 / 4,5</td><td>{maybe("Yazmıyor")}</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="rwth/data-science">RWTH</P></td><td className="num">B2: 90 / 4,5 (§ 3 Abs. 9 ÜPO)</td><td>{maybe("Yazmıyor")}. MyBest kabul edilmiyor; RWTHonline'da doğrulama (8504 GRE sayfasında doğrulandı; TOEFL için eski özetten).</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="goethe/quantitative-finance-msq">Goethe MSQ</P> · <P k="rptu/actuarial-and-financial-mathematics">RPTU AFM</P> · <P k="tum/mathematics-in-data-science">TUM MMDS/MathFinance</P></td><td className="num">93 · 80 · 88</td><td>{maybe("Yazmıyor")} (üçünde de İngilizce lisans / modül muafiyeti açık)</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="mannheim/data-science">Mannheim Data Science</P></td><td className="num">72</td><td>{maybe("Yazmıyor")}</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="wuerzburg/computer-science">Würzburg CS</P></td><td>Eşik yazmıyor; örnek olarak yalnızca IELTS geçiyor.</td><td>—</td><td><Src k="yok" /></td></tr>
              <tr className="qa-group"><td colSpan={4}>İtalya</td></tr>
              <tr><td><P k="polimi/computer-science-and-engineering">PoliMi</P></td><td className="num">78 / <b>4,5</b></td><td>{yes} (Home Edition dahil). Yeni ölçekte ETS'nin önerdiği 4 değil, 4,5 istiyor; ETS kodu 9795.</td><td><Src k="resmi" /></td></tr>
              <tr><td><P k="unibo/artificial-intelligence">UniBo AI</P></td><td className="num">80</td><td>{maybe("Yazmıyor")}. Belge 3 yıldan eski olmamalı.</td><td><Src k="resmi" /></td></tr>
              <tr className="qa-group"><td colSpan={4}>Erasmus Mundus</td></tr>
              <tr><td>EMAI</td><td className="num">90, her bölüm ≥ 22</td><td>{no}. Açıkça kabul edilmiyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>EDISS · CYBERSURE · CoDaS · IMLEX</td><td className="num">93 / 4,5 · 92 / 4,5 · 92 / 4,5 · 92 / 4,5</td><td>{maybe("Bu oturumda bakılmadı")}</td><td><Src k="resmi" /></td></tr>
              <tr><td>AISS · MIR · SMACCs · NeuroData</td><td className="num">92 / 4 · 90 · 90 · 85</td><td>{maybe("Bu oturumda bakılmadı")}</td><td><Src k="resmi" /></td></tr>
              <tr><td>MULTICOM</td><td className="num">105</td><td>{no}. Başvuru sayfası TOEFL Home Edition'ı açıkça reddediyor.</td><td><Src k="resmi" /></td></tr>
              <tr><td>MATHS-DISC · Imaging · DEAI</td><td className="num">80 · 78 · 72</td><td>{maybe("Bu oturumda bakılmadı")}</td><td><Src k="resmi" /></td></tr>
            </tbody>
          </table>
        </div>

        <p className="callout">
          <b>TOEFL 21 Ocak 2026'da değişti.</b> Puan artık 1–6 arası, yarım puan adımlarla. Genel puan, dört bölümün ortalaması en yakın yarım puana yuvarlanarak bulunuyor. Ocak 2028'e kadar sonuç belgesinde eski 0–120 ölçeğinde bir karşılık da yazıyor. ETS'nin önerdiği dönüşüm: 100 → 5, 90 → 4,5, 80 → 4, 70 → 3,5. Yeni ölçekte 5, eski ölçekte 95–106 aralığına denk geliyor. IELTS karşılığı: IELTS 7,0 ≈ TOEFL 5, IELTS 6,5 ≈ TOEFL 4,5. Okullar bu dönüşümü farklı uyguluyor: PoliMi eski 78'e karşılık 4,5 istiyor, ODTÜ belgedeki 120'lik puana bakıyor. Eşik yalnızca eski ölçekte yazıyorsa belgendeki 0–120 karşılığına bak.
        </p>

        <h3>Ne yapmalısın?</h3>
        <ul>
          <li><b>Sınav türü:</b> TOEFL iBT, test merkezinde. Türkiye'de devlet üniversitesi binasındaki bir merkezi seç; ÖSYM ve İTÜ bunu şart koşuyor, ODTÜ de aynı kuralı yazıyor. Home Edition'a girme: TU Berlin, TU Wien, JKU, Passau, Saarland ve Freiburg kabul etse de Türk okulları, TH Deggendorf ve EMAI kabul etmiyor.</li>
          <li><b>Hedef puan:</b> Genel 5,0 ve her bölüm en az 4,5. Bu, Tübingen, TU Dresden ve Bonn (5) dahil listendeki eşikleri karşılıyor; yalnızca MULTICOM'un 105'i (yaklaşık 5,5) dışarıda kalıyor. EMAI'nin "her bölüm ≥ 22" şartı eski ölçekte; ETS tablosuna göre 22 okumada 4,5, dinlemede 5, yazmada 4,5, konuşmada 4'e denk geliyor. EMAI yeni ölçekteki karşılığı yazmamış, emin olmak için sor.</li>
          <li><b>MyBest'e güvenme:</b> Farklı sınavların en iyi bölümlerini birleştiren MyBest puanını TU Berlin, RWTH, TH Deggendorf ve Bilkent kabul etmiyor. Eşiği tek oturumda geçmeyi hedefle.</li>
          <li><b>Geçerlilik:</b> Çoğu yerde 2 yıl (ODTÜ, İTÜ, Bilkent, Boğaziçi, JKU, Passau, TH Deggendorf). UniBo 3 yıl, KIT ve PoliMi süresiz sayıyor. Bahar ve güz 2027 başvurularına aynı sınavla girebilirsin.</li>
          <li><b>Zamanlama:</b> Erasmus Mundus burs turları Ocak 2027'de kapanıyor; sınava en geç Aralık başında gir.</li>
          <li><b>Gerekmeyebilir:</b> Özyeğin'de İngilizce lisans muafiyeti var (bkz. 4. soru). Yalnızca Özyeğin'e başvuracaksan sınava gerek yok.</li>
        </ul>
      </>
    ),
    unverified: [
      "ÖSYM'nin yeni 1–6 ölçeği için eşdeğerlik tablosu yayımlayıp yayımlamadığı bilinmiyor; okunan 14.03.2025 tarihli ÖSYM ve Hacettepe belgeleri yalnızca 0–120 ölçeğini içeriyor (İTÜ 04.06.2026 ve Boğaziçi 12.06.2026 Senato esasları ile Bilkent/Koç/Sabancı kendi 1–6 karşılıklarını yayımladı).",
      "Koç, GSÜ, TOBB ETÜ ve Hacettepe sayfalarında açıkça 'Home Edition' ibaresi geçmiyor; reddetme değerlendirmesi ÖSYM/ÜAK'ın 'Türkiye'de devlet üniversitesi binası' şartına dayanıyor. Boğaziçi, İTÜ, Bilkent, Sabancı ve Özyeğin ise Home Edition'ı açıkça reddediyor.",
      "RWTH için 8504 kodu GRE PDF'inde doğrulandı; TOEFL için RWTHonline doğrulaması esas, eski rehberdeki 8504 notu teyit bekliyor.",
      "KIT, Bonn, TU Dresden, RWTH, FU Berlin, Goethe, RPTU, TUM, Mannheim, UniBo ve EMAI dışındaki Erasmus Mundus programları Home Edition hakkında bir şey yazmıyor ya da bu oturumda bakılmadı.",
      "Würzburg CS sayfasında TOEFL eşiği yok. Heidelberg, Stuttgart CS, LMU, FAU (Anubis koruması), Frankfurt UAS (site yenileniyor) ile CDE, CyberMACS, CYBERUS ve EMECS'in TOEFL kurallarına bu soru için bakılmadı.",
      "EMAI'nin 'her bölüm ≥ 22' şartının yeni ölçekteki karşılığı programın sayfasında yazmıyor.",
    ],
    sources: [
      { label: "ETS – TOEFL Score Scale Update: A Guide for Institutions", url: "https://www.ets.org/toefl/institutions/ibt/score-scale-update.html" },
      { label: "ETS – Understanding TOEFL iBT Score Displays in 2026", url: "https://www.ets.org/toefl/blog/understanding-toefl-ibt-score-displays.html" },
      { label: "ÖSYM – Uluslararası Yabancı Dil Sınavları Eşdeğerlikleri, 11.03.2025 (Akdeniz Üniv. kopyası)", url: "https://webis.akdeniz.edu.tr/uploads/1053/content/esdegerlikdokuman_14032025.pdf" },
      { label: "ODTÜ – English exam equivalence table", url: "https://oidb.metu.edu.tr/en/equivalence-table-english-language-exams-recognized-metu-undergraduate-and-graduate-students" },
      { label: "İTÜ – Geçerli İngilizce Sınavlar ve Minimum Puanları", url: "https://www.sis.itu.edu.tr/TR/mevzuat/ingilizce-gecerli-sinavlar.php" },
      { label: "Bilkent MFBE – Application Requirements", url: "https://mfbe.bilkent.edu.tr/?page_id=17" },
      { label: "Boğaziçi – Senato tarafından kabul edilen dil yeterlik sınavları (DOCX)", url: "https://mediastore.cc.bogazici.edu.tr/web/userfiles/files/Assets/Documents/Dosyalar/senato_tarafindan_kabul_edilen_dil_yeterlik_sinavlari.docx" },
      { label: "TU Berlin – English proficiency FAC IV", url: "https://www.tu.berlin/en/eecs/academics-teaching/study-offer/masters-programs/english-proficiency-fac-iv-masters-programs" },
      { label: "TU Wien – Competence in English", url: "https://www.tuwien.at/en/studies/admission/masters-programmes/other-inter-national-bachelors-degree/competence-in-english" },
      { label: "JKU – Language Proficiency in English", url: "https://www.jku.at/en/degree-programs/students/start-your-studies/proof-of-language-proficiency/language-proficiency-in-english/" },
      { label: "Passau – English as an admission requirement & M.Sc. CS FAQ", url: "https://www.uni-passau.de/en/apply/requirements-for-study/english" },
      { label: "Passau – M.Sc. Computer Science FAQ", url: "https://www.uni-passau.de/en/msc-computer-science/faq-application-msc-computer-science" },
      { label: "TH Deggendorf – Language requirements (04.11.2026, PDF)", url: "https://www.th-deg.de/Studieninteressierte/Bewerbung/language_requirements_German-English_DEG.pdf" },
      { label: "KIT – Master Computer Science", url: "https://www.sle.kit.edu/english/vorstudium/master-computer-science.php" },
      { label: "Bonn Informatik – Master program application", url: "https://www.informatik.uni-bonn.de/en/studies/master-programs/master-program-application" },
      { label: "Saarland Informatics Campus – Application Guide", url: "https://saarland-informatics-campus.de/en/studium-studies/master-english/application-guide/" },
      { label: "Freiburg – M.Sc. Computer Science", url: "https://www.tf.uni-freiburg.de/en/study-programs/computer-science/m-sc-computer-science" },
      { label: "FU Berlin – Foreign language admission requirements", url: "https://www.fu-berlin.de/en/studium/bewerbung/master/konsekutive-masterstudiengaenge/sprachliche-zugangsvoraussetzungen/index.html" },
      { label: "RWTH – Language requirements overview (ÜPO PDF)", url: "https://www.rwth-aachen.de/global/show_document.asp?id=aaaaaaaaabpixuo&download=1" },
      { label: "TU Dresden – CMS Application", url: "https://tu-dresden.de/ing/informatik/studium/studienangebot/master-studiengaenge/computational-modeling-and-simulation/application" },
      { label: "Goethe GSEFM – Admission requirements", url: "https://www.gsefm.eu/applicants/requirements-and-deadlines.html" },
      { label: "RPTU Matematik – M.Sc. application", url: "https://math.rptu.de/en/studies/study-programmes/msc/application-master" },
      { label: "TUM – Mathematics in Data Science (FPSO § 36)", url: "https://www.tum.de/en/studies/degree-programs/detail/mathematics-in-data-science-master-of-science-msc" },
      { label: "PoliMi – Language requirements, Laurea Magistrale 2026/27", url: "https://www.polimi.it/en/students/language-requirements/students-of-laurea-magistrale-study-programmes" },
      { label: "PoliMi – List of documents required (TOEFL Home Edition)", url: "https://www.polimi.it/en/prospective-students/how-to-apply/admission-to-laurea-magistrale/foreign-qualification/application/list-of-documents-required-by-the-admissions-office" },
      { label: "UniBo AI – How to enrol", url: "https://corsi.unibo.it/2cycle/artificial-intelligence/how-to-enrol" },
      { label: "UPF – Master's admission requirements (EMAI bölümü)", url: "https://www.upf.edu/web/masters/1_requisits" },
      { label: "Boğaziçi – Lisansüstü Programlara Başvuru Belgeleri", url: "https://adaylar.bogazici.edu.tr/tr-TR/Sayfa/BasvuruBelge/Lisansustu" },
      { label: "Sabancı – Graduate Applications Requirements 2026-27", url: "https://www.sabanciuniv.edu/en/academic/admissions/graduate-applications-requirements" },
      { label: "Özyeğin FBE – Application and Admission", url: "https://www.ozyegin.edu.tr/en/graduate-school-engineering-and-science/application-and-admission" },
      { label: "Hacettepe FBE – 2026-27 Güz Başvuru Koşulları (PDF)", url: "https://fs.hacettepe.edu.tr/fenbilimleri/dosyalar/basvuru_kontenjan_kesinkayit/26-27guzbasvurukosullari25.pdf" },
      { label: "GSÜ FBE – Yüksek Lisans Programları", url: "https://fbe.gsu.edu.tr/tr/basvuru/yuksek-lisans-programlari" },
      { label: "TOBB ETÜ FBE – Başvuru Bilgileri", url: "https://www.etu.edu.tr/tr/enstitu/fen-bilimleri-enstitusu/basvuru-bilgileri" },
      { label: "MULTICOM – How to apply", url: "https://multicom-em.eu/how-to-apply/" },
    ],
  },
];
