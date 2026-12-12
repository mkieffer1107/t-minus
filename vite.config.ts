import { defineConfig, type ModuleNode, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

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
  plugins: [figureIsolation(), react()],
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
  },
});
