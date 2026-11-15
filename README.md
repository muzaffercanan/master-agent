<p align="center">
  <img src="docs/ekran/banner.svg" alt="Master Atlası: Türkiye, Almanya, İtalya ve Avusturya'daki yüksek lisans programları için araştırma atlası" width="100%">
</p>

<p align="center">
  <img alt="Node 20+" src="https://img.shields.io/badge/Node-20%2B-1B1F3B?style=flat-square">
  <img alt="Vite 5" src="https://img.shields.io/badge/Vite-5-3442B8?style=flat-square">
  <img alt="React 18" src="https://img.shields.io/badge/React-18-3442B8?style=flat-square">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3442B8?style=flat-square">
  <img alt="zod şeması" src="https://img.shields.io/badge/veri-zod%20%C5%9Femas%C4%B1-B43C0A?style=flat-square">
  <img alt="Sunucu yok" src="https://img.shields.io/badge/sunucu-yok%2C%20yerel%20%C3%A7al%C4%B1%C5%9F%C4%B1r-166534?style=flat-square">
</p>

**Master Atlası**, yüksek lisans başvurusu yapacak bir bilgisayar mühendisliği mezunu için yazılmış, **bilgisayarında çalışan** bir araştırma aracı. Dört ülkedeki programların başvuru dönemlerini, şartlarını, ücretlerini ve burslarını tek listede toplar; profilini girdiğinde her programın yanına "Uygun", "Sınırda", "Yetmiyor" ya da "Eksik bilgi" etiketini koyar.

Tablolar arasında kaybolmak, aynı bilgiyi on sekmede aramak ve "bu tarih kesin miydi?" diye düşünmek yerine: bir liste, bir filtre paneli, her sayının yanında kaynağı ve kesinlik durumu.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/ekran/programlar-koyu.png">
    <img src="docs/ekran/programlar.png" alt="Programlar sayfası: solda filtre paneli, sağda uygunluk etiketli program kartları" width="100%">
  </picture>
</p>

---

## İçindekiler

