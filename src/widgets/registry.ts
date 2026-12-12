import { lazy, type ComponentType, type LazyExoticComponent } from "react";

/**
 * Every file at src/widgets/<folder>/<name>.tsx is a widget called <name>,
 * usable in lessons as ::widget{name="<name>"}. Files starting with "_" and
 * everything in lib/ are helpers, not widgets. Each widget is its own lazy
 * chunk, so a lesson only downloads the figures it actually shows.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type WidgetModule = { default: ComponentType<any> };

const modules = import.meta.glob<WidgetModule>(["./*/*.tsx", "!./lib/**", "!./*/_*.tsx", "!./**/*.test.tsx"]);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const widgets: Record<string, LazyExoticComponent<ComponentType<any>>> = {};
/** The folder (course part) each widget lives in — used by the QA gallery. */
export const widgetFolder: Record<string, string> = {};
for (const [path, load] of Object.entries(modules)) {
  const segments = path.split("/");
  const name = segments.pop()!.replace(/\.tsx$/, "");
  widgets[name] = lazy(load);
  widgetFolder[name] = segments.pop() ?? "";
}

export const widgetNames = Object.keys(widgets).sort();
