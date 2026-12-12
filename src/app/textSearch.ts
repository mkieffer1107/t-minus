/**
 * Full-text search for the command palette: Pagefind's WASM engine over the index that the content
 * pipeline writes to `public/search/` (src/build/search-index.ts), with the typo layer from
 * src/core/fuzzy.ts on top.
 *
 * Nothing is fetched until the first query: then the engine (a small script and its WASM), the
 * index manifest and only the index chunks and text fragments the query needs.
 */
import { correctQuery, Vocabulary } from "../core/fuzzy";
import { course, lessonNumber, sectionLabel } from "./course";

export interface TextHit {
  key: string;
  /** Where choosing the hit goes. */
  to: string;
  /** Pixel label: "4.2" or "Term". */
  num: string;
  title: string;
  sub: string;
  /** One or two lines with the matched words in <mark>; HTML-escaped by Pagefind. */
  excerpt: string;
}

export interface TextResults {
  query: string;
  hits: TextHit[];
  /** Set when the query as typed found little and a corrected one was searched instead. */
  corrected?: string;
}

interface PagefindResult {
  id: string;
  data: () => Promise<{ url: string; excerpt: string; meta: Record<string, string> }>;
}
interface PagefindApi {
  options(o: Record<string, unknown>): Promise<void>;
  init(): Promise<void>;
  preload(term: string): Promise<void>;
  search(term: string): Promise<{ results: PagefindResult[] } | null>;
}

const MAX_HITS = 8;
const PER_LESSON = 2;
/** Glossary entries are short and so rank high; leave most of the room to the lessons. */
const MAX_TERMS = 3;

const base = () => new URL(`${import.meta.env.BASE_URL}search/`, document.baseURI).href;

let engine: Promise<PagefindApi> | null = null;
function loadEngine(): Promise<PagefindApi> {
  if (!engine) {
    engine = (async () => {
      const pf = (await import(/* @vite-ignore */ `${base()}pagefind.js?v=${course.version}`)) as PagefindApi;
      // pageLength: Pagefind favors short records; a glossary entry is far shorter than a section.
      await pf.options({ bundlePath: base(), excerptLength: 22, ranking: { pageLength: 0.3 } });
      await pf.init();
      return pf;
    })();
    engine.catch(() => (engine = null));
  }
  return engine;
}

let vocab: Promise<Vocabulary> | null = null;
function loadVocab(): Promise<Vocabulary> {
  if (!vocab) {
    vocab = fetch(`${base()}vocab.txt?v=${course.version}`)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then(Vocabulary.parse);
    vocab.catch(() => (vocab = null));
  }
  return vocab;
}

/** Start fetching what a query will need (call on each keystroke, before the debounced search). */
export function preloadText(q: string) {
  if (!q.trim()) return;
  loadEngine().then((pf) => pf.preload(q), () => {});
}

/** The words a hit marked, lowercased, for highlighting them on the page. */
export function markedWords(excerpt: string): string[] {
  const out = new Set<string>();
  for (const m of excerpt.matchAll(/<mark>(.*?)<\/mark>/g)) {
    const w = m[1]!.replace(/&[a-z#0-9]+;/gi, "").toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
    if (w) out.add(w);
  }
  return [...out];
}

function toHit(url: string, excerpt: string, meta: Record<string, string>, query: string): TextHit | null {
  const lesson = /^\/lesson\/([^/?]+)\?s=([^&]+)/.exec(url);
  if (lesson) {
    const id = lesson[1]!;
    const sid = decodeURIComponent(lesson[2]!);
    const l = course.lessons[id];
    if (!l) return null;
    // The words the excerpt marked (stemmed matches such as "cooled" for "cooling") and the words searched for.
    const words = [...new Set([...markedWords(excerpt), ...(query.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? [])])];
    const hl = words.length ? `&hl=${encodeURIComponent(words.join(" "))}` : "";
    return {
      key: `text:${url}`,
      to: `/lesson/${id}?s=${encodeURIComponent(sid)}${hl}`,
      num: lessonNumber(id),
      title: l.title,
      sub: sectionLabel(id, sid) || meta.title || "",
      excerpt,
    };
  }
  const term = /^\/glossary\/([^/?]+)/.exec(url);
  if (term) return { key: `text:${url}`, to: url, num: "Term", title: meta.title ?? term[1]!, sub: "Glossary", excerpt };
  return null;
}

/** Best hits first, at most two from one lesson and three from the glossary, eight in all. */
async function collect(results: PagefindResult[], query: string): Promise<TextHit[]> {
  const hits: TextHit[] = [];
  const perLesson = new Map<string, number>();
  let terms = 0;
  for (let i = 0; i < results.length && hits.length < MAX_HITS; i += 12) {
    const batch = await Promise.all(results.slice(i, i + 12).map((r) => r.data()));
    for (const d of batch) {
      if (hits.length >= MAX_HITS) break;
      const lesson = /^\/lesson\/([^/?]+)/.exec(d.url)?.[1];
      if (lesson) {
        const n = perLesson.get(lesson) ?? 0;
        if (n >= PER_LESSON) continue;
        perLesson.set(lesson, n + 1);
      } else if (terms++ >= MAX_TERMS) continue;
      const hit = toHit(d.url, d.excerpt, d.meta, query);
      if (hit) hits.push(hit);
    }
    if (i >= 48) break;
  }
  return hits;
}

/** Search the text. When some words of the query are not in the text, the nearest words are
 * searched instead (and reported); a word with no near neighbour finds nothing. */
export async function searchText(q: string): Promise<TextResults> {
  const pf = await loadEngine();
  const query = q.trim();
  // Pagefind answers a word it does not know with loose matches on its first letters ("qqqzx"
  // finds every "Q"), so the vocabulary decides: a word with no near neighbour in the text means
  // no hits, and a misspelled one is searched as its nearest word.
  const [typed, words] = await Promise.all([pf.search(query), loadVocab().catch(() => null)]);
  let res = typed?.results ?? [];
  let corrected: string | undefined;
  const fix = words?.words.length ? correctQuery(q, words) : null;
  if (fix?.unknown.length) res = [];
  else if (fix) {
    const alt = (await pf.search(fix.query.trim()))?.results ?? [];
    if (alt.length) {
      res = alt;
      corrected = fix.query.trim();
    }
  }
  return { query, hits: await collect(res, corrected ?? query), corrected };
}
