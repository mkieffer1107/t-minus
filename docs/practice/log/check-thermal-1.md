# Check of thermal-1: heat-transfer modes, thermal circuits, radiative balance

Two variants of every new problem and every stop, solved from the prompts alone before the lesson files were opened: 62 answers, 62 agreed, 0 differed. No wrong answer key. After the edits all three pass `check` (0 errors, 0 warnings), `try.ts` has nothing to fix, `voice-lint.ts` is at 0 flags, `arith.ts` is clean on the new problems, and the same blind answers still agree. The three written problems (`shiny-box`, `insulate-to-chill`, `lamp-test`) aren't in that count; I compared them with their rubrics by hand and they agree.

## heat-transfer-modes (20 agreed, 0 differed)

- The first objective said "the heat through a wall goes as 1/L", and objectives are shown at the top of the page, so it gave away the first stop. Now "work out how the heat through a wall depends on its thickness".

## thermal-circuits (23 agreed, 0 differed)

- `insulate-to-chill`: it asked for the heat going into the oxygen, and the numbers for that were only in the worked example, which the reader can't see from the practice. The prompt now gives the pipe, the temperatures and h. The solution shows where 59 W/K and 203 K come from.
- `strap`: now says that the frame is the only place the heat can go.
- `foam-two-limits`: forgetting the air film was accepted in 52% of variants, because the film is thin next to the foam. Tolerance cut from 3% to 2%, which brings it to 44% (nearly all of them variants where the ice decides, so the film's share doesn't matter).

## radiation-space (19 agreed, 0 differed)

- `which-face`: the prompt gave two values of α and didn't say which one the saving was wanted for. I guessed the old one, and somebody who took the new one would have had a fair complaint. It now asks for the saving "on the day that decides its size". Which α that is remains the reader's decision.
- `six-years-on`: the panel had "an insulated back" and was also heated from behind. It now takes heat from the electronics and radiates from its front face only. The method also needs the electronics to run steadily through each test, and the prompt now says they did.
- `lamp-test`: stands in the section before the one that gives the solar constant, and needs it. The prompt now gives it.

## Shortcuts counted (600 variants each)

- `six-years-on`, answering 0 without working: accepted in 51%. That's at the limit. I left it, since a tilt the other way would make "it's the paint" the safe guess.
- `eclipse-heater`, answering 0: 24%.
- `which-face`, using the α when new: right sign in 79%, accepted in 0% because the size is asked for.
- `coolant-lost`: negative in 59%, and the size is asked for.

## Numbers from memory

- Conductivities averaged from 90 to 300 K, worked out from NIST's published fits: 5.55 W/(m·K) for Ti-6Al-4V (the problem has 5.5) and 12.4 for 304 stainless (the problem has 12, for cold-rolled stainless; I didn't check 301 separately).
- White paint at α = 0.45 at end of life agrees with a design value in a NASA report. I didn't find a source for the five-year figures for mirror tiles (0.2) and anodized aluminum (0.7), or look one up for the orbit averages. The prompts give all of them as this satellite's own numbers.
- Yield strengths and moduli match the stress-strain table.

## Left as it is

- `thermal-circuits` needs `stress-strain`, and `radiation-space` needs `thermal-circuits`, without having them as prerequisites. Both come earlier in the course and the solutions link to them.
- `h-radiation` and `sphere-expression` repeat a stop. Neither is in a practice list.
