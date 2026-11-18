import { useMemo, useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { applyFilters, DEFAULT_FILTERS, derive, isHidden, matchesSchoolTier, parseFilters, serializeFilters, type Filters } from "../lib/filters";
import { today } from "../lib/dates";
import { LANG_LABEL, LEVEL_LABEL, TERM_LABEL } from "../lib/text";
import { countries, data, liveKeys, views } from "../state/data";
import { EM_COUNTRY } from "../lib/programs";
import { useStore } from "../state/store";
import { countBy, FilterGroup, loadPresets, savePresetsToStorage, type FilterPreset } from "../components/Explorer";
import { ProgramRow } from "../components/ProgramRow";
import { Flag } from "../components/bits";
import { toeflBand, toeflBandRange } from "../lib/toefl";
import { EXAM_KINDS, EXAM_LABEL, examKind, type ExamKind } from "../lib/exam";

type ListKey = "country" | "city" | "uni" | "field" | "level" | "lang" | "term" | "exam";

const PRESET_KEY = "mla_filter_presets";
const BUILTIN_PRESETS: FilterPreset[] = [
  { id: "b-free-en", name: "Ücretsiz + İngilizce", query: "lang=en&free=1", builtin: true },
  { id: "b-tr-noales", name: "Sınavsız Türkiye", query: "scope=tr&exam=none", builtin: true },
  { id: "b-de-noreg", name: "Almanya (bölgesel ücretsiz)", query: "country=de&regional=no", builtin: true },
];

export function ProgramsPage() {
  const [sp, setSp] = useSearchParams();
  const f = useMemo(() => parseFilters(sp), [sp]);
  const { profile, shortlist, hidden } = useStore();
  const [panelOpen, setPanelOpen] = useState(false);
  const [presets, setPresets] = useState<FilterPreset[]>(() => loadPresets(PRESET_KEY));
  const T = useMemo(today, []);
  // the scale follows the URL when a score is set; the toggle only matters while the box is empty
  const [toeflPick, setToeflScale] = useState<"old" | "new">("old");
  const toeflScale = f.minToeflBand != null || f.maxToeflBand != null ? "new" : f.minToefl != null || f.maxToefl != null ? "old" : toeflPick;

  const savePresets = (next: FilterPreset[]) => {
    setPresets(next);
    savePresetsToStorage(PRESET_KEY, next);
  };
  const addPreset = () => {
    const qStr = serializeFilters(f).toString();
    if (!qStr) return;
    const name = window.prompt("Bu filtre görünümü için bir ad gir:");
    if (!name || !name.trim()) return;
    savePresets([...presets, { id: `p-${Date.now().toString(36)}`, name: name.trim(), query: qStr }]);
  };
  const removePreset = (id: string) => savePresets(presets.filter(p => p.id !== id));

  const derived = useMemo(() => derive(views, { profile, fx: data.fx, T }), [profile, T]);
  const results = useMemo(() => applyFilters(derived, f, { shortlist, T, hidden }), [derived, f, shortlist, T, hidden]);
  const hiddenCount = useMemo(() => views.filter(v => isHidden(v, hidden)).length, [hidden]);

  const set = (patch: Partial<Filters>) => setSp(serializeFilters({ ...f, ...patch }), { replace: true, preventScrollReset: true });
  const toggle = (k: ListKey, v: string) => set({ [k]: f[k].includes(v) ? f[k].filter(x => x !== v) : [...f[k], v] } as Partial<Filters>);

  // options narrow with the higher-level choices (scope → country → city → school)
  const scoped = views.filter(v => (f.scope === "tr" ? v.uni.country === "tr" : f.scope === "abroad" ? v.uni.country !== "tr" : true));
  const inCountry = scoped.filter(v => !f.country.length || f.country.includes(v.uni.country));
  const inCity = inCountry.filter(v => !f.city.length || f.city.includes(v.uni.city));
  const countryCounts = countBy(scoped, v => [v.uni.country]);
  // joint masters run in several countries, so they have no city of their own
  const cityCounts = countBy(inCountry.filter(v => !v.funded), v => [v.uni.city]);
  const uniCounts = countBy(inCity, v => [v.uni.id]);
  const fieldCounts = countBy(scoped, v => v.program.fields);
  const examCounts = countBy(inCountry, v => [examKind(v.requirements, v.uni.country)]);
  const unis = [...new Map(inCity.map(v => [v.uni.id, v.uni])).values()].sort((a, b) => a.short.localeCompare(b.short, "tr"));
  const hasForeign = views.some(v => v.uni.country !== "tr");
  const countryOpts = [...countries, EM_COUNTRY];
  const emCount = views.filter(v => v.funded).length;
  const topCount = scoped.filter(v => v.uni.topTier).length;
  const topNames = [...new Set(views.filter(v => v.uni.topTier).map(v => v.uni.short))].sort((a, b) => a.localeCompare(b, "tr")).join(", ");
  const RANKS = [100, 250, 500];
  // with the Turkish list cut to ten schools nearly all of them carry the mark, so the chip would filter nothing
  const trUnis = data.universities.filter(u => u.country === "tr");
  const topUseful = f.top || trUnis.filter(u => u.topTier).length < trUnis.length * 0.8;

  const chips = (k: ListKey, opts: [string, ReactNode, number?][]) => (
    <div className="chips">
      {opts.map(([v, label, n]) => (
        <button key={v} type="button" className="chipbtn" aria-pressed={f[k].includes(v)} onClick={() => toggle(k, v)}>
          {label}
          {n != null && <span className="n">{n}</span>}
        </button>
      ))}
    </div>
  );
  const group = (title: string, children: ReactNode, clear?: () => void, count = 0, defaultOpen = true) => (
    <FilterGroup title={title} count={count} clear={clear} defaultOpen={defaultOpen}>{children}</FilterGroup>
  );
  const num = (k: "due" | "maxEur" | "maxIelts" | "maxGpa", placeholder: string, step = 1) => (
    <input type="number" step={step} min={0} placeholder={placeholder} value={f[k] ?? ""} onChange={e => set({ [k]: e.target.value === "" ? null : parseFloat(e.target.value) } as Partial<Filters>)} />
  );

  // switching scale carries the entered score over (band → lowest total in it; total → its band)
  const switchToefl = (k: "old" | "new") => {
    if (k === toeflScale) return;
    setToeflScale(k);
    // an upper bound goes to the highest total in its band, so the same programs stay in
    if (k === "new") set({
      minToeflBand: f.minToefl != null ? toeflBand(f.minToefl) : null, minToefl: null,
      maxToeflBand: f.maxToefl != null ? toeflBand(f.maxToefl) : null, maxToefl: null,
    });
    if (k === "old") set({
      minToefl: f.minToeflBand != null ? toeflBandRange(f.minToeflBand)[0] : null, minToeflBand: null,
      maxToefl: f.maxToeflBand != null ? toeflBandRange(f.maxToeflBand)[1] : null, maxToeflBand: null,
    });
  };

  // human-readable list of active filters
  const active: [string, () => void][] = [];
  const label = (k: ListKey, v: string) =>
    k === "country" ? countryOpts.find(c => c.code === v)?.name ?? v
    : k === "uni" ? unis.find(u => u.id === v)?.short ?? data.universities.find(u => u.id === v)?.short ?? v
    : k === "field" ? data.fields[v]?.n.split(" / ")[0] ?? v
    : k === "level" ? LEVEL_LABEL[v] : k === "lang" ? LANG_LABEL[v] : k === "term" ? TERM_LABEL[v]
    : k === "exam" ? `Sınav: ${EXAM_LABEL[v as ExamKind] ?? v}` : v;
  for (const k of ["country", "city", "uni", "field", "level", "lang", "term", "exam"] as ListKey[]) for (const v of f[k]) active.push([label(k, v), () => toggle(k, v)]);
  if (f.scope) active.push([f.scope === "tr" ? "Türkiye" : "Yurt dışı", () => set({ scope: "" })]);
  if (f.single) active.push(["Tek dönem alanlar", () => set({ single: false })]);
  if (f.due != null) active.push([`${f.due} gün içinde son başvuru`, () => set({ due: null })]);
  if (f.elig) active.push([f.elig === "ok" ? "Profilime uyanlar" : "Uyan + sınırda", () => set({ elig: "" })]);
  if (f.free) active.push(["Öğrenim ücreti yok", () => set({ free: false })]);
  if (f.maxEur != null) active.push([`≤ €${f.maxEur}/yıl`, () => set({ maxEur: null })]);
  if (f.regional) active.push([f.regional === "yes" ? "Bölgesel ücret var" : "Bölgesel ücret yok", () => set({ regional: "" })]);
  if (f.schol) active.push(["Burs var", () => set({ schol: false })]);
  if (f.maxIelts != null) active.push([`IELTS şartı ≤ ${f.maxIelts}`, () => set({ maxIelts: null })]);
  if (f.minToefl != null) active.push([`TOEFL şartı ≥ ${f.minToefl} (0–120)`, () => set({ minToefl: null })]);
  if (f.minToeflBand != null) active.push([`TOEFL şartı ≥ ${f.minToeflBand} (1–6)`, () => set({ minToeflBand: null })]);
  if (f.maxToefl != null) active.push([`TOEFL şartı ≤ ${f.maxToefl} (0–120)`, () => set({ maxToefl: null })]);
  if (f.maxToeflBand != null) active.push([`TOEFL şartı ≤ ${f.maxToeflBand} (1–6)`, () => set({ maxToeflBand: null })]);
  if (f.maxGpa != null) active.push([`GNO şartı ≤ ${f.maxGpa}`, () => set({ maxGpa: null })]);
  if (f.top) active.push(["Seçkin Türk okulları", () => set({ top: false })]);
  if (f.rank != null) active.push([`THE ilk ${f.rank}`, () => set({ rank: null })]);
  if (f.sl) active.push(["Kısa listem", () => set({ sl: false })]);
  if (f.hid) active.push(["Gizlediklerim dahil", () => set({ hid: false })]);
  if (f.q) active.push([`“${f.q}”`, () => set({ q: "" })]);

  return (
    <>
      <div className="page-head">
        <div className="eyebrow">Program gezgini</div>
        <h1>Programlar</h1>
        <p className="lede">Bütün ülkelerdeki programlar ve Erasmus Mundus ortak yüksek lisansları tek listede. Filtreler adres çubuğunda saklanır; linki kopyalarsan aynı görünüm açılır. Uygunluk etiketleri <Link to="/profil">profilindeki</Link> puanlara göre hesaplanır.</p>
      </div>

      <div className="explorer">
        <aside className={`fpanel${panelOpen ? " open" : ""}`} aria-label="Filtreler">
          <div className="fsearch">
            <input type="search" value={f.q} placeholder="Program, okul, hoca…" aria-label="Listede ara" onChange={e => set({ q: e.target.value })} />
          </div>
          {group(
            "Kapsam",
            <div className="chips">
              {([["", "Tümü"], ["tr", "Türkiye"], ["abroad", "Yurt dışı"]] as const).map(([v, l]) => (
                <button key={v} type="button" className="chipbtn" aria-pressed={f.scope === v} onClick={() => set({ scope: v, country: [], city: [], uni: [] })} disabled={v === "abroad" && !hasForeign}>{l}</button>
              ))}
            </div>,
            undefined,
            f.scope ? 1 : 0,
          )}
          {group(
            "Ülke",
            <>
              {chips("country", countryOpts.filter(c => countryCounts.has(c.code)).map(c => [c.code, <><Flag c={c} /> {c.name}</>, countryCounts.get(c.code)]))}
              {countryCounts.has(EM_COUNTRY.code) && <span className="hint">Erasmus Mundus: birkaç ülkede okunan ortak yüksek lisanslar ({emCount}). Ücret sütunu bursuz (kendi finansmanı) ücreti gösterir; burs bilgisi satırın altında.</span>}
            </>,
            f.country.length ? () => set({ country: [], city: [], uni: [] }) : undefined,
            f.country.length,
          )}
          {group("Şehir / bölge", chips("city", [...cityCounts.entries()].sort((a, b) => a[0].localeCompare(b[0], "tr")).map(([c, n]) => [c, c, n])), f.city.length ? () => set({ city: [], uni: [] }) : undefined, f.city.length, false)}
          {group(
            "Okul",
            <select value="" onChange={e => e.target.value && toggle("uni", e.target.value)}>
              <option value="">Okul ekle…</option>
              {unis.filter(u => !f.uni.includes(u.id)).map(u => <option key={u.id} value={u.id}>{u.short} ({uniCounts.get(u.id)})</option>)}
            </select>,
            undefined,
            f.uni.length,
          )}
          {group(
            "Okul düzeyi",
            <>
              {topUseful && <div className="chips">
                <button type="button" className="chipbtn" aria-pressed={f.top} onClick={() => set({ top: !f.top })} disabled={!f.top && !topCount} title={topNames}>
                  Seçkin Türk okulları<span className="n">{topCount}</span>
                </button>
              </div>}
              {topUseful && <span className="hint">{topNames}</span>}
              <span className="hint">THE dünya sırası</span>
              <div className="chips">
                {RANKS.map(r => (
                  <button key={r} type="button" className="chipbtn" aria-pressed={f.rank === r} onClick={() => set({ rank: f.rank === r ? null : r })}>
                    İlk {r}<span className="n">{scoped.filter(v => matchesSchoolTier(v.uni, false, r)).length}</span>
                  </button>
                ))}
              </div>
              {f.top && f.rank != null && <span className="hint">İkisi birden seçili: seçkin Türk okulları ve THE sırası ilk {f.rank} içinde olan okullar birlikte listelenir.</span>}
            </>,
            f.top || f.rank != null ? () => set({ top: false, rank: null }) : undefined,
            (f.top ? 1 : 0) + (f.rank != null ? 1 : 0),
          )}
          {group("Alan", chips("field", Object.keys(data.fields).filter(k => fieldCounts.has(k)).map(k => [k, data.fields[k].n.split(" / ")[0].split(":")[0], fieldCounts.get(k)])), f.field.length ? () => set({ field: [] }) : undefined, f.field.length, false)}
          {group("Derece", chips("level", (["master-thesis", "master-nonthesis", "phd"] as const).map(k => [k, LEVEL_LABEL[k]])), undefined, f.level.length)}
          {group("Eğitim dili", chips("lang", [...new Set(views.flatMap(v => v.program.languages))].map(k => [k, LANG_LABEL[k]])), undefined, f.lang.length)}
          {group(
            "Başvuru dönemi",
            <>
              {chips("term", (["fall", "spring", "winter", "summer"] as const).filter(t => views.some(v => v.intakes.some(i => i.term === t))).map(t => [t, TERM_LABEL[t]]))}
              <label className="check"><input type="checkbox" checked={f.single} onChange={e => set({ single: e.target.checked })} /> Yalnızca tek dönem alanlar</label>
              <div className="chips">
                {[30, 60, 90, 180].map(d => (
                  <button key={d} type="button" className="chipbtn" aria-pressed={f.due === d} onClick={() => set({ due: f.due === d ? null : d })}>≤ {d} gün</button>
                ))}
              </div>
              <span className="hint">Gün filtresi: son başvurusu bu süre içinde olanlar</span>
            </>,
            undefined,
            f.term.length + (f.single ? 1 : 0) + (f.due != null ? 1 : 0),
          )}
          {group(
            "Giriş sınavı",
            <>
              {chips("exam", EXAM_KINDS.filter(k => examCounts.has(k) || f.exam.includes(k)).map(k => [k, EXAM_LABEL[k], examCounts.get(k) ?? 0]))}
              <span className="hint">
                ALES veya GRE: ikisinden biri yeter. Yalnızca ALES: Türkiye'den mezun T.C. vatandaşından GRE kabul edilmiyor ya da kaydı yok. Bilinmiyor: Türkiye'de sınav kaydı olmayan programlar. Yurt dışında GRE kaydı yoksa sınav yok sayılır.
              </span>
            </>,
            f.exam.length ? () => set({ exam: [] }) : undefined,
            f.exam.length,
          )}
          {group(
            "Şartlar",
            <>
              <div className="chips">
                <button type="button" className="chipbtn" aria-pressed={f.elig === "ok"} onClick={() => set({ elig: f.elig === "ok" ? "" : "ok" })}>Profilime uyanlar</button>
                <button type="button" className="chipbtn" aria-pressed={f.elig === "okNear"} onClick={() => set({ elig: f.elig === "okNear" ? "" : "okNear" })}>+ sınırda</button>
              </div>
              <label className="subfield"><span className="hint">IELTS şartı en fazla</span>{num("maxIelts", "örn. 6.5", 0.5)}</label>
              <div className="subfield">
                <span className="hint" id="toefl-l">TOEFL iBT şartı</span>
                <div className="chips" role="group" aria-label="TOEFL ölçeği">
                  {([["old", "Eski · 0–120"], ["new", "Yeni · 1–6"]] as const).map(([k, l]) => (
                    <button key={k} type="button" className="chipbtn" aria-pressed={toeflScale === k} onClick={() => switchToefl(k)}>{l}</button>
                  ))}
                </div>
                <div className="toefl-range">
                  {(["min", "max"] as const).map(side => {
                    const oldK = side === "min" ? "minToefl" : "maxToefl";
                    const newK = side === "min" ? "minToeflBand" : "maxToeflBand";
                    const k = toeflScale === "old" ? oldK : newK;
                    const other = toeflScale === "old" ? newK : oldK;
                    return (
                      <label key={side} className="subfield">
                        <span className="hint">{side === "min" ? "en az" : "en çok"}</span>
                        <input type="number" step={toeflScale === "old" ? 1 : 0.5} min={toeflScale === "old" ? 0 : 1} max={toeflScale === "old" ? 120 : 6}
                          placeholder={toeflScale === "old" ? (side === "min" ? "örn. 90" : "örn. 80") : (side === "min" ? "örn. 4.5" : "örn. 4")}
                          value={f[k] ?? ""} onChange={e => set({ [k]: e.target.value === "" ? null : parseFloat(e.target.value), [other]: null } as Partial<Filters>)} />
                      </label>
                    );
                  })}
                </div>
                <span className="hint">
                  {[
                    toeflScale === "new" && f.minToeflBand != null ? `En az ${f.minToeflBand} bandı ≈ eski ${toeflBandRange(f.minToeflBand).join("–")}.` : null,
                    toeflScale === "new" && f.maxToeflBand != null ? `En çok ${f.maxToeflBand} bandı ≈ eski ${toeflBandRange(f.maxToeflBand).join("–")}.` : null,
                  ].filter(Boolean).join(" ") || null}
                  {" "}En çok: şartı bu puan veya altında olanlar, yani puanının yettikleri. TOEFL şartı kayıtlı olmayanlar çıkar. 1–6 bant çevirisi ETS tablosuyla yapılır.
                </span>
              </div>
              <label className="subfield"><span className="hint">GNO şartı en fazla (4'lük)</span>{num("maxGpa", "örn. 2.75", 0.05)}</label>
            </>,
            undefined,
            (f.elig ? 1 : 0) + (f.maxIelts != null ? 1 : 0) + (f.minToefl != null || f.minToeflBand != null ? 1 : 0) + (f.maxToefl != null || f.maxToeflBand != null ? 1 : 0) + (f.maxGpa != null ? 1 : 0),
          )}
          {group(
            "Ücret ve burs",
            <>
              <label className="check"><input type="checkbox" checked={f.free} onChange={e => set({ free: e.target.checked })} /> Öğrenim ücreti yok</label>
              <span className="hint">Dönem katkı payı veya bölgesel ücret yine olabilir; toplam için alttaki sınırı kullan.</span>
              <label className="subfield"><span className="hint">Yıllık toplam en fazla (€, ücret + dönem + bölgesel)</span>{num("maxEur", "örn. 3000", 100)}</label>
              <div className="chips">
                <button type="button" className="chipbtn" aria-pressed={f.regional === "no"} onClick={() => set({ regional: f.regional === "no" ? "" : "no" })}>Bölgesel ücret yok</button>
                <button type="button" className="chipbtn" aria-pressed={f.regional === "yes"} onClick={() => set({ regional: f.regional === "yes" ? "" : "yes" })}>var</button>
              </div>
              <label className="check"><input type="checkbox" checked={f.schol} onChange={e => set({ schol: e.target.checked })} /> Okul veya program bursu olan</label>
            </>,
            undefined,
            (f.free ? 1 : 0) + (f.maxEur != null ? 1 : 0) + (f.regional ? 1 : 0) + (f.schol ? 1 : 0),
          )}
          {group("Liste", <><label className="check"><input type="checkbox" checked={f.sl} onChange={e => set({ sl: e.target.checked })} /> Yalnızca kısa listem ({liveKeys(shortlist).length})</label>
            {hiddenCount > 0 && <label className="check"><input type="checkbox" checked={f.hid} onChange={e => set({ hid: e.target.checked })} /> Gizlediklerimi de göster ({hiddenCount})</label>}
          </>, undefined, (f.sl ? 1 : 0) + (f.hid ? 1 : 0))}
        </aside>

        <section aria-label="Sonuçlar" style={{ padding: 0, border: 0 }}>
          <div className="chips" style={{ marginBottom: 10 }} role="group" aria-label="Kayıtlı filtre görünümleri">
            <span className="small muted" style={{ alignSelf: "center", marginRight: 4 }}>Görünümler:</span>
            {[...BUILTIN_PRESETS, ...presets].map(p => {
              const cur = serializeFilters(f).toString();
              const isOn = cur === p.query;
              return (
                <span key={p.id} className="chip" style={isOn ? { borderColor: "var(--accent)", background: "var(--accent-soft)", color: "var(--accent)" } : undefined}>
                  <button type="button" style={{ background: "none", border: 0, padding: 0, font: "inherit", color: "inherit", cursor: "pointer" }} onClick={() => setSp(new URLSearchParams(isOn ? "" : p.query), { replace: true, preventScrollReset: true })}>
                    {p.name}
                  </button>
                  {!p.builtin && <button type="button" onClick={() => removePreset(p.id)} aria-label={`${p.name} görünümünü sil`}>×</button>}
                </span>
              );
            })}
            {active.length > 0 && <button type="button" className="btn sm" onClick={addPreset}>+ Bu görünümü kaydet</button>}
          </div>
          <div className="results-bar">
            <span className="count"><b>{results.length}</b> / {views.length} program{!f.hid && hiddenCount > 0 && <span className="muted"> · {hiddenCount} gizli</span>}</span>
            <div className="btnrow">
              <button type="button" className="btn sm fpanel-toggle" onClick={() => setPanelOpen(o => !o)} aria-expanded={panelOpen}>{panelOpen ? "Filtreleri gizle" : "Filtreler"}{active.length > 0 && <span className="fcount">{active.length}</span>}</button>
              <label className="small muted" htmlFor="sort">Sırala</label>
              <select id="sort" value={f.sort} onChange={e => set({ sort: e.target.value as Filters["sort"] })}>
                <option value="deadline">Yaklaşan son başvuru</option>
                <option value="cost">Yıllık maliyet</option>
                <option value="uni">Okul</option>
                <option value="rank">THE dünya sırası</option>
                <option value="elig">Profilime uygunluk</option>
                <option value="name">Program adı</option>
              </select>
              {active.length > 0 && <button type="button" className="btn sm" onClick={() => setSp(serializeFilters({ ...DEFAULT_FILTERS, sort: f.sort }))}>Filtreleri sıfırla</button>}
            </div>
          </div>
          {active.length > 0 && (
            <div className="activefilters">
              {active.map(([t, rm]) => (
                <span key={t} className="chip">{t}<button type="button" onClick={rm} aria-label={`${t} filtresini kaldır`}>×</button></span>
              ))}
            </div>
          )}
          <div className="plist">
            {results.map(d => <ProgramRow key={d.view.key} d={d} />)}
            {!results.length && <div className="empty">Bu filtrelerle eşleşen program yok. Bir filtreyi kaldırmayı dene.</div>}
          </div>
        </section>
      </div>
    </>
  );
}
