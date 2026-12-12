/**
 * Approximate matching for the palette's text search. Pagefind (the engine) stems words and
 * matches the last word as a prefix, but it has no typo tolerance; this layer gives it some.
 *
 * Given the index vocabulary (every word in the text, most frequent first), a query word that is
 * neither a word of the text nor the start of one is replaced by the nearest vocabulary words by
 * edit distance (insertions, deletions, substitutions and swaps of neighbours). The palette runs
 * the corrected query instead when it finds anything (Pagefind answers an unknown word with loose
 * prefix matches, so the hit count of the query as typed says little), and says what it searched for.
 */

/** Optimal-string-alignment distance between a and b, or `max + 1` once it must exceed `max`. */
export function editDistance(a: string, b: string, max = Infinity): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  if (a === b) return 0;
  const n = b.length;
  let prev2 = new Array<number>(n + 1).fill(0);
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  let cur = new Array<number>(n + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    cur[0] = i;
    let rowMin = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let d = Math.min(prev[j]! + 1, cur[j - 1]! + 1, prev[j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, prev2[j - 2]! + 1);
      cur[j] = d;
      if (d < rowMin) rowMin = d;
    }
    if (rowMin > max) return max + 1;
    [prev2, prev, cur] = [prev, cur, prev2];
  }
  return prev[n]!;
}

/** How many edits a word of this length may carry: none under 4 letters, 1 up to 5, then 2. */
export const allowedEdits = (len: number) => (len < 4 ? 0 : len <= 5 ? 1 : 2);

export class Vocabulary {
  readonly words: string[];
  private readonly rank = new Map<string, number>();
  private readonly sorted: string[];

  /** `words`: most frequent first (the order of `vocab.txt`). */
  constructor(words: string[]) {
    this.words = words.filter(Boolean);
    this.words.forEach((w, i) => this.rank.set(w, i));
    this.sorted = [...this.words].sort();
  }

  static parse(text: string) {
    return new Vocabulary(text.split("\n").map((w) => w.trim().toLowerCase()));
  }

  has(word: string) {
    return this.rank.has(word);
  }

  /** Is `prefix` the start of some word (binary search over the sorted list)? */
  hasPrefix(prefix: string) {
    let lo = 0;
    let hi = this.sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.sorted[mid]! < prefix) lo = mid + 1;
      else hi = mid;
    }
    return lo < this.sorted.length && this.sorted[lo]!.startsWith(prefix);
  }

  /** A word the search can find as typed: a word of the text, a plural or other simple
   * inflection of one, or (for the word being typed) the start of one. */
  knows(word: string, asPrefix = false) {
    if (this.has(word) || (asPrefix && this.hasPrefix(word))) return true;
    const stem = word.replace(/(ies|es|s|ed|ing|ly|er|est)$/, "");
    return stem.length >= 4 && stem !== word && this.hasPrefix(stem);
  }

  /** The nearest words to `word`, best first: fewest edits, then same first letter, then most frequent. */
  nearest(word: string, limit = 3): string[] {
    const max = allowedEdits(word.length);
    if (!max) return [];
    const found: { w: string; d: number; r: number }[] = [];
    for (const w of this.words) {
      if (Math.abs(w.length - word.length) > max) continue;
      const d = editDistance(word, w, max);
      if (d <= max) found.push({ w, d: d + (w[0] === word[0] ? 0 : 0.5), r: this.rank.get(w)! });
    }
    return found.sort((a, b) => a.d - b.d || a.r - b.r).slice(0, limit).map((x) => x.w);
  }
}

export interface Correction {
  /** The query to run instead, with quoted phrases left as typed. */
  query: string;
  /** What changed: [typed, replacement]. */
  changes: [string, string][];
  /** Words the text does not contain and that have no near neighbour: nothing can match them. */
  unknown: string[];
}

/**
 * Correct the words of `query` that the text does not contain. Quoted phrases are left alone, as
 * is anything with a digit. The last word, if the query does not end in a space, is treated as
 * still being typed: a prefix of a word counts as known. Returns null when every word is known.
 */
export function correctQuery(query: string, vocab: Vocabulary): Correction | null {
  const changes: [string, string][] = [];
  const unknown: string[] = [];
  const typing = !/\s$/.test(query);
  const parts = query.split(/("[^"]*"?)/);
  let lastWordAt: [number, number] | null = null;
  const tokens = parts.map((p, pi) => {
    if (p.startsWith('"')) return [p];
    const words = p.split(/(\s+)/);
    words.forEach((w, wi) => {
      if (w.trim()) lastWordAt = [pi, wi];
    });
    return words;
  });
  tokens.forEach((words, pi) => {
    if (parts[pi]!.startsWith('"')) return;
    words.forEach((w, wi) => {
      const word = w.toLowerCase();
      if (!/^[a-zÀ-ɏ'-]+$/.test(word)) return;
      const last = typing && lastWordAt?.[0] === pi && lastWordAt?.[1] === wi;
      // "delta-v", "lift-off": each piece on its own.
      const pieces = word.split(/(['-]+)/);
      let changed = false;
      pieces.forEach((piece, k) => {
        if (piece.length < 4 || /['-]/.test(piece) || vocab.knows(piece, last && k === pieces.length - 1)) return;
        const best = vocab.nearest(piece, 1)[0];
        if (best && best !== piece) {
          pieces[k] = best;
          changed = true;
        } else if (!best) unknown.push(piece);
      });
      if (changed) {
        const fixed = pieces.join("");
        words[wi] = fixed;
        changes.push([w, fixed]);
      }
    });
  });
  if (!changes.length && !unknown.length) return null;
  return { query: tokens.map((w) => w.join("")).join(""), changes, unknown };
}
