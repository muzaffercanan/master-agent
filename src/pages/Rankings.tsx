import { useMemo, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { countries, countryByCode, data, views } from "../state/data";
import type { RankingSource, RankingTable } from "../schema";
import { mergeTables, rankingRows, rankPos, rankTier, sortRankingRows } from "../lib/rank";
import { fmt } from "../lib/dates";
import { fold } from "../lib/text";
import { Flag, UaBadge } from "../components/bits";
import { memberSign, UA_LABEL, UA_SHORT, uniAssistSummary } from "../lib/apply";

type View = "all" | "overall" | "cs";
const VIEWS: [View, string][] = [["all", "Hepsi"], ["overall", "Genel"], ["cs", "Bilgisayar bilimi"]];
const KIND_LABEL: Record<RankingSource["kind"], string> = { overall: "Genel sıralama", cs: "Bilgisayar bilimi" };

/** "=143" and "301–325" with the tie mark and band dash set back, so the numbers carry the column. */
function RankText({ r }: { r: string }) {
  const m = r.match(/^(=?)(\d+)(?:–(\d+))?(\+?)$/);
  if (!m) return <>{r}</>;
  return <>{m[1] && <span className="eq">=</span>}{m[2]}{m[3] && <><span className="dash">–</span>{m[3]}</>}{m[4]}</>;
}

/** One heat-map tile: 1–100 / 101–200 / 201–500 tinted, beyond 500 outlined, a dash when the list leaves the school out. */
function RankCell({ r, src, split }: { r?: string; src: RankingSource; split: boolean }) {
  const cls = `rk-cell${split ? " split" : ""}`;
  if (!r) {
    const why = src.listedTo ? `${src.short} listesinde yok (yalnızca ilk ${src.listedTo} yayımlanıyor)` : `${src.short} listesinde yok`;
    return <td className={cls}><span className="rk-v none" title={why} aria-label={why}>—</span></td>;
  }
  const tier = (rankPos(r) ?? 0) > 500 ? "beyond" : rankTier(r) ?? "";
  return <td className={cls}><span className={`rk-v ${tier}`} title={`${src.short} ${src.edition}: ${r}`}><RankText r={r} /></span></td>;
}

const MEMBER_TEXT = { vpd: "üye · VPD", full: "üye · standart", no: "üye değil" } as const;

/** Atlas schools: from their programs. Others: only uni-assist's member list, which master's programs may not follow. */
function UaCell({ e }: { e: RankingTable["entries"][number] }) {
  if (e.uni) {
    const vs = views.filter(v => v.uni.id === e.uni);
    const s = uniAssistSummary(vs.map(v => v.requirements.uniAssist));
    const text = s.sign === "±" ? "programa göre" : s.modes.length === 1 ? UA_SHORT[s.modes[0]] : "";
    const title = vs.map(v => `${v.program.name}: ${v.requirements.uniAssist ? UA_LABEL[v.requirements.uniAssist.mode] : "bilinmiyor"}`).join("\n");
    return <td className="rk-ua"><UaBadge sign={s.sign} text={text} title={title} tahmin={s.tahmin} /></td>;
  }
  const sign = memberSign(e.uniAssist);
  const title = e.uniAssist === "no" ? "uni-assist üye listesinde yok: başvuru doğrudan okula" : e.uniAssist ? `uni-assist üyesi (${e.uniAssist === "vpd" ? "VPD" : "standart yöntem"}). Okul atlasta yok; yüksek lisans programları uni-assist'ten muaf olabilir.` : "Bilgi yok";
  return <td className="rk-ua"><UaBadge sign={sign} text={e.uniAssist ? MEMBER_TEXT[e.uniAssist] : ""} title={title} /></td>;
}

/** countryOf is set in the all-countries view: each row then shows its flag. */
function RankTable({ table, countryOf }: { table: RankingTable; countryOf?: Map<string, string> }) {
  const [sp, setSp] = useSearchParams();
  const view = (VIEWS.some(([v]) => v === sp.get("v")) ? sp.get("v") : "all") as View;
  const q = sp.get("q") ?? "";
  const atlas = sp.get("atlas") === "1";
  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(sp);
    for (const [k, v] of Object.entries(patch)) (v ? next.set(k, v) : next.delete(k));
    setSp(next, { replace: true, preventScrollReset: true });
  };

  const sources = table.sources.filter(s => view === "all" || s.kind === view);
  const sortId = sp.get("s");
  const sortIdx = sources.findIndex(s => s.id === sortId);
  const by = sortIdx >= 0 ? sortIdx : "median";
  const needle = fold(q.trim());
  const rows = sortRankingRows(
    rankingRows(table, sources.map(s => s.id)).filter(
      r => (!atlas || r.entry.uni) && (!needle || fold(`${r.entry.short} ${r.entry.name} ${r.entry.city}`).includes(needle)),
    ),
    by,
  );
  // the uni-assist column only makes sense for German tables
  const ua = table.country === "de";
  const groups = (["overall", "cs"] as const).map(k => ({ k, n: sources.filter(s => s.kind === k).length })).filter(g => g.n);
  const sortBtn = (id: string | null, label: ReactNode, active: boolean) => (
    <button type="button" className="rk-sort" aria-pressed={active} onClick={() => set({ s: id })} title="Bu sütuna göre sırala">
      {label}
      <span className="arrow" aria-hidden="true">{active ? "↑" : "↕"}</span>
    </button>
  );

  return (
    <>
      <div className="toolbar rk-toolbar">
        <input type="search" value={q} onChange={e => set({ q: e.target.value || null })} placeholder="Okul veya şehir ara…" aria-label="Sıralamalarda ara" />
        <div className="chips" role="group" aria-label="Gösterilen sıralamalar">
          {VIEWS.map(([v, label]) => (
            <button key={v} type="button" className="chipbtn" aria-pressed={view === v} onClick={() => set({ v: v === "all" ? null : v, s: null })}>
              {label} <span className="n">{table.sources.filter(s => v === "all" || s.kind === v).length}</span>
            </button>
          ))}
        </div>
        <label className="check"><input type="checkbox" checked={atlas} onChange={e => set({ atlas: e.target.checked ? "1" : null })} /> Yalnızca atlastaki okullar</label>
        <span className="small muted push"><b className="num">{rows.length}</b> kurum</span>
      </div>

      {rows.length ? (
        <div className="tbl-wrap rk-wrap">
          <table className="rk-table">
            <thead>
              <tr className="rk-groups">
                <th rowSpan={2} scope="col" className="rk-name">Kurum</th>
                {ua && <th rowSpan={2} scope="col" className="rk-ua" title="Türkiye'den lisans diplomasıyla başvuruda uni-assist adımı">uni-assist</th>}
                {groups.map(g => <th key={g.k} colSpan={g.n} scope="colgroup" className={`rk-group ${g.k}`}>{KIND_LABEL[g.k]}</th>)}
                <th rowSpan={2} scope="col" className="rk-med" aria-sort={by === "median" ? "ascending" : undefined} title="Gösterilen listelerdeki sıraların ortancası; bantlar orta noktasıyla sayılır">{sortBtn(null, "Ortanca", by === "median")}</th>
              </tr>
              <tr>
                {sources.map((s, i) => (
                  <th key={s.id} scope="col" className={`rk-src${i > 0 && sources[i - 1].kind !== s.kind ? " split" : ""}`} aria-sort={by === i ? "ascending" : undefined}>
                    {sortBtn(s.id, <span className="rk-src-label">{s.short}<span className="ed">{s.edition}</span></span>, by === i)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, n) => (
                <tr key={r.entry.id}>
                  <th scope="row" className="rk-name">
                    <div className="rk-row">
                      <span className="rk-i">{n + 1}</span>
                      <div>
                        {countryOf && (() => {
                          const c = countryByCode.get(countryOf.get(r.entry.id) ?? "");
                          return c ? <><Flag c={c} /> </> : null;
                        })()}
                        {r.entry.uni ? <Link to={`/okul/${r.entry.uni}`}>{r.entry.short}</Link> : <b>{r.entry.short}</b>}
                        <span className="sub">{r.entry.city}{r.entry.uni && <span className="rk-atlas" title="Bu okulun programları atlasta var">atlasta</span>}</span>
                        {r.entry.note && <span className="sub rk-note">{r.entry.note}</span>}
                      </div>
                    </div>
                  </th>
                  {ua && <UaCell e={r.entry} />}
                  {sources.map((s, i) => <RankCell key={s.id} r={r.ranks[i]} src={s} split={i > 0 && sources[i - 1].kind !== s.kind} />)}
                  <td className="rk-med">
                    <b>{r.median != null ? Math.round(r.median) : "—"}</b>
                    <span className="rk-cover" title={`${sources.length} listenin ${r.count} tanesinde`} aria-label={`${sources.length} listenin ${r.count} tanesinde`}>
                      {sources.map((s, i) => <i key={s.id} className={r.ranks[i] ? "on" : ""} />)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="empty">Bu aramaya uyan kurum yok.</p>
      )}

      <div className="rk-legend small muted" aria-label="Renk açıklaması">
        <span className="item"><span className="rk-v top">1–100</span></span>
        <span className="item"><span className="rk-v mid">101–200</span></span>
        <span className="item"><span className="rk-v low">201–500</span></span>
        <span className="item"><span className="rk-v beyond">501+</span></span>
        <span className="item"><span className="rk-v none">—</span> listede yok</span>
        <span className="item"><span className="num">=</span> eşit sıra</span>
        <span className="item"><span className="rk-cover"><i className="on" /><i className="on" /><i /></span> ortancanın dayandığı listeler</span>
      </div>
      {ua && (
        <p className="hint rk-ua-legend">
          <b>uni-assist</b> sütunu Türkiye'de alınmış bir lisans diplomasıyla yüksek lisans başvurusu içindir. <UaBadge sign="+" /> başvuruda uni-assist adımı var (tam başvuru ya da VPD), <UaBadge sign="−" /> doğrudan okula, <UaBadge sign="±" /> atlastaki programlarına göre değişiyor.
          Atlasta olmayan okullarda yalnızca uni-assist'in üye listesi biliniyor: <UaBadge sign="+?" /> üye, ama yüksek lisansları muaf olabilir (LMU ve Saarland'da olduğu gibi); program sayfasından doğrula.
          {table.uniAssistSource && <> Kaynak: <a href={table.uniAssistSource.url} target="_blank" rel="noopener noreferrer">uni-assist üye listesi</a>, {fmt(table.uniAssistSource.retrievedAt)}.</>}
        </p>
      )}
    </>
  );
}

export function RankingsPage() {
  const tables = data.rankings;
  const [sp, setSp] = useSearchParams();
  // countries in the site's order (Türkiye first), only those with a table
  const ordered = countries.map(c => tables.find(t => t.country === c.code)).filter((t): t is RankingTable => !!t);
  const picked = ordered.find(t => t.country === sp.get("c"));
  const merged = useMemo(() => mergeTables(ordered), [ordered.length]);
  if (!ordered.length) return <p className="empty">Henüz sıralama verisi yok.</p>;
  const table = picked ?? merged.table;
  const country = picked ? countryByCode.get(picked.country) : undefined;
  const all = picked ? [picked] : ordered;
  const retrieved = [...new Set(all.flatMap(t => t.sources.map(s => s.retrievedAt)))].sort().at(-1)!;
  const words = ["sıfır", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];
  const count = (k: "overall" | "cs") => {
    const n = table.sources.filter(s => s.kind === k).length;
    return words[n] ?? String(n);
  };
  const listed = (t: RankingTable) => t.entries.filter(e => Object.keys(e.ranks).length).length;
  const scope = picked ? (picked.scope ?? "Tabloda {n} kurum var.").replace("{n}", String(picked.entries.length)) : "";
  const pick = (code: string | null) => {
    const next = new URLSearchParams(sp);
    code ? next.set("c", code) : next.delete("c");
    next.delete("s");
    setSp(next, { replace: true, preventScrollReset: true });
  };
  const names = ordered.map(t => countryByCode.get(t.country)?.name ?? t.country);

  return (
    <>
      <div className="page-head">
        <div className="eyebrow">Dünya sıralamaları</div>
        <h1>Rankingler</h1>
        <p className="lede">
          {picked ? (
            <>{country && <><Flag c={country} /> </>}{country?.name ?? picked.country} üniversitelerinin {table.sources.length} sıralamadaki yeri, yan yana: {count("overall")} genel, {count("cs")} bilgisayar bilimi listesi. {scope}</>
          ) : (
            <>{names.slice(0, -1).join(", ")} ve {names.at(-1)} üniversitelerinin {table.sources.length} sıralamadaki yeri, tek tabloda: {count("overall")} genel, {count("cs")} bilgisayar bilimi listesi. Hangi kurumların alındığı ülke seçilince yazıyor.</>
          )}{" "}
          Sayılar {fmt(retrieved)} tarihine kadar yayıncıların kendi sitelerinden alındı.
        </p>
        {ordered.length > 1 && (
          <div className="chips" role="group" aria-label="Ülke">
            <button type="button" className="chipbtn" aria-pressed={!picked} onClick={() => pick(null)}>
              Hepsi <span className="n">{ordered.reduce((n, t) => n + listed(t), 0)}</span>
            </button>
            {ordered.map(t => {
              const c = countryByCode.get(t.country);
              return (
                <button key={t.country} type="button" className="chipbtn" aria-pressed={t === picked} onClick={() => pick(t.country)}>
                  {c ? <Flag c={c} /> : null} {c?.name ?? t.country} <span className="n">{listed(t)}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <RankTable key={picked?.country ?? "all"} table={table} countryOf={picked ? undefined : merged.countryOf} />

      <section className="rk-notes" aria-labelledby="rk-how">
        <div className="grid2">
          <div className="box">
            <h3 id="rk-how">Nasıl okunur</h3>
            <ul>
              <li>Genel sıralamalar okulun bütününü ölçer (tıp, fen, sosyal dahil). Bilgisayar bilimi için konu sıralamaları ve CSRankings daha anlamlıdır.</li>
              <li>Bantlı sıralar ("301–325") yayımlandığı gibi duruyor. Sıralama ve ortanca için bandın orta noktası kullanılır; "1401+" gibi açık bantlar alt sınırıyla sayılır.</li>
              <li>Ortanca, yalnızca o an gösterilen listelerden hesaplanır. Listelerin yarısından azında yer alan okullar, ortancaları iyi olsa da sona alınır; altındaki noktalara bak (her nokta bir liste).</li>
              <li>CSRankings itibar anketi kullanmaz; yalnızca seçici konferanslardaki yayınları sayar. Araştırma odaklı bir danışman arıyorsan en doğrudan gösterge odur.</li>
              <li>Sıralama, başvuru şartı veya ücret hakkında bir şey söylemez. Atlasta olan okulların şartları için okul adına tıkla.</li>
            </ul>
          </div>
          <div className="box">
            <h3>Kaynaklar</h3>
            <ul className="rk-sources">
              {table.sources.map(s => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer"><b>{s.short}</b> · {s.name}</a>
                  <span className="sub">{s.publisher} · {KIND_LABEL[s.kind].toLocaleLowerCase("tr")} · alındı {fmt(s.retrievedAt)}</span>
                  {all.map(t => {
                    const note = t.sources.find(x => x.id === s.id)?.note;
                    if (!note) return null;
                    return <span key={t.country} className="sub">{picked ? note : <><b>{countryByCode.get(t.country)?.name ?? t.country}:</b> {note}</>}</span>;
                  })}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
