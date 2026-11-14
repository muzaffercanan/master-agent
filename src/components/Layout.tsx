import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useNavigate } from "react-router-dom";
import { dataErrors } from "../data";
import { useStore } from "../state/store";
import { countryByCode, fundingById, liveKeys, profByKey, uniById, viewByKey, views } from "../state/data";
import { isProfileEmpty } from "../lib/eligibility";

const SUN = "M12 2.6v2M12 19.4v2M2.6 12h2M19.4 12h2M5.4 5.4l1.4 1.4M17.2 17.2l1.4 1.4M18.6 5.4l-1.4 1.4M6.8 17.2l-1.4 1.4";

const TITLES: Record<string, string> = {
  "/": "Bugün", "/programlar": "Programlar", "/hocalar": "Hocalar", "/okullar": "Okullar", "/ulkeler": "Ülkeler", "/burslar": "Burslar", "/burslar/bloke-hesap": "Bloke hesap",
  "/takvim": "Takvim", "/rankingler": "Rankingler", "/karsilastir": "Karşılaştır", "/takip": "Takip", "/yapilacaklar": "Yapılacaklar", "/notlar": "Notlar",
  "/soru-cevap": "Soru-Cevap", "/profil": "Profil", "/ara": "Arama", "/dogrulanacaklar": "Doğrulanacaklar",
};

/** Page name for the browser tab: the list's name, or the record's own name on detail pages. */
function pageTitle(path: string): string {
  if (TITLES[path]) return TITLES[path];
  const [, kind, a, b] = path.split("/");
  if (kind === "hoca") {
    const p = profByKey.get(`${a}/${b}`);
    return p ? `${p.prof.name} · ${p.uni.short}` : "";
  }
  if (kind === "okul") return uniById.get(a)?.short ?? "";
  if (kind === "program") {
    const v = viewByKey.get(`${a}/${b}`);
    return v ? `${v.program.name} · ${v.uni.short}` : "";
  }
  if (kind === "ulke") return countryByCode.get(a)?.name ?? "";
  if (kind === "burs") {
    const f = fundingById.get(a);
    return (b && f?.programs.find(p => p.id === b)?.short) || f?.name || "";
  }
  return "";
}

function useTheme() {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const read = () => {
    const a = document.documentElement.getAttribute("data-theme");
    return a === "dark" || (a !== "light" && media.matches);
  };
  const [dark, setDark] = useState(read);
  useEffect(() => {
    const fn = () => setDark(read());
    media.addEventListener("change", fn);
    return () => media.removeEventListener("change", fn);
  }, []);
  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("mla_theme", next);
    } catch {
      /* ignore */
    }
    setDark(!dark);
  };
  return { dark, toggle };
}

