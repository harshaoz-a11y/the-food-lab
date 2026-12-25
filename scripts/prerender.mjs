import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const templatePath = resolve(projectRoot, "dist/app.html");
const serverEntryPath = resolve(projectRoot, "dist-ssr/entry-server.js");

// Every React page gets its own HTML file, so search engines and link previews see real content,
// with its own title, description and canonical URL. The home page is static and needs none of this.
const routes = [
  {
    url: "/consults",
    file: "consults/index.html",
    title: "Precision Bio-Nutrition consults — The Food Lab, Bengaluru",
    description: "A free 20-minute Fit Call, then Baseline Mapping, an Interaction Blueprint and Adaptation Reviews. Precision Bio-Nutrition Starter ₹7,999 — personalised nutrition in Bengaluru that keeps the food you love.",
  },
  { url: "/404", file: "404.html", title: "Page not found — The Food Lab", description: "This page doesn’t exist.", noindex: true },
];

const template = await readFile(templatePath, "utf8");
const { render } = await import(pathToFileURL(serverEntryPath).href);
const rootMarker = '<div id="root"></div>';

if (!template.includes(rootMarker)) {
  throw new Error(`Could not find ${rootMarker} in ${templatePath}`);
}

const escapeAttr = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const route of routes) {
  let html = template.replace(rootMarker, `<div id="root">${render(route.url)}</div>`);
  if (route.title) {
    const canonical = `https://thefoodlab.in${route.url}`;
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(route.title)}</title>`)
      .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*"/g, `$1${escapeAttr(route.description)}"`)
      .replace(/(<meta (?:property|name)="(?:og:title|twitter:title)" content=")[^"]*"/g, `$1${escapeAttr(route.title)}"`)
      .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${canonical}"`)
      .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${canonical}"`);
  }
  if (route.noindex) html = html.replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />');
  const outPath = resolve(projectRoot, "dist", route.file);
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, html);
  console.log(`Prerendered ${route.url} into ${outPath}`);
}

// The empty shell is only a template.
await rm(templatePath);
