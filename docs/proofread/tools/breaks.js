(() => {
  const out = { punct: [], open: [], unit: [], value: [] };
  const rectOf = (node, a, b) => { const r = document.createRange(); r.setStart(node, a); r.setEnd(node, b); const q = r.getClientRects(); return q.length ? q[0] : null; };
  for (const m of document.querySelectorAll(".math-inline")) {
    const box = [...m.querySelectorAll(".katex-html > .katex-base")]; if (!box.length) continue;
    const first = box[0].getBoundingClientRect(), last = box[box.length - 1].getBoundingClientRect();
    if (!last.width) continue;
    let n = m.nextSibling; if (n && n.nodeType === 3 && /^[,.;:!?)\]”’%°]/.test(n.data)) { const r = rectOf(n, 0, 1); if (r && r.left < last.left && r.top > last.bottom - 4) out.punct.push((m.previousSibling?.data ?? "").slice(-25) + "[$]" + n.data.slice(0, 20)); }
    n = m.previousSibling; if (n && n.nodeType === 3 && /[(\[“]$/.test(n.data)) { const r = rectOf(n, n.data.length - 1, n.data.length); if (r && r.left > first.left && r.bottom < first.top + 4) out.open.push(n.data.slice(-25) + "[$]"); }
  }
  const w = document.createTreeWalker(document.querySelector("main") ?? document.body, NodeFilter.SHOW_TEXT);
  const re = /\d (?=(?:km\/s|m\/s|km|mm|cm|µm|nm|m|kg|g|t|N|kN|MN|Pa|kPa|MPa|GPa|bar|psi|K|°C|W|kW|MW|V|mV|A|mA|Ω|kΩ|MΩ|Hz|kHz|MHz|GHz|s|ms|µs|h|min|dB|dBW|dBm|J|kJ|MJ|AU|percent|hours|minutes|seconds|days|years)\b)/g;
  while (w.nextNode()) { const t = w.currentNode; for (const m of t.data.matchAll(re)) { const a = rectOf(t, m.index, m.index + 1), b = rectOf(t, m.index + 2, m.index + 3); if (a && b && b.top > a.top + 8) out.unit.push(t.data.slice(Math.max(0, m.index - 12), m.index + 12)); }
    // A symbol on one line and its value on the next ("σ" / "= 2 km").
    for (const m of t.data.matchAll(/(?<=(?:^|[\s(])\p{L}{1,2}) (?=[≈≤≥<>=] [\d−])/gu)) { const a = rectOf(t, m.index - 1, m.index), b = rectOf(t, m.index + 1, m.index + 2); if (a && b && b.top > a.top + 8) out.value.push(t.data.slice(Math.max(0, m.index - 12), m.index + 12)); } }
  return JSON.stringify({ punct: out.punct.length, open: out.open.length, unit: out.unit.length, value: out.value.length, ex: [out.punct.slice(0, 4), out.open.slice(0, 3), out.unit.slice(0, 5), out.value.slice(0, 5)] });
})()
