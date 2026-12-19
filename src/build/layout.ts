/**
 * Knowledge-graph ordering and layout.
 *
 * The map is drawn like a launch: fundamentals at the bottom, capstones at the
 * top. A lesson's height is its depth in the prerequisite graph (longest path
 * from a root), so every arrow points up. Within a row, lessons of the same
 * part sit together, so each part reads as a coloured stream rising through
 * the map; lessons are then nudged sideways to sit above what they build on.
 */
import type { PartMeta } from "../core/types";
import type { Diagnostics } from "./diagnostics";

interface L {
  id: string;
  partId: string;
  index: number;
  prereqs: string[];
  file: string;
}

/** Topological order that follows the authored part/lesson order wherever the graph allows. */
export function topoOrder(lessons: L[], parts: PartMeta[], diag: Diagnostics): string[] | null {
  const partIndex = new Map(parts.map((p, i) => [p.id, i]));
  const rank = (l: L) => (partIndex.get(l.partId) ?? 0) * 1000 + l.index;
  const byId = new Map(lessons.map((l) => [l.id, l]));
  const indeg = new Map<string, number>();
  const out = new Map<string, string[]>();
  for (const l of lessons) {
    indeg.set(l.id, 0);
    out.set(l.id, []);
  }
  for (const l of lessons) {
    for (const p of l.prereqs) {
      if (!byId.has(p) || p === l.id) continue;
      indeg.set(l.id, indeg.get(l.id)! + 1);
      out.get(p)!.push(l.id);
    }
  }
  const ready = lessons.filter((l) => indeg.get(l.id) === 0);
  const order: string[] = [];
  while (ready.length) {
    ready.sort((a, b) => rank(a) - rank(b));
    const l = ready.shift()!;
    order.push(l.id);
    for (const d of out.get(l.id)!) {
      indeg.set(d, indeg.get(d)! - 1);
      if (indeg.get(d) === 0) ready.push(byId.get(d)!);
    }
  }
  if (order.length !== lessons.length) {
    // The lessons left over are the cycles and everything that builds on them; name only the cycles.
    const done = new Set(order);
    const stuck = lessons.filter((l) => !done.has(l.id));
    const named = new Set<string>();
    for (const l of stuck) {
      if (named.has(l.id)) continue;
      const cycle = cycleThrough(l.id, byId);
      if (!cycle) continue;
      for (const id of cycle) named.add(id);
      const path = [...cycle, cycle[0]].map((id) => `"${id}"`).join(" → ");
      for (const id of cycle) diag.error(byId.get(id)!.file, `prerequisite cycle: ${path} (each needs the next as a prerequisite). Remove one of these prereqs.`);
    }
    return null;
  }
  return order;
}

/** The shortest chain of prerequisites from `start` back to itself, or null if it is not on a cycle. */
function cycleThrough(start: string, byId: Map<string, L>): string[] | null {
  const from = new Map<string, string>();
  const queue = [start];
  while (queue.length) {
    const id = queue.shift()!;
    for (const p of byId.get(id)?.prereqs ?? []) {
      if (!byId.has(p) || p === id) continue;
      if (p === start) {
        const path = [id];
        while (path[0] !== start) path.unshift(from.get(path[0]!)!);
        return path;
      }
      if (!from.has(p)) {
        from.set(p, id);
        queue.push(p);
      }
    }
  }
  return null;
}

export const NODE_DX = 56;
export const NODE_DY = 80;
/** Extra room between neighbouring lessons of different parts. */
const PART_GAP = 12;
const MARGIN_X = 48;
const MARGIN_Y = 52;

/**
 * Least-squares positions that keep the given order with at least `sep[i]` between
 * item i and i+1: minimise Σ (x_i − want_i)² subject to x_{i+1} − x_i ≥ sep[i].
 * (Isotonic regression by pooling adjacent violators, after removing the offsets.)
 */
function spread(want: number[], sep: number[]): number[] {
  const offset: number[] = [0];
  for (let i = 1; i < want.length; i++) offset.push(offset[i - 1]! + sep[i - 1]!);
  const blocks: { sum: number; n: number }[] = [];
  want.forEach((w, i) => {
    blocks.push({ sum: w - offset[i]!, n: 1 });
    while (blocks.length > 1) {
      const b = blocks[blocks.length - 1]!;
      const a = blocks[blocks.length - 2]!;
      if (a.sum / a.n <= b.sum / b.n) break;
      a.sum += b.sum;
      a.n += b.n;
      blocks.pop();
    }
  });
  const out: number[] = [];
  for (const b of blocks) for (let k = 0; k < b.n; k++) out.push(b.sum / b.n + offset[out.length]!);
  return out;
}

