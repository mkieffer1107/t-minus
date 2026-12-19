import { readFileSync } from "node:fs";
import { defineConfig, type ModuleNode, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Build only. Home comes with the first download; every other page is its own chunk, which the app asks
 * for once it has started (src/app/App.tsx), and a lesson's text is asked for only once that chunk has
 * arrived. On a phone on a mobile connection each step waits on the one before. This writes a few lines
 * into index.html that read the address and start fetching that page's chunks and data straight away,
 * alongside the app itself. (Measured on a throttled phone: a lesson's text appears about half a second
 * sooner. Preloading the text fonts as well was slower: they took bandwidth from the app's code.)
 *
 * The table mirrors the routes of src/app/router.tsx and the pages of App.tsx. A route missing here is
 * only fetched later, as before; nothing else depends on it.
 */
const EARLY: { route: RegExp; page: string; data?: string }[] = [
  { route: /^\/lesson\/([a-z0-9-]+)$/, page: "Lesson", data: "lessons/$1.json" },
  // A lesson's practice asks for the lesson's text only if the practice is open to the reader: no early fetch.
  { route: /^\/(?:lesson\/[a-z0-9-]+\/practice|review|practice|drill\/[^/]+|part\/[^/]+\/review|frr\/[^/]+)$/, page: "Practice" },
  { route: /^\/(?:map|part\/[^/]+)$/, page: "Course" },
  { route: /^\/contents$/, page: "Contents" },
  { route: /^\/glossary(?:\/[^/]+)?$/, page: "Glossary", data: "glossary.json" },
  { route: /^\/figures$/, page: "Figures", data: "figures.json" },
  { route: /^\/(?:labs|progress|log|settings|widgets(?:\/[^/]+)?)$/, page: "Misc" },
];

function earlyFetch(): Plugin {
  return {
    name: "tminus-early-fetch",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const bundle = ctx.bundle;
        if (!bundle || !ctx.chunk) return html;
        const chunks = Object.values(bundle).filter((c) => c.type === "chunk");
        const byFile = new Map(chunks.map((c) => [c.fileName, c]));
        // Everything the first download already brings.
        const loaded = new Set<string>();
        const walk = (file: string, into: Set<string>) => {
          if (into.has(file) || loaded.has(file)) return;
          into.add(file);
          for (const dep of byFile.get(file)?.imports ?? []) walk(dep, into);
        };
        walk(ctx.chunk.fileName, loaded);
        const table = EARLY.map(({ route, page, data }) => {
          const chunk = chunks.find((c) => c.isDynamicEntry && c.facadeModuleId?.replace(/\\/g, "/").endsWith(`/src/app/pages/${page}.tsx`));
          if (!chunk) throw new Error(`tminus-early-fetch: no chunk for src/app/pages/${page}.tsx`);
          const files = new Set<string>();
          walk(chunk.fileName, files);
          const css = [...files].flatMap((f) => [...(byFile.get(f)?.viteMetadata?.importedCss ?? [])]);
          return [route.source, [...css, ...files].map((f) => `./${f}`), data ? `./content/${data}` : 0];
        });
        const version = (JSON.parse(readFileSync(new URL("./src/generated/course.json", import.meta.url), "utf8")) as { version: string }).version;
        const script =
          `<script>(function(){try{var h=location.hash.slice(1).split("?")[0]||"/",t=${JSON.stringify(table)};` +
          `function a(r,u,s){var l=document.createElement("link");l.rel=r;l.href=u;if(s)l.as=s;l.crossOrigin="";document.head.appendChild(l)}` +
          `for(var i=0;i<t.length;i++){var m=new RegExp(t[i][0]).exec(h);if(!m)continue;` +
          `t[i][1].forEach(function(f){/\\.css$/.test(f)?a("preload",f,"style"):a("modulepreload",f)});` +
          `if(t[i][2])a("preload",t[i][2].replace("$1",m[1])+"?v=${version}","fetch");break}}catch(e){}})()</script>\n    `;
        // Before the first stylesheet: a script after it would wait for the stylesheet to arrive.
        const at = html.indexOf(`<link rel="stylesheet"`);
        if (at < 0) throw new Error("tminus-early-fetch: no stylesheet link in index.html");
        return html.slice(0, at) + script + html.slice(at);
      },
    },
  };
}

