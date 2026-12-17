/** Turkish-aware lowercase for search (I→ı, İ→i). */
export function norm(s: string): string {
  return s.replace(/I/g, "ı").replace(/İ/g, "i").toLowerCase();
}

/** Lowercase without accents or the dotless ı, so "munih" finds "Münih" and "ogrenci" finds "öğrenci". */
export function fold(s: string): string {
  return norm(s).replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export const LANG_LABEL: Record<string, string> = { tr: "Türkçe", en: "İngilizce", de: "Almanca", it: "İtalyanca", fr: "Fransızca" };
export const TERM_LABEL: Record<string, string> = { fall: "Güz", spring: "Bahar", winter: "Kış (WiSe)", summer: "Yaz / SoSe" };
export const LEVEL_LABEL: Record<string, string> = {
  "master-thesis": "Tezli / araştırma YL",
  "master-nonthesis": "Tezsiz / profesyonel",
  master: "Yüksek lisans",
  phd: "Doktora",
};
export const GRE_LABEL: Record<string, string> = { required: "Zorunlu", recommended: "Önerilir", optional: "İsteğe bağlı", no: "İstenmiyor" };
export const TYPE_LABEL: Record<string, string> = { state: "Devlet", foundation: "Vakıf", private: "Özel" };
export const PROF_TOPIC_LABEL: Record<string, string> = {
  "ml-dl": "Makine Öğrenmesi / DL",
  "llm-nlp": "LLM / NLP",
  multimodal: "Çok Kipli YZ",
  "fin-ml": "Finansal ML / Nicel Finans",
  "data-ir": "Veri Bilimi / Bilgi Erişimi",
  vision: "Bilgisayarlı Görü",
  "systems-ai": "YZ Sistemleri / Yazılım",
  "theory-stats": "İstatistiksel Öğrenme / Teori",
  "rl-agents": "Pekiştirmeli Öğr. / Etmenler",
};

/** Turkish names for study countries that appear in scholarship records. */
export const COUNTRY_NAME: Record<string, string> = {
  tr: "Türkiye", de: "Almanya", it: "İtalya", at: "Avusturya", fr: "Fransa", es: "İspanya", pt: "Portekiz", nl: "Hollanda", be: "Belçika",
  fi: "Finlandiya", se: "İsveç", no: "Norveç", dk: "Danimarka", ee: "Estonya", si: "Slovenya", hr: "Hırvatistan", hu: "Macaristan",
  cz: "Çekya", gr: "Yunanistan", mk: "Kuzey Makedonya", ie: "İrlanda", pl: "Polonya", gb: "Birleşik Krallık", ch: "İsviçre",
  il: "İsrail", jp: "Japonya", cn: "Çin", kr: "Güney Kore", us: "ABD", ca: "Kanada", ua: "Ukrayna", lu: "Lüksemburg", au: "Avustralya", sg: "Singapur",
  qa: "Katar", sa: "Suudi Arabistan", ae: "Birleşik Arap Emirlikleri",
};
export const countryName = (code: string) => COUNTRY_NAME[code] ?? code.toUpperCase();

/** Locative suffix by vowel harmony and consonant hardening: "Türkiye'de", "Almanya'da", "Mısır'da", "Irak'ta". */
export function locative(name: string): string {
  // a possessive compound ("Birleşik Arap Emirlikleri") takes the buffer n: "Emirlikleri'nde"
  const poss = name.toLocaleLowerCase("tr").match(/l(e|a)r[iı]$/);
  if (poss) return `${name}'n${poss[1] === "e" ? "de" : "da"}`;
  const vowels = name.toLocaleLowerCase("tr").match(/[aıoueiöü]/g);
  const front = vowels ? "eiöü".includes(vowels[vowels.length - 1]) : false;
  const hard = /[çfhkpsşt]$/i.test(name);
  return `${name}'${hard ? "t" : "d"}${front ? "e" : "a"}`;
}

const NOTE_ABBREV = /(?:M\.Sc|B\.Sc|B\.A|M\.A|M\.Eng|Prof|Doç|Dr|Öğr|Müh|Ens|Üniv|Fak|Yrd|Abs|Nr|Art|Satz|Alt|Adv|Dept|Ed|Min|Max|Tel|bkz|ör|vb|vs|s|p|pp|T\.C|St|ca|est|incl|excl|resp|approx|etc|e\.g|i\.e|v\.b|İng|Fr|Alm|Tr)$/i;
const MONTH_START = /^(?:Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)\b/;

/** Splits multi-sentence / multi-condition notes into bullet items while protecting abbreviations, dates and enumerations. */
export function splitNotePoints(raw?: string): string[] {
  if (!raw) return [];
  const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const sentences: string[] = [];

  for (const line of lines) {
    let buf = "";
    let depth = 0;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === "(") depth++;
      else if (ch === ")" && depth > 0) depth--;
      buf += ch;
      if (depth === 0 && (ch === "." || ch === "…") && line[i + 1] === " ") {
        const rest = line.slice(i + 2).trimStart();
        const before = buf.slice(0, -1);
        const prevWord = before.match(/([A-Za-zÇĞİÖŞÜçğıöşü.]+)$/)?.[1] ?? "";
        const isSingleInitial = /(?:^|[\s(])[A-ZÇĞİÖŞÜ]$/.test(before);
        const isDateOrdinal = ch === "." && /\b[1-3]?\d$/.test(before) && MONTH_START.test(rest);
        const isAbbrev = ch === "." && NOTE_ABBREV.test(prevWord);
        if (
          /^[A-ZÇĞİÖŞÜ§]/.test(rest) &&
          buf.trim().length >= 22 &&
          rest.length >= 12 &&
          !isAbbrev &&
          !isSingleInitial &&
          !isDateOrdinal
        ) {
          sentences.push(buf.trim());
          buf = "";
          i++;
        }
      }
    }
    if (buf.trim()) sentences.push(buf.trim());
  }

  const out: string[] = [];
  for (const seg of sentences) {
    const colon = seg.indexOf(":");
    const semi = seg.indexOf(";");
    if (seg.length <= 130 || semi === -1 || (colon !== -1 && colon < semi)) {
      out.push(seg);
      continue;
    }
    let buf = "";
    let depth = 0;
    for (let i = 0; i < seg.length; i++) {
      const ch = seg[i];
      if (ch === "(") depth++;
      else if (ch === ")" && depth > 0) depth--;
      if (depth === 0 && ch === ";" && seg[i + 1] === " ") {
        const rest = seg.slice(i + 2).trimStart();
        if (buf.trim().length >= 28 && rest.length >= 22 && /^[A-ZÇĞİÖŞÜ]/.test(rest)) {
          out.push(buf.trim());
          buf = "";
          i++;
          continue;
        }
      }
      buf += ch;
    }
    if (buf.trim()) out.push(buf.trim());
  }

  return out.map(s => s.trim()).filter(Boolean);
}
