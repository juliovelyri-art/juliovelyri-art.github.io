import { defineConfig, searchForWorkspaceRoot } from "vite";
import { execFileSync } from "node:child_process";
import { realpathSync } from "node:fs";

// Las páginas (ES y EN) se generan desde /site con `node site/build.mjs`, en un proceso
// aparte para que los cambios en /site se lean siempre frescos.
const generate = () => JSON.parse(execFileSync(process.execPath, ["site/build.mjs", "--json"], { encoding: "utf8" }));

function sitePages() {
  return {
    name: "site-pages",
    configureServer(server) {
      server.watcher.add("site");
      server.watcher.on("change", (file) => {
        if (!file.includes("/site/")) return;
        try { generate(); server.ws.send({ type: "full-reload" }); } catch (e) { console.error(e.message); }
      });
    },
  };
}

export default defineConfig(() => ({
  base: "/",
  plugins: [sitePages()],
  // node_modules puede ser un enlace a otra carpeta (ramas de trabajo): permitir leerlo en local
  server: { fs: { allow: [searchForWorkspaceRoot(process.cwd()), realpathSync("node_modules")] } },
  build: {
    target: "es2020",
    assetsInlineLimit: 0,
    rollupOptions: { input: generate() },
  },
}));
