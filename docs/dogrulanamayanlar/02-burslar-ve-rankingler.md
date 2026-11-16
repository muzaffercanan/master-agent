# Parça 2: Burslar, geçim kanıtı, Erasmus Mundus ve Rankingler

Resmi burs kurumları, Resmî Gazete, Erasmus Mundus konsorsiyum sayfaları/çağrı PDF'leri, AB göç daireleri ve `/rankingler` kurum kataloglarından doğrulanabilecek maddeler.

## Parça 2: Erasmus Mundus sonrası çalışma (`erasmus-mundus-sonrasi-is`)

Bu alt başlıktaki (Parça 2C) tüm doğrulanabilir maddeler 13 Kasım 2026'da birincil resmi kaynaklardan (EUR-Lex, AB Unit MGA PDF, ulusal göç daireleri/kanunları ve `erasmus-mundus.json`) doğrulandı (`src/content/qa/2026-11-03.tsx` ve `08-tamamlananlar.md`). Kalan erişim engelli (Finlandiya Migri Turnstile) veya göç dairesi/konsolosluk yorumu gerektiren maddeler `07-eposta-belge-ve-erisim.md` dosyasına taşındı; bu dosyada açık `[ ]` maddesi kalmadı.

## Erasmus Mundus programları `/programlar` listesinde (17 Kasım 2026)

- [ ] **Erasmus Mundus programlarının öğretim dili: on programda açık kaynak yok**
  - Ne: `/programlar` listesinde 20 Erasmus Mundus programının hepsi "İngilizce" etiketiyle çıkıyor.
  - Neden: Öğretim dili `erasmus-mundus.json` içinde ayrı bir alan olarak tutulmuyor. Etiket, her programın İngilizce sınavı (IELTS/TOEFL) istemesinden çıkarıldı (`src/lib/programs.ts` → `buildFundedViews`). EDISS, DEAI, CYBERSURE, AISS, MIR, SMACCs, CyberMACS, CYBERUS, IPCV ai ve RE_PLAY kayıtlarının metninde "İngilizce" açıkça geçiyor; EMAI, CoDaS, IMLEX, Imaging, MULTICOM, IFROS, MATHS-DISC, CDE, EMECS ve NeuroData'da geçmiyor.
  - Şu an: Programlar listesi, "Eğitim dili" filtresi ve Karşılaştır sayfasında "İngilizce".
  - Nereden: Her programın resmi sayfasındaki "language of instruction" bilgisi (kayıttaki `link`). Farklı çıkan olursa şemaya `FundedProgram.languages` alanı ekle ve `buildFundedViews`'i ona bağla.
