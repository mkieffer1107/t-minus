/** A tiny hash router: works on GitHub Pages, from a file server, anywhere. */
import { useSyncExternalStore, type AnchorHTMLAttributes, type ReactNode } from "react";
import { enterEntry, installScrollMemory, saveNow } from "./scrollMemory";

export interface Route {
  name: RouteName;
  params: Record<string, string>;
  query: URLSearchParams;
  path: string;
}

const TABLE = [
  ["home", /^\/?$/],
  ["contents", /^\/contents$/],
  ["map", /^\/map$/],
  ["part", /^\/part\/([^/]+)$/],
  ["practice", /^\/lesson\/([^/]+)\/practice$/],
  ["lesson", /^\/lesson\/([^/]+)$/],
  ["review", /^\/review$/],
  ["mix", /^\/practice$/],
  ["drill", /^\/drill\/([^/]+)$/],
  // Part review. (The engine calls it "frr"; /frr/<id> is the old address and still works.)
  ["frr", /^\/(?:part\/([^/]+)\/review|frr\/([^/]+))$/],
  ["glossary", /^\/glossary(?:\/([^/]+))?$/],
  ["labs", /^\/labs$/],
  ["figures", /^\/figures$/],
  // The Progress page. (/log is the old address.)
  ["log", /^\/(?:progress|log)$/],
  ["settings", /^\/settings$/],
  ["widgets", /^\/widgets(?:\/([^/]+))?$/],
] as const;

export type RouteName = (typeof TABLE)[number][0] | "notfound";

/** A path segment, unescaped; a malformed escape (a mistyped or cut-off link) is kept as written rather than stopping the app. */
function decode(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

export function parse(hash: string): Route {
  const raw = hash.replace(/^#/, "") || "/";
  const [path = "/", qs = ""] = raw.split("?");
  const query = new URLSearchParams(qs);
  for (const [name, re] of TABLE) {
    const m = re.exec(path);
    if (!m) continue;
    const id = m[1] ?? m[2];
    return { name, params: id ? { id: decode(id) } : {}, query, path };
  }
  return { name: "notfound", params: {}, query, path };
}

let current = parse(typeof location === "undefined" ? "" : location.hash);
const listeners = new Set<() => void>();
if (typeof window !== "undefined") {
  installScrollMemory();
  window.addEventListener("hashchange", () => {
    const next = parse(location.hash);
    const moved = next.path !== current.path;
    current = next;
    // Back or Forward to an entry with a saved place restores it (see scrollMemory.ts); a fresh
    // navigation to another page starts at its top.
    const returning = enterEntry();
    for (const fn of listeners) fn();
    if (!returning && moved) window.scrollTo({ top: 0, behavior: "instant" });
  });
}

export function useRoute(): Route {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => current,
  );
}

export const href = (path: string) => `#${path}`;

export function navigate(path: string, opts: { replace?: boolean } = {}) {
  if (!opts.replace) saveNow();
  if (opts.replace) location.replace(href(path));
  else location.hash = path;
}

export function Link({ to, children, ...rest }: { to: string; children: ReactNode } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={href(to)} {...rest}>
      {children}
    </a>
  );
}
