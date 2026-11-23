import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useStore, type NotesSync } from "../state/store";
import { AREA_KEYS, AREA_LABEL, bavarian, GERMAN_LEVELS, type ExamDateKey, type GermanLevel, type Profile } from "../lib/eligibility";
import { summarizeBackup } from "../lib/userdata";
import { downloadText } from "../lib/ics";
import { countries, uniById, viewByKey } from "../state/data";
import { Flag } from "../components/bits";

function SyncLine({ s }: { s: NotesSync }) {
  const corruptNote = s.corrupt ? (
    <> · <span className="nsync warn">Bozuk dosya kenara alındı (<code>notes/{s.corrupt}</code>); tarayıcıdaki kopyadan devam edildi.</span></>
  ) : null;
  if (s.state === "loading") return <span className="nsync">Kayıt yeri kontrol ediliyor…{corruptNote}</span>;
  if (s.state === "disk") return <span className="nsync disk" title="Proje klasöründe notes/kullanici.json; günlük yedekleri notes/yedek/">Diske kaydediliyor: <code>notes/kullanici.json</code>{corruptNote}</span>;
  if (s.state === "error") return <span className="nsync warn">Diske yazılamadı; bilgiler şimdilik yalnızca bu tarayıcıda. Sunucu açıkken kendiliğinden yeniden denenir.{corruptNote}</span>;
  return <span className="nsync warn">Bilgiler yalnızca bu tarayıcıda. Diske de yazılması için <code>npm run dev</code> ile aç; ya da aşağıdan yedeğini indir.{corruptNote}</span>;
}

interface PendingBackup {
  text: string;
  lines: string[];
  profileChanges: string[];
}

