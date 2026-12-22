/** Labs and projects, Progress, Settings, and the figure gallery (for review). */
import { useEffect, useMemo, useRef, useState } from "react";
import { partProgress, recentDays } from "../../core/engine/plan";
import { DAY } from "../../core/engine/srs";
import { dayKey, liveStreak, type DayStats } from "../../core/engine/state";
import { formatMinutes } from "../../core/format";
import { widgetFolder, widgetNames, widgets } from "../../widgets/registry";
import { ContentProvider, WidgetHost, type ContentCtx } from "../content/Blocks";
import { TableBox } from "../content/Tex";
import { course, partNumber } from "../course";
import { Link, useRoute } from "../router";
import { store, useLearner, useNow, usePlan, useProgress } from "../store";
import { Button, Empty, Modal, useThemeChoice, type ThemeChoice } from "../ui/primitives";
import { LessonRow, PART_STATUS } from "./Course";
import { GoalForm, TargetLine } from "./Home";

// ───────────────────────────── labs and projects ─────────────────────────────

export function LabsPage() {
  const learner = useLearner();
  const now = useNow();
  const labs = course.order.map((id) => course.lessons[id]!).filter((l) => l.kind !== "lesson");
  const byPart = course.parts.map((p) => ({ part: p, items: labs.filter((l) => l.part === p.id) })).filter((g) => g.items.length);
  const done = labs.filter((l) => learner.lessons[l.id]?.masteredAt).length;
  const hasCircuit = !!widgets["circuit-lab"];
  const [bench, setBench] = useState(false);
  return (
    <div className="page page-narrow labs-page">
      <header className="page-head">
        <h1>Labs and projects</h1>
        <p>
          {labs.length} hands-on sessions: circuits you build in the simulator and then on a real breadboard, flight simulations you fly by hand and then
          automate, and design projects where every number is yours.{done > 0 && ` ${done} done so far.`}
        </p>
      </header>

      {hasCircuit && (
        <section className="bench">
          <div className="bench-head">
            <div>
              <span className="kicker">Bench</span>
              <h2>Circuit bench</h2>
              <p>An empty bench with no lesson attached: place parts, wire them up and watch the current flow.</p>
            </div>
            <Button variant={bench ? "default" : "primary"} onClick={() => setBench(!bench)}>
              {bench ? "Close the bench" : "Open the bench"}
            </Button>
          </div>
          {bench && (
            <ContentProvider value={{ terms: {}, termMode: "plain" }}>
              <WidgetHost name="circuit-lab" props={{ sandbox: true }} />
            </ContentProvider>
          )}
        </section>
      )}

      {byPart.map(({ part, items }) => (
        <section key={part.id} className="lab-group">
          <h2 className="lab-group-head">
            <span className="kicker">Part {partNumber(part.id)}</span>
            <Link to={`/part/${part.id}`}>{part.title}</Link>
          </h2>
          <div className="lab-list">
            {items.map((l) => <LessonRow key={l.id} meta={l} learner={learner} now={now} />)}
          </div>
        </section>
      ))}
    </div>
  );
}

// ───────────────────────────── progress ─────────────────────────────

