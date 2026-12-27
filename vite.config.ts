import { defineConfig } from "vite";
import dyadComponentTagger from "@dyad-sh/react-vite-component-tagger";
import react from "@vitejs/plugin-react-swc";
import svgr from "vite-plugin-svgr";
import path from "path";
import type { Plugin } from "vite";

// index.html and consults/index.html are static pages. Every other page is React and starts from app.html.
const reactPages = (): Plugin => ({
  name: "react-pages",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = (req.url ?? "/").split("?")[0];
      if (url === "/consults") return void res.writeHead(307, { Location: "/consults/" }).end();
      if (url !== "/" && url !== "/consults/" && url !== "/protein-11/" && !/[.@]/.test(url) && req.headers.accept?.includes("text/html")) req.url = "/app.html";
      next();
    });
  },
});

export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  build: {
    rollupOptions: { input: ["index.html", "consults/index.html", "protein-11/index.html", "app.html"].map((page) => path.resolve(__dirname, page)) },
  },
  plugins: [reactPages(), dyadComponentTagger(), react(), svgr({ include: "**/*.svg?react" })],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
