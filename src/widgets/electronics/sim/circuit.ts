/**
 * From a CircuitSpec (parts on a grid + wires) to a running simulation:
 * node finding, device building, topology checks with friendly messages,
 * readings for the UI and for goals, and the current in every wire segment
 * (for the animated dots). Pure TypeScript, no DOM.
 */
import { Engine, type Device } from "./engine";
import { buildDevices, isPartType, LED_IMAX, measure, PARTS, paramOf, terminalsOf, type PartMeasure } from "./parts";
import type { CircuitSpec, PartSpec, ProbeSpec, SimState } from "./types";
import { formatLive, formatValue } from "./units";

export interface SimMessage {
  level: "error" | "warn" | "info";
  text: string;
}

export interface BuiltPart {
  spec: PartSpec;
  /** Node number (0 = ground) of each terminal. */
  nodes: number[];
  /** Terminal grid positions. */
  pts: { name: string; x: number; y: number }[];
  devs: Device[];
}

/** A wire piece between two connection points, after splitting wires at T-junctions. */
export interface Segment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  /** Index into spec.wires. */
  wire: number;
  node: number;
}

/** What survives a rebuild of the circuit (after an edit): time and the state of each part. */
export interface SimMemory {
  time: number;
  states: Record<string, number[][]>;
}

const key = (x: number, y: number) => `${Math.round(x * 1000) / 1000},${Math.round(y * 1000) / 1000}`;

/** Is (px, py) strictly inside the segment (x1,y1)–(x2,y2)? */
function onSegment(px: number, py: number, x1: number, y1: number, x2: number, y2: number): boolean {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 < 1e-12) return false;
  const cross = (px - x1) * dy - (py - y1) * dx;
  if (Math.abs(cross) > 1e-6 * Math.sqrt(len2)) return false;
  const u = ((px - x1) * dx + (py - y1) * dy) / len2;
  return u > 1e-6 && u < 1 - 1e-6;
}

class UnionFind {
  parent = new Map<string, string>();
  find(a: string): string {
    let r = a;
    for (;;) {
      const p = this.parent.get(r);
      if (p === undefined) {
        this.parent.set(r, r);
        return r;
      }
      if (p === r) break;
      r = p;
    }
    let c = a;
    while (c !== r) {
      const p = this.parent.get(c)!;
      this.parent.set(c, r);
      c = p;
    }
    return r;
  }
  union(a: string, b: string): void {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra !== rb) this.parent.set(ra, rb);
  }
}

const finite = (u: unknown): u is number => typeof u === "number" && Number.isFinite(u);

/** Remove anything malformed from a spec so the rest of the code can trust it. */
export function sanitize(spec: CircuitSpec | null | undefined): { spec: CircuitSpec; messages: SimMessage[] } {
  const messages: SimMessage[] = [];
  const src = spec && typeof spec === "object" ? spec : ({ title: "Circuit", components: [], wires: [] } as CircuitSpec);
  const ids = new Set<string>();
  const components: PartSpec[] = [];
  for (const c of Array.isArray(src.components) ? src.components : []) {
    if (!c || typeof c !== "object") continue;
    if (!isPartType(c.type)) {
      messages.push({ level: "warn", text: `Unknown part type "${String(c.type)}" was left out.` });
      continue;
    }
    if (!finite(c.x) || !finite(c.y)) {
      messages.push({ level: "warn", text: `${String(c.id)} has no valid position and was left out.` });
      continue;
    }
    let id = typeof c.id === "string" && c.id ? c.id : PARTS[c.type].prefix;
    if (ids.has(id)) {
      let n = 2;
      while (ids.has(`${id}_${n}`)) n++;
      id = `${id}_${n}`;
    }
    ids.add(id);
    const rot = c.rot === 90 || c.rot === 180 || c.rot === 270 ? c.rot : 0;
    components.push({ ...c, id, rot });
  }
  const wires = (Array.isArray(src.wires) ? src.wires : []).filter(
    (w) => Array.isArray(w) && w.length === 4 && w.every(finite) && (w[0] !== w[2] || w[1] !== w[3]),
  );
  return { spec: { ...src, title: typeof src.title === "string" ? src.title : "Circuit", components, wires }, messages };
}

