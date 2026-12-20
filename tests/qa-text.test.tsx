/**
 * How glossary names and aliases are printed: a name that opens a sentence gets its capital,
 * and an alias that is a symbol typed as plain text ("I_sp") is typeset.
 */
import { describe, expect, test } from "bun:test";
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
