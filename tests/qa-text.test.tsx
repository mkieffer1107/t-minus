/**
 * How glossary names and aliases are printed: a name that opens a sentence gets its capital,
 * and an alias that is a symbol typed as plain text ("I_sp") is typeset. And how CO₂ and 10⁻⁶ are.
 */
import { describe, expect, test } from "bun:test";
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { hasEquation, opensSentence, sentenceCase } from "../src/app/content/sentence";
import { aliasTex, Remark } from "../src/app/content/Tex";
import type { Inline } from "../src/core/types";

const text = (v: string): Inline => ({ t: "text", v });
const ref: Inline = { t: "term", id: "hot-staging", c: [] };

describe("a glossary link with no text of its own", () => {
  test("opens a sentence at the start of a paragraph and after a full stop, and nowhere else", () => {
    expect(opensSentence([ref, text(", which Starship uses, is simple.")], 0, true)).toBe(true);
    expect(opensSentence([text("That costs mass. "), ref, text(" avoids it.")], 1, true)).toBe(true);
    expect(opensSentence([text("Is it worth it? "), ref], 1, true)).toBe(true);
    expect(opensSentence([text('He called it "the last resort." '), ref], 1, true)).toBe(true);
    expect(opensSentence([text("Starship uses "), ref, text(".")], 1, true)).toBe(false);
    expect(opensSentence([text("There are other ways, e.g. "), ref], 1, true)).toBe(false);
    expect(opensSentence([text("The loss is 1.5 km/s: "), ref], 1, true)).toBe(false);
  });

  test("inside bold or italic text, it opens a sentence only if that text does", () => {
    // "**[[hot-staging]]** is next." and "We use *[[hot-staging]]*."
    expect(opensSentence([ref], 0, opensSentence([{ t: "strong", c: [ref] }, text(" is next.")], 0, true))).toBe(true);
    expect(opensSentence([ref], 0, opensSentence([text("We use "), { t: "em", c: [ref] }], 1, true))).toBe(false);
  });

  test("the name gets a capital unless it is written small on purpose or already has one", () => {
    expect(sentenceCase("hot staging")).toBe("Hot staging");
    expect(sentenceCase("entry, descent and landing")).toBe("Entry, descent and landing");
    expect(sentenceCase("g-load")).toBe("g-load");
    expect(sentenceCase("pn junction")).toBe("pn junction");
    expect(sentenceCase("UART")).toBe("UART");
  });
});

describe("glossary aliases that are symbols", () => {
  test("are turned into formulas", () => {
    expect(aliasTex("I_sp")).toBe("I_{sp}");
    expect(aliasTex("I_sp,vac")).toBe("I_{sp,vac}");
    expect(aliasTex("v_esc")).toBe("v_{\\text{esc}}");
    expect(aliasTex("omega_n")).toBe("\\omega_{n}");
    expect(aliasTex("A_e/A_t")).toBe("A_{e}/A_{t}");
    expect(aliasTex("R_DS(on)")).toBe("R_{DS(on)}");
    expect(aliasTex("C_Nα")).toBe("C_{Nα}");
    expect(aliasTex("r = a p^n")).toBe("r = a p^{n}");
  });

  test("ordinary names are left alone", () => {
    for (const a of ["Isp", "exhaust velocity", "Δv", "delta-v", "$C_F$"]) expect(aliasTex(a)).toBeNull();
  });
});

describe("a remark on an answer", () => {
  test("its symbols are typeset, and the words around them stay words", () => {
    const html = renderToStaticMarkup(createElement(Remark, { v: "That's ζω_n. Multiply by K_d, in 1/s²." }));
    expect(html.match(/class="math-inline"/g)).toHaveLength(2);
    const shown = html.replace(/<annotation.*?<\/annotation>/g, "");
    expect(shown).not.toContain("_");
    expect(shown).toContain("That&#x27;s ");
    expect(renderToStaticMarkup(createElement(Remark, { v: "Not that. Try again." }))).toBe("Not that. Try again.");
  });
});

