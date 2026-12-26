import { breadcrumb, company, faqPage } from "@/atendente/structured-data";
import { LAST_UPDATED, SITE_URL, faqs, serviceSeo, solutionsSeo } from "./content";
import { SERVICE_PATH, SOLUTIONS_PATH } from "./paths";
import { projects } from "./projects-data";

const SERVICE_URL = `${SITE_URL}${SERVICE_PATH}`;
const SOLUTIONS_URL = `${SITE_URL}${SOLUTIONS_PATH}`;
const ORGANIZATION = { "@id": `${SITE_URL}/#organization` };
const SERVICE = { "@id": `${SERVICE_URL}#servico` };

const servicePage = { name: "Automações", path: SERVICE_PATH };

function webPage(url: string, seo: { title: string; description: string }) {
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: seo.title,
    description: seo.description,
    dateModified: LAST_UPDATED,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: SERVICE,
    inLanguage: "pt-BR",
    primaryImageOfPage: `${SITE_URL}/automacoes/opengraph.jpg?v=2`,
  };
}

const service = {
  "@type": "Service",
  ...SERVICE,
  name: "Automações sob medida",
  serviceType: "Automação de processos com IA",
  url: SERVICE_URL,
  provider: ORGANIZATION,
  areaServed: { "@type": "Country", name: "Brasil" },
  description:
    "Desenho, integração e operação de automações sob medida: fluxos de trabalho, integração de sistemas e IA aplicada para reduzir o trabalho manual.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Soluções de automação AG LABS",
    itemListElement: projects.map((project) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: project.title,
        category: project.category,
        description: project.description,
        url: `${SOLUTIONS_URL}#${project.id}`,
      },
    })),
  },
};

export function serviceStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [...company, webPage(SERVICE_URL, serviceSeo), service, breadcrumb(servicePage)],
  };
}

export function solutionsStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...company,
      webPage(SOLUTIONS_URL, solutionsSeo),
      service,
      breadcrumb(servicePage, { name: "Soluções", path: SOLUTIONS_PATH }),
      faqPage(SOLUTIONS_URL, faqs),
    ],
  };
}