export function ProfilePage() {
  const { profile, setProfile, exportJson, importJson, userSync, shortlist, compare, hidden, toggleHidden, tracker, checklist, updated, notes } = useStore();
  const [msg, setMsg] = useState("");
  const [pendingBackup, setPendingBackup] = useState<PendingBackup | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const flash = (m: string) => {
    setMsg(m);
    setTimeout(() => setMsg(""), 2600);
  };

  const num = (k: keyof Profile, label: string, opts: { min?: number; max?: number; step?: number; hint?: string } = {}) => (
    <div className="field">
      <label htmlFor={`p-${k}`}>{label}</label>
      <input
        id={`p-${k}`}
        type="number"
        min={opts.min ?? 0}
        max={opts.max}
        step={opts.step ?? 1}
        value={(profile[k] as number | undefined) ?? ""}
        onChange={e => setProfile({ ...profile, [k]: e.target.value === "" ? undefined : parseFloat(e.target.value) })}
      />
      {opts.hint && <span className="hint">{opts.hint}</span>}
    </div>
  );

  const de = countries.find(c => c.gpaConversion);
  const known = new Set<string>(AREA_KEYS);
  // areas typed in before the fixed list existed: no program can match them any more
  const legacy = Object.entries(profile.ects).filter(([a]) => !known.has(a));
  const setEcts = (k: string, v: string) => {
    const ects = { ...profile.ects };
    if (v === "") delete ects[k];
    else ects[k] = parseFloat(v) || 0;
    setProfile({ ...profile, ects });
  };

  return (
    <>
      <header className="page-head-row">
        <div className="head-title">
          <h1>Profil</h1>
          <SyncLine s={userSync} />
        </div>
        <div className="head-acts">
          <Link className="btn sm primary" to="/programlar?elig=okNear">Bana uyan programları göster</Link>
        </div>
      </header>

      <div className="panel">
        <h3>Not ve sınavlar</h3>
        <div className="formgrid">
          {num("gpa", "GNO", { step: 0.01, max: profile.gpaScale === 4 ? 4 : 100 })}
          <div className="field">
            <label htmlFor="p-scale">GNO ölçeği</label>
            <select id="p-scale" value={profile.gpaScale} onChange={e => setProfile({ ...profile, gpaScale: Number(e.target.value) as 4 | 100 })}>
              <option value={4}>4'lük</option>
              <option value={100}>100'lük</option>
            </select>
          </div>
          {num("deGrade", "Alman notu (VPD)", { min: 1, max: 4, step: 0.1, hint: "uni-assist VPD'sinde yazan not. Girersen Bavyera formülü yerine bu kullanılır." })}
          {num("ales", "ALES SAY", { max: 100, step: 0.01 })}
          {num("yds", "YDS / e-YDS", { max: 100, step: 0.25 })}
          {num("yokdil", "YÖKDİL", { max: 100, step: 0.25 })}
          {num("ielts", "IELTS", { max: 9, step: 0.5 })}
          {num("toefl", "TOEFL iBT", { max: 120, hint: "120'lik ölçekle" })}
          {num("pte", "PTE Academic", { min: 10, max: 90 })}
          {num("duolingo", "Duolingo (DET)", { min: 10, max: 160 })}
          {num("greQ", "GRE Quant", { min: 130, max: 170 })}
          {num("greV", "GRE Verbal", { min: 130, max: 170 })}
          {num("greAW", "GRE Analytical Writing", { max: 6, step: 0.5 })}
          <div className="field">
            <label htmlFor="p-eu">Vatandaşlık</label>
            <select id="p-eu" value={profile.nonEU ? "non" : "eu"} onChange={e => setProfile({ ...profile, nonEU: e.target.value === "non" })}>
              <option value="non">AB dışı (T.C.)</option>
              <option value="eu">AB vatandaşı</option>
            </select>
            <span className="hint">Yurt dışı ücret hesabını ve başvuru turlarını etkiler</span>
          </div>
          <div className="field">
            <label htmlFor="p-moi">Lisans dili</label>
            <select id="p-moi" value={profile.moi ? "en" : ""} onChange={e => setProfile({ ...profile, moi: e.target.value === "en" || undefined })}>
              <option value="">İngilizce değil / belirtmedim</option>
              <option value="en">İngilizce</option>
            </select>
            <span className="hint">İngilizce eğitim belgesini (MOI) kabul eden programlarda dil şartı karşılanmış sayılır. Okulun süre ve oran koşulu olabilir; program sayfasındaki nota bak.</span>
          </div>
          <div className="field">
            <label htmlFor="p-de">Almanca seviyesi</label>
            <select id="p-de" value={profile.germanLevel ?? ""} onChange={e => setProfile({ ...profile, germanLevel: (e.target.value as GermanLevel) || undefined })}>
              <option value="">Yok / belirtmedim</option>
              {GERMAN_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
            <span className="hint">Bazı İngilizce programlar A1/A2 Almanca da ister</span>
          </div>
          {num("workMonths", "İş deneyimi (ay)", { min: 0, max: 240, step: 1, hint: "Tam zamanlı eşdeğer iş veya staj süresi" })}
        </div>
        <details>
          <summary className="small" style={{ cursor: "pointer" }}>Sınav tarihleri (geçerlilik kontrolü için — IELTS/TOEFL/PTE/Duolingo 2 yıl, ALES/YDS/YÖKDİL/GRE 5 yıl)</summary>
          <div className="formgrid" style={{ marginTop: 10 }}>
            {([
              ["ielts", "IELTS tarihi"],
              ["toefl", "TOEFL tarihi"],
              ["pte", "PTE tarihi"],
              ["duolingo", "Duolingo tarihi"],
              ["ales", "ALES tarihi"],
              ["yds", "YDS tarihi"],
              ["yokdil", "YÖKDİL tarihi"],
              ["gre", "GRE tarihi"],
            ] as [ExamDateKey, string][]).map(([k, l]) => (
              <div className="field" key={k}>
                <label htmlFor={`ed-${k}`}>{l}</label>
                <input
                  id={`ed-${k}`}
                  type="date"
                  value={profile.examDates?.[k] ?? ""}
                  onChange={e => {
                    const examDates = { ...(profile.examDates ?? {}) };
                    if (e.target.value) examDates[k] = e.target.value;
                    else delete examDates[k];
                    setProfile({ ...profile, examDates: Object.keys(examDates).length ? examDates : undefined });
                  }}
                />
              </div>
            ))}
          </div>
        </details>
        {de?.gpaConversion && profile.gpa != null && profile.gpaScale === 4 && (
          <p className="small">
            Alman not sistemindeki karşılığın (Bavyera formülü, <Flag c={de} /> {de.name} kuralı): <b className="num">{bavarian(profile.gpa, de.gpaConversion.nMax, de.gpaConversion.nMin).toFixed(2)}</b>
            {profile.deGrade != null && <> · uygunluk hesabında girdiğin VPD notu kullanılıyor: <b className="num">{profile.deGrade.toFixed(2)}</b></>}
          </p>
        )}
      </div>

      <div className="panel">
        <h3>Ders uyumu (ECTS)</h3>
        <p className="small muted">Yurt dışı programlar çoğunlukla alan bazında kredi ister (örneğin "matematikte en az 30 ECTS"). Transkriptindeki derslerin ECTS'lerini aşağıdaki alanlara göre topla. Her dersi yalnızca bir alana yaz. Programların kendi alan tanımları bu listeye yaklaşık eşlenir; sonuç bir ön kontroldür, kesin kararı okulun komisyonu verir.</p>
        <div className="formgrid">
          {AREA_KEYS.map(k => (
            <div className="field" key={k}>
              <label htmlFor={`e-${k}`}>{AREA_LABEL[k].name}</label>
              <input id={`e-${k}`} type="number" min={0} value={profile.ects[k] ?? ""} onChange={e => setEcts(k, e.target.value)} />
              <span className="hint">{AREA_LABEL[k].hint}</span>
            </div>
          ))}
        </div>
        {legacy.length > 0 && (
          <>
            <p className="hint">Eski serbest alanların (artık hiçbir programla eşleşmiyor; değerleri yukarıdaki alanlara taşıyıp sil):</p>
            <div className="btnrow">
              {legacy.map(([a, v]) => (
                <span key={a} className="chip">{a}: {v}<button type="button" aria-label={`${a} alanını sil`} onClick={() => setEcts(a, "")}>×</button></span>
              ))}
            </div>
          </>
        )}
      </div>

      {hidden.length > 0 && (
        <div className="panel">
          <h3>Gizlediğim okullar ve programlar ({hidden.length})</h3>
          <p className="small muted">Elediğin okul ve programlar varsayılan olarak listelerde ve Bugün sayfasında gizlenir; buradan geri açabilirsin.</p>
          <div className="btnrow">
            {hidden.map(h => {
              const label = h.startsWith("okul:") ? `Okul: ${uniById.get(h.slice(5))?.short ?? h.slice(5)}` : viewByKey.get(h) ? `${viewByKey.get(h)!.uni.short} · ${viewByKey.get(h)!.program.name}` : h;
              return (
                <span key={h} className="chip">
                  {label}
                  <button type="button" aria-label={`${label} gizlemesini kaldır`} onClick={() => toggleHidden(h)}>×</button>
                </span>
              );
            })}
          </div>
        </div>
      )}

      <div className="panel">
        <h3>Yedekle ve taşı</h3>
        <p className="small muted">Profil, kısa liste, karşılaştırma, başvuru takibi, yapılacaklar ve notlar tek dosyada. Başka bir bilgisayara taşımak ya da elle yedeklemek için JSON olarak indir.</p>
        <div className="btnrow">
          <button type="button" className="btn" onClick={() => downloadText("master-atlasi-yedek.json", exportJson(), "application/json")}>Yedeği indir</button>
          <button type="button" className="btn" onClick={() => fileRef.current?.click()}>Yedekten yükle</button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={async e => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (!f) return;
              try {
                const text = await f.text();
                const b = summarizeBackup(text, { profile, shortlist, compare, hidden, tracker, checklist, updated, notes });
                const d = b.diff!;
                const line = (label: string, x: { incoming: number; added: number }) => `${label}: ${x.incoming} kayıt (${x.added} yeni)`;
                setPendingBackup({
                  text,
                  lines: [line("Kısa liste", d.shortlist), line("Takip", d.tracker), line("Yapılacak", d.checklist), line("Not", d.notes)],
                  profileChanges: b.profileChanges,
                });
              } catch (err) {
                flash((err as Error).message || "Dosya okunamadı.");
              }
            }}
          />
          <Link className="btn primary" to="/programlar?elig=okNear">Bana uyan programları göster</Link>
        </div>
        {pendingBackup && (
          <div className="confirm-bar info" role="alert">
            <div style={{ display: "grid", gap: 3 }}>
              <b>Yedek birleştirme önizlemesi</b>
              <span className="small">{pendingBackup.lines.join(" · ")}</span>
              <span className="small">Profilde değişecek alanlar: {pendingBackup.profileChanges.length ? pendingBackup.profileChanges.join(", ") : "yok"} (mevcut kayıtlar silinmez, son değiştirilen kalır).</span>
            </div>
            <div className="btnrow">
              <button
                type="button"
                className="btn sm primary"
                onClick={() => {
                  try {
                    importJson(pendingBackup.text);
                    flash("Yedek yüklendi.");
                  } catch (err) {
                    flash((err as Error).message || "Dosya okunamadı.");
                  }
                  setPendingBackup(null);
                }}
              >
                Yedeği birleştir
              </button>
              <button type="button" className="btn sm" onClick={() => setPendingBackup(null)}>İptal</button>
            </div>
          </div>
        )}
      </div>
      {msg && <div className="toast" role="status">{msg}</div>}
    </>
  );
}
