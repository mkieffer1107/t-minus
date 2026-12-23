# Check of control-1: feedback, transfer-functions, stability-poles, pid-control

Two variants of every new problem and every stop, solved from the prompts before that lesson's file was opened: 81 answers, 81 agreed, 0 differed. No wrong answer key. The four written problems were answered by hand and compared with their solutions; three needed a correction (below).

One lapse: I opened the author's log after the blind part of the first lesson, and it covers all four. So for the other three I had seen its short descriptions (which problems can come out as 0, for example) before solving them. It gives no working. I took no answer from it, and my solutions are in a script written from the prompts.

After that, my own solutions for the numeric problems in the practice lists (for `steps` problems, mostly the last part) ran against 800 variants each and were accepted in all of them, with the ranges as they are now. All four lessons end with `check` at 0 errors and 0 warnings, `try.ts` with nothing to fix and `voice-lint.ts` at 0 flags. `arith.ts` is clean on the new problems, apart from its note on seconds written out as milliseconds.

## feedback (20 agreed, 0 differed)

- `averaged-gyro`: the solution said the limit with the average in was 11 per second, "perhaps a little more", and that K = 10 was "right beside" it. Solved exactly it's 14.0, so K = 10 is stable with a damping ratio of about 0.13. The solution now says the true limit is nearer 14 and the loop is much too close to it. The rubric says "close to the limit".
- `slow-table`: the mechanic thought the table was "harder to turn". That could mean friction, which would lower τ and not raise it. The prompt and verdicts now say moment of inertia.
- `hold-the-roll`: an antenna that needs the roll held to 0.01° isn't believable. Now "an instrument".

## transfer-functions (23 agreed, 0 differed)

- `two-integrators`: solution and rubric said that neither fault enters the loop where a pitch command does. The sensor's error does enter there, just as a command would. Both now say that the zero is the gap between the command and the reading, so it says nothing about a push on the engine or a wrong reading. The numbers were right.

## stability-poles (19 agreed, 0 differed)

- `integral-valve`, last step: the solution called the valve "by far the quicker of the two lags". With the slowest replacement (4 s beside a 5 s tank) it isn't. It now writes the limit as (1/τ_v + 1/τ)/K and says the quicker lag sets most of it.

## pid-control (19 agreed, 0 differed)

- `held-on-the-pad`: somebody who forgot the gimbal's stop was right in 76% of variants. New ranges for K_i, the lean and the time bring that to 49%.
- `filter-or-gyro`: forgetting the loop's limit on the filter was right in 58%. With the allowed shake at 0.2° to 0.5° (it was 0.6°) it's just under half.
- The two variants of each were solved again with the new ranges, and agree.
- `ki-under-the-limit`: "scaling the gains with thrust" could be read as lowering them with the thrust. The solution now says to raise them as the thrust falls. The 18 seconds in it is right (the slow pair is at −0.054 ± 2.92j).

## Shortcuts counted (4,000 variants each)

- Answering 0 (or 100) without working: `slow-table` 34%, `shim-or-gain` 25%, `faster-actuator` 45%, `lean-that-stays` 50%, `weak-rate-path` 40%, `filter-or-gyro` 51%.
- `open-or-closed` by the small-change rule: 26%. `camera-balancer` as a bare rod: 0%. `growing-swing` with straight-line growth: 0%. `pole-list` ordered by distance from the origin: 32%.

## Left, and doubts

- `faster-actuator`: the better actuator's own limit never binds in any variant, because the gimbal's stop always comes first. So a reader who forgets to check the new actuator still gets it right. The answers are right and the main decision is still there, so I left it.
- `lean-that-stays` and `averaged-gyro` treat a hover as pure rotation, as the lesson does.
- The regulator, governor, rate table, valve and satellite constants are each problem's own data and of a sensible size. No named hardware is involved, and I looked nothing up on the web.
