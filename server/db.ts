/** SQLite event store (bun:sqlite). One row per immutable progress event. */
import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import type { ProgressEvent } from "../src/core/types";
import { eventProblem } from "./events";

export const DEFAULT_DB = resolve(import.meta.dirname, "../data/tminus.db");

export function openDb(path = process.env.TMINUS_DB ?? DEFAULT_DB) {
  mkdirSync(dirname(path), { recursive: true });
  const db = new Database(path, { create: true });
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec(`CREATE TABLE IF NOT EXISTS events (
    id   TEXT PRIMARY KEY,
    t    INTEGER NOT NULL,
    type TEXT NOT NULL,
    json TEXT NOT NULL
  );`);
  db.exec("CREATE INDEX IF NOT EXISTS events_t ON events (t);");
  // An erase leaves a watermark: events at or before it are refused from then on, so a browser tab
  // that still holds old events in memory cannot bring them back by syncing.
  db.exec("CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);");
  const erasedAt = () => Number((db.query("SELECT value FROM meta WHERE key = 'erasedAt'").get() as { value: string } | null)?.value ?? 0);

  const insert = db.prepare("INSERT OR IGNORE INTO events (id, t, type, json) VALUES (?, ?, ?, ?)");
  const insertMany = db.transaction((events: ProgressEvent[]) => {
    let added = 0;
    const floor = erasedAt();
    for (const e of events) {
      if (eventProblem(e)) continue;
      if (e.t <= floor) continue;
      added += insert.run(e.id, e.t, e.type, JSON.stringify(e)).changes;
    }
    return added;
  });
  // One transaction, so that an erase never leaves the events gone but the watermark unset (or the reverse).
  const clear = db.transaction((before: number) => {
    const at = Math.max(erasedAt(), before);
    db.prepare("DELETE FROM events WHERE t <= ?").run(at);
    db.prepare("INSERT INTO meta (key, value) VALUES ('erasedAt', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(String(at));
  });

  return {
    path,
    all(): ProgressEvent[] {
      return (db.query("SELECT json FROM events ORDER BY t, id").all() as { json: string }[]).map((r) => JSON.parse(r.json));
    },
    count(): number {
      return (db.query("SELECT COUNT(*) AS n FROM events").get() as { n: number }).n;
    },
    add(events: ProgressEvent[]): number {
      return insertMany(events);
    },
    /** Erase every event at or before `before` (default: now) and remember that moment. */
    clear(before = Date.now()) {
      clear(before);
    },
    erasedAt,
    close() {
      db.close();
    },
  };
}

export type Db = ReturnType<typeof openDb>;
