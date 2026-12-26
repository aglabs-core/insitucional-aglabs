import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { Router } from "wouter";
import { SITE_URL } from "@/atendente/content";
import { LAST_UPDATED, PATH, seo } from "./content";
import AgentsPage from "./page";
import { agentsStructuredData } from "./structured-data";

// Usado só no build (scripts/service-shell.mjs): HTML completo da página.
export function renderPages() {
  const url = `${SITE_URL}${PATH}`;
  const head = renderToStaticMarkup(
    <>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
    </>,
  );
  // "<" escapado para nenhum texto conseguir fechar a tag <script>.
  const json = JSON.stringify(agentsStructuredData()).replace(/</g, "\\u003c");
  return [
    {
      path: PATH,
      url,
      lastmod: LAST_UPDATED,
      head: `${head}<script type="application/ld+json">${json}</script>`,
      // O rodapé lê o endereço atual, que no build não existe.
      content: renderToString(<Router ssrPath={PATH}><AgentsPage /></Router>),
    },
  ];
}