const fmtDay = (key: string, opts: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" }) =>
  new Date(`${key}T12:00`).toLocaleDateString(undefined, opts);
const fmtTime = (ms: number) => (ms <= 0 ? "–" : ms < 60000 ? "<1 min" : formatMinutes(ms / 60000));
const pct = (credit: number, n: number) => (n ? `${Math.round((credit / n) * 100)}%` : "–");
/** Hours of material: minutes under an hour, then hours to one decimal. */
const fmtHours = (min: number) => (min <= 0 ? "0 h" : min < 60 ? `${Math.round(min)} min` : `${Math.round(min / 6) / 10} h`);
const isActive = (d: DayStats | undefined) => !!d && d.pages + d.problems + d.reviews + d.lessons > 0;

/** Minutes of study → a step of ink. Fixed steps, so a square means the same thing every week. */
const level = (min: number) => (min <= 0 ? 0 : min < 15 ? 1 : min < 30 ? 2 : min < 60 ? 3 : 4);
const LEVELS = ["none", "under 15 min", "15 to 30 min", "30 to 60 min", "an hour or more"];

/** A calendar of the last `weeks` weeks: columns are weeks (Monday at the top), squares darken with study time. */
function Calendar() {
  const learner = useLearner();
  const now = useNow();
  const scroller = useRef<HTMLDivElement>(null);
  // As many weeks as fit the column (a cell is 13px plus a 3px gap; the weekday labels take 2rem), up to a year.
  const [weeks, setWeeks] = useState(26);
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const fitWeeks = () => setWeeks(Math.max(12, Math.min(53, Math.floor((el.clientWidth - 35) / 16))));
    fitWeeks();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(fitWeeks);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const today = new Date(now);
  today.setHours(12, 0, 0, 0);
  const dow = (today.getDay() + 6) % 7;
  const start = today.getTime() - (dow + (weeks - 1) * 7) * DAY;
  const cells = Array.from({ length: weeks * 7 }, (_, i) => {
    const t = start + i * DAY;
    const key = dayKey(t);
    return { i, key, t, d: learner.days[key], future: t > today.getTime() };
  });
  const months: { col: number; label: string }[] = [];
  for (let w = 0; w < weeks; w++) {
    const first = new Date(start + w * 7 * DAY);
    const prev = new Date(start + (w - 1) * 7 * DAY);
    if (w === 0 ? first.getDate() <= 7 : first.getMonth() !== prev.getMonth()) months.push({ col: w, label: first.toLocaleDateString(undefined, { month: "short" }) });
  }
  return (
    <div className="cal">
      <div className="cal-scroll" ref={scroller}>
        <div className="cal-grid" style={{ gridTemplateColumns: `2rem repeat(${weeks}, var(--cell))` }} role="img" aria-label={`Study time per day over the last ${weeks} weeks`}>
          {months.map((m) => (
            <span key={m.col} className="cal-month" style={{ gridColumn: m.col + 2, gridRow: 1 }}>{m.label}</span>
          ))}
          {["Mon", "Wed", "Fri"].map((d, i) => (
            <span key={d} className="cal-dow" style={{ gridColumn: 1, gridRow: 2 + i * 2 }}>{d}</span>
          ))}
          {cells.map((c) =>
            c.future ? null : (
              <span
                key={c.key}
                className="cal-cell"
                data-level={level((c.d?.ms ?? 0) / 60000)}
                data-today={c.key === dayKey(now) || undefined}
                style={{ gridColumn: Math.floor(c.i / 7) + 2, gridRow: (c.i % 7) + 2 }}
                title={`${fmtDay(c.key)}: ${isActive(c.d) ? `${fmtTime(c.d!.ms)}, ${c.d!.pages} pages, ${c.d!.problems} problems` : "nothing"}`}
              />
            ),
          )}
        </div>
      </div>
      <div className="cal-legend">
        <span>Less</span>
        {LEVELS.map((l, i) => <span key={i} className="cal-cell" data-level={i} title={l} />)}
        <span>More</span>
      </div>
    </div>
  );
}

export function LogPage() {
  const learner = useLearner();
  const plan = usePlan();
  const now = useNow();
  const [shown, setShown] = useState(14);
  const ready = Object.values(course.lessons).filter((l) => l.ready);
  const t = learner.totals;
  const activeDays = Object.values(learner.days).filter(isActive).length;
  const firstDay = learner.firstAt ? dayKey(learner.firstAt) : null;
  const days = recentDays(learner, shown, now).reverse();
  const daysSinceStart = firstDay ? Math.round((new Date(`${dayKey(now)}T12:00`).getTime() - new Date(`${firstDay}T12:00`).getTime()) / DAY) + 1 : 0;
  const streak = liveStreak(learner, now);

  return (
    <div className="page page-narrow progress-page">
      <header className="page-head">
        <h1>Progress</h1>
        <p>Everything here is worked out from the record of what you have done: each page read, problem answered and review finished.</p>
      </header>

      <dl className="figures">
        <div><dt>Lessons mastered</dt><dd><b className="num">{t.mastered}</b> of <span className="num">{ready.length}</span></dd></div>
        <div><dt>Material mastered</dt><dd><b className="num">{fmtHours(t.minutes)}</b> of <span className="num">{fmtHours(course.totalMinutes)}</span></dd></div>
        <div><dt>Problems</dt><dd><b className="num">{t.problems}</b>{t.problems > 0 && <> at <span className="num">{pct(t.credit, t.problems)}</span></>}</dd></div>
        <div><dt>Reviews</dt><dd><b className="num">{t.reviews}</b>{plan.reviews.length > 0 && <>, <span className="num">{plan.reviews.length}</span> due</>}</dd></div>
        <div><dt>Time studied</dt><dd><b className="num">{t.ms ? fmtTime(t.ms) : "0 min"}</b></dd></div>
        <div><dt>Days studied</dt><dd><b className="num">{activeDays}</b>{streak > 1 && <>, <span className="num">{streak}</span> in a row</>}</dd></div>
      </dl>
      <div className="progress-target">
        <TargetLine pace={plan.pace} />
      </div>

      <section className="progress-section">
        <h2>Study calendar</h2>
        <Calendar />
      </section>

      <section className="progress-section">
        <h2>Day by day</h2>
        <TableBox className="ruled-wrap">
          <table className="ruled">
            <thead>
              <tr><th>Day</th><th>Pages read</th><th>Mastered</th><th>Problems</th><th>Accuracy</th><th>Time</th></tr>
            </thead>
            <tbody>
              {days.map((d) => (
                <tr key={d.day} data-empty={!isActive(d) || undefined}>
                  <td>{fmtDay(d.day)}</td>
                  <td>{d.pages || "–"}</td>
                  <td>{d.lessons || "–"}</td>
                  <td>{d.problems || "–"}</td>
                  <td>{pct(d.credit, d.problems)}</td>
                  <td>{fmtTime(d.ms)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableBox>
        <p className="table-note">
          Accuracy counts a right first answer as one and a right second answer as a half.
          {daysSinceStart > shown && (
            <>
              {" "}
              <button className="link-btn" onClick={() => setShown((n) => n + 28)}>Show four more weeks</button>
            </>
          )}
        </p>
      </section>

      <section className="progress-section">
        <h2>By part</h2>
        <TableBox className="ruled-wrap">
          <table className="ruled">
            <thead>
              <tr><th>Part</th><th>Status</th><th>Lessons</th><th>Material</th><th>Time spent</th><th>Accuracy</th><th>Due</th></tr>
            </thead>
            <tbody>
              {course.parts.map((p) => {
                const pp = partProgress(course, learner, p.id, now);
                let n = 0, credit = 0, ms = 0;
                for (const id of p.lessons) {
                  const ls = learner.lessons[id];
                  if (!ls) continue;
                  ms += ls.timeMs;
                  for (const s of Object.values(ls.templates)) {
                    n += s.n;
                    credit += s.credit;
                  }
                }
                return (
                  <tr key={p.id} data-empty={pp.poll === "STANDBY" || undefined}>
                    <td className="ruled-part">
                      <span className="num">{partNumber(p.id)}</span> <Link to={`/part/${p.id}`}>{p.title}</Link>
                    </td>
                    <td data-poll={pp.poll}>{PART_STATUS[pp.poll]}</td>
                    <td>{pp.mastered} of {pp.total}</td>
                    <td>{fmtHours(pp.minutesMastered)} of {fmtHours(pp.minutes)}</td>
                    <td>{fmtTime(ms)}</td>
                    <td>{pct(credit, n)}</td>
                    <td>{pp.due || "–"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </TableBox>
      </section>

      <DataSection />
    </div>
  );
}

// ───────────────────────────── your data: export / import / erase ─────────────────────────────

function DataSection() {
  const { sync, eventCount } = useProgress();
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ tone: "good" | "bad"; text: string } | null>(null);
  const [confirm, setConfirm] = useState(false);

  const doExport = () => {
    const blob = new Blob([JSON.stringify(store.export())], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `tminus-progress-${dayKey(Date.now())}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    setMsg({ tone: "good", text: `Exported ${eventCount.toLocaleString()} events.` });
  };
  const doImport = async (f: File) => {
    try {
      const added = await store.import(JSON.parse(await f.text()));
      setMsg({ tone: "good", text: added ? `Added ${added.toLocaleString()} new events from ${f.name}.` : `Nothing new in ${f.name}: all of it was already here.` });
    } catch (e) {
      setMsg({ tone: "bad", text: e instanceof Error ? e.message : "Could not read that file." });
    }
  };

  // A scratch tab keeps its progress in memory only (see store.ts).
  const scratch = typeof sessionStorage !== "undefined" && sessionStorage.getItem("tminus.scratch") === "1";

  return (
    <section className="progress-section data" id="data">
      <h2>Your data</h2>
      <p className="data-sync" data-mode={sync.mode}>
        {scratch
          ? "This is a scratch tab (opened with ?scratch): nothing done here is saved or added to your record."
          : sync.mode === "server"
          ? "Saved in this browser and on the local server."
          : sync.mode === "offline"
            ? "Saved in this browser only, until the local server can be reached again."
            : "Saved in this browser only."}
        <span className="num">{eventCount.toLocaleString()} events</span>
      </p>
      <p className="data-note">
        Export a copy to keep it safe or to move it to another device. Importing merges a file with what is already here, event by event, and never
        overwrites anything.
      </p>
      <div className="data-actions">
        <Button onClick={doExport}>Export</Button>
        <Button onClick={() => file.current?.click()}>Import</Button>
        <input
          ref={file}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void doImport(f);
            e.target.value = "";
          }}
        />
        <Button variant="danger" onClick={() => setConfirm(true)}>Erase all progress</Button>
      </div>
      {msg && <p className="data-msg" data-tone={msg.tone}>{msg.text}</p>}
      <Modal open={confirm} onClose={() => setConfirm(false)} title="Erase all progress?">
        <p style={{ lineHeight: 1.6, color: "var(--text-2)" }}>
          This deletes all {eventCount.toLocaleString()} events from this browser{sync.mode === "server" ? " and from the local server" : ""}, and it cannot be
          undone. Export a copy first if you might want it back.
        </p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.6rem", marginTop: "1.2rem" }}>
          <Button onClick={() => setConfirm(false)}>Cancel</Button>
          <Button
            variant="danger"
            onClick={async () => {
              await store.eraseAll();
              setConfirm(false);
              setMsg({ tone: "good", text: "All progress erased." });
            }}
          >
            Erase everything
          </Button>
        </div>
      </Modal>
    </section>
  );
}

// ───────────────────────────── settings ─────────────────────────────

const THEMES: { id: ThemeChoice; label: string }[] = [
  { id: "paper", label: "Light" },
  { id: "night", label: "Dark" },
  { id: "system", label: "System" },
];

export function SettingsPage() {
  const learner = useLearner();
  const [theme, setTheme] = useThemeChoice();
  const goal = typeof learner.settings.goalDate === "string" && learner.settings.goalDate ? learner.settings.goalDate : null;
  const free = !!learner.settings.freeRoam;
  return (
    <div className="page page-narrow settings">
      <header className="page-head">
        <h1>Settings</h1>
      </header>

      <section className="setting">
        <div className="setting-text">
          <h2>Target date</h2>
          <p>The date you want to finish the core course by. The daily pace shown on the Contents and Progress pages is worked out from it.</p>
        </div>
        <div className="setting-control"><GoalForm current={goal} /></div>
      </section>

      <section className="setting">
        <div className="setting-text">
          <h2>Theme</h2>
          <p>System follows your device's light or dark setting.</p>
        </div>
        <div className="setting-control">
          <div className="seg" role="radiogroup" aria-label="Theme">
            {THEMES.map((t) => (
              <button key={t.id} role="radio" aria-checked={theme === t.id} data-active={theme === t.id || undefined} onClick={() => setTheme(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="setting">
        <div className="setting-text">
          <h2>Free roam</h2>
          <p>
            Normally a lesson's practice opens once the lessons it builds on are mastered; that order is what keeps hard lessons from feeling impossible.
            Free roam removes the locks, so you can practice anything in any order.
          </p>
        </div>
        <div className="setting-control">
          <label className="switch">
            <input type="checkbox" role="switch" checked={free} onChange={(e) => store.setSetting("freeRoam", e.target.checked)} />
            <span className="switch-box" aria-hidden="true" />
            <span>{free ? "On: every lesson is open" : "Off: prerequisites apply"}</span>
          </label>
        </div>
      </section>

      <section className="setting">
        <div className="setting-text">
          <h2>Your data</h2>
          <p>
            Export, import or erase your progress on the <Link to="/progress" className="lesson-link">Progress</Link> page.
          </p>
        </div>
      </section>

      <section className="setting about">
        <div className="setting-text">
          <h2>How the course works</h2>
          <p>
            A lesson is mastered by scoring 80% in a short practice, where a second try at a problem earns half. Mastered lessons come back for
            spaced reviews, and practicing a later lesson quietly refreshes the ones beneath it. The approach follows Math Academy's: a prerequisite graph, mastery learning, and spaced
            repetition that respects prerequisites.
          </p>
          <p className="setting-meta">
            Version <span className="num">{course.version}</span> · {Object.keys(course.lessons).length} lessons · {formatMinutes(course.totalMinutes)} of
            material · <Link to="/lesson/how-this-works" className="lesson-link">Read the orientation</Link>
          </p>
        </div>
      </section>
    </div>
  );
}

// ───────────────────────────── widget gallery (QA) ─────────────────────────────

/** Query values → widget props: a bare key or "true" → true, "false" → false, numbers → numbers. */
function propsFromQuery(q: URLSearchParams): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  for (const [k, v] of q) {
    if (k === "only" || k === "theme") continue;
    out[k] = v === "" || v === "true" ? true : v === "false" ? false : Number.isFinite(Number(v)) ? Number(v) : v;
  }
  return out;
}

/**
 * Every figure, for reviewing them: `#/widgets` (all), `#/widgets/<folder>` (one part),
 * `#/widgets/<folder>?only=<name>&<prop>=<value>` (one figure, with props), and
 * `?theme=paper|night` to preview a theme in this tab only (nothing is saved).
 * Figures run outside a lesson here, so nothing is written to the learner's progress.
 */
export function WidgetGallery({ folder }: { folder?: string }) {
  const route = useRoute();
  const only = route.query.get("only") ?? "";
  const theme = route.query.get("theme");
  const [filter, setFilter] = useState("");
  const [reported, setReported] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (theme !== "paper" && theme !== "night") return;
    const root = document.documentElement;
    const before = root.dataset.theme;
    root.dataset.theme = theme;
    return () => {
      if (before === undefined) delete root.dataset.theme;
      else root.dataset.theme = before;
    };
  }, [theme]);

  // A new selection starts with a clean slate of reported achievements.
  useEffect(() => setReported({}), [folder, only, route.query]);

  const folders = useMemo(() => {
    const count: Record<string, number> = {};
    for (const n of widgetNames) count[widgetFolder[n] ?? ""] = (count[widgetFolder[n] ?? ""] ?? 0) + 1;
    return Object.entries(count).sort(([a], [b]) => a.localeCompare(b));
  }, []);
  const names = useMemo(() => {
    const f = filter.trim().toLowerCase();
    return widgetNames.filter((n) => (!folder || widgetFolder[n] === folder) && (!only || n === only) && n.includes(f));
  }, [filter, folder, only]);
  const extraProps = useMemo(() => (only ? propsFromQuery(route.query) : {}), [only, route.query]);
  const ctx = useMemo<ContentCtx>(
    () => ({
      terms: {},
      termMode: "plain",
      onLabReport: (widget, key) => setReported((r) => (r[widget]?.includes(key) ? r : { ...r, [widget]: [...(r[widget] ?? []), key] })),
    }),
    [],
  );

  return (
    <ContentProvider value={ctx}>
      <div className="page gallery-page">
        <header className="page-head">
          <span className="kicker">Figures</span>
          <h1>
            {folder ? `Figures in ${folder}` : "Every figure"} <span className="num gallery-count">{names.length}</span>
          </h1>
          <p>All figures with their default settings, for reviewing them in one place. Nothing done here is saved to your progress.</p>
          <nav className="gallery-nav">
            <Link to="/widgets" className={folder ? "" : "on"}>
              all <b>{widgetNames.length}</b>
            </Link>
            {folders.map(([f, n]) => (
              <Link key={f} to={`/widgets/${f}`} className={f === folder ? "on" : ""}>
                {f} <b>{n}</b>
              </Link>
            ))}
          </nav>
          {!only && <input className="input" style={{ marginTop: "0.8rem", width: "100%" }} placeholder="Filter by name" value={filter} onChange={(e) => setFilter(e.target.value)} />}
        </header>
        {names.length === 0 && <Empty title="No figures match" />}
        {names.map((n) => (
          <section key={n} className="gallery-item" id={`w-${n}`}>
            <div className="gallery-meta">
              <Link to={`/widgets/${widgetFolder[n]}?only=${n}`} className="gallery-name">
                {widgetFolder[n]}/{n}
              </Link>
              {(reported[n] ?? []).map((k) => (
                <span key={k} className="gallery-report">
                  reported: {k}
                </span>
              ))}
            </div>
            {/* Remount when the query changes so that props given in the URL take effect; load a part's figures at once. */}
            <WidgetHost key={`${n}?${route.query.toString()}`} name={n} props={extraProps} eager={!!folder || !!only} />
          </section>
        ))}
      </div>
    </ContentProvider>
  );
}
