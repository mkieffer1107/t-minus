# check-electronics-5: lab-imu, actuators-power, flight-computers, lab-servo-gimbal

Two variants of every new problem and every stop, solved from the prompts alone before opening the lessons: 75 answers, 74 agreed, 1 differed. The one written problem that's new (`igniter-review`) I answered on paper and compared with its rubric; it agrees. All four lessons end at 0 errors and 0 warnings in `check`, nothing to fix in `try.ts`, 0 flags in `voice-lint.ts`, and `arith.ts` clean on the new problems (the only lines it prints are seconds turned into milliseconds).

In both labs I compared the text with HEAD. Every step, warning and `::measure` is unchanged, and both labs' stops come after the last step of their section.

## lab-imu

16 agreed, 0 differed. Nothing changed.

- The offsets quoted after stop 1 (0.012 and 0.020 g) and the noise after stop 2 (0.08 °/s) are the ones in the simulator's code.
- `which-range`: leaving out the vibration gives the right range in 39% of variants, and using the liftoff mass in 47%.

## actuators-power

21 agreed, 1 differed.

- **`valve-closes-late`, step 3: the prompt was at fault.** With a 24 V supply and the 24 V Zener the drain sits at exactly 48 V, and the house rule is to stay *below* 80% of 60 V. I read that as ruling the 24 V part out and took 18 V; the key took 24 V. That case is now a 22.2 V supply and a 30 Ω coil, so no case sits on the limit.
- `pack-or-lead`: replacing whichever part drops the most volts was right in about two thirds of variants. One lead case changed, and it's now right in half.
- `igniter-review`: the solution spoke of firing "the parachute", which the prompt never mentions. Taken out.
- The sag after stop 3 (0.9 V by the formula, about 1.1 V in the simulator) is explained correctly: a load whose current rises with the voltage gives 1.1 V.

## flight-computers

19 agreed, 0 differed. Four prompts or answers tightened all the same.

- `wobble-in-the-telemetry`: someone who works back from the wobble gets 22.7 Hz where the key says 23, and the 1% tolerance refused that in some variants. It's 2% now, and the solution says why the two differ by a few tenths.
- `will-it-fit`: nothing in the prompt said the slow jobs ever land on the same tick. It now says that every job has its first turn on the first tick.
- `how-many-in-a-row`: "false liftoffs" could be counted per run or per sample that completes a run, and on the windy day the two differ by up to 20%. The prompt now says which, as the stop does.
- The worked numbers after stop 1 gave 35 ms where the exact figure is 34.4. Now "about 34 ms", from 25.6 kB/s.

## lab-servo-gimbal

18 agreed, 0 differed.

- `horn-falls-short`: the prompt said "the last column but one" about a table with two columns. It meant the sketch's log. Reworded.
- `which-servo-which-lever`: forgetting the servo's travel limit gave the right answer in 62% of variants. I replaced one case and swapped the servos in another, so that the strong servo isn't always the second. Forgetting the limit is now right in 46%, and always taking the stronger servo in 54%. The key was recomputed separately for 800 variants and agrees.
- Stop 2 ($K_d = K_p\tau$): for a pure servo lag the exact stability condition gives the same result, so the approximation isn't hiding anything.

## Left as they are

- Always taking the stronger servo in `which-servo-which-lever` is still right a little more than half the time. It's a guess and not a method, and the lever still has to be worked out.
- The upset rates and shared-fault odds in `one-or-three`, the servo's inner values in `fin-under-load` and the igniter currents are the problems' own suppositions, and each prompt states them. I didn't look for sources. The gyro's drift with temperature in `time-on-the-pad` (0.01 to 0.03 °/s per °C) is in line with the 0.03 in the sensors lesson.
- The bench time inside the two labs' `minutes` is still nobody's measurement.
- I didn't look at the pages in a browser.

Nothing needs changing in other files.
