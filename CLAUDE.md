# Master Atlası: Claude için proje rehberi

Bu dosyayı her oturumun başında oku. Burada yazanlar, projenin kurulduğu uzun konuşmada kullanıcıyla birlikte oturmuş kurallardır; bozmadan çalış.

## 1. Proje nedir

Türkiye ve yurt dışındaki yüksek lisans programlarını araştırmak için kullanıcının **yerel çalışan** web uygulaması. Vite 5 + React 18 + TypeScript, `react-router` (HashRouter), `zod`. Sunucu ve veritabanı yok: veri `data/**/*.json` dosyalarında, derleme anında yüklenir. Kullanıcıya ait veri (profil, kısa liste, karşılaştırma, takip) yalnızca tarayıcının `localStorage`'ında durur.

Uygulama şunları yapabilmeli (kullanıcının istediği, bozulmamalı):

- Türkiye ve yurt dışı ayrı ayrı; ülkeye, şehre/bölgeye ve okula göre gruplanıp filtrelenebilmeli.
- Okul okul şartlara bakılabilmeli.
- Şartlar liste halinde filtrelenebilmeli: başvuru tarihleri (her dönem ayrı ayrı ele alınmalı; yalnızca tek dönem alan programlar da belirtilmeli), başvuru koşulları (IELTS/TOEFL/YDS, GNO, ders/ECTS uyumu, GRE, ALES…), ücret var mı ve ne kadar, bölgesel/eyalet/şehir ücreti, burslar.
- Kullanıcının profiline göre her yerde uygunluk etiketi çıkmalı.

Kapsam: Türkiye, Almanya, İtalya, Avusturya; 7 Aralık 2026'dan beri Katar, Suudi Arabistan, Birleşik Arap Emirlikleri (`qa`, `sa`, `ae`). Yeni ülke eklenirse aynı şemayla eklenir.

**Türkiye'de yalnızca şu 10 okul tutulur** (kullanıcının kararı, 28 Ekim 2026): Bilkent, ODTÜ, Hacettepe, TOBB ETÜ, Boğaziçi, Galatasaray, İTÜ, Koç, Özyeğin, Sabancı. Diğer Türk üniversitelerini ekleme; rehber metninde örnek olarak da anma.

## 2. Kullanıcı ve iletişim

- **Her zaman Türkçe konuş.** Kod, dosya adı ve commit mesajı hariç kullanıcıya dönük her metin Türkçe. Arayüz metinleri de Türkçe.
- Kullanıcı bir CS mezunu (Özyeğin Üniversitesi, GNO 2.75/4.00, Temmuz 2026 mezunu, junior backend developer). Hedefi Türkiye, Almanya (ana), İtalya, Avusturya. TUM'u yüksek ücret nedeniyle eledi. Ayrıntı hafızada.
- Kısa, açık cümlelerle yaz. Süslü anlatım, abartı ve tahmin dolu özet yok.
- **Raporlarken dürüst ol:** yapılmayanı yapılmış gibi, doğrulanmayanı doğrulanmış gibi sunma. "Doğrulandı" demeden önce gerçekten resmi kaynağa bakmış ol.
- Kullanıcı bir araştırma raporu, artifact veya dosya verirse içindeki **her sayıyı yeniden kontrol et** ve düzeltmeleri açıkça söyle. Kullanıcı bunu özellikle istedi ("verileri kontrol etmeyi unutma").
- Büyük bir yönü değiştirmeden önce sor; küçük ve geri alınabilir işi sormadan yap.

## 3. Komutlar

Gerekli: Node.js 20+. Proje klasörü: `C:\Users\muzca\Desktop\muzo-genel\DEV\master-atlasi`. Windows'tasın; Bash ve PowerShell ikisi de var.

