/** Plain-text rendering of the content AST, for terminals and reviews. */
import type { Block, Inline } from "../core/types";

export function inlineText(nodes: Inline[]): string {
  return nodes
    .map((n) => {
      switch (n.t) {
        case "text": return n.v;
        case "code": return `\`${n.v}\``;
        case "math": return `$${n.v}$`;
        case "br": return "\n";
        case "term": return n.c.length ? inlineText(n.c) : `[[${n.id}]]`;
        default: return inlineText(n.c);
      }
    })
    .join("");
}

export function blockText(blocks: Block[], indent = ""): string {
  const out: string[] = [];
  for (const b of blocks) {
    switch (b.t) {
      case "p": out.push(indent + inlineText(b.c)); break;
      case "h": out.push(indent + "### " + inlineText(b.c)); break;
      case "math": out.push(indent + `$$ ${b.v} $$`); break;
      case "code": out.push(b.v.split("\n").map((l) => indent + "    " + l).join("\n")); break;
      case "list": b.items.forEach((it, i) => out.push(blockText(it, indent + "  ").replace(/^\s*/, indent + (b.ordered ? `${i + 1}. ` : "- ")))); break;
      case "quote": out.push(blockText(b.c, indent + "> ")); break;
      case "table": out.push([b.head, ...b.rows].map((r) => indent + "| " + r.map(inlineText).join(" | ") + " |").join("\n")); break;
      case "callout": out.push(`${indent}[${b.kind}${b.title ? ": " + inlineText(b.title) : ""}]\n${blockText(b.c, indent + "  ")}`); break;
      case "example": out.push(`${indent}[example]\n${blockText(b.c, indent + "  ")}${b.solution ? `\n${indent}  ---\n${blockText(b.solution, indent + "  ")}` : ""}`); break;
      case "think": out.push(`${indent}[think]\n${blockText(b.q, indent + "  ")}\n${indent}  ---\n${blockText(b.a, indent + "  ")}`); break;
      case "details": out.push(`${indent}[details: ${inlineText(b.title)}]\n${blockText(b.c, indent + "  ")}`); break;
      case "step": out.push(`${indent}[step: ${inlineText(b.title)}]\n${blockText(b.c, indent + "  ")}`); break;
      case "widget": out.push(`${indent}[widget ${b.name}]`); break;
      case "figure": out.push(`${indent}[figure]`); break;
      case "measure": out.push(`${indent}[measure ${b.label}]`); break;
      case "code-step":
        out.push(`${indent}[code-step ${b.id}${b.uses.length ? ` uses ${b.uses.map((u) => u.names.join(", ")).join("; ")}` : ""}]`);
        out.push(b.starter.trimEnd().split("\n").map((l) => indent + "    " + l).join("\n"));
        for (const c of b.checks) out.push(`${indent}  check: ${inlineText(c.name)}`);
        break;
      default: break;
    }
  }
  return out.join("\n");
}
