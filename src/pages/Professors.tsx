import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { applyProfFilters, DEFAULT_PROF_FILTERS, isProfHidden, parseProfFilters, PROF_TOPICS, serializeProfFilters, type ProfFilters } from "../lib/professors";
import { matchesSchoolTier } from "../lib/filters";
import { PROF_TOPIC_LABEL } from "../lib/text";
import type { ProfessorTopic } from "../schema";
import { countries, data, professorViews, viewByKey } from "../state/data";
import { useStore } from "../state/store";
import { countBy, FilterGroup, loadPresets, savePresetsToStorage, type FilterPreset } from "../components/Explorer";
import { ProfCopyBtn, ProfessorRow } from "../components/ProfessorRow";
import { Flag, StatusPill, WorldRank } from "../components/bits";

type ListKey = "country" | "city" | "uni" | "field" | "topic";
type ViewMode = "table" | "cards";
type PopKey = "country" | "topic" | "tier" | "contact" | null;

const VIEW_KEY = "mla_prof_view";
const PRESET_KEY = "mla_prof_presets";
const BUILTIN_PRESETS: FilterPreset[] = [
  { id: "p-fin", name: "Finansal ML & Nicel Finans", query: "topic=fin-ml", builtin: true },
  { id: "p-llm-mm", name: "LLM / NLP & Çok Kipli", query: "topic=llm-nlp,multimodal", builtin: true },
  { id: "p-de-ai", name: "Almanya ML / AI", query: "country=de&topic=ml-dl,llm-nlp,multimodal", builtin: true },
  { id: "p-tr", name: "Türkiye (tümü)", query: "scope=tr", builtin: true },
];

const CHEV = (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" />
  </svg>
);

