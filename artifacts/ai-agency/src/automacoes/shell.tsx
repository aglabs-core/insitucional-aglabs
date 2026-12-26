import type { ReactNode } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { LAST_UPDATED, SITE_URL, serviceSeo, solutionsSeo } from "./content";
import HomePage from "./home-page";
import { SERVICE_PATH, SOLUTIONS_PATH } from "./paths";
import SolutionsPage from "./solutions-page";
import { serviceStructuredData, solutionsStructuredData } from "./structured-data";

// Usado só no build (scripts/service-shell.mjs): HTML completo de cada
// página, para quem não executa JavaScript ler as soluções e as dúvidas.

interface PageSeo {
  title: string;
  description: string;
}

function renderPage(path: string, { title, description }: PageSeo, page: ReactNode, structuredData: object) {
  const url = `${SITE_URL}${path}`;
  const image = `${SITE_URL}/automacoes/opengraph.jpg?v=2`;
  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </>,
  );
  // "<" escapado para nenhum texto conseguir fechar a tag <script>.
  const json = JSON.stringify(structuredData).replace(/</g, "\\u003c");
  return {
    path,
    url,
    lastmod: LAST_UPDATED,
    head: `${head}<script type="application/ld+json">${json}</script>`,
    content: renderToString(page),
  };
}

export function renderPages() {
  return [
    renderPage(SERVICE_PATH, serviceSeo, <HomePage />, serviceStructuredData()),
    renderPage(SOLUTIONS_PATH, solutionsSeo, <SolutionsPage />, solutionsStructuredData()),
  ];
}
