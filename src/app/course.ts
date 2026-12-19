/** The course graph (bundled) and loaders for per-lesson content (fetched on demand). */
import { useEffect, useState } from "react";
import type { Course, FigureBundle, FigureIndex, GlossaryEntry, LessonContent, LessonMeta, PartMeta, SearchItem, TermIndex } from "../core/types";
import courseJson from "../generated/course.json";

export const course = courseJson as unknown as Course;

const partById = new Map(course.parts.map((p) => [p.id, p]));
export const partOf = (lessonId: string): PartMeta | undefined => partById.get(course.lessons[lessonId]?.part ?? "");
export const getPart = (id: string) => partById.get(id);
// Own keys only: an address such as #/lesson/constructor must find no lesson, not Object.prototype.constructor.
export const getLesson = (id: string): LessonMeta | undefined => (Object.hasOwn(course.lessons, id) ? course.lessons[id] : undefined);

/** A part's number in the book, from 1. */
export const partNumber = (partId: string): number => course.parts.findIndex((p) => p.id === partId) + 1;

/** A lesson's number in the book: "4.2" is the second lesson of part 4. */
export function lessonNumber(lessonId: string): string {
  const part = partOf(lessonId);
  if (!part) return "";
  return `${partNumber(part.id)}.${part.lessons.indexOf(lessonId) + 1}`;
}

/** A section as the lesson page heads it: "4.2.3 Nozzle shape", or "Introduction" for the opening. */
export function sectionLabel(lessonId: string, sectionId: string): string {
  const sections = course.lessons[lessonId]?.sections ?? [];
  const i = sections.findIndex((s) => s.id === sectionId);
  if (i < 0) return "";
  const hasIntro = sections[0]?.id === "intro";
  if (hasIntro && i === 0) return "Introduction";
  return `${lessonNumber(lessonId)}.${hasIntro ? i : i + 1} ${sections[i]!.title}`;
}

/** Neighbours within the lesson's own part (authored order). */
export function neighbours(id: string): { prev?: LessonMeta; next?: LessonMeta } {
  const part = partOf(id);
  if (!part) return {};
  const i = part.lessons.indexOf(id);
  return { prev: course.lessons[part.lessons[i - 1] ?? ""], next: course.lessons[part.lessons[i + 1] ?? ""] };
}

const url = (path: string) => `${import.meta.env.BASE_URL}content/${path}?v=${course.version}`;

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(url(path));
  if (!res.ok) throw new Error(`Could not load ${path} (${res.status})`);
  return res.json();
}

const lessonCache = new Map<string, Promise<LessonContent>>();
/** Lessons already loaded, so that returning to one renders it at once instead of a spinner first. */
const lessonData = new Map<string, LessonContent>();
export function loadLesson(id: string): Promise<LessonContent> {
  let p = lessonCache.get(id);
  if (!p) {
    p = getJson<LessonContent>(`lessons/${id}.json`);
    p.then((d) => lessonData.set(id, d), () => lessonCache.delete(id));
    lessonCache.set(id, p);
  }
  return p;
}

let glossaryCache: Promise<GlossaryEntry[]> | null = null;
let glossaryData: GlossaryEntry[] | undefined;
export function loadGlossary(): Promise<GlossaryEntry[]> {
  // A failed load (offline for a moment) is not kept: the next visit tries again.
  return (glossaryCache ??= getJson<GlossaryEntry[]>("glossary.json").then(
    (d) => (glossaryData = d),
    (e) => {
      glossaryCache = null;
      throw e;
    },
  ));
}

let searchCache: Promise<SearchItem[]> | null = null;
export function loadSearch(): Promise<SearchItem[]> {
  return (searchCache ??= getJson<SearchItem[]>("search.json").catch((e) => {
    searchCache = null;
    throw e;
  }));
}

let termIndexCache: Promise<TermIndex> | null = null;
/** Which lesson and section introduce each glossary term (the Practice page). */
export function loadTermIndex(): Promise<TermIndex> {
  return (termIndexCache ??= getJson<TermIndex>("terms.json").catch((e) => {
    termIndexCache = null;
    throw e;
  }));
}

let figuresCache: Promise<FigureIndex> | null = null;
let figuresData: FigureIndex | undefined;
/** The figure index (the Figures page). */
export function loadFigures(): Promise<FigureIndex> {
  return (figuresCache ??= getJson<FigureIndex>("figures.json").then(
    (d) => (figuresData = d),
    (e) => {
      figuresCache = null;
      throw e;
    },
  ));
}

const bundleCache = new Map<string, Promise<FigureBundle>>();
const bundleData = new Map<string, FigureBundle>();
/** A part's drawings, fetched once when the Figures page first comes near the part. */
export function loadFigureBundle(partId: string): Promise<FigureBundle> {
  let p = bundleCache.get(partId);
  if (!p) {
    p = getJson<FigureBundle>(`figures/${partId}.json`);
    p.then((d) => bundleData.set(partId, d), () => bundleCache.delete(partId));
    bundleCache.set(partId, p);
  }
  return p;
}
export const peekFigureBundle = (partId: string) => bundleData.get(partId);

export type Loadable<T> = { status: "loading" } | { status: "ready"; data: T } | { status: "error"; error: string };

/**
 * Load something for a component. `peek` returns it at once if it is already loaded. The result is
 * tied to `deps`: when they change, the old data is never returned for the new key (a lesson page must
 * not render one frame of the previous lesson's content under the new lesson's id).
 */
export function useAsync<T>(load: () => Promise<T>, deps: unknown[], peek?: () => T | undefined): Loadable<T> {
  const key = JSON.stringify(deps);
  const initial = (): { key: string; s: Loadable<T> } => {
    const d = peek?.();
    return { key, s: d !== undefined ? { status: "ready", data: d } : { status: "loading" } };
  };
  const [st, set] = useState(initial);
  useEffect(() => {
    let live = true;
    const d = peek?.();
    if (d !== undefined) set({ key, s: { status: "ready", data: d } });
    else {
      set({ key, s: { status: "loading" } });
      load().then(
        (data) => live && set({ key, s: { status: "ready", data } }),
        (e) => live && set({ key, s: { status: "error", error: e instanceof Error ? e.message : String(e) } }),
      );
    }
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  if (st.key !== key) return initial().s;
  return st.s;
}

export const useLesson = (id: string) => useAsync(() => loadLesson(id), [id], () => lessonData.get(id));
export const useGlossary = () => useAsync(loadGlossary, [], () => glossaryData);
export const useFigures = () => useAsync(loadFigures, [], () => figuresData);
