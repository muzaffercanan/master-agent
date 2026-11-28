// User state kept in localStorage: profile, shortlist, compare list, hidden list, application tracker, to-do list, notes.
// The dev server (scripts/notes-plugin.ts) mirrors it to disk: notes to notes/notlar.json (merged note by note),
// everything else to notes/kullanici.json (the copy changed last wins).
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { EMPTY_PROFILE, type Profile } from "../lib/eligibility";
import { mergeNotes, newNote, nextIsoAfter, notesDiffer, reorderNotesList, restoreDeletedNote, softDeleteNote, type Note, type NoteSort } from "../lib/notes";
import { hasUserData, isNewer, MAX_COMPARE, mergeUser, parseBackup, pickUser, TRACK_STATUSES, type TrackEntry, type TrackStatus, type UserData } from "../lib/userdata";
import { iso, today } from "../lib/dates";
import type { QaEdit, QaEdits } from "../lib/qaedit";

export { MAX_COMPARE, TRACK_STATUSES, type TrackEntry, type TrackStatus };

interface UserState {
  profile: Profile;
  shortlist: string[]; // program keys "uni/prog"
  compare: string[];
  /** schools ("okul:<id>") and programs ("uni/prog") the user ruled out; lists leave them out unless asked */
  hidden: string[];
  tracker: Record<string, TrackEntry>;
  /** ticked to-do items by id (data/checklist.json) */
  checklist: Record<string, boolean>;
  /** the user's edits and deletions of Soru-Cevap answers, by answer id */
  qa: QaEdits;
  /** personal notes, deleted ones kept as tombstones */
  notes: Note[];
  /** ISO time of the user's last change to anything but notes; decides which copy (browser or disk) is current */
  updated?: string;
}

/** Where the data is safe: "disk" = written to the notes/ folder, "local" = only this browser. */
export interface NotesSync {
  state: "loading" | "disk" | "local" | "error";
  at?: string;
  /** filename moved aside as .bozuk when the disk JSON was unreadable */
  corrupt?: string;
  /** true when localStorage.setItem threw (quota exceeded or blocked storage) */
  storageError?: boolean;
}