export function ProfessorsPage() {
  const [sp, setSp] = useSearchParams();
  const f = useMemo(() => parseProfFilters(sp), [sp]);
  const { hidden } = useStore();
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    try {
      return localStorage.getItem(VIEW_KEY) === "cards" ? "cards" : "table";
    } catch {
      return "table";
    }
  });
  const [openPop, setOpenPop] = useState<PopKey>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [savingView, setSavingView] = useState(false);
  const [viewName, setViewName] = useState("");
  const [presets, setPresets] = useState<FilterPreset[]>(() => loadPresets(PRESET_KEY));
  const fbarRef = useRef<HTMLDivElement>(null);

  const pickView = (m: ViewMode) => {
    setViewMode(m);
    try {
      localStorage.setItem(VIEW_KEY, m);
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    if (!openPop && !drawerOpen) return;
    const onDown = (e: PointerEvent) => {
      if (openPop && fbarRef.current && !fbarRef.current.contains(e.target as Node)) setOpenPop(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPop(null);
        setDrawerOpen(false);
      }
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [openPop, drawerOpen]);

  const savePresets = (next: FilterPreset[]) => {
    setPresets(next);
    savePresetsToStorage(PRESET_KEY, next);
  };
  const submitPreset = (e: FormEvent) => {
    e.preventDefault();
    const qStr = serializeProfFilters(f).toString();
    const trimmed = viewName.trim();
    if (!qStr || !trimmed) return;
    savePresets([...presets, { id: `p-${Date.now().toString(36)}`, name: trimmed, query: qStr }]);
    setViewName("");
    setSavingView(false);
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
  const curQuery = serializeProfFilters(f).toString();
  const countryBtnLabel = f.country.length
    ? (f.country.length <= 2 ? `Ülke: ${f.country.map(c => countries.find(x => x.code === c)?.name ?? c).join(", ")}` : `Ülke (${f.country.length})`)
    : f.scope ? (f.scope === "tr" ? "Ülke: Türkiye" : "Ülke: Yurt dışı") : "Ülke";
  const topicBtnLabel = f.topic.length
    ? (f.topic.length === 1 ? PROF_TOPIC_LABEL[f.topic[0]] : `Uzmanlık (${f.topic.length})`)
    : "Alt uzmanlık";
  const tierBtnLabel = f.rank != null ? `THE ilk ${f.rank}` : f.top ? "Seçkin TR" : "Okul düzeyi";
  const contactBtnLabel = f.hasEmail ? "E-postası var" : "İletişim";
  const advExtraCount = f.city.length + f.uni.length + f.field.length + (f.prog ? 1 : 0) + (f.hid ? 1 : 0);

  return (
    <>
      <header className="page-head-row">
        <div className="head-title">
          <h1>Hocalar</h1>
          <span className="head-count">
            <b>{results.length}</b> / {professorViews.length} hoca
            {coveredUnis < data.universities.length && <span className="muted"> · {coveredUnis}/{data.universities.length} okul</span>}
            {!f.hid && hiddenCount > 0 && <span className="muted"> · {hiddenCount} gizli okul</span>}
          </span>
        </div>
        <div className="head-acts">
          <div className="seg seg-desktop" role="group" aria-label="Liste görünümü">
            <button type="button" aria-pressed={viewMode === "table"} onClick={() => pickView("table")}>Tablo</button>
            <button type="button" aria-pressed={viewMode === "cards"} onClick={() => pickView("cards")}>Kart</button>
          </div>
          <label className="sr-only" htmlFor="prof-sort">Sırala</label>
          <select id="prof-sort" value={f.sort} onChange={e => set({ sort: e.target.value as ProfFilters["sort"] })} aria-label="Sırala">
            <option value="rank">Sırala: THE sırası</option>
            <option value="uni">Sırala: Okul</option>
            <option value="country">Sırala: Ülke</option>
            <option value="name">Sırala: Hoca adı</option>
          </select>
        </div>
      </header>

      <div className="fbar" ref={fbarRef}>
        <div className="fbar-row">
          <div className="fbar-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input type="search" value={f.q} placeholder="Hoca, lab, makale, okul…" aria-label="Hocalarda ara" onChange={e => set({ q: e.target.value })} />
          </div>

          <div className="fpop">
            <button type="button" className={`fpop-btn${f.country.length || f.scope ? " on" : ""}`} aria-expanded={openPop === "country"} onClick={() => setOpenPop(p => (p === "country" ? null : "country"))}>
              {countryBtnLabel}{CHEV}
            </button>
            {openPop === "country" && (
              <div className="fpop-menu" role="dialog" aria-label="Ülke ve kapsam">
                <div className="subfield">
                  <span className="hint">Kapsam</span>
                  <div className="chips">
                    {([["", "Tümü"], ["tr", "Türkiye"], ["abroad", "Yurt dışı"]] as const).map(([v, l]) => (
                      <button key={v} type="button" className="chipbtn" aria-pressed={f.scope === v} onClick={() => set({ scope: v, country: [], city: [], uni: [] })} disabled={v === "abroad" && !hasForeign}>{l}</button>
                    ))}
                  </div>
                </div>
                <div className="subfield">
                  <span className="hint">Ülke</span>
                  {chips("country", countries.filter(c => countryCounts.has(c.code)).map(c => [c.code, <><Flag c={c} /> {c.name}</>, countryCounts.get(c.code)]))}
                </div>
                {(f.country.length > 0 || f.scope) && (
                  <button type="button" className="fclear" onClick={() => set({ scope: "", country: [], city: [], uni: [] })}>Temizle</button>
                )}
              </div>
            )}
          </div>

          <div className="fpop">
            <button type="button" className={`fpop-btn${f.topic.length ? " on" : ""}`} aria-expanded={openPop === "topic"} onClick={() => setOpenPop(p => (p === "topic" ? null : "topic"))}>
              {topicBtnLabel}{CHEV}
            </button>
            {openPop === "topic" && (
              <div className="fpop-menu wide" role="dialog" aria-label="Alt uzmanlık">
                <div className="subfield">
                  <span className="hint">Alt uzmanlık</span>
                  {chips("topic", PROF_TOPICS.filter(t => topicCounts.has(t)).map(t => [t, PROF_TOPIC_LABEL[t], topicCounts.get(t)]))}
                </div>
                {f.topic.length > 0 && <button type="button" className="fclear" onClick={() => set({ topic: [] })}>Temizle</button>}
              </div>
            )}
          </div>

          <div className="fpop">
            <button type="button" className={`fpop-btn${f.top || f.rank != null ? " on" : ""}`} aria-expanded={openPop === "tier"} onClick={() => setOpenPop(p => (p === "tier" ? null : "tier"))}>
              {tierBtnLabel}{CHEV}
            </button>
            {openPop === "tier" && (
              <div className="fpop-menu" role="dialog" aria-label="Okul düzeyi">
                {topUseful && (
                  <div className="chips">
                    <button type="button" className="chipbtn" aria-pressed={f.top} onClick={() => set({ top: !f.top })} disabled={!f.top && !topCount} title={topNames}>
                      Seçkin Türk okulları<span className="n">{topCount}</span>
                    </button>
                  </div>
                )}
                <div className="subfield">
                  <span className="hint">THE dünya sırası</span>
                  <div className="chips">
                    {RANKS.map(r => (
                      <button key={r} type="button" className="chipbtn" aria-pressed={f.rank === r} onClick={() => set({ rank: f.rank === r ? null : r })}>
                        İlk {r}<span className="n">{scoped.filter(v => matchesSchoolTier(v.uni, false, r)).length}</span>
                      </button>
                    ))}
                  </div>
                </div>
                {(f.top || f.rank != null) && <button type="button" className="fclear" onClick={() => set({ top: false, rank: null })}>Temizle</button>}
              </div>
            )}
          </div>

          <div className="fpop">
            <button type="button" className={`fpop-btn${f.hasEmail ? " on" : ""}`} aria-expanded={openPop === "contact"} onClick={() => setOpenPop(p => (p === "contact" ? null : "contact"))}>
              {contactBtnLabel}{CHEV}
            </button>
            {openPop === "contact" && (
              <div className="fpop-menu" role="dialog" aria-label="İletişim">
                <label className="check"><input type="checkbox" checked={f.hasEmail} onChange={e => set({ hasEmail: e.target.checked })} /> Yalnızca doğrulanmış e-postası olanlar</label>
              </div>
            )}
          </div>

          <button type="button" className={`fpop-btn${advExtraCount > 0 ? " on" : ""}`} onClick={() => { setOpenPop(null); setDrawerOpen(true); }} aria-expanded={drawerOpen}>
            + Filtreler
            {active.length > 0 && <span className="fcount">{active.length}</span>}
          </button>

          <div className="vtabs" role="group" aria-label="Kayıtlı filtre görünümleri">
            <span className="vtab">
              <button type="button" className="vtab-btn" aria-pressed={!curQuery} onClick={() => setSp(serializeProfFilters({ ...DEFAULT_PROF_FILTERS, sort: f.sort }), { replace: true, preventScrollReset: true })}>
                Tümü
              </button>
            </span>
            {[...BUILTIN_PRESETS, ...presets].map(p => {
              const isOn = curQuery === p.query;
              return (
                <span key={p.id} className="vtab">
                  <button type="button" className="vtab-btn" aria-pressed={isOn} onClick={() => setSp(new URLSearchParams(isOn ? "" : p.query), { replace: true, preventScrollReset: true })}>
                    {p.name}
                  </button>
                  {!p.builtin && <button type="button" className="vtab-x" onClick={() => removePreset(p.id)} aria-label={`${p.name} görünümünü sil`}>×</button>}
                </span>
              );
            })}
            {active.length > 0 && !savingView && (
              <button type="button" className="vtab-btn" onClick={() => setSavingView(true)}>+ Kaydet</button>
            )}
            {savingView && (
              <form className="vsave-form" onSubmit={submitPreset}>
                <input type="text" value={viewName} onChange={e => setViewName(e.target.value)} placeholder="Görünüm adı…" aria-label="Görünüm adı" autoFocus />
                <button type="submit" className="btn sm primary">Kaydet</button>
                <button type="button" className="btn sm ghost" onClick={() => { setSavingView(false); setViewName(""); }}>İptal</button>
              </form>
            )}
          </div>
        </div>

        {active.length > 0 && (
          <div className="activefilters">
            {active.map(([t, rm]) => (
              <span key={t} className="chip">{t}<button type="button" onClick={rm} aria-label={`${t} filtresini kaldır`}>×</button></span>
            ))}
            <button type="button" className="fclear" onClick={() => setSp(serializeProfFilters({ ...DEFAULT_PROF_FILTERS, sort: f.sort }), { replace: true, preventScrollReset: true })}>Sıfırla</button>
          </div>
        )}
      </div>

      {viewMode === "table" ? (
        <>
          <div className="ptbl-wrap ptbl-hide-mobile">
            <table className="ptbl">
              <thead>
                <tr>
                  <th>Hoca &amp; Kurum</th>
                  <th>Odak</th>
                  <th>Güncel Çalışma &amp; Kanca</th>
                  <th style={{ textAlign: "right" }}>İletişim</th>
                </tr>
              </thead>
              <tbody>
                {results.map(v => {
                  const { prof: p, uni, country, linkedPrograms } = v;
                  return (
                    <tr key={v.key}>
                      <td>
                        <div className="pcell">
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                            <Link className="pname" to={`/hoca/${v.key}`}>{p.title} {p.name}</Link>
                            {p.status === "tahmin" && <StatusPill k="tahmin" />}
                          </span>
                          <span className="psub">
                            <Flag c={country} /> <Link to={`/okul/${uni.id}`}>{uni.short}</Link>
                            <WorldRank r={uni.rankings.theWorld} /> · {uni.city}
                            {p.lab ? ` · ${p.lab}` : ` · ${p.department}`}
                          </span>
                        </div>
                      </td>
                      <td className="prof-focus">
                        <div>{p.topics.map(t => PROF_TOPIC_LABEL[t] ?? t).join(" · ")}</div>
                        {linkedPrograms.length > 0 && <span className="hint">{linkedPrograms.length} ilgili program</span>}
                      </td>
                      <td className="prof-work">
                        <div><b>Güncel:</b> {p.recentWork[0]}</div>
                        <div className="muted">{p.mailHook}</div>
                      </td>
                      <td className="acell">
                        <div className="acell-in">
                          {p.email ? <ProfCopyBtn email={p.email} compact /> : <span className="hint">E-posta yok</span>}
                          <Link className="btn sm" to={`/hoca/${v.key}`}>Detay</Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="plist ptbl-cards-mobile">
            {results.map(v => <ProfessorRow key={v.key} v={v} />)}
          </div>
        </>
      ) : (
        <div className="plist">
          {results.map(v => <ProfessorRow key={v.key} v={v} />)}
        </div>
      )}

      {!results.length && (
        <div className="empty">
          {professorViews.length ? "Bu filtrelerle eşleşen hoca yok. Bir filtreyi kaldırmayı dene." : "Henüz hoca kaydı eklenmedi."}
        </div>
      )}

      {!f.hid && hiddenCount > 0 && (
        <p className="hint">Gizlediğin okullardaki {hiddenCount} hoca listeden çıkarıldı. Görmek için “+ Filtreler” altındaki kutuyu işaretle.</p>
      )}

      {drawerOpen && (
        <div className="fdrawer-backdrop" onClick={e => { if (e.target === e.currentTarget) setDrawerOpen(false); }} role="presentation">
          <aside className="fdrawer" role="dialog" aria-modal="true" aria-label="Tüm hoca filtreleri">
            <div className="fdrawer-head">
              <h2>Tüm filtreler</h2>
              <div className="btnrow">
                {active.length > 0 && (
                  <button type="button" className="btn sm ghost" onClick={() => setSp(serializeProfFilters({ ...DEFAULT_PROF_FILTERS, sort: f.sort }), { replace: true, preventScrollReset: true })}>Sıfırla</button>
                )}
                <button type="button" className="iconbtn ghost" onClick={() => setDrawerOpen(false)} aria-label="Kapat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
                </button>
              </div>
            </div>

            <div className="fdrawer-body">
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
            </div>

            <div className="fdrawer-foot">
              <span className="small muted"><b className="num" style={{ color: "var(--ink)" }}>{results.length}</b> / {professorViews.length} hoca</span>
              <button type="button" className="btn sm primary" onClick={() => setDrawerOpen(false)}>{results.length} hocayı göster</button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
