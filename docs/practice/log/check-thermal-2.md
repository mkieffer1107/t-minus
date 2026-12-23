# check-thermal-2

Lessons: `radiators-heat-rejection`, `cryogenics`, `thermal-protection`. Solved blind with `--n 2`, then read. After the changes each lesson has 0 errors and 0 warnings, `try.ts` has nothing to fix, voice 0 flags, spelling clean, and `arith.ts` is clean on every new problem.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| radiators-heat-rejection | 23 | 0 |
| cryogenics | 17 | 0 |
| thermal-protection | 13 | 4 |

The four differences are two problems, two variants each. In both the key was right for what the author meant and the prompt could fairly be read another way. (Written problems aren't in the count.)

## radiators-heat-rejection

- Third stop (fraction of the flux lost): the box was labeled dq/q while the question asked how much is lost, so −4dT/T was a fair answer and was marked wrong with no reply. The label is now "fraction lost", and there's a reply to the minus sign.
- Signs: `heat-pump-or-not` negative in 47%, `one-loop-or-two` in 50 to 53%. `running-hot` is zero in about half.

## cryogenics

- `chill-both-tanks`: the kerosene went up to 850 kg/m³, a gain of 5%. Published gains for Falcon 9 are 2.5 to 4%, and `combustion` stops at 834. It's now 820 to 835. With that range alone the kerosene would nearly always have been the limit, so the oxygen densities are now a list. The kerosene limits the burn in 69% of variants, the oxygen in 31%.
- `vent-or-cool` is negative in about a third.

## thermal-protection

- `is-the-margin-enough`: "the method has been as much as 25% too low" can mean the real flux is 1.25 times the prediction (the key) or that the prediction is 0.75 of the real flux (what I took it to mean). The two are 25 to 50 K apart. The prompt now says the real flux was as much as 25% higher than predicted.
- `fly-it-again`: "cut into and measured" and "the same shield" let me take it for a new shield of the same design, at full thickness. The key means the used one, with what's gone already gone. It now says "fly that same shield again, just as it is", and "cut into" is out.
- `how-thick-a-tile` says that leaving out the heat stored in the tile errs on the safe side. The heat goes on soaking in after the entry, so I checked with a small one-dimensional simulation of tile and skin, six cases, through the cooling as well. The skin's highest temperature stayed 10 to 100 K below the limit each time, so the claim holds.
- Signs: `is-the-margin-enough` negative in 62%, `fly-it-again` in 31%, `how-thick-a-tile` in 73%.

## Doubts, and things for somebody else

- `fraction-per-day` (an old problem, second in the cryogenics practice) puts numbers into the formula the third stop asks for. I left it, since the practice is met later and would otherwise be six.
- `heat-transfer-modes`, solution of `radiation-vs-conduction`: it states ε/(2 − ε) for two facing walls, which nearly gives away the first stop in cryogenics. Dropping that one sentence would do. It isn't in my batch.
- `thermal-circuits` is in the `exercises` of `thermal-protection` and not in its `prereqs`. `prereqs.ts` is the tool for that.
- Not confirmed by a source: the cooler system's 0.15 to 0.3 kg/W, the second loop's 70 to 150 kg, and the heat pump's 35 to 50% of Carnot. Each is given in its prompt as the problem's own data, so no answer depends on its being right.
