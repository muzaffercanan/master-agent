// Edit form for a Soru-Cevap answer. The body is edited in place as rich text (contentEditable),
// starting from the answer as it is shown now; everything saved is passed through sanitizeHtml.
import { useEffect, useRef, useState } from "react";
import { parseLines, parseSourceLines, sourceLines, type QaDraft, type QaSourceLink } from "../lib/qaedit";

const KEEP = new Set(["p", "br", "b", "strong", "i", "em", "u", "s", "small", "sub", "sup", "code", "pre", "blockquote", "a", "h3", "h4", "ul", "ol", "li", "table", "thead", "tbody", "tfoot", "tr", "th", "td", "div", "span", "hr", "figure", "figcaption", "details", "summary"]);
const DROP = new Set(["script", "style", "iframe", "object", "embed", "link", "meta", "form", "input", "button", "textarea", "select", "svg", "math", "img", "video", "audio", "template"]);
const ATTRS = new Set(["class", "href", "title", "colspan", "rowspan"]);
const SAFE_URL = /^(https?:|mailto:|#|\/|\.\/)/i;

/** Keeps the tags and attributes an answer uses; drops scripts, event handlers and unsafe links. */
export function sanitizeHtml(html: string): string {
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  const root = doc.body.firstElementChild as HTMLElement | null;
  if (!root) return "";
  const walk = (el: Element) => {
    for (const child of [...el.children]) {
      const tag = child.tagName.toLowerCase();
      if (DROP.has(tag)) {
        child.remove();
        continue;
      }
      walk(child);
      if (!KEEP.has(tag)) {
        child.replaceWith(...child.childNodes);
        continue;
      }
      for (const a of [...child.attributes]) {
        const name = a.name.toLowerCase();
        if (!ATTRS.has(name) || (name === "href" && !SAFE_URL.test(a.value.trim()))) child.removeAttribute(a.name);
      }
      if (tag === "a" && /^https?:/i.test(child.getAttribute("href") ?? "")) {
        child.setAttribute("target", "_blank");
        child.setAttribute("rel", "noreferrer");
      }
    }
  };
  walk(root);
  // comments carry nothing the reader needs
  const it = doc.createNodeIterator(root, NodeFilter.SHOW_COMMENT);
  for (let n = it.nextNode(); n; n = it.nextNode()) n.parentNode?.removeChild(n);
  return root.innerHTML.trim();
}

interface Props {
  /** values as shown now (with any earlier edit applied) */
  initial: { title: string; q: string; topic: string; short: string; unverified: string[]; sources: QaSourceLink[] };
  /** body HTML as shown now */
  bodyHtml: string;
  topics: string[];
  onSave: (draft: QaDraft) => void;
  onCancel: () => void;
}

/** Runs a formatting command on the current selection inside the body editor. */
function exec(cmd: string, value?: string) {
  document.execCommand(cmd, false, value);
}

export function QaEditor({ initial, bodyHtml, topics, onSave, onCancel }: Props) {
  const [title, setTitle] = useState(initial.title);
  const [q, setQ] = useState(initial.q);
  const [topic, setTopic] = useState(initial.topic);
  const [short, setShort] = useState(initial.short);
  const [unverified, setUnverified] = useState(initial.unverified.join("\n"));
  const [sources, setSources] = useState(sourceLines(initial.sources));
  const body = useRef<HTMLDivElement>(null);
  const start = useRef(sanitizeHtml(bodyHtml));

  useEffect(() => {
    if (body.current) body.current.innerHTML = start.current;
  }, []);

  const missing = [!q.trim() && "soru", !topic.trim() && "konu", !short.trim() && "kısa cevap"].filter(Boolean) as string[];

  const save = () => {
    if (missing.length) return;
    const now = sanitizeHtml(body.current?.innerHTML ?? "");
    onSave({
      title,
      q,
      topic,
      short,
      body: now !== start.current ? now : undefined,
      unverified: parseLines(unverified),
      sources: parseSourceLines(sources),
    });
  };

  const tool = (label: string, title: string, run: () => void) => (
    <button type="button" className="btn sm" title={title} onMouseDown={e => e.preventDefault()} onClick={run}>{label}</button>
  );

  return (
    <form
      className="qa-edit"
      aria-label="Cevabı düzenle"
      onSubmit={e => {
        e.preventDefault();
        save();
      }}
      onKeyDown={e => {
        if (e.key === "Escape") onCancel();
        if ((e.ctrlKey || e.metaKey) && e.key === "s") {
          e.preventDefault();
          save();
        }
      }}
    >
      <p className="hint">Değişikliklerin yalnızca senin kopyanda tutulur (tarayıcı + <code>notes/kullanici.json</code>); asıl cevap dosyası değişmez. Bir alanı eski hâline getirirsen orijinali kullanılır.</p>
      <div className="qa-edit-row">
        <label className="field">
          <span>Başlık</span>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Boş bırakılırsa sorunun ilk cümlesi" />
        </label>
        <label className="field">
          <span>Konu</span>
          <input type="text" value={topic} onChange={e => setTopic(e.target.value)} list="qa-topic-list" required />
          <datalist id="qa-topic-list">{topics.map(t => <option key={t} value={t} />)}</datalist>
        </label>
      </div>
      <label className="field">
        <span>Soru</span>
        <textarea value={q} onChange={e => setQ(e.target.value)} rows={3} required />
      </label>
      <label className="field">
        <span>Kısa cevap</span>
        <textarea value={short} onChange={e => setShort(e.target.value)} rows={4} required />
      </label>
      <div className="field">
        <span id="qa-body-label">Cevap metni</span>
        <div className="qa-rte-bar" role="toolbar" aria-label="Biçim">
          {tool("Kalın", "Kalın (Ctrl+B)", () => exec("bold"))}
          {tool("İtalik", "İtalik (Ctrl+I)", () => exec("italic"))}
          {tool("Ara başlık", "Satırı ara başlık yap", () => exec("formatBlock", "h3"))}
          {tool("Paragraf", "Satırı düz paragraf yap", () => exec("formatBlock", "p"))}
          {tool("Madde", "Madde listesi", () => exec("insertUnorderedList"))}
          {tool("Bağlantıyı kaldır", "Seçili bağlantıyı düz metne çevir", () => exec("unlink"))}
          {tool("Biçimi temizle", "Seçili metnin biçimini kaldır", () => exec("removeFormat"))}
        </div>
        <div
          ref={body}
          className="qa-body qa-rte"
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          aria-labelledby="qa-body-label"
          onPaste={e => {
            // pasted pages bring their own styles; keep only the text
            e.preventDefault();
            exec("insertText", e.clipboardData.getData("text/plain"));
          }}
        />
      </div>
      <label className="field">
        <span>Doğrulanamayanlar (her satıra bir madde)</span>
        <textarea value={unverified} onChange={e => setUnverified(e.target.value)} rows={4} />
      </label>
      <label className="field">
        <span>Kaynaklar (her satıra "Ad | adres")</span>
        <textarea className="mono" value={sources} onChange={e => setSources(e.target.value)} rows={5} />
      </label>
      <div className="qa-edit-foot">
        {missing.length > 0 && <span className="small qa-no">Boş bırakılamaz: {missing.join(", ")}</span>}
        <span className="push" />
        <button type="button" className="btn" onClick={onCancel}>Vazgeç</button>
        <button type="submit" className="btn primary" disabled={missing.length > 0}>Kaydet</button>
      </div>
    </form>
  );
}