describe("subscripts and superscripts typed as characters", () => {
  test("those the text font lacks are set from its own figures (CO₂ used to read CO2); the rest stay as they are", async () => {
    const { typeset } = await import("../src/app/content/typeset");
    const html = (s: string) => renderToStaticMarkup(createElement("p", null, typeset(s)));
    expect(html("carbon to CO₂ and N₂O₄.")).toBe('<p>carbon to CO<sub class="fig">2</sub> and N<sub class="fig">2</sub>O<sub class="fig">4</sub>.</p>');
    expect(html("a gain of 10⁵ and 10⁻¹²")).toBe('<p>a gain of 10<sup class="fig">5</sup> and 10<sup class="fig">\u221212</sup></p>');
    expect(typeset("a density in kg/m³ and an area in m²")).toBe("a density in kg/m³ and an area in m²");
    expect(html("5 m² at 10⁶ Pa")).toBe('<p>5\u00a0m² at 10<sup class="fig">6</sup> Pa</p>');
  });

  test("an opening bracket or quotation mark is held to the formula after it, and nothing else is", async () => {
    const { opening } = await import("../src/app/content/typeset");
    expect(opening("The mass is small (", "m")).toBe("(");
    expect(opening('He wrote "', "m")).toBe('"');
    expect(opening("(", "m")).toBe("(");
    expect(opening('He called it "small" (', "m")).toBe("(");
    expect(opening('so called "small"', "m")).toBe(""); // a closing mark
    expect(opening("a function f(", "m")).toBe(""); // not after a letter
    expect(opening("The mass is ", "m")).toBe("");
    // The left side of an equation of which only the rest is a formula goes with it.
    expect(opening("The receiver reports HDOP ", "= 2.4")).toBe("HDOP ");
    expect(opening("a real part ", "\\approx 0")).toBe("part ");
    expect(opening("The mass is ", "\\left(a + b\\right)")).toBe("");
  });

  test("a number keeps its unit on the same line, and only its unit", async () => {
    const { typeset } = await import("../src/app/content/typeset");
    const glued = (s: string) => String(typeset(s)).replaceAll("\u00a0", "_");
    expect(glued("550 km up at 7.6 km/s, 2,700 kg/m³, 32.00 g of oxygen, 500 °C, 9.81 m/s²")).toBe("550_km up at 7.6_km/s, 2,700_kg/m³, 32.00_g of oxygen, 500_°C, 9.81_m/s²");
    expect(glued("100 nF, 5 mΩ, 21.1 dBK, 51 dB-Hz")).toStartWith("100_nF, 5_mΩ, 21.1_dBK, 51_dB");
    expect(glued("4.5 minutes, 3 satellites, 12 men, 2 Kelvin, 30 tanks, stage 2 at 40%")).toBe("4.5 minutes, 3 satellites, 12 men, 2 Kelvin, 30 tanks, stage 2 at 40%");
    expect(String(typeset(" ms of lag, 5 V", true)).replaceAll("\u00a0", "_")).toBe("_ms of lag, 5_V"); // after "$\\tau = 40$"
    expect(glued("30 mW, 750 mAh, 6 N·m/rad, 15 µrad, 36,000 rpm, 200 °/s, 9600 baud, 2 radars, 3 rad")).toBe("30_mW, 750_mAh, 6_N·m/rad, 15_µrad, 36,000_rpm, 200_°/s, 9600_baud, 2 radars, 3_rad");
    expect(glued(" ms of lag")).toBe(" ms of lag");
    expect(glued("≈ 5, > −3 dB, at 34.7° N, 90° North of it, x = y")).toBe("≈_5, >_−3_dB, at 34.7°_N, 90° North of it, x = y");
    expect(glued("noise σ = 2 km, (K = 4), HDOP = 2.4, a margin = 3 dB, (|θ| > 45°)")).toBe("noise σ_=_2_km, (K_=_4), HDOP_=_2.4, a margin =_3_dB, (|θ|_>_45°)");
  });

  test("a line does not end at a hyphen with a stub beside it, but may at others", async () => {
    const { typeset } = await import("../src/app/content/typeset");
    const held = (s: string) => String(typeset(s)).replaceAll("-\u2060", "=");
    expect(held("X-band, Ku-band, S-turns, dB-Hz, RS-25, TEA-TEB, S-IVB, 8-bit, Max-Q, start-up, re-entry")).toBe("X=band, Ku=band, S=turns, dB=Hz, RS=25, TEA=TEB, S=IVB, 8=bit, Max=Q, start=up, re=entry");
    expect(held("a two-stage rocket, off-the-shelf parts, LOX-RP-1, 100-kilometer")).toBe("a two-stage rocket, off-the-shelf parts, LOX=RP=1, 100=kilometer");
    expect(held("a gap - like this, and -5 alone")).toBe("a gap - like this, and -5 alone");
    expect(held("thrust-to-weight, state-of-the-art")).toBe("thrust=to-weight, state=of-the-art");
  });

  test("the end of a word begun by a formula is held to it", async () => {
    const { closing } = await import("../src/app/content/typeset");
    expect(closing("-axis points north")).toBe("-axis");
    expect(closing("-th term")).toBe("-th");
    expect(closing(" - axis")).toBe("");
    expect(closing(", so")).toBe("");
  });

  test("what a text gives up to the formulas beside it is never given to both", async () => {
    const { lent } = await import("../src/app/content/typeset");
    const math = (v: string): Inline => ({ t: "math", v });
    expect(lent([text("reports HDOP "), math("= 2.4")], 0)).toEqual(["", "HDOP "]);
    expect(lent([math("x"), text("-axis is "), math("\\approx 5")], 1)).toEqual(["-axis", "is "]);
    expect(lent([math("a"), text("-axis "), math("= 5")], 1)).toEqual(["-axis", ""]);
    expect(lent([math("m"), text(" ("), math("n")], 1)).toEqual(["", "("]);
    expect(lent([text("The mass is "), ref], 0)).toEqual(["", ""]);
    expect(lent([math("m")], 1)).toEqual(["", ""]);
  });
});

