import { relative } from "node:path";

export interface Diagnostic {
  level: "error" | "warn";
  file: string;
  line?: number;
  message: string;
}

export class Diagnostics {
  items: Diagnostic[] = [];
  constructor(private root: string) {}

  error(file: string, message: string, line?: number) {
    this.items.push({ level: "error", file, line, message });
  }
  warn(file: string, message: string, line?: number) {
    this.items.push({ level: "warn", file, line, message });
  }
  get errors() {
    return this.items.filter((d) => d.level === "error");
  }
  get warnings() {
    return this.items.filter((d) => d.level === "warn");
  }

  /** Human/agent-readable report, grouped by file. */
  format(opts: { warnings?: boolean; filter?: (d: Diagnostic) => boolean } = {}): string {
    const list = this.items.filter((d) => (opts.warnings !== false || d.level === "error") && (opts.filter?.(d) ?? true));
    const byFile = new Map<string, Diagnostic[]>();
    for (const d of list) {
      const key = relative(this.root, d.file) || d.file;
      if (!byFile.has(key)) byFile.set(key, []);
      byFile.get(key)!.push(d);
    }
    const lines: string[] = [];
    for (const [file, ds] of [...byFile].sort(([a], [b]) => a.localeCompare(b))) {
      lines.push(`\n${file}`);
      for (const d of ds.sort((a, b) => (a.line ?? 0) - (b.line ?? 0))) {
        const tag = d.level === "error" ? "\x1b[31merror\x1b[0m" : "\x1b[33mwarn \x1b[0m";
        lines.push(`  ${tag} ${d.line ? `L${d.line}: ` : ""}${d.message}`);
      }
    }
    return lines.join("\n");
  }
}
