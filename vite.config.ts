import { defineConfig } from "vite";
import dyadComponentTagger from "@dyad-sh/react-vite-component-tagger";
import react from "@vitejs/plugin-react-swc";
import svgr from "vite-plugin-svgr";
import path from "path";
import type { Plugin } from "vite";

// index.html is the home page. Every other page is React and starts from app.html.
const reactPages = (): Plugin => ({
  name: "react-pages",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const url = (req.url ?? "/").split("?")[0];
      if (url !== "/" && !/[.@]/.test(url) && req.headers.accept?.includes("text/html")) req.url = "/app.html";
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
    rollupOptions: { input: [path.resolve(__dirname, "index.html"), path.resolve(__dirname, "app.html")] },
  },
  plugins: [reactPages(), dyadComponentTagger(), react(), svgr({ include: "**/*.svg?react" })],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
