// Generates content/03-propulsion/figures/injection-ignition-elements.svg
import { writeFileSync } from "node:fs";

const out = [];
const f = (n) => Math.round(n * 10) / 10;
const P = (s) => out.push("  " + s);

// a liquid jet as a filled strip from (x1,y1) to (x2,y2), width w
function jet(x1, y1, x2, y2, w, cls, taper = 1) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
  const nx = -dy / L, ny = dx / L, h1 = w / 2, h2 = (w * taper) / 2;
  P(`<polygon points="${f(x1 + nx * h1)},${f(y1 + ny * h1)} ${f(x2 + nx * h2)},${f(y2 + ny * h2)} ${f(x2 - nx * h2)},${f(y2 - ny * h2)} ${f(x1 - nx * h1)},${f(y1 - ny * h1)}" class="${cls}"/>`);
}
// droplets scattered in a wedge from apex, opening downward
function spray(ax, ay, len, half, n, clsList, rmax = 1.9, skew = 0) {
  let seed = Math.round(ax * 7 + ay * 13);
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) {
    const t = 0.12 + 0.88 * rnd();
    const s = (rnd() * 2 - 1) * half * t;
    const x = ax + s + skew * t * len;
    const y = ay + t * len;
    const r = rmax * (1 - 0.55 * t);
    P(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" class="${clsList[i % clsList.length]}"/>`);
  }
}
function plate(x0, y0, gaps) {
  // hatched plate with orifice gaps drawn as paper rectangles
  P(`<rect x="${x0 + 12}" y="${y0 + 40}" width="196" height="18" fill="url(#iie-hatch)"/>`);
  P(`<rect x="${x0 + 12}" y="${y0 + 40}" width="196" height="18" class="ink"/>`);
  for (const [gx, gw] of gaps) P(`<rect x="${f(x0 + gx - gw / 2)}" y="${y0 + 40.7}" width="${gw}" height="16.6" class="paper"/>`);
}
function title(x0, y0, t) { P(`<text x="${x0 + 12}" y="${y0 + 16}" class="tag">${t}</text>`); }
function caption(x0, y0, a, b) {
  P(`<text x="${x0 + 110}" y="${y0 + 190}" text-anchor="middle">${a}</text>`);
  P(`<text x="${x0 + 110}" y="${y0 + 206}" text-anchor="middle" class="quiet">${b}</text>`);
}
const F = "f1", O = "f2";

out.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 440">`);
out.push(`  <title>Six kinds of injector element in section, each with the injector plate across the top and the chamber below. Showerhead: parallel jets of fuel and oxidizer that hardly mix. Like doublet: two fuel jets meet and two oxidizer jets meet, each pair spreading into a fan of droplets (the F-1). Unlike doublet: a fuel jet and an oxidizer jet meet head-on. Shear coaxial: a slow core of liquid oxygen stripped into droplets by fast fuel gas flowing around it (J-2, RS-25). Swirl coaxial: liquid fuel swirling in a ring leaves as a cone-shaped sheet around a core of oxidizer-rich gas (RD-170, RD-180). Pintle: a central post sprays one propellant sideways through a falling sheet of the other (Apollo lunar module descent engine, Merlin).</title>`);
out.push(`  <defs>
    <pattern id="iie-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" class="faint"/></pattern>
    <marker id="iie-a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" class="f1"/></marker>
    <marker id="iie-a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" class="f2"/></marker>
  </defs>`);