export function Layout() {
  const { shortlist, compare, tracker, profile, notes } = useStore();
  const [bandHidden, setBandHidden] = useState(() => {
    try {
      return localStorage.getItem("mla_band_hidden") === "1";
    } catch {
      return false;
    }
  });
  const hideBand = () => {
    setBandHidden(true);
    try {
      localStorage.setItem("mla_band_hidden", "1");
    } catch {
      /* ignore */
    }
  };
  const { dark, toggle } = useTheme();
  const nav = useNavigate();
  const loc = useLocation();
  const [q, setQ] = useState("");
  const mainRef = useRef<HTMLElement>(null);
  // browser tab and history show which page this is
  useEffect(() => {
    const t = pageTitle(loc.pathname);
    document.title = t ? `${t} · Master Atlası` : "Master Atlası";
  }, [loc.pathname]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    nav(q.trim() ? `/ara?q=${encodeURIComponent(q.trim())}` : "/programlar");
  };
  const n = (x: number) => (x ? <span className="n">{x}</span> : null);

  return (
    <>
      <button type="button" className="skip" onClick={() => mainRef.current?.focus()}>İçeriğe geç</button>
      <ScrollRestoration />
      <div className="topbar">
        <div className="wrap">
          <Link to="/" className="brand"><span className="mark">MA</span><span className="full">Master Atlası</span></Link>
          <nav className="mainnav" aria-label="Ana menü">
            <span className="nav-grp" role="group" aria-label="Keşfet">
              <span className="nav-lbl">Keşfet</span>
              {/* detail pages keep their list's tab lit */}
              <NavLink to="/programlar" className={({ isActive }) => (isActive || loc.pathname.startsWith("/program/") ? "active" : "")}>Programlar</NavLink>
              <NavLink to="/hocalar" className={({ isActive }) => (isActive || loc.pathname.startsWith("/hoca/") ? "active" : "")}>Hocalar</NavLink>
              <NavLink to="/okullar" className={({ isActive }) => (isActive || loc.pathname.startsWith("/okul/") ? "active" : "")}>Okullar</NavLink>
              <NavLink to="/ulkeler" className={({ isActive }) => (isActive || loc.pathname.startsWith("/ulke/") ? "active" : "")}>Ülkeler</NavLink>
              {/* a scholarship's own page (/burs/:id) keeps this tab lit */}
              <NavLink to="/burslar" className={({ isActive }) => (isActive || loc.pathname.startsWith("/burs/") ? "active" : "")}>Burslar</NavLink>
              <NavLink to="/rankingler">Rankingler</NavLink>
            </span>
            <span className="nav-grp" role="group" aria-label="Planla">
              <span className="nav-lbl">Planla</span>
              <NavLink to="/" end>Bugün</NavLink>
              <NavLink to="/takvim">Takvim</NavLink>
              <NavLink to="/karsilastir">Karşılaştır{n(compare.length)}</NavLink>
              <NavLink to="/takip">Takip{n(liveKeys(Object.keys(tracker)).length)}</NavLink>
              <NavLink to="/yapilacaklar">Yapılacaklar</NavLink>
              <NavLink to="/notlar">Notlar{n(notes.filter(x => !x.deleted).length)}</NavLink>
            </span>
            <span className="nav-grp" role="group" aria-label="Bilgi">
              <span className="nav-lbl">Bilgi</span>
              <NavLink to="/soru-cevap">Soru-Cevap</NavLink>
            </span>
            <span className="nav-grp" role="group" aria-label="Profil">
              <NavLink to="/profil">Profil</NavLink>
            </span>
          </nav>
          <form className="searchbox" onSubmit={submit} role="search">
            <span className="ico" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg></span>
            <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Program, hoca, okul, burs, soru ara…" aria-label="Atlasta ara" />
          </form>
          <Link className="iconbtn" to="/programlar?sl=1" title="Kısa listem" aria-label={`Kısa listem (${liveKeys(shortlist).length})`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.9.85-4.25 4.15 1 5.9L12 17l-5.25 2.8 1-5.9L3.5 9.75l5.9-.85z" /></svg>
            <span className="n">{liveKeys(shortlist).length}</span>
          </Link>
          <button className="iconbtn" type="button" onClick={toggle} aria-label={dark ? "Açık temaya geç" : "Koyu temaya geç"} title={dark ? "Açık temaya geç" : "Koyu temaya geç"}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {dark ? <><circle cx="12" cy="12" r="4.2" /><path d={SUN} /></> : <path d="M20 14.2A8.4 8.4 0 019.8 4 8.4 8.4 0 1020 14.2z" />}
            </svg>
          </button>
        </div>
      </div>
      {isProfileEmpty(profile) && !bandHidden && loc.pathname !== "/profil" && (
        <div className="profile-band">
          <div className="wrap">
            <p>Profilin boş, bu yüzden programlarda <b>Eksik bilgi</b> görünüyor. GNO ve dil puanını gir; {views.length} programın hangisine uyduğunu gör.</p>
            <div className="btnrow">
              <Link className="btn sm primary" to="/profil">Profili doldur</Link>
              <button type="button" className="btn sm ghost" onClick={hideBand}>Şimdilik gizle</button>
            </div>
          </div>
        </div>
      )}
      {dataErrors.length > 0 && (
        <div className="data-errors" role="alert">
          <div className="wrap">
            <b>Veri doğrulama hataları ({dataErrors.length}).</b> Hatalı kayıtlar gösterilmiyor; düzeltmek için <code>npm run check</code> çalıştır.
            <ul>{dataErrors.slice(0, 8).map(e => <li key={e}>{e}</li>)}</ul>
          </div>
        </div>
      )}
      <main className="wrap page" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
    </>
  );
}
