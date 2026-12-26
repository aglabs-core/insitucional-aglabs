import { PORTFOLIO_PATH, SERVICE_PATH, studyPath } from "./paths";
import { studies } from "./studies";

export const SITE_URL = "https://aglabs.ia.br";

/** Data da última mudança de conteúdo destas páginas: vai para o sitemap. */
export const LAST_UPDATED = "2026-12-26";

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  type: "website" | "article";
  image: { path: string; alt: string; width: number; height: number };
  /** Imagem que aparece primeiro na página. */
  preload: string;
}

export const serviceSeo: PageSeo = {
  path: SERVICE_PATH,
  title: "Criação de sites e landing pages para empresas | AG LABS",
  description:
    "Sites institucionais, landing pages e lojas online com design e conteúdo sob medida. Conheça nossos projetos e peça um orçamento rápido pelo WhatsApp.",
  type: "website",
  image: {
    path: `${SERVICE_PATH}/opengraph.jpg`,
    alt: "AG LABS — Sites profissionais para negócios locais",
    width: 1280,
    height: 720,
  },
  preload: `${SERVICE_PATH}/images/viajeki-home.webp`,
};

export const portfolioSeo: PageSeo = {
  path: PORTFOLIO_PATH,
  title: "Portfólio de sites, landing pages e aplicativos — AG LABS",
  description:
    "Explore sites, aplicativos e blogs da AG LABS por Antonio Garcia. Conheça o Tom CRM, o Orquestra e o Viajeki e peça um orçamento para o seu projeto.",
  type: "website",
  image: {
    path: `${SERVICE_PATH}/portfolio-og.jpg?v=2`,
    alt: "Portfólio AG LABS por Antonio Garcia — Design e desenvolvimento web",
    width: 1200,
    height: 630,
  },
  preload: `${SERVICE_PATH}/images/hands-globe.webp`,
};

export const studySeo = studies.map((study) => ({
  study,
  seo: {
    path: studyPath(study.id),
    title: `${study.title} — ${study.topic} | AG LABS`,
    description: study.summary,
    type: "article",
    image: { path: `${SERVICE_PATH}/images/og-${study.id}.jpg`, alt: `Página inicial do ${study.title}`, width: 1200, height: 630 },
    preload: study.cover,
  } satisfies PageSeo,
}));