export class Simulation {
  readonly spec: CircuitSpec;
  readonly engine: Engine;
  readonly parts: BuiltPart[];
  readonly byId = new Map<string, BuiltPart>();
  /** Number of nodes including ground. */
  readonly nodeCount: number;
  /** Node of every connection point ("x,y" → node). */
  readonly nodeAt = new Map<string, number>();
  readonly segments: Segment[] = [];
  /** Points where three or more connections meet (for junction dots). */
  readonly junctions: [number, number][] = [];
  /** Messages about the circuit's structure (fixed until the next rebuild). */
  readonly staticMessages: SimMessage[];
  readonly hasGround: boolean;
  private measures = new Map<string, PartMeasure>();
  private measuredAt = -1;
  private stamp = 0;
  /** Did the last solve converge / was it singular? */
  failed = false;

  constructor(input: CircuitSpec, memory?: SimMemory | null) {
    const { spec, messages } = sanitize(input);
    this.spec = spec;
    this.staticMessages = messages;

    // ── connection points and nodes ──
    const uf = new UnionFind();
    const pts: { x: number; y: number }[] = [];
    const pointKeys = new Set<string>();
    const addPt = (x: number, y: number) => {
      const k = key(x, y);
      uf.find(k);
      if (!pointKeys.has(k)) {
        pointKeys.add(k);
        pts.push({ x, y });
      }
    };
    const termLists = spec.components.map((c) => terminalsOf(c));
    for (const tl of termLists) for (const t of tl) addPt(t.x, t.y);
    for (const w of spec.wires) {
      addPt(w[0], w[1]);
      addPt(w[2], w[3]);
    }
    // Wires join their ends and every point lying on them; remember those points to split the wire into segments.
    const splits: { x: number; y: number }[][] = spec.wires.map(() => []);
    spec.wires.forEach((w, wi) => {
      uf.union(key(w[0], w[1]), key(w[2], w[3]));
      for (const p of pts) {
        if (onSegment(p.x, p.y, w[0], w[1], w[2], w[3])) {
          uf.union(key(p.x, p.y), key(w[0], w[1]));
          splits[wi]!.push(p);
        }
      }
    });

    // Ground: every ground symbol's point.
    const groundRoots = new Set<string>();
    spec.components.forEach((c, i) => {
      if (c.type === "ground") for (const t of termLists[i]!) groundRoots.add(uf.find(key(t.x, t.y)));
    });
    this.hasGround = groundRoots.size > 0;
    let autoGround: string | null = null;
    if (!this.hasGround) {
      const src = spec.components.findIndex((c) => c.type === "battery" || c.type === "sine" || c.type === "square" || c.type === "step");
      if (src >= 0) {
        const t = termLists[src]![0]!;
        autoGround = uf.find(key(t.x, t.y));
        messages.push({ level: "info", text: `No ground (⏚) yet, so voltages are measured from the − terminal of ${spec.components[src]!.id}. Place a ground there (or wherever you want 0 V to be).` });
      } else if (spec.components.some((c) => c.type !== "ground")) {
        messages.push({ level: "info", text: "No ground (⏚) yet, so voltages have no reference point. Place a ground on the point you want to call 0 V." });
      }
    }
    const rootNode = new Map<string, number>();
    let next = 1;
    const nodeOfRoot = (r: string): number => {
      if (groundRoots.has(r) || r === autoGround) return 0;
      let n = rootNode.get(r);
      if (n === undefined) {
        n = next++;
        rootNode.set(r, n);
      }
      return n;
    };
    // Number nodes in a stable order: part terminals first, then wire-only points.
    for (const tl of termLists) for (const t of tl) nodeOfRoot(uf.find(key(t.x, t.y)));
    for (const p of pts) this.nodeAt.set(key(p.x, p.y), nodeOfRoot(uf.find(key(p.x, p.y))));
    this.nodeCount = next;

    // ── devices ──
    const devices: Device[] = [];
    this.parts = spec.components.map((c, i) => {
      const tl = termLists[i]!;
      const nodes = tl.map((t) => this.nodeAt.get(key(t.x, t.y)) ?? 0);
      let devs: Device[] = [];
      try {
        devs = buildDevices(c, nodes.map((n) => n - 1));
      } catch {
        messages.push({ level: "warn", text: `${c.id} could not be built and was left out.` });
      }
      devices.push(...devs);
      const bp: BuiltPart = { spec: c, nodes, pts: tl, devs };
      this.byId.set(c.id, bp);
      return bp;
    });
    this.engine = new Engine(this.nodeCount - 1, devices);

    // ── wire segments (split at T-junctions) ──
    spec.wires.forEach((w, wi) => {
      const [x1, y1, x2, y2] = w;
      const node = this.nodeAt.get(key(x1, y1)) ?? 0;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len2 = dx * dx + dy * dy;
      const along = splits[wi]!
        .map((p) => ({ p, u: ((p.x - x1) * dx + (p.y - y1) * dy) / len2 }))
        .sort((a, b) => a.u - b.u)
        .map((q) => q.p);
      let px = x1;
      let py = y1;
      for (const p of [...along, { x: x2, y: y2 }]) {
        if (Math.abs(p.x - px) + Math.abs(p.y - py) > 1e-9) this.segments.push({ x1: px, y1: py, x2: p.x, y2: p.y, wire: wi, node });
        px = p.x;
        py = p.y;
      }
    });

    // ── junction dots ──
    const degree = new Map<string, number>();
    const bump = (x: number, y: number) => degree.set(key(x, y), (degree.get(key(x, y)) ?? 0) + 1);
    for (const s of this.segments) {
      bump(s.x1, s.y1);
      bump(s.x2, s.y2);
    }
    this.parts.forEach((p) => {
      if (p.spec.type === "ground" || p.spec.type === "rail") return;
      for (const t of p.pts) bump(t.x, t.y);
    });
    for (const [k, d] of degree) {
      if (d >= 3) {
        const [x, y] = k.split(",").map(Number) as [number, number];
        this.junctions.push([x, y]);
      }
    }

    this.checkTopology(messages);

    // ── initial state ──
    try {
      if (memory) {
        this.engine.time = finite(memory.time) ? memory.time : 0;
        for (const p of this.parts) {
          const st = memory.states[p.spec.id];
          if (st) p.devs.forEach((d, j) => st[j] && d.setState(st[j]!));
        }
        this.settle();
      } else if (spec.startDC) {
        this.solveDC();
      } else {
        this.settle();
      }
    } catch {
      this.recover();
    }
  }

