import { useEffect, useState, type ReactNode } from "react";
import { recentDays, type Pace, type Plan } from "../../core/engine/plan";
import { liveStreak, type LearnerState } from "../../core/engine/state";
import { formatDuration, formatMinutes } from "../../core/format";
import { course, getPart, lessonNumber, partNumber } from "../course";
import { EarthStage } from "../home/EarthPlate";
import { Link } from "../router";
import { store, useLearner, useNow, usePlan } from "../store";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/primitives";

const pad = (n: number) => String(n).padStart(2, "0");
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export const readyLessons = () => Object.values(course.lessons).filter((l) => l.ready);

/** "6 h" for a whole part; minutes under an hour. */
export function hoursShort(min: number): string {
  if (min < 60) return `${Math.max(5, Math.round(min / 5) * 5)} min`;
  const h = Math.round((min / 60) * 2) / 2;
  return `${h} h`;
}

function longDate(day: string): string {
  return new Date(`${day}T12:00`).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
}

/** Home is the picture: the Earth, the station and the name, and the way in. Nothing else. */
export function HomePage() {
  const learner = useLearner();
  const plan = usePlan();
  const fresh = learner.events === 0;
  // The picture is the whole window: the page does not scroll while it is showing.
  useEffect(() => {
    document.documentElement.classList.add("home-lock");
    return () => document.documentElement.classList.remove("home-lock");
  }, []);
  const next = nextStep(plan, fresh);
  return (
    <EarthStage
      actions={
        <>
          <Link to={next?.to ?? "/contents"} className="stage-go">
            <span className="stage-go-label">
              {next ? (fresh ? "Begin" : "Continue") : "Contents"}
              <Icon name="arrow-right" size={16} />
            </span>
            {next && (
              <span className="stage-go-where">
                {next.num && <span className="num">{next.num}</span>} {next.title}
              </span>
            )}
          </Link>
          {next && (
            <Link to="/contents" className="stage-contents">
              Contents
            </Link>
          )}
        </>
      }
    />
  );
}

// ───────────────────────────── continue ─────────────────────────────

interface NextStep {
  label: string;
  num?: string;
  title: string;
  sub?: string;
  to: string;
  action: string;
}

function nextStep(plan: Plan, fresh: boolean): NextStep | null {
  const lesson = (id: string, label: string, action: string, to = `/lesson/${id}`): NextStep => {
    const m = course.lessons[id]!;
    return { label, num: lessonNumber(id), title: m.title, sub: m.summary, to, action };
  };
  if (fresh) {
    const first = plan.suggested[0] ?? course.order[0];
    return first ? lesson(first, "Start here", "Begin") : null;
  }
  if (plan.reviews.length) {
    const n = plan.reviews.length;
    return {
      label: "Review",
      title: `${plural(n, "lesson")} due for review`,
      sub: `About ${Math.max(2, Math.round(n * 2.5))} minutes, one problem each. Reviews are what make the rest stay.`,
      to: "/review",
      action: "Start review",
    };
  }
  if (plan.retries[0]) return lesson(plan.retries[0], "Ready to retry", "Retry practice", `/lesson/${plan.retries[0]}/practice`);
  if (plan.inProgress[0]) return lesson(plan.inProgress[0], "In progress", "Continue");
  if (plan.frrReady[0]) {
    const p = getPart(plan.frrReady[0])!;
    return {
      label: "Part review",
      title: `Part ${partNumber(p.id)} review: ${p.title}`,
      sub: "Every core lesson in this part is mastered. A mixed quiz, one problem from each lesson (twelve at most), decides whether the part is complete.",
      to: `/part/${p.id}/review`,
      action: "Start part review",
    };
  }
  const id = plan.suggested[0] ?? plan.frontier[0];
  return id ? lesson(id, "Next", "Start lesson") : null;
}

// ───────────────────────────── where things stand ─────────────────────────────

export function Standing({ learner, plan, now, totalMinutes, total }: { learner: LearnerState; plan: Plan; now: number; totalMinutes: number; total: number }) {
  const streak = liveStreak(learner, now);
  return (
    <section className="standing" aria-label="Progress">
      <div className="standing-text">
        <p>
          <b className="num">{learner.totals.mastered}</b> of <span className="num">{total}</span> lessons mastered, <b className="num">{hoursShort(learner.totals.minutes)}</b> of the{" "}
          <span className="num">{Math.round(totalMinutes / 60)} h</span> of material.{" "}
          {streak > 0 ? <>Current streak <b className="num">{plural(streak, "day")}</b>.</> : <span className="dim">No streak running.</span>}
        </p>
        <TargetLine pace={plan.pace} />
      </div>
    </section>
  );
}

