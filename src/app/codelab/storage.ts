/**
 * The reader's code for each code step, kept in the browser (localStorage), or in memory only in a
 * scratch tab (`?scratch`, see src/app/store.ts). `passed` is the last version that passed every
 * check: later steps build on that one.
 */
export interface SavedCode {
  code: string;
  passed?: string;
}

const memory = new Map<string, SavedCode>();
const key = (lesson: string, id: string) => `tminus.code.${lesson}.${id}`;

function scratch(): boolean {
  try {
    return sessionStorage.getItem("tminus.scratch") === "1";
  } catch {
    return true;
  }
}

export function loadCode(lesson: string, id: string): SavedCode | null {
  const k = key(lesson, id);
  if (scratch() || memory.has(k)) return memory.get(k) ?? null;
  try {
    const raw = localStorage.getItem(k);
    if (!raw) return null;
    const v = JSON.parse(raw) as SavedCode;
    return typeof v?.code === "string" ? v : null;
  } catch {
    return memory.get(k) ?? null;
  }
}

export function saveCode(lesson: string, id: string, v: SavedCode) {
  const k = key(lesson, id);
  memory.set(k, v);
  if (!scratch()) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
      /* storage full or blocked: the in-memory copy still serves this visit */
    }
  }
  window.dispatchEvent(new CustomEvent("tminus:code-saved", { detail: { lesson, id } }));
}