const KEY = "mla_v2_user";
const EMPTY: UserState = { profile: EMPTY_PROFILE, shortlist: [], compare: [], hidden: [], tracker: {}, checklist: {}, qa: {}, notes: [] };
const NOTES_URL = "./__notes";
const USER_URL = "./__user";
const nowIso = () => new Date().toISOString();
const uid = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`);
const JSON_HEAD = { "Content-Type": "application/json" };
const utf8Bytes = (s: string) => new TextEncoder().encode(s).length;

/** Older saves lack newer fields; fill them in instead of dropping the save. */
function normalize(s: Partial<UserState>): UserState {
  const qa = s.qa && typeof s.qa === "object" && !Array.isArray(s.qa) ? s.qa : {};
  return { ...EMPTY, ...s, profile: { ...EMPTY_PROFILE, ...(s.profile ?? {}) }, qa, notes: Array.isArray(s.notes) ? s.notes : [] };
}

function load(): UserState {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? normalize(JSON.parse(raw) as Partial<UserState>) : EMPTY;
  } catch {
    return EMPTY;
  }
}

interface Store extends UserState {
  setProfile: (p: Profile) => void;
  toggleShortlist: (key: string) => void;
  toggleCompare: (key: string) => void;
  clearCompare: () => void;
  toggleHidden: (key: string) => void;
  setTrack: (key: string, patch: Partial<TrackEntry>) => void;
  removeTrack: (key: string) => void;
  setChecked: (id: string, done: boolean) => void;
  /** stores the user's version of a Soru-Cevap answer (fields equal to the original are left out by the caller) */
  saveQa: (id: string, edit: QaEdit) => void;
  /** hides an answer; it stays restorable */
  deleteQa: (id: string) => void;
  /** brings a deleted answer back, with any edit it had */
  restoreQa: (id: string) => void;
  /** drops the user's edit, so the original shows again */
  resetQa: (id: string) => void;
  notesSync: NotesSync;
  /** same for everything that is not a note (notes/kullanici.json) */
  userSync: NotesSync;
  /** creates an empty note and returns its id */
  addNote: (link?: string) => string;
  updateNote: (id: string, patch: Partial<Pick<Note, "title" | "body" | "link" | "pinned">>) => void;
  reorderNotes: (draggedId: string, targetId: string, pos: "before" | "after", currentSort: NoteSort) => void;
  deleteNote: (id: string) => void;
  restoreNote: (id: string) => void;
  flushNotes: () => Promise<boolean>;
  exportJson: () => string;
  importJson: (text: string) => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<UserState>(load);
  const [storageError, setStorageError] = useState(false);
  const stateRef = useRef(state);
  stateRef.current = state;
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [state]);

  // another tab of the app changed the saved state: take it over, so this tab cannot write a stale copy back
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY || !e.newValue) return;
      setState(prev => {
        const next = load();
        let oldUpdated = "";
        try {
          if (e.oldValue) oldUpdated = (JSON.parse(e.oldValue) as Partial<UserState>).updated ?? "";
        } catch {
          /* ignore */
        }
        const base = prev.updated && prev.updated > oldUpdated ? normalize(mergeUser(pickUser(prev), pickUser(next)) as Partial<UserState>) : next;
        return { ...base, notes: notesDiffer(next.notes, prev.notes) ? mergeNotes(next.notes, prev.notes) : next.notes };
      });
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  /** A change the user made to anything but notes: stamps the state so the newest copy can be told apart. */
  const mut = useCallback((fn: (s: UserState) => UserState) => setState(s => ({ ...fn(s), updated: nowIso() })), []);

  // ---- notes mirror on disk ----
  const [notesSync, setNotesSync] = useState<NotesSync>({ state: "loading" });
  const loaded = useRef(false);
  const lastSent = useRef("");

  const pushNotes = useCallback(async (notes: Note[], keepalive = false, force = false): Promise<boolean> => {
    const json = JSON.stringify({ notes });
    if (!force && json === lastSent.current) return true;
    try {
      const r = await fetch(NOTES_URL, { method: "PUT", headers: JSON_HEAD, body: json, keepalive: keepalive && utf8Bytes(json) < 60_000 });
      if (!r.ok) throw new Error(String(r.status));
      lastSent.current = json;
      const d = (await r.json()) as { notes: Note[]; corrupt?: string };
      setState(s => (notesDiffer(s.notes, d.notes) ? { ...s, notes: mergeNotes(s.notes, d.notes) } : s));
      setNotesSync({ state: "disk", at: nowIso(), corrupt: d.corrupt });
      return true;
    } catch {
      setNotesSync(x => ({ state: x.state === "disk" || x.state === "error" ? "error" : "local", at: x.at, corrupt: x.corrupt }));
      return false;
    }
  }, []);

  // ---- profile, lists and tracker mirror on disk ----
  const [userSync, setUserSync] = useState<NotesSync>({ state: "loading" });
  const userLoaded = useRef(false);
  const userSent = useRef("");

  const pushUser = useCallback(async (s: UserState, keepalive = false) => {
    const data = pickUser(s);
    // a copy the user never changed (a fresh browser or port) must not replace what is on disk
    if (!data.updated) return;
    const json = JSON.stringify({ state: data });
    if (json === userSent.current) return;
    try {
      const r = await fetch(USER_URL, { method: "PUT", headers: JSON_HEAD, body: json, keepalive: keepalive && utf8Bytes(json) < 60_000 });
      if (!r.ok) throw new Error(String(r.status));
      userSent.current = json;
      const d = (await r.json()) as { state: UserData | null; corrupt?: string };
      const disk = d.state;
      if (disk && isNewer(disk, data)) setState(cur => (isNewer(disk, cur) ? normalize({ ...(disk as Partial<UserState>), notes: cur.notes }) : cur));
      setUserSync(x => ({ state: "disk", at: nowIso(), corrupt: d.corrupt ?? x.corrupt }));
    } catch {
      setUserSync(x => ({ state: x.state === "disk" ? "error" : "local", at: x.at, corrupt: x.corrupt }));
    }
  }, []);

  // read the disk copies on start and whenever the tab comes back into view (another tab or port may have written them)
  useEffect(() => {
    let alive = true;
    const json = (r: Response) => (r.ok && r.headers.get("content-type")?.includes("json") ? r.json() : Promise.reject(new Error("no server")));
    const pull = () => {
      fetch(NOTES_URL)
        .then(json)
        .then((d: { notes: Note[]; corrupt?: string }) => {
          if (!alive) return;
          if (d.corrupt) setNotesSync(x => ({ ...x, corrupt: d.corrupt }));
          const merged = mergeNotes(stateRef.current.notes, d.notes);
          setState(s => (notesDiffer(s.notes, d.notes) ? { ...s, notes: mergeNotes(s.notes, d.notes) } : s));
          loaded.current = true;
          void pushNotes(merged);
        })
        .catch(() => alive && setNotesSync(x => (x.state === "disk" ? { ...x, state: "error" } : { state: "local", corrupt: x.corrupt })));
      fetch(USER_URL)
        .then(json)
        .then((d: { state: UserData | null; corrupt?: string }) => {
          if (!alive) return;
          userLoaded.current = true;
          const disk = d.state;
          const local = stateRef.current;
          // data saved before the mirror existed carries no time stamp: it is real, so it is merged with
          // the disk copy and stamped, never thrown away for looking "untouched"
          const legacy = !local.updated && hasUserData(pickUser(local));
          if (legacy) mut(cur => normalize({ ...(mergeUser(pickUser(cur), disk) as Partial<UserState>), notes: cur.notes }));
          else if (disk && isNewer(disk, local)) {
            setState(cur => (isNewer(disk, cur) ? normalize({ ...(disk as Partial<UserState>), notes: cur.notes }) : cur));
            setUserSync(x => ({ state: "disk", at: nowIso(), corrupt: d.corrupt ?? x.corrupt }));
          } else if (local.updated) {
            if (d.corrupt) setUserSync(x => ({ ...x, corrupt: d.corrupt }));
            void pushUser(local);
          } else setUserSync(x => ({ state: "disk", corrupt: d.corrupt ?? x.corrupt }));
        })
        .catch(() => alive && setUserSync(x => (x.state === "disk" ? { ...x, state: "error" } : { state: "local", corrupt: x.corrupt })));
    };
    pull();
    const onVis = () => {
      if (document.visibilityState === "visible") pull();
      else if (document.visibilityState === "hidden") {
        if (loaded.current) void pushNotes(stateRef.current.notes, true);
        if (userLoaded.current) void pushUser(stateRef.current, true);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      alive = false;
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [pushNotes, pushUser, mut]);

  useEffect(() => {
    if (!loaded.current) return;
    const t = setTimeout(() => void pushNotes(state.notes), 600);
    return () => clearTimeout(t);
  }, [state.notes, pushNotes]);

  useEffect(() => {
    if (notesSync.state !== "error") return;
    const t = setInterval(() => {
      if (loaded.current) void pushNotes(stateRef.current.notes, false, true);
    }, 5000);
    return () => clearInterval(t);
  }, [notesSync.state, pushNotes]);

  useEffect(() => {
    if (!userLoaded.current) return;
    const t = setTimeout(() => void pushUser(stateRef.current), 600);
    return () => clearTimeout(t);
  }, [state.updated, pushUser]);

  useEffect(() => {
    const flush = () => {
      if (loaded.current) void pushNotes(stateRef.current.notes, true);
      if (userLoaded.current) void pushUser(stateRef.current, true);
    };
    window.addEventListener("pagehide", flush);
    return () => window.removeEventListener("pagehide", flush);
  }, [pushNotes, pushUser]);

  const toggle = (list: string[], key: string, max = Infinity) =>
    list.includes(key) ? list.filter(k => k !== key) : list.length >= max ? list : [...list, key];

  const setTrack = useCallback(
    (key: string, patch: Partial<TrackEntry>) => {
      mut(s => {
        const prev = s.tracker[key] ?? { status: "araştırılıyor" as TrackStatus, docs: {}, notes: "", updated: "" };
        return { ...s, tracker: { ...s.tracker, [key]: { ...prev, ...patch, updated: iso(today()) } } };
      });
    },
    [mut],
  );

  const notesSyncWithStorage = useMemo<NotesSync>(
    () => (storageError ? { ...notesSync, storageError: true } : notesSync),
    [notesSync, storageError],
  );
  const flushNotes = useCallback(() => pushNotes(stateRef.current.notes, false, true), [pushNotes]);

  const store = useMemo<Store>(
    () => ({
      ...state,
      setProfile: profile => mut(s => ({ ...s, profile })),
      toggleShortlist: key => mut(s => ({ ...s, shortlist: toggle(s.shortlist, key) })),
      toggleCompare: key => mut(s => ({ ...s, compare: toggle(s.compare, key, MAX_COMPARE) })),
      clearCompare: () => mut(s => ({ ...s, compare: [] })),
      toggleHidden: key => mut(s => ({ ...s, hidden: toggle(s.hidden, key) })),
      setTrack,
      removeTrack: key =>
        mut(s => {
          const tracker = { ...s.tracker };
          delete tracker[key];
          return { ...s, tracker };
        }),
      setChecked: (id, done) =>
        mut(s => {
          const checklist = { ...s.checklist };
          if (done) checklist[id] = true;
          else delete checklist[id];
          return { ...s, checklist };
        }),
      // a reset keeps an empty, newer entry so an older copy (disk, backup) cannot bring the edit back
      saveQa: (id, edit) => mut(s => ({ ...s, qa: { ...s.qa, [id]: { ...edit, updated: nowIso() } } })),
      deleteQa: id => mut(s => ({ ...s, qa: { ...s.qa, [id]: { ...(s.qa[id] ?? {}), deleted: true, updated: nowIso() } } })),
      restoreQa: id =>
        mut(s => {
          const rest: QaEdit = { ...(s.qa[id] ?? { updated: "" }) };
          delete rest.deleted;
          return { ...s, qa: { ...s.qa, [id]: { ...rest, updated: nowIso() } } };
        }),
      resetQa: id => mut(s => ({ ...s, qa: { ...s.qa, [id]: { updated: nowIso() } } })),
      notesSync: notesSyncWithStorage,
      userSync,
      addNote: link => {
        const n = newNote(uid(), nowIso(), link);
        setState(s => ({ ...s, notes: [...s.notes, n] }));
        return n.id;
      },
      updateNote: (id, patch) => setState(s => ({ ...s, notes: s.notes.map(n => (n.id === id ? { ...n, ...patch, updated: nextIsoAfter(n.updated, nowIso()) } : n)) })),
      reorderNotes: (draggedId, targetId, pos, currentSort) =>
        setState(s => {
          const next = reorderNotesList(s.notes, draggedId, targetId, pos, currentSort, nowIso());
          return next === s.notes ? s : { ...s, notes: next };
        }),
      deleteNote: id => setState(s => ({ ...s, notes: s.notes.map(n => (n.id === id ? softDeleteNote(n, nowIso()) : n)) })),
      restoreNote: id => setState(s => ({ ...s, notes: s.notes.map(n => (n.id === id ? restoreDeletedNote(n, nowIso()) : n)) })),
      flushNotes,
      exportJson: () => JSON.stringify({ version: 2, ...state }, null, 2),
      importJson: text => {
        const b = parseBackup(text); // throws a readable message when the file is not a backup
        // a backup is merged in, never laid over the current data: nothing the user has now is lost,
        // and where both hold a value the copy changed last keeps it (see mergeUser)
        mut(prev => ({ ...normalize(mergeUser(pickUser(prev), b) as Partial<UserState>), notes: mergeNotes(prev.notes, b.notes as Note[]) }));
      },
    }),
    [state, setTrack, notesSyncWithStorage, userSync, flushNotes, mut],
  );
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error("StoreProvider eksik");
  return s;
}