| Komut                 | Ne yapar                                                                                                              |
| --------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`       | Geliştirme sunucusu, `http://localhost:5173`. `.claude/launch.json` içinde `master-atlasi` adıyla tanımlı. |
| `npm run check`     | `data/` altındaki her JSON'u zod şemasına ve çapraz referanslara göre doğrular.                               |
| `npm test`          | `src/lib/lib.test.ts` (uygunluk, not dönüşümü, maliyet, tarih, takvim, `.ics`).                              |
| `npm run typecheck` | `tsc --noEmit`.                                                                                                     |
| `npm run build`     | check + typecheck + `vite build` (`dist/` git'te yok).                                                            |
| `npm run links`     | Verideki resmi bağlantıları dener. Sonuçlarına körü körüne güvenme (bkz. 6.4).                              |

**Her değişiklikten sonra**, bitirdim demeden önce şunlar geçmeli: `npm run check`, `npm run typecheck`, `npm test`. Arayüz değiştiyse ayrıca tarayıcıda gör (bkz. 8).

## 4. Mimari

```
data/
  countries/{tr,de,it,at,qa,sa,ae}.json ülke düzeyi bilgi, bölgesel ücretler, ulusal burslar, geçim kanıtı (proofOfFunds), takvim (sınavlar)
  universities/{ülke}/{okul-id}.json   okul + programları (okul başına bir dosya)
  scholarships/{id}.json               burs kayıtları (Funding): kapsam, bloke hesap, çağrılar, alt programlar (Erasmus Mundus); alt programın `admission` + `detail` alanları /burs/:id/:prog ayrıntı sayfasını besler
  checklist.json                       /yapilacaklar: başvuru adımları (aşama, ülke veya iz [tracks: Erasmus Mundus = "em"], ipucu türü); ipuçları src/lib/checklist.ts'te kısa liste + profilden hesaplanır
  rankings/{ülke}.json                 /rankingler tablosu: o ülkenin okulları × sıralama listeleri (THE, QS, ARWU, U.S. News, CS konu sıralamaları, CSRankings)
  fields.json                          alan sözlüğü
  fx.json                              kur (EUR bazlı, tarihli)
  tr/csrankings.json                   Türkiye araştırma gücü tablosu
src/
  schema/index.ts                      zod şeması: VERİNİN TEK DOĞRULUK KAYNAĞI
  data/                                JSON yükleme (import.meta.glob) + çapraz doğrulama (dataset.ts)
  lib/                                 saf mantık: eligibility, cost, filters, calendar, dates, money, ics, programs, scholarships
  state/                               store.tsx (localStorage), data.ts (türetilmiş görünümler)
  pages/ components/ content/          arayüz; content/ içinde TurkeyGuide ve GermanyGuide uzun rehber metinleri; content/qa/ Soru-Cevap cevapları
  styles/base.css, app.css             tasarım tokenları ve bileşen stilleri
scripts/check.ts, links.ts
docs/research-notes.md                araştırma yöntemi ve açık işler
```

- Mantık `src/lib/` içinde saf fonksiyonlardır ve testlidir. Arayüz hesap yapmaz, `lib`'i çağırır.
- `ProgramView` (`src/lib/programs.ts`) bir programı okul/ülke varsayılanlarıyla birleştirir: `intakes`, `requirements`, `costs` program düzeyinde yoksa okuldan miras alınır; ülke burslarına `nationalScholarships` olarak ayrıca erişilir.
- **Erasmus Mundus programları `/programlar`'da da listelenir** (kullanıcının isteği, 17 Kasım 2026): `buildFundedViews` (`src/lib/programs.ts`) `data/scholarships/erasmus-mundus.json` → `programs[]` kayıtlarından `ProgramView` üretir (anahtar `erasmus-mundus/<id>`, ülke kodu `eu`, her çağrı ayrı bir güz dönemi, ücret = `selfFundedFee`, burs yalnızca `scholarships: "yes"` ise). Veri yine burs dosyasında durur; okul dosyasına kopyalama. `view.funded` dolu olanlar `/program/...` ve `/okul/erasmus-mundus` adreslerinden `/burs/erasmus-mundus/...` sayfasına yönlenir (`programHref`, `schoolHref`); takvimde başvuru olayı üretmezler, çünkü çağrıları zaten burs olayı olarak görünür.
- **Arama (`/ara`, üst menüdeki kutu)** tam metin arar (20 Kasım 2026): `src/lib/searchdocs.ts` `data/` altındaki her kaydı (program, hoca, okul, ülke, burs, bloke hesap, yapılacaklar, ranking satırı, alan) bir belgeye çevirir; `textOf` kaydın bütün metin alanlarını toplar (bağlantı, id ve enum kodları hariç). `src/pages/Search.tsx` buna Soru-Cevap gövdelerini, Türkiye/Almanya rehberlerini (görünmeyen bir kutuya render edilip metne çevrilir), doğrulanacakları ve notları ekler. Eşleşme/sıralama/alıntı `src/lib/search.ts`'te: her kelime aynı kayıtta geçmeli, aksan önemsiz, başlık önce; şehir/ülke adlarının Türkçe-yerel-İngilizce karşılıkları `ALIASES`'ta. Yeni bir veri türü veya sayfa eklersen aramaya da ekle. `profil/` aramaya girmez.
- Filtreler URL'de saklanır (`src/lib/filters.ts`: `parseFilters` / `serializeFilters`). Yeni filtre eklersen ikisini birden güncelle, yoksa link paylaşımı bozulur.
- `localStorage` anahtarları: `mla_v2_user` (profil, kısa liste, karşılaştırma, takip, yapılacaklar işaretleri, notlar), `mla_theme`, `mla_todo_open` (Yapılacaklar sayfasında açık bölüm ve aşamalar; yalnızca görünüm tercihi), `mla_sidebar_closed` (yan panel tamamen kapalı; Ctrl+B) ve `mla_sidebar_collapsed` (simge şeridine daraltılmış). Bu yapıyı değiştirirsen eski veriyi sessizce silme; geriye uyumlu oku.
- **Notlar (`/notlar`)** kullanıcının kendi yazdıklarıdır; kaybolmamaları kullanıcı için önemli. `mla_v2_user.notes` içinde durur ve dev sunucusu (`scripts/notes-plugin.ts`, `/__notes`) üzerinden `notes/notlar.json`'a yazılır; okunabilir kopyası `notes/notlar.md`, günlük yedekleri `notes/yedek/`. İki kopya not not birleşir (`src/lib/notes.ts` → `mergeNotes`: sonraki düzenleme kazanır, silinen not "tombstone" olarak kalır). `notes/` git'te yok (`.gitignore`). Bu klasörü ve dosyaları **asla silme veya üzerine yazma**; test notu açarsan arayüzden sil.
- **Transkript (`profil/`)**: kullanıcının Özyeğin mezuniyet transkripti. `profil/transkript.json` ders ders tam kayıttır (kod, ad, AKTS, son not, tüm denemeler, alan etiketi). `profil/transkript.md` ise okunur özettir (alan bazında AKTS, zayıf notlar, dönem ortalamaları). `profil/ders-tanimlari.md` Özyeğin AKTS kataloğundan derslerin konularını (katalog: `sis.ozyegin.edu.tr/OZU_GWT/WEB/CourseCatalogUI?locale=en`, uygulama içi tarayıcıda açılır), `profil/ders-uyumu.md` ise atlastaki 37 programın ders şartlarıyla karşılaştırmasını tutar (5 Kasım 2026); program verisi değişirse bunu da güncelle. Bir programın ders/ECTS şartı, ders uyumu ya da "bu programa uyuyor muyum" sorulduğunda **önce bunu oku**. Programın her alan maddesi için sayılabilecek dersleri tek tek yaz, toplamı alt sınırla karşılaştır, belirsiz eşleşmeyi belirsiz diye söyle. Alan etiketleri Claude'un sınıflamasıdır, resmi değildir. Klasör git'te yok, uygulama okumaz. Kimlik no ve doğum tarihi bilerek yazılmadı; ekleme. **`profil/syllabus/`** derslerin, geçildikleri dönem ve şubedeki syllabuslarıdır (13 Kasım 2026, 45 dosya, `metin/` altında düz metin kopyaları; dizin ve indirilemeyenler `README.md`'de). SIS → Ders Kataloğu ve Kayıtlar → Courses Offered'dan dönem seçilip ders koduyla aranır, şubenin sarı klasör simgesindeki dosya alınır; şube numarası Akademik Bilgiler → Dersler, Notlar ve Transkript'te görünür. SIS'e kullanıcı kendisi giriş yapar. Ders içeriği sorularında katalog tanımından önce syllabusa bak. **`profil/belgeler/`** kullanıcının başvuru belgelerinin kopyalarıdır (10 Kasım 2026): CV, Türkçe ve İngilizce transkript, e-Devlet barkodlu mezuniyet belgesi, lise diploması, YKS puan ve yerleştirme belgesi, CS 402 bitirme raporu (danışman Doç. Dr. Emre Sefer; kadro sayfasında 16 Kasım 2026 itibarıyla Doçent), uni-assist VPD kontrol listesi, kariyer notları (`.txt`), TOEFL iBT sonuç belgesi (14 Kasım 2026 sınavı, 18 Kasım'da eklendi; PDF şifreli, `cryptography` kurulu `pypdf` ile açılır ama metin katmanı Writing/Speaking etiketlerini karıştırıyor, puanları sayfa görüntüsünden oku: Yazma 2,0, Konuşma 5,0), üç kariyer brainstorm dökümü (`muzo kariyer brainstorming 1-3.txt`, sesli kayıt; niyet mektubu notları Soru-Cevap `niyet-mektubu-brainstorm`), pasaport taraması ve vesikalık (18 Kasım 2026'da eklendi; pasaport 01.08.2027'de bitiyor, 2027 kışı başvurusu için yenilenmeli). Aslı `C:\Users\muzca\Desktop\muzo-genel\MUZO-BELGELER\yüksek lisans belgeler`; orada yeni bir belge görürsen buraya kopyala. Belge, mektup veya başvuru işlerinde önce bu klasöre bak. Bu dosyaları değiştirme, silme, dışarı gönderme. **`profil/referans/`** referans mektubu için hazırlanan belgelerdir: `katki-ozeti.html` → `Muzaffer_Canan_capstone_katki_ozeti.pdf` (Emre Sefer'e verilecek tek sayfalık İngilizce bitirme projesi katkı özeti, 16 Kasım 2026; kaynak: `github.com/muzaffercanan/EventDrivenBasedForecasting` ve CS 402 raporu; PDF headless Chrome ile basılır).
- **Soru-Cevap (`/soru-cevap`, menüde Notlar'ın sağında)** kullanıcının sohbette sorduğu soruların araştırılmış cevaplarıdır. Kullanıcı yeni sorular gönderecek; her gün sorulanlar `src/content/qa/<YYYY-AA-GG>.tsx` dosyasına bir `QaEntry` dizisi olarak yazılır ve `src/content/qa/index.tsx` içindeki `QA` listesine (en yeni önce) eklenir. Her cevapta listede ve sayfa başlığında görünen kısa bir `title` (≤ ~45 karakter; sorunun tamamı `q`'da kalır), kısa cevap, gövde (bölümler `<h3>` ile; "Bu cevapta" içindekiler listesi bunlardan çıkar), `unverified` (doğrulanamayanlar) ve `sources` olmalı; tablo satırlarında `Src` etiketi (resmi / özet / doğrulanamadı) kullanılır. Program ve okul bağlantıları `links.tsx`'teki `P` ve `U` ile verilir; kayıt bulunamazsa dalgalı kırmızı altı çizili görünür. Cevapta veriyle çelişen bir bulgu çıkarsa ilgili JSON kaydını da düzelt. **Kullanıcı cevapları arayüzden düzenleyip silebilir** (14 Kasım 2026): bu değişiklikler TSX dosyalarına yazılmaz, `mla_v2_user.qa` içinde cevap id'sine göre bir katman olarak durur (`src/lib/qaedit.ts`; diskte `notes/kullanici.json` → `state.qa`). Silinen cevap `deleted: true` ile saklanır ve "Silinenler"den geri alınabilir. Bir cevabı güncellemeden önce orada düzenlenip düzenlenmediğine bak. Düzenlenmiş bir cevabın `checked` tarihini ilerletirsen arayüz kullanıcıya "asıl cevap güncellendi" uyarısı gösterir. Kullanıcı istemedikçe sildiği cevabı kaynaktan silme.

## 5. Veri kuralları (en önemli bölüm)

### 5.1 Şema ve dosyalar

- **Önce şemayı güncelle** (`src/schema/index.ts`), sonra veriyi, sonra arayüzü. Şema dışı alan ekleme.
- Okul dosyası: `data/universities/<ülke kodu>/<id>.json`. `id` yalnızca `a-z 0-9 -`. Ülke dosyasının adı ülke koduyla aynı olmalı (`de.json`); `check` bunu denetler.
- Program `fields` değerleri `fields.json` anahtarlarından olmalı: `core, ai, data, sec, swe, is, game, bio, cogsci, comp, robo, comm, fin, or, other`.
- JSON biçimi: 2 boşluk girinti, UTF-8, sonunda satır sonu, Türkçe karakterler kaçışsız (`ensure_ascii=False`). Satır sonları LF (`.gitattributes`).
- Python ile toplu düzenleme yaparsan `PYTHONIOENCODING=utf-8` ayarla ve dosyayı `newline='\n'` ile yaz.

### 5.2 Dönemler (`intakes`)

- `term`: `fall`, `spring` (Türkiye, İtalya), `winter`, `summer` (Almanya WiSe/SoSe, Avusturya). Ülkenin hangi dönem adlarını kullandığı `countries/<kod>.json` içinde `terms` alanında.
- `offered`: `yes` / `no` / `unknown`. **Bir program o dönemde öğrenci almıyorsa `no` yaz** (arayüz üstünü çizer ve "tek dönem alanlar" filtresi buna dayanır). Bilmiyorsan `unknown`, uydurma.
- Okul düzeyinde `intakes` varsayılandır; program kendi `intakes`'ini tanımlarsa okulunkini **tamamen** ezer. Bu yüzden program override'ında hem güz hem bahar kaydını yaz.
- `rounds[]`: erken / normal / geç / ek tur ayrı ayrı. `audience`: `all`, `eu`, `non-eu`, `tr`. AB dışı pencere farklıysa ayrı tur olarak gir.
- Tarih biçimi `YYYY-AA-GG`.

### 5.3 `kesin` ve `tahmin`

- **`kesin`**: yayımlanmış, resmi ilan. **`tahmin`**: geçen yılın takvimi, üçüncü taraf kaynak veya kaynaklar çelişkili.
- Resmi kaynaktan doğrulanmayan hiçbir tarihi `kesin` yazma. Çelişen kaynaklarda `tahmin` yaz ve `note` alanına hangi kaynağın ne dediğini yaz (JKU Linz ve UniBo örneklerine bak).
- Bir ilan çıkınca `tahmin`'i `kesin`'e çevir ve tarihi güncelle.
- Her okul kaydında `verifiedAt` var. Veriye dokunduğunda ve kaynağa gerçekten baktığında güncelle; bakmadan güncelleme. 90 günden eski kayıt arayüzde "doğrulanmadı" etiketi alır.

### 5.4 Şartlar ve ücretler

- ALES eşiği GNO'ya bağlıysa kademe olarak yaz: `{default, tiers:[{gpa, ales}]}`, **büyük GNO'dan küçüğe sıralı** (`check` denetler). `notRequired: true` = ALES aranmıyor.
- GRE ALES yerine geçiyorsa `ales.minGreQ` yaz; eşik bilinmiyorsa `greAccepted: true`. Türkiye'den mezun T.C. vatandaşına GRE kabul edilmiyorsa (Bilkent, TOBB ETÜ) `greAccepted: false`. Sınav isteniyor ama eşik yayımlanmamışsa `required: true`. Bunlar `/programlar` → "Giriş sınavı" filtresini besler (`src/lib/exam.ts`: Sınav yok / ALES veya GRE / Yalnızca ALES / GRE zorunlu / Bilinmiyor). Türkiye'de ALES kaydı olmayan program "Bilinmiyor" çıkar; yurt dışında GRE kaydı yoksa "Sınav yok" sayılır.
- Almanya not tavanı `gpa.deMax` (Alman notu, düşük iyi). Dönüşüm ülke dosyasındaki `gpaConversion` ile yapılır: Bavyera formülü `1 + 3·(Nmax − GNO)/(Nmax − Nmin)`. Özyeğin için DHBW tablosu (Haziran 2026) "System 3": Nmax=4, Nmin=1, yani 2.75 → 2.25. Başka Türk üniversiteleri farklı sistemde olabilir (System 1'de en düşük geçer not 0.70); bağlayıcı değer uni-assist VPD'sinde çıkar.
- Para: `{amount, currency, per}`; `per` = `semester | year | month | total | once`. Kullandığın para birimi `fx.json`'da olmalı. Yıllık maliyet EUR'a çevrilip gösterilir; kuru tarihli güncelle.
- Öğrenim ücreti `kind`: `free | paid | covered | varies | unknown`. AB dışı ücret farklıysa `feeNonEU`. **Dönem katkı payı (`semesterFee`) öğrenim ücretinden ayrıdır**, ikisini karıştırma.
- Bölgesel/eyalet ücreti (`regionalFee`) ayrı alandır (Baden-Württemberg 1.500 €/dönem gibi); ücretsiz görünen bir okulun bölgesel ücreti olabilir, mutlaka bak.
- **uni-assist (`requirements.uniAssist`, yalnızca Almanya):** Türkiye'den lisans diplomasıyla başvuruda `vpd` (uni-assist ön incelemesi, sonra okulun portalı), `full` (başvuru uni-assist üzerinden) veya `no` (doğrudan okula). Okul düzeyi varsayılan, program kendi değeriyle ezer; `check` her Alman programında bir değer ister. `/programlar` → "Almanya başvuru yolu" filtresini (`apply=vpd,full,no`) besler. Kaynak sırası: programın başvuru sayfası > okulun uni-assist sayfası > uni-assist'in üye listesi (https://www.uni-assist.de/tools/uni-assist-hochschulen/). Üyelik programı bağlamaz (LMU yüksek lisansları VPD'den muaf; Passau CS'ye Türkiye mezunları doğrudan başvurur). Üye olmayan okul için `no` kesindir. `data/rankings/de.json` → `entries[].uniAssist` yalnızca okulun üyelik durumudur.
- **Başvuru bağlantısı (`requirements.portalUrl` + `portalUrlKind`):** `portal` = başvuru sisteminin kendisi açılır; `info` = yalnızca başvuruyu anlatan resmi sayfa (düğmede "portal değil" yazar). İkisi birlikte yazılır (`check` denetler). Aynı portalı kullanan okulda okul düzeyine yaz, programlar miras alır. uni-assist bağlantısını yazma: `vpd` ve `full` için `src/lib/apply.ts` → `applyLinks` kendisi ekler. Okulun ek sistemi varsa `portalMore` (LMU genel portalı, TU Dresden değerlendirme portalı). Adresi okulun kendi sayfasındaki bağlantıdan al, tahmin etme; bulunamazsa boş bırak. Erasmus Mundus'ta aynı alanlar `programs[].admission` içindedir; formların çoğu her yıl yeni adres alır.
- Burslar: program, okul ve ülke düzeyinde tanımlanabilir. Ülke düzeyindekiler (TÜBİTAK, DAAD, Deutschlandstipendium) "ulusal burs" olarak ayrı gösterilir.
- Hesaplanamayan veya bilinmeyen değeri boş bırak ya da `unknown/varies` yaz. Uydurma sayı yazma.

## 6. Doğrulama protokolü

### 6.1 Kaynak sırası

1. Üniversitenin / enstitünün resmi ilan veya program sayfası, kontenjan tabloları, çağrı PDF'leri.
2. Resmi kurumlar: ÖSYM, YÖK, TÜBİTAK, DAAD, uni-assist, Auswärtiges Amt, bakanlıklar, DHBW not tablosu.
3. Üçüncü taraf (MastersPortal, mygermanuniversity, Collegedunia, blog vb.) **yalnızca ipucudur.** Bu sitelerden gelen sayıyı tek başına `kesin` yapma; sık sık eski ya da yanlış çıkıyorlar.

### 6.2 Kullanıcının getirdiği raporlar

Kullanıcının Almanya raporu doğrulanınca şu hatalar çıktı. Yeni bir rapor geldiğinde aynı türden hataları ara:

- Mannheim Data Science: AB dışı için GRE Quant ≥162 ve Verbal ≥151 **zorunlu**, seçim yalnızca GRE'ye göre. Raporda yoktu.
- Stuttgart "AI and Data Science" **Almanca** öğretiliyor. Raporda İngilizce yazıyordu.
- Stuttgart CS ve INFOTECH kış başvurusu 15 Ocak'ta kapanıyor ("Mayıs–Temmuz" yanlıştı); ikisi de "açık kabul" değil.
- TH Deggendorf AI & DS yalnızca yaz döneminde alıyor ve AB dışı için 500 €/dönem servis ücreti + 60 € başvuru ücreti var. Raporda "harçsız, iki dönem" yazıyordu.
- Saarland dönem ücreti 412,30 € (rapor ~280 €); İngilizce eğitim belgesi (MOI) kabul edilmiyor.
- Goethe MSQ'da GRE zorunlu değil, önerilen. TUM ücreti 2027/28 kışından itibaren 4.600/6.800 €. TUM Information Systems yalnızca Wirtschaftsinformatik lisanslıları kabul ediyor.
- Passau: anabin'de "H+" statüsü ve A1 Almanca (ilk yıl sonuna kadar) gerekiyor.

### 6.3 Kurallar

- Çelişkili kaynakta erken (güvenli) tarihi göster ve çelişkiyi `note`'a yaz.
- Bir sayfa yüklenmezse (PDF, bot engeli) o veriyi "doğrulanmadı" diye işaretle; eski/ezber sayıyla doldurma. `WebFetch` kısa özet verir ve hata yapabilir; kritik sayıları (ücret, son gün) sayfanın kendisinden teyit et.
- PDF için: `curl` ile indirip `pypdf` ile metne çevirmek işe yarıyor (`PYTHONIOENCODING=utf-8`).
- Kullanıcıya özet verirken doğrulanamayanları ayrıca say.
- **Doğrulanamayan her bilgiyi `docs/dogrulanamayanlar/` altındaki ilgili parçaya ekle** (kullanıcının isteği, 30 Ekim 2026; 13 Kasım 2026'da alt dosyalara bölündü — dizin için `docs/dogrulanamayanlar.md`). Hangi iş olursa olsun (veri, Soru-Cevap, rapor kontrolü) madde olarak yaz: ne, neden doğrulanamadı (sayfa açılmadı / yalnızca arama özeti / üçüncü taraf / henüz yayımlanmadı), uygulamada şu an ne yazıyor ve nerede, nereden doğrulanabilir. Sonra doğrulanırsa `[x]` yap (veya `08-tamamlananlar.md` arşivine taşı), tarihi ve sonucu yaz, kaydı güncelle.

### 6.4 `npm run links` hakkında

Betik, bot isteklerine 403/404 dönen siteleri "kırık" sanıyor (Boğaziçi, Koç, Özyeğin, PoliMi, MastersPortal). Kırık raporu gelince bağlantıyı **uygulama içi tarayıcıda** (`mcp__Claude_Browser__*`) aç; açılıyorsa sorun yoktur. Gerçekten sorunlu olan: Hacettepe enstitü siteleri (portala yönleniyor).

## 7. Durum ve açık işler (24 Ekim 2026 itibarıyla)

Güncel sayılar için `npm run check` çıktısına bak. Açık işler:

- **İkinci Almanya raporu** ("Bilgisayar Mühendisi Profili İçin Kapsamlı Araştırma"): kullanıcı Claude sohbetinden `.md` olarak indirip yolunu verecek. Gelince 6.2'deki gibi kontrol edip ekle. (Downloads'taki "Almanya'da İngilizce Yüksek Lisans… Rehberi.md" birinci rapordur ve zaten işlendi.)
- Almanya'da hâlâ doğrulanmamış: Frankfurt UAS kış son tarihi ve M.Eng. Information Technology programı, Mannheim Social Data Science şartları, RWTH dönem ücreti.
- İtalya (4 Kasım 2026): 7 okul (PoliMi, UniBo, Sapienza, PoliTo, Padova, Pisa, Trento), resmi kaynaklardan dolduruldu. PoliMi ve PoliTo sitesi `curl`'e kapalı, uygulama içi tarayıcıyla açılıyor; Trento'nun siteleri CAPTCHA istiyor (`corsi.unitn.it` insan doğrulaması, `www.unitn.it` Cloudflare); kullanıcı geçerse uygulama içi tarayıcıda okunur, PDF'ler sayfa içinden pdf.js ile metne çevrilebilir. 2027/28 tarihlerinin çoğu (UniBo, PoliTo, Pisa, Sapienza, Trento) `tahmin`; çağrılar Kasım 2026 – Ocak 2027'de yayımlanınca güncelle. Avusturya yalnızca TU Wien ve JKU ile başladı; TU Graz, Viyana Üniversitesi eklenebilir.
- Bahar 2026-27 ilanları: Boğaziçi, Koç, Özyeğin, Sabancı, TOBB ETÜ, İTÜ ve Bilkent işlendi (10 Kasım 2026). ODTÜ, Hacettepe, Galatasaray ilan edince güncelle (Boğaziçi Bilgisayar Müh.'in bahar kontenjanı belirsiz).
- Güz 2027-28 tarihleri çoğunlukla 2026 takviminin kaydırılmasıyla yazılmış `tahmin`'lerdir; ilan çıktıkça `kesin`'e çevir.
- Bilinen küçük arayüz sorunları: detay sayfalarında üst menüde sekme seçili görünmüyor; mobilde uygunluk etiketi uzunsa "Takibe al" alt satıra iniyor; tema değişiminde 150 ms'lik geçiş; derleme 500 kB uyarısı veriyor.
- Burslar (`/burslar`, 26 Ekim 2026): Erasmus Mundus programlarının çoğunun 2027 tarihleri Kasım–Aralık 2026'da yayımlanacak; çıkınca `programs[].calls`'a ekle. IYT, MAECI ve Padova 2027 çağrıları henüz yok. YLSY 2026 çağrısı işlendi (14 Aralık 2026, son gün 22 Aralık); `ylsy.json` → `quotas` yalnızca Bilgisayar Mühendisliği koduna (3124) açık satırları tutar ve her yıl yeni tercih tablolarından yeniden çıkarılır. Doğrulanamayanlar `docs/research-notes.md` → "Burslar ve geçim kanıtı".
- Rankingler (`/rankingler`, 4 Kasım 2026): dört ülke, aynı 9 liste; "Hepsi" görünümü tabloları birleştirir (`mergeTables`), bu yüzden her `data/rankings/<kod>.json` aynı sıralama listesini aynı sırayla taşımalı (`check` denetler). Almanya, İtalya, Avusturya: en az bir listede ilk 500'e giren kurumlar. Türkiye: yalnızca atlastaki 10 okul (Galatasaray hiçbir listede yok). Sıralar yayımlandığı gibi metin olarak durur ("=143", "301–325"). THE CS ve QS CS 2026 baskısı; yenileri çıkınca dört dosyayı birlikte güncelle. CSRankings canlı veridir, değişir; Bologna, PoliTo, Napoli Federico II ve Milano Statale CSRankings'te yok.
- Körfez (7 Aralık 2026): HBKU ve Qatar University (Katar), KAUST ve KFUPM (Suudi Arabistan), MBZUAI ve Khalifa (BAE); yalnızca bilgisayar/YZ/veri yüksek lisansları. Para birimleri QAR, SAR, AED dolara sabit; `fx.json`'da USD kuru × sabit oranla yazılır, USD güncellenince üçünü de güncelle. Bu ülkelerin `rankings` dosyası yok. KAUST'un program rehberi (`registrar-programguide.kaust.edu.sa`) Incapsula engeli yüzünden 503 veriyor; aynı rehber `kaust.smartcatalogiq.ca`'da açılıyor. Khalifa'nın lisansüstü kataloğu `ku-ae.smartcatalogiq.com`'da. `qu.edu.qa` bir gün sertifika hatası verdi, ertesi denemede açıldı; hata alırsan uyarıyı atlama, sonra yeniden dene. AUS ve UAEU araştırılmadı. Khalifa yüksek lisans başvurusu açılınca tarihleri gir. Doğrulanamayanlar `docs/dogrulanamayanlar/09-korfez.md`.
- Düşünülen ama yapılmayan: GitHub Pages ile yayın (CI kuruldu: `.github/workflows/ci.yml` ve `links.yml`).

## 8. Arayüz kuralları

- Arayüz bir **araştırma aracı**: sakin, yoğun ama okunur, pazarlama sayfası değil. Gradient'li hero, bölüm başlarında emoji, her şeyin ortalanması, her kutuda yuvarlak köşe + gölge gibi "yapay zekâ" klişelerinden kaçın.
- Stil yalnızca **tasarım tokenlarıyla** (`src/styles/base.css`). Açık tema `:root`'ta tam tanımlı; koyu tema `@media (prefers-color-scheme: dark)` içinde `:root:not([data-theme="light"])` korumasıyla ve ayrıca `:root[data-theme="dark"]` altında yeniden tanımlanır. Bu yapıyı bozma; her renk iki temada da okunmalı. Gövdeye açık arka plan token'ı ver.
- Yazı tipleri: Source Serif 4 (başlık), IBM Plex Sans (metin), IBM Plex Mono (sayı/veri). Sayı sütunlarında `tabular-nums`.
- Mobilde (360 px) yatay sayfa kaydırması olmamalı; sadece tablo ve kod kutuları kendi kapsayıcısında kayabilir.
- Klavye odağı görünür kalmalı, `prefers-reduced-motion` desteklenmeli, kontrast en az 4,5:1.
- `kesin` / `tahmin` / `Eksik bilgi` gibi durum etiketleri tutarlı ve sade olmalı. Bir bilgi tahminse bunu kullanıcı bir bakışta görebilmeli.
- Arayüz değişikliğinden sonra **ekran görüntüsü al ve bak**: masaüstü + mobil (`resize_window` preset `mobile`) + koyu tema. Konsolda hata olmamalı (`read_console_messages`).
- Test için tarayıcıya profil yüklersen işin bitince `localStorage.removeItem("mla_v2_user")` ile temizle; kullanıcının kendi verisini silme.
- `ProgramRow`, `details.tsx` ve filtre paneli sık kullanılan, düzeni elle ayarlanmış bileşenler. Davranışı değil görünümü değiştirmen gerekiyorsa mantığa (`src/lib`) dokunma.

## 9. Git

- Dal: `main`. Bu dizin zaten bir git deposu. Kullanıcı istemeden dışarıya push etme, uzak depo ekleme.
- Küçük, tek amaçlı commit'ler; mesaj İngilizce, emir kipinde, ilk satırı kısa, gerekirse madde madde gövde. Oturumun istediği `Co-Authored-By` satırını mesajın sonuna ekle.
- `dist/` ve `node_modules/` git'te yok; ekleme. Geçici dosyaları scratchpad'e yaz, depoya değil.
- Yıkıcı işlem yapma (`reset --hard`, dosya silme, veri kaybettiren dönüşüm) kullanıcıya sormadan. Toplu veri dönüşümü yapacaksan önce commit'li olduğundan emin ol.

## 10. İş başlamadan önce kontrol listesi

1. Bu dosyayı ve `docs/research-notes.md`'yi oku. `git status` ve `git log` ile son durumu gör.
2. Veriye dokunacaksan: şemayı oku, kaynağı resmi sayfadan aç, `kesin`/`tahmin` kararını ver, `note` ve `verifiedAt`'i yaz.
3. Mantığa dokunacaksan: önce `lib.test.ts`'e test ekle.
4. Arayüze dokunacaksan: tokenlara bağlı kal, iki tema + mobil kontrol et.
5. Bitirirken: `check`, `typecheck`, `test`, gerekirse `build`; sonra commit; kullanıcıya neyin yapıldığını, neyin **doğrulanamadığını** ve neyin kaldığını söyle.
