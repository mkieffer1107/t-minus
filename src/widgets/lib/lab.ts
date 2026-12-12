import { createContext, useContext } from "react";

/**
 * Lets a widget tell the lesson that the learner has demonstrably done
 * something ("landed softly", "reached orbit"). A lab step declared as
 *   :::step[Land softly]{auto="soft-landing"}
 * ticks itself when the widget calls `lab.report("soft-landing")`.
 * Outside a lesson (tests, the widget gallery) both functions are no-ops.
 */
export interface Lab {
  /** Mark an achievement as done. Safe to call repeatedly. */
  report(key: string): void;
  /** Has this achievement been reported before (in any session)? */
  done(key: string): boolean;
}

export const LabContext = createContext<Lab | null>(null);

const NOOP: Lab = { report: () => {}, done: () => false };

export function useLab(): Lab {
  return useContext(LabContext) ?? NOOP;
}
