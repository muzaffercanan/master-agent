// Vite plugin: mirrors the user's data to the notes/ folder on disk, so it survives a cleared
// browser, another port (each port has its own localStorage) or another browser.
// /__notes: GET returns notes/notlar.json; PUT merges the sent notes into it and returns the result.
// /__user:  GET returns notes/kullanici.json (profile, lists, tracker, to-do ticks); PUT stores the
//           sent copy only when it was changed later than the one on disk, and returns what is on disk.
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import { basename, join, resolve } from "node:path";
import type { Connect, Plugin } from "vite";
import { mergeNotes, notesMarkdown, type Note } from "../src/lib/notes";
import { isNewer, pickUser, type UserData } from "../src/lib/userdata";
import { iso, today } from "../src/lib/dates";

function quarantine(file: string, onCorrupt?: (savedAs: string) => void): void {
  const target = `${file}.bozuk-${Date.now()}`;
  renameSync(file, target);
  onCorrupt?.(basename(target));
}

/** Parsed file, or null when it is missing. A file that is not valid JSON is moved aside, never overwritten in place. */
function readJson<T>(file: string, onCorrupt?: (savedAs: string) => void): T | null {
  if (!existsSync(file)) return null;
  try {
    return JSON.parse(readFileSync(file, "utf8")) as T;
  } catch {
    quarantine(file, onCorrupt);
    return null;
  }
}

function sanitizeNote(raw: unknown): Note | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.id !== "string" || !r.id || typeof r.updated !== "string") return null;
  const note: Note = {
    ...(r as unknown as Note),
    id: r.id,
    title: typeof r.title === "string" ? r.title : "",
    body: typeof r.body === "string" ? r.body : "",
    created: typeof r.created === "string" ? r.created : r.updated,
    updated: r.updated,
  };
  if (note.link !== undefined && typeof note.link !== "string") delete note.link;
  if (note.pinned !== undefined && typeof note.pinned !== "boolean") delete note.pinned;
  if (note.order !== undefined && (typeof note.order !== "number" || !Number.isFinite(note.order))) delete note.order;
  if (note.orderUpdated !== undefined && typeof note.orderUpdated !== "string") delete note.orderUpdated;
  if (note.deleted !== undefined && typeof note.deleted !== "boolean") delete note.deleted;
  return note;
}

function readNotes(file: string, onCorrupt?: (savedAs: string) => void): Note[] {
  const s = readJson<{ notes?: unknown }>(file, onCorrupt);
  if (s === null) return [];
  if (!s || typeof s !== "object" || !Array.isArray(s.notes)) {
    if (existsSync(file)) quarantine(file, onCorrupt);
    return [];
  }
  const clean = s.notes.map(sanitizeNote).filter((n): n is Note => n !== null);
  if (clean.length !== s.notes.length && existsSync(file)) quarantine(file, onCorrupt);
  return clean;
}

function writeTextAtomic(file: string, content: string): void {
  const tmp = `${file}.${process.pid}-${Date.now()}.tmp`;
  writeFileSync(tmp, content, "utf8");
  renameSync(tmp, file);
}

/** Writes through a temp file; the first write of each day keeps the previous file as a dated backup. */
function writeJson(dir: string, name: string, data: unknown): void {
  mkdirSync(join(dir, "yedek"), { recursive: true });
  const file = join(dir, `${name}.json`);
  const backup = join(dir, "yedek", `${name}-${iso(today())}.json`);
  if (existsSync(file) && !existsSync(backup)) copyFileSync(file, backup);
  writeTextAtomic(file, JSON.stringify(data, null, 2) + "\n");
}

function body(req: IncomingMessage): Promise<string> {
  return new Promise((ok, fail) => {
    let s = "";
    req.setEncoding("utf8");
    req.on("data", c => {
      s += c;
      if (s.length > 5_000_000) {
        req.destroy();
        fail(new Error("too large"));
      }
    });
    req.on("end", () => ok(s));
    req.on("error", fail);
  });
}

/** Writes come only from the app's own page: a JSON body (other sites cannot send one without a preflight) and a same-host Origin. */
function ownRequest(req: IncomingMessage): boolean {
  if (!/^application\/json\b/i.test(req.headers["content-type"] ?? "")) return false;
  const fetchSite = req.headers["sec-fetch-site"];
  if (typeof fetchSite === "string" && fetchSite !== "same-origin" && fetchSite !== "none") return false;
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

type Handle = (method: "GET" | "PUT", sent: unknown) => { code: number; data: unknown };

function endpoint(handle: Handle): Connect.NextHandleFunction {
  return async (req, res: ServerResponse, next) => {
    if (req.url !== "/" && req.url !== "") return next();
    const send = (code: number, data: unknown) => {
      res.statusCode = code;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify(data));
    };
    try {
      if (req.method === "GET") {
        const r = handle("GET", null);
        return send(r.code, r.data);
      }
      if (req.method === "PUT" || req.method === "POST") {
        if (!ownRequest(req)) return send(403, { error: "forbidden" });
        const r = handle("PUT", JSON.parse(await body(req)));
        return send(r.code, r.data);
      }
      send(405, { error: "method" });
    } catch (e) {
      send(500, { error: String(e) });
    }
  };
}

export function notesPlugin(folder = "notes"): Plugin {
  const dir = resolve(folder);
  const notesFile = join(dir, "notlar.json");
  const userFile = join(dir, "kullanici.json");
  let corruptNotes: string | undefined;
  let corruptUser: string | undefined;

  const notes = endpoint((method, sent) => {
    const diskNotes = readNotes(notesFile, c => (corruptNotes = c));
    if (method === "GET") return { code: 200, data: { notes: diskNotes, ...(corruptNotes ? { corrupt: corruptNotes } : {}) } };
    const rawList = (sent as { notes?: unknown }).notes;
    if (!Array.isArray(rawList)) return { code: 400, data: { error: "notes missing" } };
    const list = rawList.map(sanitizeNote).filter((n): n is Note => n !== null);
    const merged = mergeNotes(diskNotes, list);
    writeJson(dir, "notlar", { version: 1, saved: new Date().toISOString(), notes: merged });
    writeTextAtomic(join(dir, "notlar.md"), notesMarkdown(merged));
    const reportCorrupt = corruptNotes;
    corruptNotes = undefined;
    return { code: 200, data: { notes: merged, ...(reportCorrupt ? { corrupt: reportCorrupt } : {}) } };
  });

  const user = endpoint((method, sent) => {
    const disk = readJson<{ state?: UserData }>(userFile, c => (corruptUser = c))?.state ?? null;
    if (method === "GET") return { code: 200, data: { state: disk, ...(corruptUser ? { corrupt: corruptUser } : {}) } };
    const state = (sent as { state?: UserData }).state;
    if (!state || typeof state !== "object") return { code: 400, data: { error: "state missing" } };
    const mine = pickUser(state);
    if (!isNewer(mine, disk)) return { code: 200, data: { state: disk, ...(corruptUser ? { corrupt: corruptUser } : {}) } };
    writeJson(dir, "kullanici", { version: 1, saved: new Date().toISOString(), state: mine });
    return { code: 200, data: { state: mine, ...(corruptUser ? { corrupt: corruptUser } : {}) } };
  });

  const mount = (server: { middlewares: Connect.Server }) => {
    server.middlewares.use("/__notes", notes);
    server.middlewares.use("/__user", user);
  };
  return { name: "mla-notes", configureServer: mount, configurePreviewServer: mount };
}