  private checkTopology(messages: SimMessage[]): void {
    const { spec } = this;
    if (!spec.components.some((c) => c.type !== "ground")) {
      messages.push({ level: "info", text: "The canvas is empty. Add parts from the palette and join them with wires." });
      return;
    }
    // Terminals per node.
    const count = new Array<number>(this.nodeCount).fill(0);
    for (const p of this.parts) for (const n of p.nodes) count[n] = (count[n] ?? 0) + 1;
    const dangling: string[] = [];
    for (const p of this.parts) {
      const def = PARTS[p.spec.type];
      if (p.spec.type === "ground") continue;
      // Shorted parts: every terminal on one node.
      if (p.nodes.length >= 2 && p.nodes.every((n) => n === p.nodes[0])) {
        const isSource = ["battery", "sine", "square", "step"].includes(p.spec.type);
        messages.push({
          level: isSource ? "error" : "info",
          text: isSource
            ? `${p.spec.id} is short-circuited: its two terminals are connected directly, with no part between them. Make the current go through a part, such as a resistor.`
            : `${def.name} ${p.spec.id} is shorted out: its terminals are connected to each other, so there's no voltage across it.`,
        });
        continue;
      }
      if (p.nodes.some((n) => n !== 0 && (count[n] ?? 0) < 2)) dangling.push(p.spec.id);
    }
    if (dangling.length) {
      messages.push({ level: "info", text: `Not connected at one or more terminals: ${dangling.slice(0, 6).join(", ")}${dangling.length > 6 ? " …" : ""}. Current only flows around a closed loop: in Edit mode, draw a wire from each red ring to another terminal.` });
    }
    // Islands not connected to ground through any part.
    if (this.hasGround || this.nodeCount > 1) {
      const adj: number[][] = Array.from({ length: this.nodeCount }, () => []);
      for (const p of this.parts) for (const a of p.nodes) for (const b of p.nodes) if (a !== b) adj[a]!.push(b);
      const seen = new Array<boolean>(this.nodeCount).fill(false);
      const stack = [0];
      seen[0] = true;
      // A supply rail stands at its voltage above ground, wired to it or not.
      for (const p of this.parts) if (p.spec.type === "rail") for (const n of p.nodes) if (!seen[n]) (seen[n] = true), stack.push(n);
      while (stack.length) {
        const u = stack.pop()!;
        for (const v of adj[u]!) if (!seen[v]) (seen[v] = true), stack.push(v);
      }
      // Parts already reported as loose ends are left out: one message per problem is enough.
      const floating = this.parts
        .filter((p) => p.spec.type !== "ground" && p.nodes.length > 0 && p.nodes.every((n) => !seen[n]) && !dangling.includes(p.spec.id))
        .map((p) => p.spec.id);
      if (floating.length) {
        messages.push({
          level: "warn",
          text: `${floating.slice(0, 6).join(", ")}${floating.length > 6 ? " …" : ""} ${floating.length === 1 ? "is" : "are"} not connected to ground through any part, so ${floating.length === 1 ? "its" : "their"} voltages are not defined and the readings there mean nothing. Wire ${floating.length === 1 ? "it" : "them"} into the circuit that has the ground.`,
        });
      }
    }
  }