/** Left-to-right order of the parts that keeps strongly connected parts close together. */
function arrangeParts(partIds: string[], weight: (a: string, b: string) => number): Map<string, number> {
  let order = [...partIds];
  const cost = (o: string[]) => {
    let c = 0;
    for (let i = 0; i < o.length; i++) for (let j = i + 1; j < o.length; j++) c += weight(o[i]!, o[j]!) * (j - i);
    return c;
  };
  let best = cost(order);
  // Hill-climb by moving one part at a time to a better slot (deterministic, a few hundred evaluations).
  for (let improved = true, guard = 0; improved && guard < 60; guard++) {
    improved = false;
    for (let i = 0; i < order.length; i++) {
      for (let j = 0; j < order.length; j++) {
        if (i === j) continue;
        const next = [...order];
        const [moved] = next.splice(i, 1);
        next.splice(j, 0, moved!);
        const c = cost(next);
        if (c < best - 1e-9) {
          best = c;
          order = next;
          improved = true;
        }
      }
    }
  }
  return new Map(order.map((id, i) => [id, i]));
}

export function layoutGraph(lessons: L[], parts: PartMeta[], order: string[]) {
  const byId = new Map(lessons.map((l) => [l.id, l]));
  const layer = new Map<string, number>();
  for (const id of order) {
    const l = byId.get(id)!;
    let d = 0;
    for (const p of l.prereqs) if (layer.has(p)) d = Math.max(d, layer.get(p)! + 1);
    layer.set(id, d);
  }
  const maxLayer = Math.max(0, ...layer.values());

  // Neighbours pull on each other; a prerequisite many rows away pulls less than one directly below.
  const pulls = new Map<string, { id: string; w: number }[]>(lessons.map((l) => [l.id, []]));
  const between = new Map<string, number>();
  for (const l of lessons) {
    for (const p of l.prereqs) {
      const a = byId.get(p);
      if (!a || p === l.id) continue;
      const w = 1 / Math.max(1, layer.get(l.id)! - layer.get(p)!);
      pulls.get(l.id)!.push({ id: p, w });
      pulls.get(p)!.push({ id: l.id, w });
      if (a.partId !== l.partId) {
        const key = a.partId < l.partId ? `${a.partId}|${l.partId}` : `${l.partId}|${a.partId}`;
        between.set(key, (between.get(key) ?? 0) + 1);
      }
    }
  }
  const used = parts.map((p) => p.id).filter((id) => lessons.some((l) => l.partId === id));
  const partPos = arrangeParts(used, (a, b) => between.get(a < b ? `${a}|${b}` : `${b}|${a}`) ?? 0);

  const rows: L[][] = Array.from({ length: maxLayer + 1 }, () => []);
  for (const l of lessons) rows[layer.get(l.id)!]!.push(l);
  const groupOf = (l: L) => partPos.get(l.partId) ?? 0;

  // Start: every row centred, grouped by part.
  const x = new Map<string, number>();
  for (const row of rows) {
    row.sort((a, b) => groupOf(a) - groupOf(b) || a.index - b.index);
    row.forEach((l, i) => x.set(l.id, (i - (row.length - 1) / 2) * NODE_DX));
  }
  // Relax: move each lesson towards the lessons it is linked to (and gently towards the centre line),
  // keeping parts together and lessons at least NODE_DX apart. Sweep up and down until it settles.
  const CENTRE = 0.06;
  for (let sweep = 0; sweep < 60; sweep++) {
    const sequence = sweep % 2 === 0 ? rows : [...rows].reverse();
    for (const row of sequence) {
      if (!row.length) continue;
      const want = new Map<string, number>();
      for (const l of row) {
        let sum = 0;
        let weight = CENTRE;
        for (const n of pulls.get(l.id)!) {
          sum += n.w * x.get(n.id)!;
          weight += n.w;
        }
        want.set(l.id, sum / weight);
      }
      row.sort((a, b) => groupOf(a) - groupOf(b) || want.get(a.id)! - want.get(b.id)! || a.index - b.index);
      const sep = row.slice(1).map((l, i) => NODE_DX + (l.partId === row[i]!.partId ? 0 : PART_GAP));
      spread(row.map((l) => want.get(l.id)!), sep).forEach((v, i) => x.set(row[i]!.id, v));
    }
  }

  const minX = Math.min(...x.values());
  const maxX = Math.max(...x.values());
  const nodes = new Map<string, { x: number; y: number; layer: number }>();
  for (const l of lessons) {
    const d = layer.get(l.id)!;
    nodes.set(l.id, { x: Math.round(x.get(l.id)! - minX + MARGIN_X), y: Math.round(MARGIN_Y + (maxLayer - d) * NODE_DY), layer: d });
  }
  return {
    nodes,
    width: Math.round(maxX - minX + 2 * MARGIN_X),
    height: MARGIN_Y * 2 + maxLayer * NODE_DY,
  };
}
