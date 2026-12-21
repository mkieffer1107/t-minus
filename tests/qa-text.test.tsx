/**
 * How glossary names and aliases are printed: a name that opens a sentence gets its capital,
 * and an alias that is a symbol typed as plain text ("I_sp") is typeset. And how CO₂ and 10⁻⁶ are.
 */
import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { opensSentence, sentenceCase } from "../src/app/content/sentence";
import { aliasTex } from "../src/app/content/Tex";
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
    expect(opening("The mass is small (")).toBe("(");
    expect(opening('He wrote "')).toBe('"');
    expect(opening("(")).toBe("(");
    expect(opening('He called it "small" (')).toBe("(");
    expect(opening('so called "small"')).toBe(""); // a closing mark
    expect(opening("a function f(")).toBe(""); // not after a letter
    expect(opening("The mass is ")).toBe("");
  });

  test("a number keeps its unit on the same line, and only its unit", async () => {
    const { typeset } = await import("../src/app/content/typeset");
    const glued = (s: string) => String(typeset(s)).replaceAll("\u00a0", "_");
    expect(glued("550 km up at 7.6 km/s, 2,700 kg/m³, 32.00 g of oxygen, 500 °C, 9.81 m/s²")).toBe("550_km up at 7.6_km/s, 2,700_kg/m³, 32.00_g of oxygen, 500_°C, 9.81_m/s²");
    expect(glued("4.5 minutes, 3 satellites, 12 men, 2 Kelvin, 30 tanks, stage 2 at 40%")).toBe("4.5 minutes, 3 satellites, 12 men, 2 Kelvin, 30 tanks, stage 2 at 40%");
  });
});
