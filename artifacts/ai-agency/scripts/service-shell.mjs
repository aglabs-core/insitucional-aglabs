/**
 * Páginas dos serviços prontas no HTML. Roda por último no build, uma vez por serviço:
 *
 *   node scripts/service-shell.mjs <página> <pasta em src>
 *
 * Usa dist/<página>.html (entrada própria no vite.config.ts) como base, grava
 * <rota>.html para cada página de src/<pasta>/shell.tsx, que o Cloudflare Pages
 * serve sem a extensão, e acrescenta os endereços ao sitemap gerado pelo
 * prerender-blog.
 */
import { build } from "vite";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = resolve(ROOT, "dist");
const [page, folder] = process.argv.slice(2);
if (!page || !folder) throw new Error("Uso: node scripts/service-shell.mjs <página> <pasta em src>");
const SSR_DIR = resolve(ROOT, `dist-${folder}-ssr`);
const HEAD = "<!--page-head-->";
const EMPTY_ROOT = '<div id="root"></div>';

const result = await build({
  configFile: resolve(ROOT, "vite.config.ts"),
  logLevel: "warn",
  publicDir: false,
  // Tudo no mesmo bundle, para não haver duas cópias do React (ver home-shell.mjs).
  ssr: { noExternal: true },
  build: {
    ssr: resolve(ROOT, `src/${folder}/shell.tsx`),
    outDir: SSR_DIR,
    emptyOutDir: true,
    rollupOptions: { output: { manualChunks: undefined } },
  },
});
const outputs = Array.isArray(result) ? result : [result];
const entry = outputs.flatMap((o) => o.output).find((c) => c.type === "chunk" && c.isEntry);
if (!entry) throw new Error(`[${page}] build sem arquivo de entrada`);
const { renderPages } = await import(pathToFileURL(resolve(SSR_DIR, entry.fileName)).href);
const pages = renderPages();

const template = readFileSync(resolve(DIST, `${page}.html`), "utf8");
for (const marker of [HEAD, EMPTY_ROOT]) {
  if (!template.includes(marker)) throw new Error(`[${page}] ${page}.html sem ${marker}`);
}
for (const { path, head, content } of pages) {
  if (content.match(/<h1\b/g)?.length !== 1) throw new Error(`[${page}] ${path} precisa de um único <h1>`);
  const file = resolve(DIST, `${path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(
    file,
    template.replace(HEAD, () => head).replace(EMPTY_ROOT, () => `<div id="root">${content}</div>`),
    "utf8",
  );
}

const sitemapPath = resolve(DIST, "sitemap.xml");
const sitemap = readFileSync(sitemapPath, "utf8");
if (!sitemap.includes("</urlset>")) throw new Error(`[${page}] sitemap.xml inválido`);
const urls = pages
  .map(({ url, lastmod }) => `  <url>\n    <loc>${url}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""}  </url>\n`)
  .join("");
writeFileSync(sitemapPath, sitemap.replace("</urlset>", () => `${urls}</urlset>`), "utf8");
rmSync(SSR_DIR, { recursive: true, force: true });
console.log(`[${page}] ${pages.length} páginas completas no HTML e no sitemap`);
