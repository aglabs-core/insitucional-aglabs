/**
 * Gera a ajuda do sistema para restaurantes a partir de uma fonte só:
 *
 *   src/content/ajuda-autoatendimento.json
 *     → dist/autoatendimento/ajuda.html  a página
 *     → dist/autoatendimento/ajuda.json  a versão de leitura, para o atendimento
 *
 * O JSON segue o contrato da ajuda do Barberias (/help/knowledge.json): schema_version,
 * product, revision (SHA-256 do array articles compacto) e articles com id, title, body e url.
 * O texto é puro: linhas "1." viram passos e linhas "- " viram lista. Preço, contrato e política
 * não entram aqui, só o que a página do produto já mostra.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const URL_PAGINA = "https://aglabs.ia.br/autoatendimento/ajuda";
const ZAP = "https://wa.me/5564993259857";
const TITULO = "Ajuda do sistema para restaurantes | AG LABS";
const DESCRICAO = "Como usar o totem, o QR code das mesas, a cozinha, a tela de senha e o caixa, o que a loja precisa ter e o que fazer quando algo não funciona.";

const { grupos } = JSON.parse(readFileSync(resolve(ROOT, "src/content/ajuda-autoatendimento.json"), "utf8"));
const artigos = grupos.flatMap((grupo) => grupo.artigos);

const ids = new Set();
for (const { id, titulo, texto } of [...grupos.map((g) => ({ ...g, texto: "-" })), ...artigos]) {
  if (!/^[a-z][a-z0-9-]{0,79}$/.test(id) || ids.has(id)) throw new Error(`[ajuda] id inválido ou repetido: ${id}`);
  ids.add(id);
  if (!titulo?.trim() || titulo.length > 200 || !texto?.trim() || texto.length > 8000) throw new Error(`[ajuda] texto vazio ou longo: ${id}`);
  if (/[<>]/.test(titulo + texto)) throw new Error(`[ajuda] sem HTML no texto: ${id}`);
}

const escapar = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const bloco = (parte) => {
  const linhas = parte.split("\n");
  for (const [marca, tag] of [[/^\d+\. /, "ol"], [/^- /, "ul"]]) {
    const inicio = linhas.findIndex((l) => marca.test(l));
    if (inicio < 0) continue;
    if (!linhas.slice(inicio).every((l) => marca.test(l))) throw new Error(`[ajuda] lista quebrada: ${linhas[inicio]}`);
    const antes = linhas.slice(0, inicio).join(" ");
    return `${antes ? `<p>${escapar(antes)}</p>` : ""}<${tag}>${linhas.slice(inicio).map((l) => `<li>${escapar(l.replace(marca, ""))}</li>`).join("")}</${tag}>`;
  }
  return `<p>${escapar(linhas.join(" "))}</p>`;
};
const figura = (i) => {
  if (!i) return "";
  if (!existsSync(resolve(ROOT, "public/autoatendimento/img", i.arquivo))) throw new Error(`[ajuda] imagem inexistente: ${i.arquivo}`);
  return `<img${i.altura > i.largura ? ' class="em-pe"' : ""} loading="lazy" src="/autoatendimento/img/${i.arquivo}" width="${i.largura}" height="${i.altura}" alt="${escapar(i.alt)}">`;
};

const dados = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "FAQPage", "@id": `${URL_PAGINA}#ajuda`, url: URL_PAGINA, inLanguage: "pt-BR", mainEntity: artigos.map((a) => ({ "@type": "Question", name: a.titulo, url: `${URL_PAGINA}#${a.id}`, acceptedAnswer: { "@type": "Answer", text: a.texto } })) },
    { "@type": "BreadcrumbList", itemListElement: [["Início", "https://aglabs.ia.br/"], ["Autoatendimento para restaurantes", "https://aglabs.ia.br/autoatendimento"], ["Ajuda", URL_PAGINA]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
  ],
};

const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<!-- Gerada por scripts/ajuda.mjs. Para mudar um texto, edite src/content/ajuda-autoatendimento.json. -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TITULO}</title>
<meta name="description" content="${DESCRICAO}">
<link rel="canonical" href="${URL_PAGINA}">
<link rel="alternate" type="application/json" href="${URL_PAGINA}.json">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AG LABS">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="${URL_PAGINA}">
<meta property="og:title" content="${TITULO}">
<meta property="og:description" content="${DESCRICAO}">
<meta property="og:image" content="https://aglabs.ia.br/autoatendimento/opengraph.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Totem de autoatendimento de uma hamburgueria em uma parede de madeira">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${TITULO}">
<meta name="twitter:description" content="${DESCRICAO}">
<meta name="twitter:image" content="https://aglabs.ia.br/autoatendimento/opengraph.jpg">
<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<meta name="theme-color" content="#120c0a">
<link rel="preload" as="font" type="font/woff2" href="/autoatendimento/archivo.woff2" crossorigin>
<link rel="stylesheet" href="/autoatendimento/pagina.css?v=6">
<link rel="stylesheet" href="/autoatendimento/ajuda.css?v=1">
<script type="application/ld+json">${JSON.stringify(dados)}</script>
<script src="/medicao-publica.js?v=7" defer></script>
</head>
<body>
<a class="pular" href="#conteudo">Ir para o conteúdo</a>
<header class="topo">
  <a class="marca" href="/">AG LABS</a>
  <nav aria-label="Sistema para restaurantes"><a href="/autoatendimento">Conhecer o sistema</a></nav>
  <a class="botao fino" data-zap href="${ZAP}" target="_blank" rel="noopener">Falar no WhatsApp</a>
</header>

<main id="conteudo">
<section class="a-topo">
  <div class="miolo">
    <h1>Ajuda do <mark>seu sistema</mark></h1>
    <p>Totem, QR code, cozinha, senha e caixa, com os passos de cada tela.</p>
    <form class="a-busca" role="search" hidden>
      <label for="busca">O que você quer resolver?</label>
      <input id="busca" type="text" autocomplete="off" placeholder="Exemplo: internet caiu">
      <p id="achados" aria-live="polite"></p>
    </form>
  </div>
</section>

<section class="a-corpo">
  <div class="miolo">
    <nav class="a-menu" aria-label="Assuntos">${grupos.map((g) => `<a href="#${g.id}">${escapar(g.titulo)}</a>`).join("")}</nav>
    <div class="a-grupos">
${grupos.map((g) => `      <section id="${g.id}">
        <h2>${escapar(g.titulo)}</h2>
${g.artigos.map((a) => `        <details id="${a.id}"><summary>${escapar(a.titulo)}</summary><div>${a.texto.split("\n\n").map(bloco).join("")}${figura(a.imagem)}</div></details>`).join("\n")}
      </section>`).join("\n")}
    </div>
  </div>
</section>

<section class="a-fim">
  <div class="miolo">
    <div><h2>Não achou <mark>a resposta?</mark></h2><p>Conte o que aconteceu, em qual tela e a que horas. A Maia, nossa atendente virtual, responde pelo WhatsApp e aciona a equipe quando precisa.</p></div>
    <a class="botao" data-zap href="${ZAP}" target="_blank" rel="noopener">Falar no WhatsApp</a>
  </div>
</section>
</main>

<footer>
  <div class="rodape"><b>AG LABS</b><span>Rio Verde, Goiás. Atendemos todo o Brasil.</span><nav aria-label="AG LABS"><a href="/autoatendimento">Sistema para restaurantes</a><a href="/autoatendimento#termos">Termos de uso</a><a href="/politica-de-privacidade">Privacidade</a></nav></div>
</footer>
<script src="/autoatendimento/ajuda.js?v=1" defer></script>
</body>
</html>
`;

const articles = artigos.map((a) => ({ id: a.id, title: a.titulo, body: a.texto, url: `${URL_PAGINA}#${a.id}` }));
const leitura = {
  schema_version: 1,
  product: "autoatendimento-restaurantes",
  revision: createHash("sha256").update(JSON.stringify(articles), "utf8").digest("hex"),
  articles,
};

const saida = resolve(ROOT, "dist/autoatendimento");
mkdirSync(saida, { recursive: true });
writeFileSync(resolve(saida, "ajuda.html"), html, "utf8");
writeFileSync(resolve(saida, "ajuda.json"), JSON.stringify(leitura), "utf8");
console.log(`[ajuda] ${articles.length} artigos na página e na versão de leitura`);