  // ── running ──

  get time(): number {
    return this.engine.time;
  }

  /** The longest period among the periodic sources (s), or 0 when there is none. */
  get period(): number {
    let longest = 0;
    for (const { spec: p } of this.parts) {
      const f = p.type === "sine" || p.type === "square" ? paramOf(p, "frequency") : 0;
      if (f > 0) longest = Math.max(longest, 1 / f);
    }
    return longest;
  }

  /** Make the solution consistent with the present state without advancing time. */
  settle(): boolean {
    return this.guard(() => this.engine.settle());
  }

  /** Solve for the DC operating point (capacitors open, inductors shorted). */
  solveDC(): boolean {
    return this.guard(() => this.engine.solveDC());
  }

  /** Advance by dt seconds. Never throws; returns false if the solver struggled. */
  step(dt: number): boolean {
    return this.guard(() => this.engine.step(dt));
  }

  /** Advance `steps` steps of `dt`, optionally calling `each` after every step. */
  run(steps: number, dt: number, each?: (sim: Simulation) => void): void {
    const n = Math.max(0, Math.min(1e6, Math.floor(steps)));
    for (let k = 0; k < n; k++) {
      this.step(dt);
      each?.(this);
    }
  }

  private guard(f: () => boolean): boolean {
    let ok = false;
    try {
      ok = f();
    } catch {
      ok = false;
    }
    let good = true;
    for (let i = 0; i < this.engine.x.length; i++) if (!Number.isFinite(this.engine.x[i]!)) good = false;
    if (!good) {
      this.recover();
      ok = false;
    }
    this.failed = !ok || this.engine.singular;
    this.stamp++;
    return ok;
  }

  /** Something went badly wrong: discharge everything rather than show NaN. */
  private recover(): void {
    try {
      const t = this.engine.time;
      this.engine.resetState();
      this.engine.time = Number.isFinite(t) ? t : 0;
    } catch {
      /* the state is all zeros either way */
    }
    this.engine.x.fill(0);
    this.failed = true;
  }