// ---------- A: showerhead ----------
{
  const x0 = 0, y0 = 0;
  title(x0, y0, "showerhead");
  const xs = [50, 90, 130, 170];
  plate(x0, y0, xs.map((x) => [x, 5]));
  xs.forEach((x, i) => {
    const c = i % 2 ? O : F;
    jet(x0 + x, y0 + 41, x0 + x, y0 + 128, 4, c, 0.9);
    spray(x0 + x, y0 + 128, 44, 7, 9, [c], 1.7);
  });
  P(`<text x="${x0 + 50}" y="${y0 + 33}" text-anchor="middle" class="t1">fuel</text>`);
  P(`<text x="${x0 + 100}" y="${y0 + 33}" text-anchor="middle" class="t2">oxidizer</text>`);
  caption(x0, y0, "parallel jets that barely mix", "early engines");
}
// ---------- B: like doublet ----------
{
  const x0 = 230, y0 = 0;
  title(x0, y0, "like doublet");
  const pairs = [[65, F], [155, O]];
  const gaps = [];
  for (const [cx] of pairs) gaps.push([cx - 31, 6], [cx + 31, 6]);
  plate(x0, y0, gaps);
  for (const [cx, c] of pairs) {
    jet(x0 + cx - 35, y0 + 40, x0 + cx, y0 + 100, 4, c);
    jet(x0 + cx + 35, y0 + 40, x0 + cx, y0 + 100, 4, c);
    spray(x0 + cx, y0 + 100, 72, 13, 22, [c], 1.9);
  }
  P(`<text x="${x0 + 27}" y="${y0 + 33}" class="t1">fuel</text>`);
  P(`<text x="${x0 + 131}" y="${y0 + 33}" class="t2">oxidizer</text>`);
  caption(x0, y0, "fuel on fuel, oxidizer on oxidizer", "F-1");
}
// ---------- C: unlike doublet ----------
{
  const x0 = 460, y0 = 0;
  title(x0, y0, "unlike doublet");
  plate(x0, y0, [[72, 6], [133, 6]]);
  jet(x0 + 68, y0 + 40, x0 + 110, y0 + 104, 4, F);
  jet(x0 + 136, y0 + 40, x0 + 110, y0 + 104, 5, O);
  spray(x0 + 110, y0 + 104, 70, 16, 26, [F, O], 1.9);
  P(`<text x="${x0 + 50}" y="${y0 + 33}" class="t1">fuel</text>`);
  P(`<text x="${x0 + 132}" y="${y0 + 33}" class="t2">oxidizer</text>`);
  caption(x0, y0, "a fuel jet meets an oxidizer jet", "many small thrusters");
}
// ---------- D: shear coaxial ----------
{
  const x0 = 0, y0 = 220;
  title(x0, y0, "shear coaxial");
  plate(x0, y0, [[110, 36]]);
  // the post (walls) and sleeve
  P(`<rect x="${x0 + 99}" y="${y0 + 22}" width="3" height="38" class="solid"/>`);
  P(`<rect x="${x0 + 118}" y="${y0 + 22}" width="3" height="38" class="solid"/>`);
  // liquid oxygen core, tapering, with ligaments
  P(`<polygon points="${x0 + 102},${y0 + 30} ${x0 + 118},${y0 + 30} ${x0 + 118},${y0 + 62} ${x0 + 113},${y0 + 108} ${x0 + 110},${y0 + 122} ${x0 + 107},${y0 + 108} ${x0 + 102},${y0 + 62}" class="${O}"/>`);
  spray(x0 + 110, y0 + 80, 82, 22, 26, [O], 1.8);
  // fuel gas streaming past on both sides
  P(`<polyline points="${x0 + 94},${y0 + 26} ${x0 + 94},${y0 + 62} ${x0 + 88},${y0 + 150}" class="ink c1" marker-end="url(#iie-a1)"/>`);
  P(`<polyline points="${x0 + 126},${y0 + 26} ${x0 + 126},${y0 + 62} ${x0 + 132},${y0 + 150}" class="ink c1" marker-end="url(#iie-a1)"/>`);
  P(`<text x="${x0 + 136}" y="${y0 + 33}" class="t1">fuel gas, fast</text>`);
  P(`<text x="${x0 + 84}" y="${y0 + 33}" text-anchor="end" class="t2">liquid oxygen</text>`);
  caption(x0, y0, "fast gas strips a slow liquid core", "J-2, RS-25");
}
// ---------- E: swirl coaxial ----------
{
  const x0 = 230, y0 = 220;
  title(x0, y0, "swirl coaxial");
  plate(x0, y0, [[110, 40]]);
  P(`<rect x="${x0 + 100}" y="${y0 + 22}" width="3" height="38" class="solid"/>`);
  P(`<rect x="${x0 + 117}" y="${y0 + 22}" width="3" height="38" class="solid"/>`);
  // gas core
  P(`<line x1="${x0 + 110}" y1="${y0 + 24}" x2="${x0 + 110}" y2="${y0 + 150}" class="ink c2" marker-end="url(#iie-a2)"/>`);
  // conical liquid sheet from the annulus lip, then droplets
  P(`<polygon points="${x0 + 92},${y0 + 58} ${x0 + 96},${y0 + 58} ${x0 + 68},${y0 + 112} ${x0 + 62},${y0 + 112}" class="${F}"/>`);
  P(`<polygon points="${x0 + 124},${y0 + 58} ${x0 + 128},${y0 + 58} ${x0 + 158},${y0 + 112} ${x0 + 152},${y0 + 112}" class="${F}"/>`);
  spray(x0 + 64, y0 + 112, 50, 9, 12, [F], 1.8, -0.35);
  spray(x0 + 156, y0 + 112, 50, 9, 12, [F], 1.8, 0.35);
  // swirl: a small ellipse with an arrow, around the annulus above the plate
  P(`<path d="M${x0 + 124},${y0 + 30} A16,5 0 1 1 ${x0 + 96},${y0 + 30}" class="thin c1" marker-end="url(#iie-a1)"/>`);
  P(`<text x="${x0 + 140}" y="${y0 + 33}" class="t1">liquid fuel,</text>`);
  P(`<text x="${x0 + 140}" y="${y0 + 46}" class="t1">swirling</text>`);
  P(`<text x="${x0 + 80}" y="${y0 + 33}" text-anchor="end" class="t2">gas</text>`);
  caption(x0, y0, "a swirling sheet opens into a cone", "RD-170, RD-180");
}
// ---------- F: pintle ----------
{
  const x0 = 460, y0 = 220;
  title(x0, y0, "pintle");
  plate(x0, y0, [[110, 30]]);
  // the post, protruding into the chamber
  P(`<rect x="${x0 + 102}" y="${y0 + 22}" width="16" height="78" class="tone2 ink"/>`);
  P(`<line x1="${x0 + 110}" y1="${y0 + 24}" x2="${x0 + 110}" y2="${y0 + 84}" class="ink c2" marker-end="url(#iie-a2)"/>`);
  // radial jets out of slots near the tip
  jet(x0 + 102, y0 + 92, x0 + 58, y0 + 92, 4, O, 0.8);
  jet(x0 + 118, y0 + 92, x0 + 162, y0 + 92, 4, O, 0.8);
  // falling sheet of fuel along the post
  P(`<rect x="${x0 + 97}" y="${y0 + 41}" width="4" height="47" class="${F}"/>`);
  P(`<rect x="${x0 + 119}" y="${y0 + 41}" width="4" height="47" class="${F}"/>`);
  P(`<line x1="${x0 + 93}" y1="${y0 + 26}" x2="${x0 + 93}" y2="${y0 + 40}" class="ink c1"/>`);
  P(`<line x1="${x0 + 127}" y1="${y0 + 26}" x2="${x0 + 127}" y2="${y0 + 40}" class="ink c1"/>`);
  spray(x0 + 72, y0 + 98, 64, 14, 18, [F, O], 1.8, -0.4);
  spray(x0 + 148, y0 + 98, 64, 14, 18, [F, O], 1.8, 0.4);
  P(`<text x="${x0 + 132}" y="${y0 + 33}" class="t1">fuel sheet</text>`);
  P(`<text x="${x0 + 88}" y="${y0 + 33}" text-anchor="end" class="t2">oxidizer</text>`);
  caption(x0, y0, "a radial spray cuts a falling sheet", "LM descent engine, Merlin");
}
out.push(`  <text x="670" y="16" text-anchor="end" class="quiet">not to scale</text>`);
out.push(`</svg>`);
writeFileSync(process.argv[2], out.join("\n") + "\n");
