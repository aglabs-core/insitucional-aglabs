import { SITE_URL } from "@/atendente/content";
import { breadcrumb, company, faqPage } from "@/atendente/structured-data";
import { LAST_UPDATED, PATH, faq, roles, seo } from "./content";

const URL = `${SITE_URL}${PATH}`;
const ORGANIZATION = { "@id": `${SITE_URL}/#organization` };
const SERVICE = { "@id": `${URL}#servico` };

export function agentsStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...company,
      {
        "@type": "WebPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: seo.title,
        description: seo.description,
        dateModified: LAST_UPDATED,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: SERVICE,
        inLanguage: "pt-BR",
      },
      {
        "@type": "Service",
        ...SERVICE,
        name: "Agentes de IA para empresas",
        serviceType: "Desenvolvimento de agentes de inteligência artificial",
        url: URL,
        provider: ORGANIZATION,
        areaServed: { "@type": "Country", name: "Brasil" },
        description: seo.description,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Agentes",
          itemListElement: roles.map(({ title, description, link }) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `Agente de IA: ${title}`,
              description,
              ...(link && { url: `${SITE_URL}${link.href}` }),
            },
          })),
        },
      },
      breadcrumb({ name: "Agentes de IA", path: PATH }),
      faqPage(URL, faq),
    ],
  };
}