- [Neler yapabilir](#neler-yapabilir)
- [Kapsam](#kapsam)
- [Ekranlar](#ekranlar)
- [Verilere neden güvenebilirsin](#verilere-neden-güvenebilirsin)
- [Hızlı başlangıç](#hızlı-başlangıç)
- [Nasıl çalışıyor](#nasıl-çalışıyor)
- [Yeni okul veya program eklemek](#yeni-okul-veya-program-eklemek)
- [Gizlilik](#gizlilik)

---

## Neler yapabilir

| | |
|---|---|
| **Her dönem ayrı** | Güz, bahar, kış (WiSe), yaz (SoSe) ayrı ayrı; erken, normal, geç ve AB dışı turlar ayrı satırda. Yalnızca tek dönem öğrenci alan programlar işaretli ve ayrıca filtrelenebilir. |
| **Profiline göre uygunluk** | GNO, ALES, IELTS / TOEFL / YDS / YÖKDİL / PTE / Duolingo, GRE, Almanca seviyesi, iş deneyimi ve alan bazında ECTS. Alman programlarında not, Bavyera formülüyle Alman sistemine çevrilip karşılaştırılır. Sınav geçerlilik süreleri de kontrol edilir. |
| **Gerçek yıllık maliyet** | Öğrenim ücreti, dönem katkı payı, AB dışı ücret ve **bölgesel ücret** (Baden-Württemberg 1.500 €/dönem gibi) ayrı kalemler; toplam, tarihli kurla EUR'a çevrilir. |
| **Burslar** | Program, okul ve ülke düzeyinde burslar; Erasmus Mundus alt programları, bloke hesabın yerini tutup tutmadığı, Türk vatandaşına açık olup olmadığı. |
| **Takvim** | Başvuru pencereleri, burs çağrıları ve sınav tarihleri tek akışta; 14 ve 3 gün önce hatırlatıcılı `.ics` dosyası olarak telefon takvimine aktarılır. |
| **Karar araçları** | Kısa liste, en fazla 4 programı yan yana karşılaştırma (farklı satırlar renkli), başvuru takibi, ülke ülke yapılacaklar listesi, kişisel notlar. |
| **Hocalar ve sıralamalar** | Okullarda çalışılabilecek hocalar ve araştırma alanları; dört ülke için dört genel (THE, QS, ARWU, U.S. News) ve beş bilgisayar bilimi sıralaması (CSRankings dahil) tek tabloda. |
| **Soru-Cevap** | Araştırılmış cevaplar: kısa cevap, ayrıntı, kaynaklar ve doğrulanamayanlar ayrı başlıkta. Arayüzden düzenlenip silinebilir. |
| **Paylaşılabilir filtreler** | Bütün filtreler adres çubuğunda durur; bir linki kopyaladığında aynı görünüm açılır. |

## Kapsam

Sayılar 16 Kasım 2026 tarihli; güncel durum için `npm run check`.

| Ülke | Okul | Program | Not |
|---|---:|---:|---|
| 🇹🇷 Türkiye | 10 | 76 | Bilkent, ODTÜ, Hacettepe, TOBB ETÜ, Boğaziçi, Galatasaray, İTÜ, Koç, Özyeğin, Sabancı |
| 🇩🇪 Almanya | 29 | 57 | Her programda uni-assist yolu (VPD, tam, doğrudan) ayrıca belirtilir |
| 🇮🇹 İtalya | 7 | 17 | PoliMi, PoliTo, UniBo, Sapienza, Padova, Pisa, Trento |
| 🇦🇹 Avusturya | 3 | 4 | TU Wien, JKU Linz, WU Wien |
| **Toplam** | **49** | **154** | ayrıca 280 hoca, 21 burs kaydı, 4 × 9 sıralama tablosu |

## Ekranlar

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/ekran/bugun.png" alt="Bugün sayfası">
      <p><b>Bugün</b>: yaklaşan son başvurular, takip ettiklerin, kısa listen ve sıradaki yapılacaklar.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/ekran/program.png" alt="Program sayfası">
      <p><b>Program</b>: her şart satırında senin durumun; sağda ücret dökümü ve ulusal burslar.</p>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/ekran/okul.png" alt="Okul sayfası">
      <p><b>Okul</b>: okulun bütün programları, ortak şartlar, ücretler ve çalışılabilecek hocalar.</p>
    </td>
    <td valign="top">
      <img src="docs/ekran/ulke.png" alt="Ülke sayfası">
      <p><b>Ülke</b>: dönem sistemi, bloke hesap, not dönüşümü ve bölgesel ücretler.</p>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/ekran/burslar.png" alt="Burslar sayfası">
      <p><b>Burslar</b>: tam burs, bloke hesap yerine geçenler ve yaklaşan çağrılar için filtreler.</p>
    </td>
    <td valign="top">
      <img src="docs/ekran/takvim.png" alt="Takvim sayfası">
      <p><b>Takvim</b>: dört ülkenin turları, burs çağrıları ve sınavlar; <code>.ics</code> olarak dışa aktarılır.</p>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/ekran/rankingler.png" alt="Rankingler sayfası">
      <p><b>Rankingler</b>: dört genel ve beş bilgisayar bilimi sıralaması, yayımlandığı biçimde.</p>
    </td>
    <td valign="top">
      <img src="docs/ekran/karsilastir.png" alt="Karşılaştır sayfası">
      <p><b>Karşılaştır</b>: en fazla dört program yan yana; farklı olan satırlar renkli.</p>
    </td>
  </tr>
</table>

**Telefonda da çalışır.** 360 px genişlikte yatay kaydırma olmaz; açık ve koyu tema arasında üst menüden geçilir, varsayılan olarak sistem teması izlenir.

<p align="center">
  <img src="docs/ekran/mobil.png" alt="Telefon genişliğinde Programlar, Program ve Bugün sayfaları" width="100%">
</p>

## Verilere neden güvenebilirsin

Başvuru bilgisi sık değişir ve üçüncü taraf siteler çoğu zaman eskidir. Atlas bunu gizlemek yerine gösterir:

- **`kesin` / `tahmin`**: Bir tarih yalnızca resmi ilanda yayımlandıysa `kesin` yazılır. Geçen yılın takviminden kaydırılan ya da kaynakları çelişen tarihler `tahmin` etiketiyle görünür; çelişki notta açıklanır.
- **Kaynak sırası**: önce üniversitenin kendi ilanı, sonra resmi kurumlar (ÖSYM, YÖK, DAAD, uni-assist, bakanlıklar). MastersPortal gibi siteler yalnızca ipucu sayılır.
- **Tazelik**: Her okul kaydında `verifiedAt` tarihi var. 90 günden eski kayıtlar arayüzde "doğrulanmadı" etiketi alır.
- **Doğrulanamayanlar listesi**: Teyit edilemeyen her bilgi `docs/dogrulanamayanlar/` altında, nedeni ve nereden doğrulanacağıyla birlikte tutulur; uygulamada `/dogrulanacaklar` sayfasında görünür.
- **Şema**: `data/` altındaki her JSON, zod şemasına ve çapraz referanslara göre `npm run check` ile denetlenir. Hatalı veriyle derleme alınmaz.

## Hızlı başlangıç

Gerekli: **Node.js 20+**.

```bash
npm install
```

```bash
npm run dev
```

Sonra tarayıcıda `http://localhost:5173` adresini aç.

> **Windows'ta en kolayı:** `baslat.bat` dosyasına çift tıkla. İlk seferde `npm install` yapar, sunucuyu başlatır ve tarayıcıyı açar. Atlas zaten açıksa yalnızca tarayıcıyı açar. Durdurmak için açılan pencereyi kapat.

| Komut | Ne yapar |
|---|---|
| `npm run dev` | Geliştirme sunucusu; dosya kaydedince sayfa kendini günceller |
| `npm run check` | `data/` altındaki bütün JSON'ları şemaya ve çapraz referanslara göre doğrular |
| `npm test` | Uygunluk, not dönüşümü, maliyet, tarih, takvim ve `.ics` testleri |
| `npm run typecheck` | TypeScript tip kontrolü |
| `npm run build` | check + tip kontrolü + `dist/` üretimi (statik; her klasörden açılır) |
| `npm run audit-data` | Eksik alanları gruplu listeler (uyarı verir, derlemeyi durdurmaz) |
| `npm run links` | Verideki resmi bağlantıları dener; bot engelli siteleri kırık sanabilir, tarayıcıda kontrol et |

## Nasıl çalışıyor

Sunucu ve veritabanı yok. Veri JSON dosyalarında durur, derleme anında yüklenir ve doğrulanır; kullanıcıya ait her şey tarayıcıda kalır.

```mermaid
flowchart LR
  A["data/**/*.json<br/>ülke · okul · burs · sıralama"] --> B["src/schema<br/>zod şeması"]
  B --> C["src/data<br/>yükleme + çapraz doğrulama"]
  C --> D["src/lib<br/>uygunluk · maliyet · tarih · filtre · takvim"]
  P["Profil, kısa liste, takip<br/>(localStorage)"] --> D
  D --> E["src/pages<br/>arayüz"]
```

```
data/
  countries/{tr,de,it,at}.json         ülke: dönemler, not dönüşümü, bölgesel ücretler, ulusal burslar, geçim kanıtı, sınav takvimi
  universities/{ülke}/{okul-id}.json   okul + programları (okul başına bir dosya)
  scholarships/{id}.json               burslar; Erasmus Mundus alt programları
  rankings/{ülke}.json                 okul × 9 sıralama listesi
  checklist.json                       başvuru adımları (aşama, ülke, ipucu)
  fields.json, fx.json                 alan sözlüğü, tarihli kur (EUR bazlı)
src/
  schema/index.ts                      zod şeması: verinin tek doğruluk kaynağı
  data/                                JSON yükleme + çapraz doğrulama
  lib/                                 saf, testli mantık
  state/                               localStorage deposu + türetilmiş görünümler
  pages/ components/ content/          arayüz, rehber metinleri, Soru-Cevap
  styles/                              tasarım tokenları (açık + koyu tema)
scripts/                               check, links, audit-data, notlar eklentisi
docs/                                  araştırma notları, doğrulanamayanlar
```

**Tasarım ilkeleri.** Atlas bir araştırma aracıdır, tanıtım sayfası değil: sakin, yoğun ama okunur. Başlıklarda Source Serif 4, metinde IBM Plex Sans, sayılarda IBM Plex Mono (`tabular-nums`). Bütün renkler tasarım tokenlarından gelir ve iki temada da en az 4,5:1 kontrast hedeflenir; klavye odağı görünür, `prefers-reduced-motion` desteklenir.

## Yeni okul veya program eklemek

1. `data/universities/<ülke>/<okul-id>.json` oluştur. Mevcut bir dosyayı kopyalamak en kolayı. `id` yalnızca `a-z 0-9 -` içerir.
2. Okul genelindeki takvimi `intakes` altına yaz. Bir programın kendi `intakes` alanı okulunkini **tamamen** ezer; bu yüzden program düzeyinde bütün dönemleri yaz.
3. Şartları `requirements` altına yaz. Okul düzeyi varsayılandır, program düzeyi üstüne yazılır.
4. Kaynağa baktığın tarihi `verifiedAt`'e yaz, sonra `npm run check`.

<details>
<summary><b>Önemli alanlar</b></summary>

- **`intakes[]`**: `term` (`fall`, `spring`, `winter`, `summer`), `cycle` (`"2027-28"`), `offered` (`yes`, `no`, `unknown`; `no` = bu dönemde alım yok), `rounds[]` (`name`, `open`, `deadline`, `audience`: `all`, `eu`, `non-eu`, `tr`), `status` (`kesin`, `tahmin`). Tarihler `YYYY-AA-GG`.
- **`requirements`**
  - `gpa {min, scale, deMax}`: `deMax` Alman not tavanıdır (düşük iyi), Bavyera formülüyle karşılaştırılır.
  - `english {ielts, toefl, yds, cambridge, moiAccepted}`
  - `ales {min | {default, tiers}, notRequired}`: kademeler büyük GNO'dan küçüğe sıralı.
  - `gre {policy, minQuant}`
  - `ects {areas: [{area, min}]}`
  - `uniAssist` (yalnızca Almanya): `vpd`, `full` veya `no`.
  - `documents`, `portal`, `interview`, `advisorLetter`
- **`costs`**: `tuition {kind: free | paid | covered | varies | unknown, fee, feeNonEU}`, `semesterFee`, `regionalFee {region, fee, appliesTo}`, `applicationFee`. Para `{amount, currency, per}`; `per` = `semester | year | month | total | once`.
- **`scholarships[]`**: program, okul ve ülke düzeyinde. Ülke düzeyindekiler "ulusal burs" olarak ayrı gösterilir.
- Bilinmeyen değeri boş bırak ya da `unknown` / `varies` yaz; tahmini sayı yazma.

Ayrıntılı kurallar: [`CLAUDE.md`](CLAUDE.md) (5. ve 6. bölüm) ve [`docs/research-notes.md`](docs/research-notes.md).

</details>

## Gizlilik

- Profil, kısa liste, karşılaştırma, takip, yapılacaklar işaretleri ve notlar yalnızca tarayıcının `localStorage`'ında durur. Hiçbir yere gönderilmez.
- Geliştirme sunucusu açıkken notlar ve kullanıcı verisi ayrıca yerel `notes/` klasörüne yedeklenir; bu klasör git'e girmez.
- Profil sayfasından bütün veriyi JSON olarak yedekleyip geri yükleyebilirsin.

---

<sub>Bilgiler resmi kaynaklardan derlenmiştir ama başvuru koşulları değişebilir. Başvurmadan önce programın kendi sayfasından son durumu kontrol et. Ekran görüntüleri örnek bir profille alınmıştır.</sub>
