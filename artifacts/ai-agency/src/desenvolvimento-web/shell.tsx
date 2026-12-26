import type { ReactNode } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import HomePage from "./home-page";
import PortfolioPage from "./portfolio-page";
import { LAST_UPDATED, SITE_URL, portfolioSeo, serviceSeo, studySeo, type PageSeo } from "./seo";
import { portfolioStructuredData, serviceStructuredData, studyStructuredData } from "./structured-data";
import StudyPage from "./study-page";

// Usado só no build (scripts/service-shell.mjs): HTML completo de cada página,
// para quem não executa JavaScript ler serviços, projetos e dúvidas.

function renderPage(seo: PageSeo, page: ReactNode, structuredData: object) {
  const url = `${SITE_URL}${seo.path}`;
  const image = `${SITE_URL}${seo.image.path}`;
  const head = renderToStaticMarkup(
    <>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={seo.type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content={String(seo.image.width)} />
      <meta property="og:image:height" content={String(seo.image.height)} />
      <meta property="og:image:alt" content={seo.image.alt} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={seo.image.alt} />
      <link rel="preload" as="image" href={seo.preload} fetchPriority="high" />
    </>,
  );
  // "<" escapado para nenhum texto conseguir fechar a tag <script>.
  const json = JSON.stringify(structuredData).replace(/</g, "\\u003c");
  return {
    path: seo.path,
    url,
    lastmod: LAST_UPDATED,
    head: `${head}<script type="application/ld+json">${json}</script>`,
    content: renderToString(page),
  };
}

export function renderPages() {
  return [
    renderPage(serviceSeo, <HomePage />, serviceStructuredData()),
    renderPage(portfolioSeo, <PortfolioPage />, portfolioStructuredData()),
    ...studySeo.map(({ study, seo }) =>
      renderPage(seo, <StudyPage id={study.id} />, studyStructuredData(study, seo)),
    ),
  ];
}