  /** Everything needed to carry on after a rebuild. */
  memory(): SimMemory {
    const states: Record<string, number[][]> = {};
    for (const p of this.parts) if (p.devs.length) states[p.spec.id] = p.devs.map((d) => d.getState().map((u) => (Number.isFinite(u) ? u : 0)));
    return { time: this.engine.time, states };
  }

  // ── readings ──

  /** Voltage of node n (0 = ground). */
  nodeV(n: number): number {
    const v = this.engine.v(n);
    return Number.isFinite(v) ? v : 0;
  }

  /** Node at a grid point, or undefined if nothing connects there. */
  nodeOfPoint(x: number, y: number): number | undefined {
    const n = this.nodeAt.get(key(x, y));
    if (n !== undefined) return n;
    // A point along a wire belongs to that wire's node.
    for (const s of this.segments) if (onSegment(x, y, s.x1, s.y1, s.x2, s.y2)) return s.node;
    return undefined;
  }

  pointV(x: number, y: number): number {
    const n = this.nodeOfPoint(x, y);
    return n === undefined ? 0 : this.nodeV(n);
  }

  /** Terminal voltages, terminal currents, headline V, I and P of a part. */
  part(id: string): PartMeasure {
    if (this.measuredAt !== this.stamp) {
      this.measures.clear();
      this.measuredAt = this.stamp;
    }
    let m = this.measures.get(id);
    if (m) return m;
    const p = this.byId.get(id);
    if (!p) return { terms: [], v: 0, i: 0, p: 0 };
    const tv = p.nodes.map((n) => this.nodeV(n));
    m = measure(p.spec, p.devs, tv, this.engine.x);
    this.measures.set(id, m);
    return m;
  }

  /** Instantaneous value of a probe (stats are computed by the caller over time). */
  probe(pr: ProbeSpec): number {
    if (pr.at) {
      const v = this.pointV(pr.at[0], pr.at[1]);
      return pr.ref ? v - this.pointV(pr.ref[0], pr.ref[1]) : v;
    }
    if (pr.part) {
      const m = this.part(pr.part);
      if (pr.kind === "current") {
        if (pr.terminal) {
          const p = this.byId.get(pr.part);
          const idx = p ? PARTS[p.spec.type].terminals.findIndex((t) => t.name === pr.terminal) : -1;
          return idx >= 0 ? (m.terms[idx] ?? 0) : 0;
        }
        return m.i;
      }
      if (pr.kind === "power") return m.p;
      return m.v;
    }
    return 0;
  }

  /** Unit of a probe's reading. */
  static probeUnit(pr: ProbeSpec): "V" | "A" | "W" {
    if (pr.part && pr.kind === "current") return "A";
    if (pr.part && pr.kind === "power") return "W";
    return "V";
  }

  /** Messages that depend on the present solution (short circuits, overloads, convergence). */
  liveMessages(): SimMessage[] {
    const out: SimMessage[] = [];
    if (this.failed) {
      out.push({
        level: "warn",
        text: this.engine.singular
          ? "This circuit has no single solution (for example, two sources fighting, or a loop of ideal sources). The numbers shown are not meaningful."
          : "The solver is struggling to find a consistent solution for this circuit; readings may jump.",
      });
    }
    for (const p of this.parts) {
      const t = p.spec.type;
      if (t === "battery" || t === "sine" || t === "square" || t === "step" || t === "rail") {
        const i = Math.abs(this.part(p.spec.id).i);
        // A source whose terminals are wired together already has a message saying so.
        const wired = p.nodes.length >= 2 && p.nodes.every((n) => n === p.nodes[0]);
        if (i > 100 && !wired)
          out.push({ level: "error", text: `${p.spec.id} is short-circuited: ${formatLive(i, "A")} would flow. A real source would overheat or blow a fuse. Put a resistor or a load in the current's path.` });
      } else if (t === "led") {
        const i = this.part(p.spec.id).i;
        if (i > LED_IMAX) out.push({ level: "warn", text: `${p.spec.id} carries ${formatLive(i, "A")}, above its ${formatValue(LED_IMAX, "A")} rating: a real LED would burn out. Add more resistance.` });
      }
    }
    return out;
  }

