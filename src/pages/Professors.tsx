import { useMemo, useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { applyProfFilters, DEFAULT_PROF_FILTERS, isProfHidden, parseProfFilters, PROF_TOPICS, serializeProfFilters, type ProfFilters } from "../lib/professors";
import { matchesSchoolTier } from "../lib/filters";
import { PROF_TOPIC_LABEL } from "../lib/text";
import type { ProfessorTopic } from "../schema";
import { countries, data, professorViews, viewByKey } from "../state/data";
import { useStore } from "../state/store";
import { countBy, FilterGroup, loadPresets, savePresetsToStorage, type FilterPreset } from "../components/Explorer";
import { ProfessorRow } from "../components/ProfessorRow";
import { Flag } from "../components/bits";

type ListKey = "country" | "city" | "uni" | "field" | "topic";

const PRESET_KEY = "mla_prof_presets";
const BUILTIN_PRESETS: FilterPreset[] = [
  { id: "p-fin", name: "Finansal ML & Nicel Finans", query: "topic=fin-ml", builtin: true },
  { id: "p-llm-mm", name: "LLM / NLP & Çok Kipli", query: "topic=llm-nlp,multimodal", builtin: true },
  { id: "p-de-ai", name: "Almanya ML / AI", query: "country=de&topic=ml-dl,llm-nlp,multimodal", builtin: true },
  { id: "p-tr", name: "Türkiye (tümü)", query: "scope=tr", builtin: true },
];

export function ProfessorsPage() {
  const [sp, setSp] = useSearchParams();
  const f = useMemo(() => parseProfFilters(sp), [sp]);
  const { hidden } = useStore();
  const [panelOpen, setPanelOpen] = useState(false);
  const [presets, setPresets] = useState<FilterPreset[]>(() => loadPresets(PRESET_KEY));

  const savePresets = (next: FilterPreset[]) => {
    setPresets(next);
    savePresetsToStorage(PRESET_KEY, next);
  };
  const addPreset = () => {
    const qStr = serializeProfFilters(f).toString();
    if (!qStr) return;
    const name = window.prompt("Bu hoca görünümü için bir ad gir:");
    if (!name || !name.trim()) return;
    savePresets([...presets, { id: `p-${Date.now().toString(36)}`, name: name.trim(), query: qStr }]);
  };
  const removePreset = (id: string) => savePresets(presets.filter(p => p.id !== id));

  const results = useMemo(() => applyProfFilters(professorViews, f, { hidden }), [f, hidden]);
  const hiddenCount = useMemo(() => professorViews.filter(v => isProfHidden(v, hidden)).length, [hidden]);

  const set = (patch: Partial<ProfFilters>) => setSp(serializeProfFilters({ ...f, ...patch }), { replace: true, preventScrollReset: true });
  const toggle = (k: ListKey, v: string) => {
    const cur = f[k] as string[];
    set({ [k]: cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v] } as Partial<ProfFilters>);
  };

  // options narrow along scope → country → city → school
  const scoped = professorViews.filter(v => (f.scope === "tr" ? v.uni.country === "tr" : f.scope === "abroad" ? v.uni.country !== "tr" : true));
  const inCountry = scoped.filter(v => !f.country.length || f.country.includes(v.uni.country));
  const inCity = inCountry.filter(v => !f.city.length || f.city.includes(v.uni.city));

  const countryCounts = countBy(scoped, v => [v.uni.country]);
  const cityCounts = countBy(inCountry, v => [v.uni.city]);
  const uniCounts = countBy(inCity, v => [v.uni.id]);
  const fieldCounts = countBy(scoped, v => v.prof.fields);
  const topicCounts = countBy(scoped, v => v.prof.topics);

  const unis = [...new Map(inCity.map(v => [v.uni.id, v.uni])).values()].sort((a, b) => a.short.localeCompare(b.short, "tr"));
  const hasForeign = professorViews.some(v => v.uni.country !== "tr");
  const topCount = scoped.filter(v => v.uni.topTier).length;
  const topNames = [...new Set(professorViews.filter(v => v.uni.topTier).map(v => v.uni.short))].sort((a, b) => a.localeCompare(b, "tr")).join(", ");
  const RANKS = [100, 250, 500];
  const trUnis = data.universities.filter(u => u.country === "tr");
  const topUseful = f.top || trUnis.filter(u => u.topTier).length < trUnis.length * 0.8;

  const chips = (k: ListKey, opts: [string, ReactNode, number?][]) => (
    <div className="chips">
      {opts.map(([v, label, n]) => (
        <button key={v} type="button" className="chipbtn" aria-pressed={(f[k] as string[]).includes(v)} onClick={() => toggle(k, v)}>
          {label}
          {n != null && <span className="n">{n}</span>}
        </button>
      ))}
    </div>
  );
  const group = (title: string, children: ReactNode, clear?: () => void, count = 0, defaultOpen = true) => (
    <FilterGroup title={title} count={count} clear={clear} defaultOpen={defaultOpen}>{children}</FilterGroup>
  );

  const active: [string, () => void][] = [];
  const label = (k: ListKey, v: string) =>
    k === "country" ? countries.find(c => c.code === v)?.name ?? v
    : k === "uni" ? unis.find(u => u.id === v)?.short ?? data.universities.find(u => u.id === v)?.short ?? v
    : k === "field" ? data.fields[v]?.n.split(" / ")[0] ?? v
    : k === "topic" ? PROF_TOPIC_LABEL[v as ProfessorTopic] ?? v
    : v;
  for (const k of ["country", "city", "uni", "field", "topic"] as ListKey[]) {
    for (const v of f[k]) active.push([label(k, v), () => toggle(k, v)]);
  }
  if (f.scope) active.push([f.scope === "tr" ? "Türkiye" : "Yurt dışı", () => set({ scope: "" })]);
  if (f.prog) {
    const pv = viewByKey.get(f.prog);
    active.push([pv ? `${pv.uni.short} · ${pv.program.name}` : f.prog, () => set({ prog: "" })]);
  }
  if (f.top) active.push(["Seçkin Türk okulları", () => set({ top: false })]);
  if (f.rank != null) active.push([`THE ilk ${f.rank}`, () => set({ rank: null })]);
  if (f.hasEmail) active.push(["E-postası doğrulanmış", () => set({ hasEmail: false })]);
  if (f.hid) active.push(["Gizlediklerim dahil", () => set({ hid: false })]);
  if (f.q) active.push([`“${f.q}”`, () => set({ q: "" })]);

  const coveredUnis = new Set(professorViews.map(v => v.uni.id)).size;

  return (
    <>
      <div className="page-head">
        <div className="eyebrow">Danışman ve araştırma rehberi</div>
        <h1>Hocalar</h1>
        <p className="lede">
          Atlastaki okullardan profilinle örtüşen (ML/AI, NLP/LLM, çok kipli YZ, finansal veri bilimi) öğretim üyeleri. Her kayıtta geçmiş öne çıkan işler, güncel odak ve mail kancası bulunur.
          {coveredUnis < data.universities.length && <> Şu an <b>{coveredUnis}</b> / {data.universities.length} okulun verisi girildi.</>}
        </p>
      </div>

      <div className="explorer">
        <aside className={`fpanel${panelOpen ? " open" : ""}`} aria-label="Hoca filtreleri">
          <div className="fsearch">
            <input type="search" value={f.q} placeholder="Hoca, lab, konu, makale, okul…" aria-label="Hocalarda ara" onChange={e => set({ q: e.target.value })} />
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
          {group("Ülke", chips("country", countries.filter(c => countryCounts.has(c.code)).map(c => [c.code, <><Flag c={c} /> {c.name}</>, countryCounts.get(c.code)])), f.country.length ? () => set({ country: [], city: [], uni: [] }) : undefined, f.country.length)}
          {group("Şehir / bölge", chips("city", [...cityCounts.entries()].sort((a, b) => a[0].localeCompare(b[0], "tr")).map(([c, n]) => [c, c, n])), f.city.length ? () => set({ city: [], uni: [] }) : undefined, f.city.length, false)}
          {group(
            "Okul",
            <select value="" onChange={e => e.target.value && toggle("uni", e.target.value)}>
              <option value="">Okul ekle…</option>
              {unis.filter(u => !f.uni.includes(u.id)).map(u => <option key={u.id} value={u.id}>{u.short} ({uniCounts.get(u.id)})</option>)}
            </select>,
            f.uni.length ? () => set({ uni: [] }) : undefined,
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
              <span className="hint">THE dünya sırası</span>
              <div className="chips">
                {RANKS.map(r => (
                  <button key={r} type="button" className="chipbtn" aria-pressed={f.rank === r} onClick={() => set({ rank: f.rank === r ? null : r })}>
                    İlk {r}<span className="n">{scoped.filter(v => matchesSchoolTier(v.uni, false, r)).length}</span>
                  </button>
                ))}
              </div>
            </>,
            f.top || f.rank != null ? () => set({ top: false, rank: null }) : undefined,
            (f.top ? 1 : 0) + (f.rank != null ? 1 : 0),
          )}
          {group("Alt uzmanlık", chips("topic", PROF_TOPICS.filter(t => topicCounts.has(t)).map(t => [t, PROF_TOPIC_LABEL[t], topicCounts.get(t)])), f.topic.length ? () => set({ topic: [] }) : undefined, f.topic.length)}
          {group("Ana alan", chips("field", Object.keys(data.fields).filter(k => fieldCounts.has(k)).map(k => [k, data.fields[k].n.split(" / ")[0].split(":")[0], fieldCounts.get(k)])), f.field.length ? () => set({ field: [] }) : undefined, f.field.length, false)}
          {group(
            "İletişim ve liste",
            <>
              <label className="check"><input type="checkbox" checked={f.hasEmail} onChange={e => set({ hasEmail: e.target.checked })} /> Yalnızca doğrulanmış e-posta adresi olanlar</label>
              {hiddenCount > 0 && <label className="check"><input type="checkbox" checked={f.hid} onChange={e => set({ hid: e.target.checked })} /> Gizlenen okulları da göster ({hiddenCount})</label>}
            </>,
            undefined,
            (f.hasEmail ? 1 : 0) + (f.hid ? 1 : 0),
          )}
        </aside>

        <section aria-label="Sonuçlar" style={{ padding: 0, border: 0 }}>
          <div className="chips" style={{ marginBottom: 10 }} role="group" aria-label="Kayıtlı filtre görünümleri">
            <span className="small muted" style={{ alignSelf: "center", marginRight: 4 }}>Görünümler:</span>
            {[...BUILTIN_PRESETS, ...presets].map(p => {
              const cur = serializeProfFilters(f).toString();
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
            <span className="count"><b>{results.length}</b> / {professorViews.length} hoca{!f.hid && hiddenCount > 0 && <span className="muted"> · {hiddenCount} gizli okul</span>}</span>
            <div className="btnrow">
              <button type="button" className="btn sm fpanel-toggle" onClick={() => setPanelOpen(o => !o)} aria-expanded={panelOpen}>{panelOpen ? "Filtreleri gizle" : "Filtreler"}{active.length > 0 && <span className="fcount">{active.length}</span>}</button>
              <label className="small muted" htmlFor="prof-sort">Sırala</label>
              <select id="prof-sort" value={f.sort} onChange={e => set({ sort: e.target.value as ProfFilters["sort"] })}>
                <option value="rank">THE dünya sırası</option>
                <option value="uni">Okul</option>
                <option value="country">Ülke</option>
                <option value="name">Hoca adı</option>
              </select>
              {active.length > 0 && <button type="button" className="btn sm" onClick={() => setSp(serializeProfFilters({ ...DEFAULT_PROF_FILTERS, sort: f.sort }))}>Filtreleri sıfırla</button>}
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
            {results.map(v => <ProfessorRow key={v.key} v={v} />)}
            {!results.length && (
              <div className="empty">
                {professorViews.length ? "Bu filtrelerle eşleşen hoca yok. Bir filtreyi kaldırmayı dene." : "Henüz hoca kaydı eklenmedi."}
              </div>
            )}
          </div>
          {!f.hid && hiddenCount > 0 && <p className="hint" style={{ marginTop: 12 }}>Gizlediğin okullardaki {hiddenCount} hoca listeden çıkarıldı. Görmek için sol alttaki kutuyu işaretle.</p>}
          <p className="hint" style={{ marginTop: 10 }}>
            Okul ve program ayrıntıları için <Link to="/programlar">Programlar</Link> ve <Link to="/okullar">Okullar</Link> sekmelerine geçebilirsin.
          </p>
        </section>
      </div>
    </>
  );
}