export function TargetLine({ pace }: { pace: Pace }) {
  const [editing, setEditing] = useState(false);
  if (editing) return <GoalForm current={pace.goalDate} onDone={() => setEditing(false)} />;
  if (!pace.goalDate) {
    return (
      <p className="target">
        <span className="dim">No target date.</span> <button className="link-btn" onClick={() => setEditing(true)}>Set a target date</button>
      </p>
    );
  }
  const days = pace.daysLeft ?? 0;
  let tail: ReactNode = null;
  if (pace.status === "done") tail = <> Every core lesson is mastered.</>;
  else if (pace.status === "overdue") tail = <> The target date has passed; {formatMinutes(pace.remainingMinutes)} of core material is left.</>;
  else {
    tail = (
      <>
        : <b className="num">{plural(days, "day")}</b> left, and <b className="num">{formatMinutes(Math.ceil(pace.neededPerDay ?? 0))}</b> a day keeps pace.
        {pace.status === "behind" && <span className="dim"> The past week averaged {formatMinutes(pace.recentPerDay)} a day.</span>}
        {pace.status === "ahead" && <span className="dim"> You are ahead of pace.</span>}
      </>
    );
  }
  return (
    <p className="target">
      Target date <b>{longDate(pace.goalDate)}</b>
      {tail} <button className="link-btn" onClick={() => setEditing(true)}>Change</button>
    </p>
  );
}

/** First visit: no progress to state yet, only the offer of a target date. */
export function FirstTarget({ pace, totalMinutes }: { pace: Pace; totalMinutes: number }) {
  const [editing, setEditing] = useState(false);
  if (pace.goalDate) return <section className="standing"><div className="standing-text"><TargetLine pace={pace} /></div></section>;
  return (
    <section className="standing">
      <div className="standing-text">
        {editing ? (
          <GoalForm current={null} onDone={() => setEditing(false)} />
        ) : (
          <p className="target">
            <span className="dim">
              At an hour and a half a day the course takes about {Math.round(totalMinutes / 90 / 7)} weeks. Set a target date and this page will tell you each day what keeps
              pace.
            </span>{" "}
            <button className="link-btn" onClick={() => setEditing(true)}>Set a target date</button>
          </p>
        )}
      </div>
    </section>
  );
}

// ───────────────────────────── shared with the Progress and Settings pages ─────────────────────────────

function defaultGoal() {
  const d = new Date(Date.now() + 30 * 86_400_000);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Set, change or clear the target date. */
export function GoalForm({ current, onDone }: { current: string | null; onDone?: () => void }) {
  const [value, setValue] = useState(current ?? defaultGoal());
  return (
    <form
      className="goal-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (value) store.setSetting("goalDate", value);
        onDone?.();
      }}
    >
      <label className="field">
        Target date for the core course
        <input className="input" type="date" value={value} min={defaultGoal().slice(0, 4) + "-01-01"} onChange={(e) => setValue(e.target.value)} />
      </label>
      <div className="goal-form-actions">
        <Button variant="primary" type="submit">{current ? "Save" : "Set target date"}</Button>
        {current && (
          <Button
            variant="ghost"
            onClick={() => {
              store.setSetting("goalDate", "");
              onDone?.();
            }}
          >
            Clear
          </Button>
        )}
        {onDone && (
          <Button variant="ghost" onClick={onDone}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

/** Daily activity as thin ink bars. */
export function ActivityBars({ days, metric }: { days: ReturnType<typeof recentDays>; metric: "minutes" | "ms" | "problems" | "pages" }) {
  const value = (d: (typeof days)[number]) => (metric === "ms" ? d.ms / 60000 : d[metric]);
  const max = Math.max(1, ...days.map(value));
  return (
    <div className="bars" role="img" aria-label="Activity by day">
      {days.map((d) => {
        const v = value(d);
        const date = new Date(`${d.day}T12:00`);
        return (
          <div key={d.day} className="bar-col" title={`${date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}: ${d.lessons} lessons, ${d.pages} pages, ${d.problems} problems, ${d.reviews} reviews, ${formatDuration(d.ms)}`}>
            <div className="bar-track">
              <div className="bar-val" style={{ height: `${(v / max) * 100}%` }} data-zero={v === 0 || undefined} />
            </div>
            <span className="bar-day">{date.toLocaleDateString(undefined, { weekday: "narrow" })}</span>
          </div>
        );
      })}
    </div>
  );
}

/** A plain figure: the number, and a label under it. (`icon` is accepted for compatibility and not drawn.) */
export function Stat({ label, value, sub }: { icon?: Parameters<typeof Icon>[0]["name"]; label: string; value: string; sub?: string }) {
  return (
    <div className="stat">
      <div className="stat-value num">{value}</div>
      <div className="stat-label">
        {label}
        {sub && <span className="dim"> · {sub}</span>}
      </div>
    </div>
  );
}
