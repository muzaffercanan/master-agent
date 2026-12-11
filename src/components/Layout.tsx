import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { dataErrors } from "../data";
import { useStore } from "../state/store";
import { countryByCode, fundingById, liveKeys, profByKey, uniById, viewByKey, views } from "../state/data";
import { isProfileEmpty } from "../lib/eligibility";
import { parseThemeChoice, resolveTheme, THEME_STORAGE_KEY, type ThemeChoice } from "../lib/themes";
import { UNVERIFIED_OPEN } from "../pages/Unverified";
import { CommandPalette } from "./CommandPalette";
import { ThemePicker } from "./ThemePicker";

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

function applyDomTheme(choice: ThemeChoice, systemDark: boolean) {
  const active = resolveTheme(choice, systemDark);
  if (choice === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", choice);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", active.themeColor);
}

function useTheme() {
  const [systemDark, setSystemDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
  const [choice, setChoice] = useState<ThemeChoice>(() => {
    try {
      return parseThemeChoice(localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
      return "system";
    }
  });
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onMedia = () => setSystemDark(media.matches);
    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY) setChoice(parseThemeChoice(e.newValue));
    };
    media.addEventListener("change", onMedia);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onMedia);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  useEffect(() => {
    applyDomTheme(choice, systemDark);
  }, [choice, systemDark]);
  const select = useCallback((next: ThemeChoice) => {
    setChoice(next);
    try {
      if (next === "system") localStorage.removeItem(THEME_STORAGE_KEY);
      else localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);
  const active = resolveTheme(choice, systemDark);
  return { choice, active, systemDark, select };
}

/** Left edge of the page text, with any running slide included. */
function textLeft(main: HTMLElement): number {
  return main.getBoundingClientRect().left + parseFloat(getComputedStyle(main).paddingLeft);
}

function ThemeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21c.7 0 1.2-.55 1.2-1.2 0-.45-.18-.85-.48-1.18A1.8 1.8 0 0 1 14.25 15.5h2.25A4.5 4.5 0 0 0 21 11c0-4.42-4.03-8-9-8a9 9 0 0 0 0 18Z" />
      <circle cx="8" cy="10.5" r=".95" fill="currentColor" stroke="none" />
      <circle cx="11.5" cy="7.5" r=".95" fill="currentColor" stroke="none" />
      <circle cx="15.8" cy="9.8" r=".95" fill="currentColor" stroke="none" />
      <circle cx="8.6" cy="14.9" r="1.45" fill="var(--accent)" stroke="none" />
    </svg>
  );
}

function PanelIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="M9.5 4.5v15" />
    </svg>
  );
}

