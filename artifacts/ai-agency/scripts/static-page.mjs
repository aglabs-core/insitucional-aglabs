/**
 * Põe no sitemap uma página pronta de public/, que o build só copia:
 *
 *   node scripts/static-page.mjs <página> <aaaa-mm-dd da última mudança>
 *
 * Roda depois do prerender-blog, que gera o sitemap. Título, descrição e imagem
 * da página são conferidos no fim do build por check-metadata.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), "../dist");
const [page, lastmod] = process.argv.slice(2);
if (!page || !/^\d{4}-\d{2}-\d{2}$/.test(lastmod ?? "")) throw new Error("Uso: node scripts/static-page.mjs <página> <aaaa-mm-dd>");
if (!existsSync(resolve(DIST, `${page}.html`))) throw new Error(`[${page}] sem dist/${page}.html`);

const file = resolve(DIST, "sitemap.xml");
const sitemap = readFileSync(file, "utf8");
if (!sitemap.includes("</urlset>")) throw new Error(`[${page}] sitemap.xml inválido`);
const entry = `  <url>\n    <loc>https://aglabs.ia.br/${page}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>\n`;
writeFileSync(file, sitemap.replace("</urlset>", () => `${entry}</urlset>`), "utf8");
console.log(`[${page}] página pronta no sitemap`);
