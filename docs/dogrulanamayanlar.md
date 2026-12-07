# Doğrulanamayanlar

Resmi kaynaktan teyit edilemeyen her bilgi `docs/dogrulanamayanlar/` klasöründeki alt dosyalarda tutulur ve uygulama (`/dogrulanacaklar`) bu klasördeki bütün `.md` dosyalarını okur.

**Alt dosyalar (13 Kasım 2026, Parça 0 düzenlemesi)**

- `docs/dogrulanamayanlar/01-almanya.md` — Parça 1: Almanya dönem ücretleri, program şartları, KIT belgeleri, vize ve şehirler
- `docs/dogrulanamayanlar/02-burslar-ve-rankingler.md` — Parça 2: Burslar, geçim kanıtı, Erasmus Mundus, AB iş arama ve `/rankingler` kurum notları
- `docs/dogrulanamayanlar/03-italya-ve-avusturya.md` — Parça 3: İtalya ve Avusturya açıkları
- `docs/dogrulanamayanlar/04-turkiye-ve-soru-cevap.md` — Parça 4: Türkiye programları, yurtlar, sınavlar/ÖSYM, referans, ABD ve aile desteksiz finansman Soru-Cevap açıkları
- `docs/dogrulanamayanlar/05-toplu-eksikler.md` — Parça 5: `npm run audit-data` kaynaklı büyük veri boşlukları ve tüm atlası kapsayan Soru-Cevap taramaları
- `docs/dogrulanamayanlar/06-tarih-bekleyenler.md` — İlan, yasa veya portal açılışı bekleyenler (zamanı gelince kontrol edilir)
- `docs/dogrulanamayanlar/07-eposta-belge-ve-erisim.md` — E-posta, kullanıcının kendi belgeleri, CAPTCHA veya resmi kaynağı olmayanlar
- `docs/dogrulanamayanlar/08-tamamlananlar.md` — Doğrulananlar (`[x]`) arşivi
- `docs/dogrulanamayanlar/09-korfez.md` — Parça 9: Katar, Suudi Arabistan ve BAE okulları (7 Aralık 2026)

**Nasıl kullanılır**

- Her madde bir onay kutusudur. Doğrulayınca `[x]` yap (veya `08-tamamlananlar.md`'ye taşı), tarihi ve sonucu yaz, ilgili veri veya Soru-Cevap kaydını güncelle.
- Her maddede şunlar var:
  - **Ne:** doğrulanamayan bilgi.
  - **Neden:** sayfa açılmadı mı, yalnızca arama özeti mi okundu, üçüncü taraf mı, henüz yayımlanmadı mı?
  - **Şu an:** uygulamada ne yazıyor, nerede yazıyor.
  - **Nereden:** doğrulamak için bakılacak yer.
- "Arama özeti" şu demek: resmi sayfanın kendisi açılmadı, ama arama motorunun o sayfadan aktardığı metin okundu. Büyük olasılıkla doğrudur ama tam metinle teyit edilmedi.