function Ico({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  today: "M12 8v4l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  calendar: "M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z",
  star: "M12 3.8l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8Z",
  tracker: "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2ZM9 14l2 2 4-4",
  checklist: "M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18h1",
  notes: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6ZM14 3v6h6M8 13h8M8 17h5",
  compare: "M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5",
  programs: "M4 6h16M4 12h16M4 18h10",
  profs: "M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM21 21v-2a4 4 0 0 0-3-3.85M16 3.13a4 4 0 0 1 0 7.75",
  unis: "M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M3 18h18M12 4 3 9h18l-9-5Z",
  countries: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
  scholarships: "M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H7",
  rankings: "M4 20V14M10 20V6M16 20V10M22 20V4",
  qa: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z",
  unverified: "M12 9v4M12 17h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z",
  profile: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
};

export function Layout() {
  const { shortlist, compare, tracker, profile, notes } = useStore();
  const [bandHidden, setBandHidden] = useState(() => {
    try {
      return localStorage.getItem("mla_band_hidden") === "1";
    } catch {
      return false;
    }
  });
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem("mla_sidebar_collapsed") === "1";
    } catch {
      return false;
    }
  });
  // closed = the sidebar is gone entirely; collapsed = it stays as an icon rail
  const [closed, setClosed] = useState(() => {
    try {
      return localStorage.getItem("mla_sidebar_closed") === "1";
    } catch {
      return false;
    }
  });
  const mainRef = useRef<HTMLElement>(null);
  const shellMainRef = useRef<HTMLDivElement>(null);
  const slide = useRef<Animation | null>(null);
  const slideFrom = useRef<number | null>(null);
  const rememberLeft = useCallback(() => {
    slideFrom.current = mainRef.current && textLeft(mainRef.current);
  }, []);
  // The page is laid out once at its new width and then slides there with a transform: animating the
  // column width would lay out the long program table again on every frame. Timing matches --slide in app.css.
  useLayoutEffect(() => {
    const from = slideFrom.current;
    slideFrom.current = null;
    slide.current?.cancel();
    const main = mainRef.current;
    if (from === null || !main || window.matchMedia("(max-width:900px), (prefers-reduced-motion:reduce)").matches) return;
    const dx = from - textLeft(main);
    slide.current = shellMainRef.current?.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], { duration: 280, easing: "cubic-bezier(.3,0,.1,1)" }) ?? null;
  }, [closed, collapsed]);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const closeTheme = useCallback(() => setThemeOpen(false), []);
  const hideBand = () => {
    setBandHidden(true);
    try {
      localStorage.setItem("mla_band_hidden", "1");
    } catch {
      /* ignore */
    }
  };
  const toggleCollapse = () => {
    rememberLeft();
    const next = !collapsed;
    setCollapsed(next);
    try {
      localStorage.setItem("mla_sidebar_collapsed", next ? "1" : "0");
    } catch {
      /* ignore */
    }
  };
  const toggleSidebar = useCallback(() => {
    // the pressed button disappears with the state it belongs to, so focus goes to its counterpart
    moveFocus.current = true;
    rememberLeft();
    setClosed(c => !c);
  }, [rememberLeft]);
  useEffect(() => {
    try {
      localStorage.setItem("mla_sidebar_closed", closed ? "1" : "0");
    } catch {
      /* ignore */
    }
    if (!moveFocus.current) return;
    moveFocus.current = false;
    const lost = document.activeElement;
    if (!lost || lost === document.body || lost.closest(".sidebar, .sb-open")) (closed ? openBtnRef : closeBtnRef).current?.focus({ preventScroll: true });
  }, [closed]);
  const { choice, active: activeTheme, systemDark, select: selectTheme } = useTheme();
  const loc = useLocation();
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
  const kbdHint = isMac ? "⌘K" : "Ctrl K";
  const sideHint = isMac ? "⌘B" : "Ctrl B";

  // browser tab and history show which page this is
  useEffect(() => {
    const t = pageTitle(loc.pathname);
    document.title = t ? `${t} · Master Atlası` : "Master Atlası";
  }, [loc.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [loc.pathname, loc.search]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen(o => !o);
      } else if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "b") {
        // in text fields Ctrl+B belongs to the editor (bold)
        const t = e.target;
        if (e.defaultPrevented || (t instanceof HTMLElement && (t.isContentEditable || t.closest("input, textarea, select")))) return;
        e.preventDefault();
        if (window.matchMedia("(max-width:900px)").matches) setMobileOpen(o => !o);
        else toggleSidebar();
      } else if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen, toggleSidebar]);

  const sp = new URLSearchParams(loc.search);
  const isShortlist = loc.pathname === "/programlar" && sp.get("sl") === "1";
  const slCount = liveKeys(shortlist).length;
  const trackCount = liveKeys(Object.keys(tracker)).length;
  const noteCount = notes.filter(x => !x.deleted).length;
  const n = (x: number) => (x > 0 ? <span className="sb-count">{x}</span> : null);
  const profileSub = profile.gpa != null ? `GNO ${profile.gpa}` : "Profil boş";

  return (
    <>
      <button type="button" className="skip" onClick={() => mainRef.current?.focus()}>İçeriğe geç</button>
      <ScrollRestoration />
      <div className={`shell${collapsed ? " collapsed" : ""}${closed ? " closed" : ""}`}>
        {closed && (
          <button ref={openBtnRef} type="button" className="iconbtn sb-open" onClick={toggleSidebar} aria-label="Yan paneli aç" aria-controls="sidebar" aria-expanded={false} title={`Yan paneli aç (${sideHint})`}>
            <PanelIcon />
          </button>
        )}
        {mobileOpen && <div className="drawer-backdrop" onClick={() => setMobileOpen(false)} aria-hidden="true" />}
        <aside id="sidebar" className={`sidebar${mobileOpen ? " open" : ""}`} aria-label="Kenar çubuğu">
          <div className="sb-head">
            <Link to="/" className="brand" title="Master Atlası">
              <span className="mark">MA</span>
              <span className="full">Master Atlası</span>
            </Link>
            <button ref={closeBtnRef} type="button" className="iconbtn ghost sb-hide" onClick={toggleSidebar} aria-label="Yan paneli kapat" aria-controls="sidebar" aria-expanded={true} title={`Yan paneli kapat (${sideHint})`}>
              <PanelIcon />
            </button>
            <button type="button" className="iconbtn ghost sb-close" onClick={() => setMobileOpen(false)} aria-label="Menüyü kapat">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </div>

          <div className="sb-cmd-wrap">
            <button type="button" className="sb-cmd" onClick={() => setCmdOpen(true)} title={`Hızlı arama (${kbdHint})`} aria-label="Hızlı arama">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              <span className="sb-cmd-lbl">Ara…</span>
              <kbd>{kbdHint}</kbd>
            </button>
          </div>

          <nav className="sb-nav" aria-label="Ana menü">
            <div className="sb-group" role="group" aria-label="Çalışma Alanım">
              <span className="sb-glabel">Çalışma Alanım</span>
              <NavLink to="/" end className={({ isActive }) => `sb-link${isActive ? " active" : ""}`} title="Bugün">
                <Ico d={ICONS.today} /><span className="sb-lbl">Bugün</span>
              </NavLink>
              <NavLink to="/programlar?sl=1" className={() => `sb-link${isShortlist ? " active" : ""}`} title="Kısa Listem">
                <Ico d={ICONS.star} /><span className="sb-lbl">Kısa Listem</span>{n(slCount)}
              </NavLink>
              <NavLink to="/takip" className={({ isActive }) => `sb-link${isActive ? " active" : ""}`} title="Takip">
                <Ico d={ICONS.tracker} /><span className="sb-lbl">Takip</span>{n(trackCount)}
              </NavLink>
              <NavLink to="/yapilacaklar" className={({ isActive }) => `sb-link${isActive ? " active" : ""}`} title="Yapılacaklar">
                <Ico d={ICONS.checklist} /><span className="sb-lbl">Yapılacaklar</span>
              </NavLink>
              <NavLink to="/notlar" className={({ isActive }) => `sb-link${isActive ? " active" : ""}`} title="Notlar">
                <Ico d={ICONS.notes} /><span className="sb-lbl">Notlar</span>{n(noteCount)}
              </NavLink>
              <NavLink to="/karsilastir" className={({ isActive }) => `sb-link${isActive ? " active" : ""}`} title="Karşılaştır">
                <Ico d={ICONS.compare} /><span className="sb-lbl">Karşılaştır</span>{n(compare.length)}
              </NavLink>
              <NavLink to="/takvim" className={({ isActive }) => `sb-link${isActive ? " active" : ""}`} title="Takvim">
                <Ico d={ICONS.calendar} /><span className="sb-lbl">Takvim</span>
              </NavLink>
            </div>

            <div className="sb-group" role="group" aria-label="Keşfet">
              <span className="sb-glabel">Keşfet</span>
              <NavLink to="/programlar" className={({ isActive }) => `sb-link${(isActive && !isShortlist) || loc.pathname.startsWith("/program/") ? " active" : ""}`} title="Programlar">
                <Ico d={ICONS.programs} /><span className="sb-lbl">Programlar</span>
              </NavLink>
              <NavLink to="/hocalar" className={({ isActive }) => `sb-link${isActive || loc.pathname.startsWith("/hoca/") ? " active" : ""}`} title="Hocalar">
                <Ico d={ICONS.profs} /><span className="sb-lbl">Hocalar</span>
              </NavLink>
              <NavLink to="/okullar" className={({ isActive }) => `sb-link${isActive || loc.pathname.startsWith("/okul/") ? " active" : ""}`} title="Okullar">
                <Ico d={ICONS.unis} /><span className="sb-lbl">Okullar</span>
              </NavLink>
              <NavLink to="/ulkeler" className={({ isActive }) => `sb-link${isActive || loc.pathname.startsWith("/ulke/") ? " active" : ""}`} title="Ülkeler">
                <Ico d={ICONS.countries} /><span className="sb-lbl">Ülkeler</span>
              </NavLink>
              <NavLink to="/burslar" className={({ isActive }) => `sb-link${isActive || loc.pathname.startsWith("/burs/") ? " active" : ""}`} title="Burslar">
                <Ico d={ICONS.scholarships} /><span className="sb-lbl">Burslar</span>
              </NavLink>
              <NavLink to="/rankingler" className={({ isActive }) => `sb-link${isActive ? " active" : ""}`} title="Rankingler">
                <Ico d={ICONS.rankings} /><span className="sb-lbl">Rankingler</span>
              </NavLink>
            </div>

            <div className="sb-group" role="group" aria-label="Kayıtlar">
              <span className="sb-glabel">Kayıtlar</span>
              <NavLink to="/soru-cevap" className={({ isActive }) => `sb-link${isActive ? " active" : ""}`} title="Soru-Cevap">
                <Ico d={ICONS.qa} /><span className="sb-lbl">Soru-Cevap</span>
              </NavLink>
              <NavLink to="/dogrulanacaklar" className={({ isActive }) => `sb-link${isActive ? " active" : ""}`} title="Doğrulanacaklar">
                <Ico d={ICONS.unverified} /><span className="sb-lbl">Doğrulanacaklar</span>{n(UNVERIFIED_OPEN)}
              </NavLink>
            </div>
          </nav>

          <div className="sb-foot">
            <NavLink to="/profil" className={({ isActive }) => `sb-prof${isActive ? " active" : ""}`} title={`Profil · ${profileSub}`}>
              <Ico d={ICONS.profile} />
              <span className="sb-prof-t">Profil <span className="sb-prof-sub">· {profileSub}</span></span>
            </NavLink>
            <button className={`iconbtn ghost${themeOpen ? " active" : ""}`} type="button" onClick={() => setThemeOpen(true)} aria-label={`Tema seç (etkin: ${activeTheme.name})`} aria-haspopup="dialog" aria-expanded={themeOpen} title={`Tema: ${activeTheme.name}`}>
              <ThemeIcon />
            </button>
            <button className="iconbtn ghost sb-collapse" type="button" onClick={toggleCollapse} aria-label={collapsed ? "Yan paneli genişlet" : "Yan paneli simgelere daralt"} title={collapsed ? "Genişlet" : "Simgelere daralt"}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {collapsed ? <path d="M9 18l6-6-6-6" /> : <path d="M15 18l-6-6 6-6" />}
              </svg>
            </button>
          </div>
        </aside>

        <div className="shell-main" ref={shellMainRef}>
          <header className="mobilebar">
            <button type="button" className="iconbtn ghost" onClick={() => setMobileOpen(true)} aria-label="Menüyü aç" aria-expanded={mobileOpen}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
            <Link to="/" className="brand"><span className="mark">MA</span><span className="full">Master Atlası</span></Link>
            <button type="button" className="iconbtn" onClick={() => setCmdOpen(true)} aria-label="Atlasta ara">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            </button>
            <button className={`iconbtn${themeOpen ? " active" : ""}`} type="button" onClick={() => setThemeOpen(true)} aria-label={`Tema seç (etkin: ${activeTheme.name})`} aria-haspopup="dialog" aria-expanded={themeOpen} title={`Tema: ${activeTheme.name}`}>
              <ThemeIcon />
            </button>
          </header>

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
        </div>
      </div>

      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} onOpenTheme={() => setThemeOpen(true)} />
      <ThemePicker open={themeOpen} choice={choice} active={activeTheme} systemDark={systemDark} onSelect={selectTheme} onClose={closeTheme} />
    </>
  );
}
