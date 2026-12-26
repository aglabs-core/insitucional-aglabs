import { LAST_UPDATED, SITE_URL, faq, plans, serviceSeo, type Plan } from "./content";
import type { Guide } from "./guides";
import { SERVICE_PATH } from "./paths";

const SERVICE_URL = `${SITE_URL}${SERVICE_PATH}`;
const ORGANIZATION = { "@id": `${SITE_URL}/#organization` };
const WEBSITE = { "@id": `${SITE_URL}/#website` };
const SERVICE = { "@id": `${SERVICE_URL}#servico` };

// Os mesmos @id da página inicial: para o buscador, é a mesma empresa e o mesmo site.
export const company = [
  {
    "@type": "Organization",
    ...ORGANIZATION,
    name: "AG LABS Intelligence",
    alternateName: "AG LABS",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/android-chrome-512x512.png`,
    address: { "@type": "PostalAddress", addressLocality: "Rio Verde", addressRegion: "GO", addressCountry: "BR" },
    areaServed: { "@type": "Country", name: "Brasil" },
  },
  { "@type": "WebSite", ...WEBSITE, url: `${SITE_URL}/`, name: "AG LABS Intelligence", inLanguage: "pt-BR", publisher: ORGANIZATION },
];

function monthlyPrice(plan: Plan) {
  return {
    "@type": "UnitPriceSpecification",
    name: "Mensalidade",
    // Nos planos "a partir de", o valor é um piso, não o preço final.
    ...(plan.startingAt ? { minPrice: plan.price } : { price: plan.price }),
    priceCurrency: "BRL",
    unitCode: "MON",
  };
}

function setupPrice(plan: Plan) {
  return {
    "@type": "PriceSpecification",
    name: "Implantação",
    ...(plan.startingAt ? { minPrice: plan.setup } : { price: plan.setup }),
    priceCurrency: "BRL",
  };
}

export function breadcrumb(...pages: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "AG LABS", path: "/" }, ...pages].map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

export function faqPage(url: string, questions: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

const agentsPage = { name: "Agentes de IA", path: "/agentes-de-ia" };
const servicePage = { name: "Atendente de IA", path: SERVICE_PATH };

export function serviceStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...company,
      {
        "@type": "WebPage",
        "@id": `${SERVICE_URL}#webpage`,
        url: SERVICE_URL,
        name: serviceSeo.title,
        description: serviceSeo.description,
        dateModified: LAST_UPDATED,
        isPartOf: WEBSITE,
        about: SERVICE,
        inLanguage: "pt-BR",
        primaryImageOfPage: `${SITE_URL}/atendente/opengraph.jpg?v=2`,
      },
      {
        "@type": "Service",
        ...SERVICE,
        name: "Atendente de IA para WhatsApp",
        serviceType: "Atendente virtual com inteligência artificial para WhatsApp",
        url: SERVICE_URL,
        provider: ORGANIZATION,
        areaServed: { "@type": "Country", name: "Brasil" },
        description:
          "Responde pelo WhatsApp 24 horas por dia com base nas informações aprovadas do negócio, registra nome e contato e, no plano Corporate, agenda, monta pedidos e confirma pagamentos.",
        offers: plans.map((plan) => ({
          "@type": "Offer",
          name: `Plano ${plan.name}`,
          description: plan.description,
          url: `${SERVICE_URL}#planos`,
          seller: ORGANIZATION,
          priceSpecification: plan.setup ? [monthlyPrice(plan), setupPrice(plan)] : monthlyPrice(plan),
        })),
      },
      breadcrumb(agentsPage, servicePage),
      faqPage(SERVICE_URL, faq),
    ],
  };
}

export function guideStructuredData(guide: Guide) {
  const url = `${SITE_URL}${guide.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...company,
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: guide.title,
        description: guide.description,
        dateModified: LAST_UPDATED,
        isPartOf: WEBSITE,
        publisher: ORGANIZATION,
        about: {
          "@type": "Service",
          ...SERVICE,
          name: "Atendente de IA para WhatsApp",
          provider: ORGANIZATION,
          areaServed: { "@type": "Country", name: "Brasil" },
        },
        inLanguage: "pt-BR",
      },
      breadcrumb(agentsPage, servicePage, { name: guide.label, path: guide.path }),
      faqPage(url, guide.faq),
    ],
  };
}
