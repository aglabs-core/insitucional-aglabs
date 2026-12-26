import { faqs } from "./content";
import { portfolioProjects } from "./projects";
import { LAST_UPDATED, SITE_URL, portfolioSeo, serviceSeo, type PageSeo } from "./seo";
import type { Study } from "./studies";

const absolute = (path: string) => new URL(path, SITE_URL).href;

const ORGANIZATION = { "@id": `${SITE_URL}/#organization` };
const WEBSITE = { "@id": `${SITE_URL}/#website` };
const SERVICE = { "@id": `${absolute(serviceSeo.path)}#servico` };
const BRAZIL = { "@type": "Country", name: "Brasil" };

// Os mesmos @id da página inicial: para o buscador, é a mesma empresa e o mesmo site.
const company = [
  {
    "@type": "Organization",
    ...ORGANIZATION,
    name: "AG LABS Intelligence",
    alternateName: "AG LABS",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/android-chrome-512x512.png`,
    address: { "@type": "PostalAddress", addressLocality: "Rio Verde", addressRegion: "GO", addressCountry: "BR" },
    areaServed: BRAZIL,
  },
  { "@type": "WebSite", ...WEBSITE, url: `${SITE_URL}/`, name: "AG LABS Intelligence", inLanguage: "pt-BR", publisher: ORGANIZATION },
];

const servicePage = { name: "Desenvolvimento web", path: serviceSeo.path };
const portfolioPage = { name: "Portfólio", path: portfolioSeo.path };

function breadcrumb(...pages: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "AG LABS", path: "/" }, ...pages].map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absolute(path),
    })),
  };
}

function page(type: string, seo: PageSeo) {
  const url = absolute(seo.path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: seo.title,
    description: seo.description,
    dateModified: LAST_UPDATED,
    inLanguage: "pt-BR",
    isPartOf: WEBSITE,
    publisher: ORGANIZATION,
    primaryImageOfPage: absolute(seo.image.path),
  };
}

const graph = (...items: object[]) => ({ "@context": "https://schema.org", "@graph": [...company, ...items] });

export function serviceStructuredData() {
  const url = absolute(serviceSeo.path);
  return graph(
    { ...page("WebPage", serviceSeo), about: SERVICE },
    {
      "@type": "Service",
      ...SERVICE,
      name: "Desenvolvimento web sob medida",
      serviceType: "Criação de sites, sistemas web e redesenho de software",
      url,
      provider: ORGANIZATION,
      areaServed: BRAZIL,
      description:
        "Sites institucionais, landing pages, lojas online e sistemas web com design e conteúdo sob medida, além do redesenho de sites e softwares existentes.",
    },
    breadcrumb(servicePage),
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  );
}

export function portfolioStructuredData() {
  return graph(
    {
      ...page("CollectionPage", portfolioSeo),
      author: { "@type": "Person", name: "Antonio Garcia" },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: portfolioProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            url: project.url,
            image: absolute(project.image),
            description: `${project.categoryLabel} · ${project.format}`,
          },
        })),
      },
    },
    breadcrumb(servicePage, portfolioPage),
  );
}

export function studyStructuredData(study: Study, seo: PageSeo) {
  return graph(
    page("WebPage", seo),
    {
      "@type": "Article",
      headline: seo.title,
      url: absolute(seo.path),
      image: absolute(seo.image.path),
      description: seo.description,
      inLanguage: "pt-BR",
      articleSection: study.topic,
      about: { "@type": "SoftwareApplication", name: study.title, url: study.url },
      author: ORGANIZATION,
      publisher: ORGANIZATION,
    },
    breadcrumb(servicePage, portfolioPage, { name: study.title, path: seo.path }),
  );
}
