# check-electronics-1

Five lessons checked: 88 answers worked blind (two variants of each new numeric problem and every stop). All 88 agreed with the key. The written problems were answered by hand and compared with their rubrics. Everything below was found by reading, by counting over 3,000 variants of the problems with a choice in them, and by looking up numbers.

All five end at 0 errors and 0 warnings, nothing to fix in `try.ts`, and `arith.ts` clean on every new numeric problem. `voice-lint.ts` gives 0 flags in four; `kirchhoff-dividers` keeps the two on "Current law (KCL)." and "Voltage law (KVL)." in the key box, which is old text and reads well.

## charge-voltage-current (16 agreed, 0 differed)

- `one-resistor-two-limits`: ignoring the heat gave the right answer in 53% of the variants. Two of the three cases now start at 4.5 mA, and it's right in 46%.

## lab-bench-basics (16 agreed, 0 differed)

- Steps, warnings, measurements and headings compared with HEAD by script: identical. Neither stop comes before a step or a warning in its section.
- `beacon-till-morning`: the LED's own 20 mA limit decided in only 28% of the variants, so a reader who forgot it was right 74% of the time. The charge left is now 50 to 150 mAh. Each limit decides in about half; forgetting the 20 mA passes in 57%, forgetting the battery in 48%.
- `take-the-meter-out`, part 2: the solution judged whether the part was in tolerance, and the question now asks. The solution also said the uncorrected error "is enough to throw a good part away", which is so in 55% of the variants. It now says it can be.
- `zero-milliamps`: "many amps" and "several amps" were too much for a single cell across an ohm, and a good fuse doesn't read "a few ohms at most" on every meter. Both softened, and it says to look in the manual.

## kirchhoff-dividers (17 agreed, 0 differed)

- `missing-milliamps`: with no leak, the solution called a few milliamps "unaccounted for" and then gave 0 W. Reworded.

## circuit-analysis (20 agreed, 0 differed)

- `how-many-servos`, part 3: **a misleading prompt**. The answer is 5, 6 or 7 in 51% of the variants, and the lesson says this rocket has four servos, so a careful reader could fairly answer 4. The prompt now says to go by what the pack can stand, even if that's more servos than the rocket has, and asks how many could stall "without resetting the computer".

## capacitors-rc (19 agreed, 0 differed)

- The `summary` said that the pair takes "a time RC to respond", which gave away part of the first stop. Now "take time to respond".
- `worn-out-capacitor`: the solution decided whether to replace the part, and the question now asks. For a healthy one it said "as good as new", which a discharge test can't show (the series resistance rises with age too). It now speaks only of the capacitance.

## Numbers looked up

- 9 V battery, 1.5 to 2.2 Ω inside: makers' sheets give 1.7 to 1.8 Ω at 1 kHz. Fine.
- Thermistor in `widest-swing`: 32.56 kΩ at 0 °C is confirmed for a common 10 kΩ part. The other values fit such a part, but I didn't find a full table to compare with.
- Minimum current of a switch contact: sources run from about 1 mA to 100 mA depending on the switch. The prompt gives its value as the maker's, so it stands.
- What a good meter fuse reads: I couldn't confirm a figure for a particular meter. That some read more than a few ohms is from memory, and the text is hedged.

## Doubts left

- The lab has six practice problems. `led-troubleshoot` could be a seventh, but it overlaps `dim-led` and `zero-milliamps`, so I left it out.
- `regulator-holdup`: forgetting the tolerance passes in 38%, and using the starting current throughout in 35%, because the answer is rounded to a stock size.
- The winch's heat limit and the reset thresholds are the author's round figures. They read as each problem's own supposition.
