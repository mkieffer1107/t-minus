# check-electronics-3

Lessons: `transistors-bjt`, `transistors-mosfet`, `lab-transistor-switch`, `opamps`. Each was solved blind with `--n 2` before its file or the author's log was opened. After the changes each lesson has 0 errors and 0 warnings, `try.ts` has nothing to fix, voice 0 flags, spelling clean, and `arith.ts` is clean on the new problems.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| transistors-bjt | 21 | 0 |
| transistors-mosfet | 17 | 0 |
| lab-transistor-switch | 13 | 0 |
| opamps | 19 | 0 |

No answer key was wrong. (Written problems aren't in the count. My answers to them met their rubrics.) Shortcuts were counted over 600 variants.

## transistors-bjt

- Nothing changed. `heater-or-transistor` has the answer 0 in 51% of the variants.

## transistors-mosfet

- `pick-the-part`: part 2 won in 60%, so always taking the part quoted at a low gate voltage was right too often. Its 30 mΩ choice is gone, and it now wins in 48%. Reading either resistance straight off the table never gives an accepted answer.
- `gate-draws-nothing`: the pin's pulse is now written as 0.033 A, or 33 mA.
- `more-in-parallel`: a reader who leaves n as a fraction is accepted in 94% of the variants, because the heat hardly differs. Harmless, so left.

## lab-transistor-switch

- Steps, warnings, bench cards and measurements were compared with HEAD by script: identical. The stop comes after the last step, so it hides no safety text.
- `predict-the-meter`: saturated in only 32%, so assuming the active region was right in 68%. With a 56 kΩ choice added it's 47% saturated. The solution read confusingly when the transistor was saturated (a drop larger than the volts available, with no comment). It now uses that as the test.
- `number-for-the-sketch`: the stall current was the limit in 67%. Winding resistances changed from 2 to 5 Ω to 2.5 to 6 Ω, and now it's 48%.

## opamps

- `stuck-high`: in some "dead" variants the two inputs were only 3 mV apart, which an ordinary input offset can explain, and this lesson teaches offset. They are now always more than 8 mV apart. The answer is 0 in 43%.
- `trips-and-comes-back`: "any more" is now "anymore", as the rulings ask.

## Numbers written from memory

- β falling 0.5% per °C, and a battery's resistance in the cold at 2 to 3 times the warm value: I searched and found no source that gives either figure for these parts. A review gives charge-transfer resistance rising 2 to 4 times from 25 to −20 °C, which is the same order. Both prompts state the figure as belonging to that transistor or that battery, so the answers don't depend on it.
- K/W of the packages: the search gave about 90 to 100 K/W for an SO-8, so the 40 to 60 K/W in `pick-the-part` means a better-cooled package. The prompt says "on this board" and names no package. The 60 K/W for a TO-220 in `forgotten-diode` is in the solution only, with "about". I didn't find a source for it.
- Dead times: not confirmed. The prompt gives them.

## Doubts

- `read-a-milliohm`: the last part's answer is 2 resistors in about 70% of the variants.
