import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import "@fontsource/wdxl-lubrifont-jp-n/latin-400.css";
import "@fontsource-variable/jetbrains-mono";
import "katex/dist/katex.min.css";
import "./app/styles/tokens.css";
import "./app/styles/base.css";
import "./app/styles/layout.css";
import "./app/styles/palette.css";
import "./app/styles/pages.css";
import "./app/styles/home.css";
import "./app/styles/lesson.css";
import "./app/styles/prose.css";
import "./app/styles/problems.css";
import "./app/styles/labs.css";
import "./app/styles/practice.css";
import "./app/styles/map.css";
import "./app/styles/glossary.css";
import "./app/styles/figures.css";
import "./app/styles/misc.css";
import "./widgets/lib/widgets.css";
import "./widgets/lib/iso/iso.css";
import "./widgets/lib/iso/theme.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { store } from "./app/store";

void store.init();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Development: the dev server reports edits to figures and content rebuilds instead of reloading
// every tab (see vite.config.ts). Reload only if this page is affected.
const hot = import.meta.hot as unknown as { on(event: string, cb: (data: { figures: string[] }) => void): void } | undefined;
if (hot) {
  hot.on("tminus:figure-changed", (data) => {
    if (data.figures.some((name) => document.querySelector(`.widget-host[data-widget="${CSS.escape(name)}"]`))) location.reload();
  });
  hot.on("tminus:content-changed", () => {
    // The figure gallery does not depend on lesson content; every other page does. A scratch tab
    // (/?scratch) keeps its progress in memory, which a reload would throw away: it is left alone
    // and picks up new content the next time it is loaded.
    if (location.hash.startsWith("#/widgets") || sessionStorage.getItem("tminus.scratch") === "1") return;
    location.reload();
  });
}