  /** All messages, errors first. */
  messages(): SimMessage[] {
    const rank = { error: 0, warn: 1, info: 2 } as const;
    return [...this.staticMessages, ...this.liveMessages()].sort((a, b) => rank[a.level] - rank[b.level]);
  }

  /**
   * Current in each wire segment (from (x1,y1) towards (x2,y2)), found from the
   * part terminal currents by eliminating leaves of each node's wire tree.
   * Wire loops (several wires in parallel) get zero — they carry no definite current.
   */
  segmentCurrents(): Float64Array {
    const segs = this.segments;
    const out = new Float64Array(segs.length);
    if (!segs.length) return out;
    // Current leaving the wire network into parts at each point.
    const J = new Map<string, number>();
    const sink = new Set<string>();
    for (const p of this.parts) {
      if (p.spec.type === "ground") {
        for (const t of p.pts) sink.add(key(t.x, t.y));
        continue;
      }
      const m = this.part(p.spec.id);
      p.pts.forEach((t, k) => {
        const kk = key(t.x, t.y);
        J.set(kk, (J.get(kk) ?? 0) + (m.terms[k] ?? 0));
      });
    }
    const adj = new Map<string, number[]>();
    const ends = segs.map((s) => [key(s.x1, s.y1), key(s.x2, s.y2)] as const);
    ends.forEach(([a, b], i) => {
      (adj.get(a) ?? adj.set(a, []).get(a)!).push(i);
      (adj.get(b) ?? adj.set(b, []).get(b)!).push(i);
    });
    const alive = new Uint8Array(segs.length).fill(1);
    const deg = new Map<string, number>();
    for (const [k, l] of adj) deg.set(k, l.length);
    const queue: string[] = [];
    for (const [k, d] of deg) if (d === 1 && !sink.has(k)) queue.push(k);
    while (queue.length) {
      const v = queue.pop()!;
      if (deg.get(v) !== 1 || sink.has(v)) continue;
      const si = adj.get(v)!.find((i) => alive[i]);
      if (si === undefined) continue;
      alive[si] = 0;
      const [a, b] = ends[si]!;
      const u = a === v ? b : a;
      const jv = J.get(v) ?? 0;
      // Current u → v equals what leaves the network at v.
      out[si] = a === u ? jv : -jv;
      J.set(u, (J.get(u) ?? 0) + jv);
      J.set(v, 0);
      deg.set(v, 0);
      const du = (deg.get(u) ?? 1) - 1;
      deg.set(u, du);
      if (du === 1 && !sink.has(u)) queue.push(u);
    }
    for (let i = 0; i < out.length; i++) if (!Number.isFinite(out[i]!)) out[i] = 0;
    return out;
  }

  /** The read-only view of the simulation given to goals. */
  state(probeValue?: (id: string) => number): SimState {
    const probes = new Map((this.spec.probes ?? []).map((p) => [p.id, p]));
    const safe = (u: number) => (Number.isFinite(u) ? u : 0);
    return {
      t: this.time,
      v: (where) => {
        if (typeof where === "string") return safe(this.part(where).v);
        if (Array.isArray(where) && where.length >= 2) return this.pointV(where[0]!, where[1]!);
        return 0;
      },
      i: (id, terminal) => {
        if (!terminal) return safe(this.part(id).i);
        return safe(this.probe({ id: "", part: id, kind: "current", terminal }));
      },
      p: (id) => safe(this.part(id).p),
      probe: (id) => {
        if (probeValue) return safe(probeValue(id));
        const pr = probes.get(id);
        return pr ? safe(this.probe(pr)) : 0;
      },
      closed: (id) => !!this.byId.get(id)?.spec.closed,
      param: (id, k = "value") => {
        const p = this.byId.get(id);
        if (!p) return 0;
        return safe(paramOf(p.spec, k as never));
      },
    };
  }
}
