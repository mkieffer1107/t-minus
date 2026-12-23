# check-electronics-2

Four lessons checked. All 75 answers worked blind (two variants of each new problem that has one, and every stop) agreed with the key at the first try, so no key was wrong. What follows was found by reading the lessons and by running fresh solutions, and the likely wrong ones, over 800 variants. All four end at 0 errors and 0 warnings, nothing to fix in `try.ts`, 0 voice flags, and `arith.ts` clean on the new problems. Nothing was looked at in the browser.

## inductors-rlc (24 agreed, 0 differed)

- Nothing changed. The stops, their replies and the derivations were read line by line, and no derivation has been lost.
- `hot-plug`: 0 is the right answer in 35%, and leaving out the resistance already there is never accepted.

## ac-impedance-filters (16 agreed, 0 differed)

- `reads-low-on-the-board`: **the solution's conclusion was wrong.** It said that the loaded filter lets in noise it used to stop. Far above the corner the output noise is the same size as before, V/(ωRC), because R and C haven't changed. The signal has shrunk, so the noise grows when the software scales the signal back up. Rewritten. The answer was right.
- `finish-the-long-cable`: the solution called the corner "well above the signal" and the loss "a few percent" even when 10% was allowed and the corner was only twice the signal's frequency. It now prints the actual ratio.
- `minutes` 105 to 95, by `minutes.ts`.

## lab-rc-filters (16 agreed, 0 differed)

- Compared with HEAD by script: the four steps, the warning, the eight measurements, the wiring and the sketch are identical.
- `pin-or-part`: always answering 490 Hz was right in two thirds of the variants. Added a case where the pin is fast and the time constant is short as well; it's now right in 49%. One solution called a part 2.2 times too large "the next size up", which isn't so in E6; reworded.
- `tau-comes-out-short`: the prompt gave spells of 4 or 6 s as if they were in the lab's sketch, which has 5 s. It now says "your copy of the sketch. In this one…". It also said the reading "doesn't come anywhere near" when it was only 13% short; the spells are now at most 2.3 time constants, so it's at least 24% short.
- `finish-the-discharge`: answering with the capacitor's marking was accepted in 16%. Now 0%.
- The practice has six. Every objective is tested, and the problems left over are plug-ins or overlap `faster-or-finer`, so I didn't add a seventh.

## diodes (19 agreed, 0 differed)

- `tired-capacitor`: a careful reader who allowed for the capacitor recharging early got an answer up to 8% lower, outside the 4% tolerance, and at 75% that could change the verdict. The ripple is now under 6% of the output, the tolerance is 7%, and the capacitor is at 60% or less, or at 80% or more. That method is now accepted in every variant.
- `half-of-its-rating`: rounding to the nearest E12 value instead of down was right in 57%. Now 33%. The E12 values are printed in the prompt, as in charge-voltage-current.
- `two-batteries`: 0 was right in 53% by the author's count. Now 43%. The prompt says that the battery voltages are without a load.
- `ride-through`: the prompt said the dropout lasts "a few milliseconds" and then asked about 10 to 30 ms. It says "for a moment" now.
- `minutes` 105 to 90, by `minutes.ts`.

## Doubts

- Hardware numbers from the author's memory (coil resistance and inductance, cable capacitance and inductance, transducer output resistance, AC-coupling time constants, pogo amplitudes) look ordinary to me. I didn't look them up. Each is given in its prompt as that problem's own number, and the 70% limit for old capacitors is given as the reader's own rule.
- The author's question about `prereqs` is still open. By `docs/practice/tools/prereqs.ts`, inductors-rlc lacks forced-response, ac-impedance-filters lacks circuit-analysis and fourier, and diodes lacks circuit-analysis and inductors-rlc. I didn't run it with `--write`, because it changes other lessons too.
