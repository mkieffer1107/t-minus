# check-structures-3: vibrations-modes, fatigue-fracture, mechanisms

Solved blind, two variants of every new problem and every formula stop, before opening the files. 57 of 58 checked answers agreed at the first try. No answer key was wrong. The written problems were worked by hand too, and their numbers hold. All three lessons end with 0 errors, 0 warnings, 0 voice flags, nothing for `try.ts` to fix, and `arith.ts` clean on the new problems. Stated minutes match the rule.

## vibrations-modes: 18 agreed, 1 differed

- First stop (ω₀ from its units): I answered √(EI/mL⁴), taking m as mass per meter. The key, √(EI/mL³), is right, because the line above the stop calls m the mass. But the section before it works in mass per meter (μ) throughout, so it's an easy slip. The question now says m is the mass of the whole beam, and there's a reply to the L⁴ answer.
- `covered-by-test`: "the level it was tested at over the level your rule asks for" could be read as a ratio in g, which is the square root of the key. It now asks for levels in g²/Hz.
- `covered-by-test`: 62% of variants come out below 1, and the supplier's own comparison says "covered" in all of them, so the shortcut fails often enough.
- `slosh-and-bending`: the throttle answer runs from 50 to 83%, which engines can do.

## fatigue-fracture: 20 agreed, 0 differed

- The objective on leak before break said "explain why that's wanted", which no problem in the practice asks. It now names what `stronger-alloy` does ask, whether a stronger alloy makes the wall lighter.
- Decisions over 600 variants: `broken-strut` says "the loads group was right" in about half, `stronger-alloy` is negative in 55%, `when-to-look` in 50%.

## mechanisms: 19 agreed, 0 differed

- `mech-self`: both prompts offered explosive bolts "in place of pneumatic latches and pushers". Bolts let go and don't push, as the lesson itself says, so the swap made no sense. Now only the latches are replaced.
- Decisions over 600 variants: `worth-hot-staging` is negative in 48%, `how-high-when-it-quit` is 0 in 54%.

## Numbers the author had from memory

Four web searches (motor-case steel twice, Paris constants, booster nitrogen jets) confirmed none of the values. All are given as data in the prompts, for unnamed hardware, so no answer depends on them being typical, and I changed none.

- K_Ic of 90 to 110 for motor-case steel: not confirmed. A NASA report on Shuttle booster case materials does give a nominal yield strength of 1,380 MPa for the steels it looked at, and the highest proof stress in `what-the-proof-test-says` is 1,172 MPa, so the case stays below yield.
- Paris constants for aluminum: not confirmed.
- Thrust of a booster's nitrogen jets (1 to 4 kN a pair in `fins-or-jets`): not found.
- Not searched for: ripple frequencies in `pogo-or-ripple`, tail-off times in `let-go-when`, ring masses in `worth-hot-staging`.

## Doubts left

- `finish-the-pusher`: a few variants (short stroke, narrow bore, four pushers) need up to about 200 bar. High, but a gas bottle holds more than that.
- `stiffen-the-skin`: allowing for the mass of the added metal, 1.4 Hz takes about 21 mm and 35 t, where the solution has 20 mm and 32.6 t. The solution says it left that out, and the rubric's "about" and "roughly" cover both.
- Not looked at in a browser.