/**
 * Build only. KaTeX and Lubrifont list .woff and .ttf copies of their fonts after the .woff2 ones.
 * Every browser that can run this site (ES2022 modules) takes the woff2, so the others were never
 * downloaded; leaving them out keeps about 1 MB of unused files out of the published site.
 */
function woff2Only(): Plugin {
  return {
    name: "tminus-woff2-only",
    apply: "build",
    enforce: "pre",
    transform(code, id) {
      if (!/\/node_modules\/(?:katex|@fontsource[\w-]*)\/.+\.css(?:\?|$)/.test(id.replace(/\\/g, "/"))) return;
      return code.replace(/,\s*url\([^)]+\.(?:woff|ttf)\)\s*format\(["'](?:woff|truetype)["']\)/g, "");
    },
  };
}

/**
 * Development only. An edit to a figure (anything under src/widgets except the shared lib) or a
 * content rebuild would normally reload every open tab. Instead, tell the tabs what changed and
 * let each decide (src/main.tsx): a tab reloads only if it is showing a figure the edit affects.
 * Several people — or agents — can then work on different figures against one dev server without
 * resetting each other's pages.
 */
function figureIsolation(): Plugin {
  const figureFile = /\/src\/widgets\/(?!lib\/)[^/]+\/([^/_][^/]*)\.tsx$/;
  return {
    name: "tminus-figure-isolation",
    apply: "serve",
    enforce: "pre",
    handleHotUpdate({ file, modules, server }) {
      const path = file.replace(/\\/g, "/");
      const content = path.endsWith("/src/generated/course.json");
      if (!content && !/\/src\/widgets\/(?!lib\/)/.test(path)) return;
      // Walk up from the changed module to the figures that (directly or through helpers) use it.
      const figures = new Set<string>();
      const seen = new Set<ModuleNode>();
      const walk = (mod: ModuleNode) => {
        if (seen.has(mod)) return;
        seen.add(mod);
        const hit = mod.file ? figureFile.exec(mod.file.replace(/\\/g, "/")) : null;
        if (hit) {
          figures.add(hit[1]!);
          return;
        }
        if (!content) mod.importers.forEach(walk);
      };
      modules.forEach(walk);
      for (const mod of seen) server.moduleGraph.invalidateModule(mod);
      server.ws.send({ type: "custom", event: content ? "tminus:content-changed" : "tminus:figure-changed", data: { figures: [...figures] } });
      return [];
    },
  };
}

const apiPort = Number(process.env.TMINUS_API_PORT ?? 8787);
const webPort = Number(process.env.TMINUS_WEB_PORT ?? process.env.PORT ?? 5173);

// `base: "./"` + hash routing means the built site works from any path:
// GitHub Pages project sites, a file server, or the bundled Bun server.
export default defineConfig({
  base: "./",
  plugins: [figureIsolation(), woff2Only(), react(), earlyFetch()],
  server: {
    port: webPort,
    strictPort: true,
    proxy: { "/api": { target: `http://localhost:${apiPort}`, changeOrigin: false } },
  },
  // The coding labs' Python worker (src/app/codelab/py.worker.ts) loads MicroPython, whose module
  // uses top-level await: workers are bundled as ES modules.
  worker: { format: "es" },
  build: {
    outDir: "dist",
    target: "es2022",
    chunkSizeWarningLimit: 1200,
    rolldownOptions: {
      output: {
        // The big libraries in chunks of their own, which import nothing of the app's. A chunk's file name
        // is a hash that covers the names of the chunks it imports, so a change anywhere in the app or the
        // content renames almost every chunk of the app; these keep their names, and a returning reader's
        // browser keeps them, from one deploy to the next (React, KaTeX, the code editor, jax).
        codeSplitting: {
          groups: [
            { name: "react", test: /[\\/]node_modules[\\/](?:react|react-dom|scheduler)[\\/]/ },
            // Its JavaScript only: the stylesheet stays in the app's, which every page loads.
            { name: "katex", test: /[\\/]node_modules[\\/]katex[\\/].*\.m?js$/ },
            { name: "codemirror", test: /[\\/]node_modules[\\/](?:@codemirror|@lezer|style-mod|w3c-keyname|crelt|@marijn)[\\/]/ },
            // Vite's helper for loading a lazy chunk, which libraries with lazy imports of their own (jax) use.
            { name: "preload", test: /vite[\\/](?:preload-helper|modulepreload-polyfill)/ },
          ],
        },
      },
    },
  },
});