describe("the note under an interactive figure", () => {
  test("is set like the text of a lesson, through its tags and past its values, and a component's own text is left alone", async () => {
    const { typesetNote } = await import("../src/app/content/typeset");
    const Tex = ({ children }: { children: string }) => createElement("i", null, children);
    const note = createElement(
      Fragment,
      null,
      "It enters at ", 120, " km with 5 kg/m² of ", createElement("b", null, "CO₂ at 3 bar"), " and ", createElement(Tex, null, "t = 40"), " s later",
    );
    const html = renderToStaticMarkup(createElement("p", null, typesetNote(note))).replaceAll("\u00a0", "_");
    expect(html).toBe('<p>It enters at 120_km with 5_kg/m² of <b>CO<sub class="fig">2</sub> at 3_bar</b> and <i>t = 40</i>_s later</p>');
  });

  test("may be plain text, one element or nothing", async () => {
    const { typesetNote } = await import("../src/app/content/typeset");
    expect(typesetNote("5 kN")).toBe("5\u00a0kN");
    expect(renderToStaticMarkup(createElement("p", null, typesetNote(createElement("b", null, "5 kN"))))).toBe("<p><b>5\u00a0kN</b></p>");
    expect(typesetNote(undefined)).toBeUndefined();
    expect(typesetNote(false)).toBe(false);
  });
});

describe("glossary cards in a lesson that derives the formula", () => {
  test("a definition counts as giving the formula away when it states an equation, inline or on its own line", () => {
    const p = (v: string) => [{ t: "p", c: [{ t: "text", v: "The gain is " }, { t: "strong", c: [{ t: "math", v }] }] }];
    expect(hasEquation(p("\\Delta v = v_e \\ln(m_0/m_f)"))).toBe(true);
    expect(hasEquation([{ t: "math", v: "F \\approx \\dot m v_e" }])).toBe(true);
    expect(hasEquation(p("\\Delta v"))).toBe(false);
    expect(hasEquation([{ t: "p", c: [{ t: "text", v: "a = b" }] }])).toBe(false);
  });
});
