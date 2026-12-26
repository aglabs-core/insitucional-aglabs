import type { ReactNode } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { ChatbotProvider } from "./ChatbotContext";
import { LAST_UPDATED, SITE_URL, serviceSeo } from "./content";
import GuidePage from "./guide-page";
import { guides } from "./guides";
import ServicePage from "./service-page";
import { guideStructuredData, serviceStructuredData } from "./structured-data";

// Usado só no build (scripts/service-shell.mjs): HTML completo de cada
// página, para quem não executa JavaScript ler planos e dúvidas.

interface PageSeo {
  title: string;
  description: string;
  path: string;
}

function renderPage({ title, description, path }: PageSeo, page: ReactNode, structuredData: object) {
  const url = `${SITE_URL}${path}`;
  const image = `${SITE_URL}/atendente/opengraph.jpg?v=2`;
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
    content: renderToString(<ChatbotProvider>{page}</ChatbotProvider>),
  };
}

export function renderPages() {
  return [
    renderPage(serviceSeo, <ServicePage />, serviceStructuredData()),
    ...guides.map((guide) => renderPage(guide, <GuidePage path={guide.path} />, guideStructuredData(guide))),
  ];
}
