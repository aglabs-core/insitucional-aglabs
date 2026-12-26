/**
 * Confere os metadados de cada página pronta em dist/. Roda por último no build
 * e o interrompe quando uma página indexável fica sem título, descrição,
 * canônica própria, imagem de compartilhamento ou lugar no sitemap.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SITE_URL = "https://aglabs.ia.br";
const DIST = resolve(dirname(fileURLToPath(import.meta.url)), "../dist");
const REQUIRED = [
  "description",
  "og:type",
  "og:site_name",
  "og:locale",
  "og:url",
  "og:title",
  "og:description",
  "og:image",
  "og:image:alt",
  "twitter:card",
  "twitter:title",
  "twitter:description",
  "twitter:image",
];

const sitemap = readFileSync(resolve(DIST, "sitemap.xml"), "utf8");
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
const problems = [];
const indexable = new Set();
const seen = { título: new Map(), descrição: new Map() };

for (const file of readdirSync(DIST, { recursive: true }).map(String).sort()) {
  if (!file.endsWith(".html")) continue;
  const path = file.replaceAll("\\", "/").replace(/\.html$/, "");
  const html = readFileSync(resolve(DIST, file), "utf8");
  const tags = [...html.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => tag);
  const metas = (key) =>
    tags
      .filter((tag) => tag.includes(`name="${key}"`) || tag.includes(`property="${key}"`))
      .map((tag) => tag.match(/content="([^"]*)"/)?.[1].trim() ?? "");
  if (metas("robots").some((value) => value.includes("noindex"))) continue;

  const url = path === "index" ? `${SITE_URL}/` : `${SITE_URL}/${path}`;
  indexable.add(url);
  const fail = (message) => problems.push(`${url}: ${message}`);
  const titles = [...html.split("</head>")[0].matchAll(/<title>([^<]+)<\/title>/g)].map(([, title]) => title);
  if (titles.length !== 1) fail(`${titles.length} títulos`);
  for (const key of REQUIRED) {
    const values = metas(key);
    if (values.length !== 1 || !values[0]) fail(`${key} ausente ou repetido`);
  }
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical !== url) fail(`canônica aponta para ${canonical}`);
  if (metas("og:url")[0] !== url) fail(`og:url aponta para ${metas("og:url")[0]}`);
  if ((html.match(/<h1\b/g) ?? []).length !== 1) fail("precisa de um único <h1>");
  if (!listed.includes(url)) fail("fora do sitemap");
  for (const image of new Set([...metas("og:image"), ...metas("twitter:image")])) {
    if (!image.startsWith("https://")) fail(`imagem sem endereço completo: ${image}`);
    else if (image.startsWith(SITE_URL) && !existsSync(resolve(DIST, `.${new URL(image).pathname}`))) {
      fail(`imagem inexistente: ${image}`);
    }
  }
  for (const [name, value] of [["título", titles[0]], ["descrição", metas("description")[0]]]) {
    if (seen[name].has(value)) fail(`${name} igual a ${seen[name].get(value)}`);
    seen[name].set(value, url);
  }
}
for (const url of listed) if (!indexable.has(url)) problems.push(`${url}: no sitemap, sem página indexável`);

if (problems.length) throw new Error(`[metadados] ${problems.length} problema(s):\n${problems.join("\n")}`);
console.log(`[metadados] ${indexable.size} páginas indexáveis com metadados completos`);
