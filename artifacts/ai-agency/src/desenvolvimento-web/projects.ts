/** Curated public portfolio. Keep this list short; VibeKit has its own catalog. */
export type PortfolioCategory =
  "sites" | "plataformas" | "lojas" | "ia" | "blogs";

export type PortfolioProject = {
  id: string;
  title: string;
  category: PortfolioCategory;
  categoryLabel: string;
  format: string;
  image: string;
  url?: string;
  study?: boolean;
  homepage?: boolean;
  featured?: boolean;
  /** Recent client work, shown in its own section on /portfolio. */
  client?: boolean;
  imagePosition?: string;
};

export const portfolioCategories: {
  id: PortfolioCategory;
  title: string;
  note: string;
}[] = [
  { id: "sites", title: "Sites e landing pages", note: "Presença digital" },
  { id: "plataformas", title: "Plataformas", note: "Produtos e sistemas" },
  { id: "lojas", title: "Lojas online", note: "E-commerce" },
  { id: "ia", title: "IA aplicada", note: "Experiências com IA" },
  { id: "blogs", title: "Blogs", note: "Projetos editoriais" },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "ag-labs-app",
    title: "AG LABS App",
    category: "ia",
    categoryLabel: "IA generativa",
    format: "Aplicativo web",
    image: "/desenvolvimento-web/images/app-aglabs-interface.webp",
    url: "https://aglabs.app.br/",
    homepage: true,
  },
  {
    id: "tom-crm",
    study: true,
    title: "Tom CRM",
    category: "plataformas",
    categoryLabel: "Atendimento em equipe pelo WhatsApp",
    format: "CRM",
    image: "/desenvolvimento-web/images/tom-crm.webp",
    url: "https://tom.aglabs.ia.br/",
  },
  {
    id: "orquestra",
    title: "Orquestra",
    category: "plataformas",
    categoryLabel: "Notas Markdown em quadros e calendários",
    format: "Aplicativo local",
    image: "/desenvolvimento-web/images/orquestra.webp",
    url: "https://github.com/aglabsrv-sys/orquestra",
  },
  {
    id: "viajeki",
    study: true,
    title: "Viajeki",
    category: "plataformas",
    categoryLabel: "Planejador de viagens com IA",
    format: "Aplicativo web",
    image: "/desenvolvimento-web/images/viajeki-home.webp",
    url: "https://viajeki.com.br/",
    homepage: true,
    featured: true,
  },
  {
    id: "members",
    title: "Members",
    category: "plataformas",
    categoryLabel: "Educação e criadores",
    format: "Plataforma web",
    image: "/desenvolvimento-web/images/members-home.webp",
    url: "https://members.ia.br/",
    homepage: true,
    featured: true,
  },
  {
    id: "mecard",
    study: true,
    title: "MeCard",
    category: "plataformas",
    categoryLabel: "Cartão de visita digital e link na bio",
    format: "Plataforma web",
    image: "/desenvolvimento-web/images/mecard-app.webp",
    url: "https://mecard.com.br/",
  },
  {
    id: "ag-labs-app-lp",
    title: "AG LABS App — Sobre",
    category: "sites",
    categoryLabel: "IA generativa",
    format: "Landing page",
    image: "/desenvolvimento-web/images/app-aglabs-sobre.webp",
    url: "https://aglabs.app.br/sobre",
    featured: true,
    homepage: true,
  },
  {
    id: "viajeki-blog",
    title: "Blog do Viajeki",
    category: "blogs",
    categoryLabel: "Guias de viagem",
    format: "Blog editorial",
    image: "/desenvolvimento-web/images/viajeki-blog.webp",
    url: "https://viajeki.com.br/blog",
  },
  {
    id: "members-blog",
    title: "Blog do Members",
    category: "blogs",
    categoryLabel: "Educação e criadores",
    format: "Blog editorial",
    image: "/desenvolvimento-web/images/members-blog.webp",
    url: "https://members.ia.br/blog",
  },
  {
    id: "mecard-blog",
    title: "Blog do MeCard",
    category: "blogs",
    categoryLabel: "Apresentação profissional",
    format: "Blog editorial",
    image: "/desenvolvimento-web/images/mecard-blog.webp",
    url: "https://mecard.com.br/blog",
  },
  {
    id: "fonte-viva",
    title: "Fonte Viva",
    category: "blogs",
    categoryLabel: "Conteúdo cristão",
    format: "Blog editorial",
    image: "/desenvolvimento-web/images/fonte-viva-blog.webp",
    url: "https://systems-blog-cristao.jwjtxw.easypanel.host/",
  },
  {
    id: "ag-labs-blog",
    title: "Blog AG LABS",
    category: "blogs",
    categoryLabel: "IA e tecnologia",
    format: "Blog editorial",
    image: "/desenvolvimento-web/images/ag-labs-blog.webp",
    url: "https://aglabs.ia.br/blog",
  },
  {
    id: "gabrielle-garcia",
    title: "Gabrielle Garcia",
    category: "sites",
    categoryLabel: "Saúde e bem-estar",
    format: "Site profissional",
    image: "/desenvolvimento-web/images/gabrielle-garcia-home.webp",
    url: "https://gabinutri.com.br/",
    client: true,
  },
  {
    id: "barber-pro",
    title: "Barber Pro",
    category: "plataformas",
    categoryLabel: "Beleza e serviços",
    format: "Plataforma web",
    image: "/desenvolvimento-web/images/barber-pro.webp",
    url: "https://barberias.com.br/",
  },
  {
    id: "birolo-silva",
    title: "Birolo & Silva Contabilidade",
    category: "sites",
    categoryLabel: "Contabilidade",
    format: "Site institucional",
    image: "/desenvolvimento-web/images/birolo-silva-home.webp",
    url: "https://biroloesilvacontabilidade.com.br/",
    client: true,
  },
  {
    id: "ag-labs",
    title: "AG LABS",
    category: "sites",
    categoryLabel: "Tecnologia",
    format: "Site institucional",
    image: "/desenvolvimento-web/images/aglabs-insitucional.webp",
    url: "https://aglabs.ia.br/",
  },
  {
    id: "ag-books",
    title: "AG Books",
    category: "lojas",
    categoryLabel: "Produtos digitais",
    format: "Loja online",
    image: "/desenvolvimento-web/images/agbooks-store-current.webp",
    // Public URL previously used by AGBooks did not resolve on 2026-09-24.
    // Restore a link after verifying the current public destination.
  },
];

export const clientProjects = portfolioProjects.filter(
  (project) => project.client,
);

export const homepageProjects = portfolioProjects.filter(
  (project) => project.homepage,
);

/** Mobile-first projects presented separately from the main work filters. */
function model(id: string, title: string, label: string, tint: string) {
  return { title, label, tint, image: `/desenvolvimento-web/images/mc-${id}.webp`,
    url: `https://mecard.com.br/modelos?template=${id}`, demo: true };
}

export const meCardModels = [
  model("baker", "Doce celebração", "Confeitaria", "#efb6ac"),
  model("coast", "Maré criativa", "Fotografia", "#86b9b6"),
  model("ceramics-shop", "Cerâmica autoral", "Vitrine", "#cab0db"),
  model("lawyer", "Advocacia em foco", "Advocacia", "#c9aa86"),
  model("yoga", "Yoga & equilíbrio", "Bem-estar", "#b7a0df"),
  model("creative-shop", "Estúdio criativo", "Design", "#9b80b5"),
  model("doctor", "Cuidado próximo", "Saúde", "#b0cfaf"),
  model("banners", "Rotas & descobertas", "Viagens", "#8bb6e6"),
];

const publishedBios = [
  {
    title: "AG LABS",
    label: "Bio da marca",
    description: "Produtos, serviços e caminhos de contato em um só lugar.",
    image: "/desenvolvimento-web/images/bio-aglabs-v2.webp",
    url: "https://bio.aglabs.ia.br/",
  },
  {
    title: "Antonio Garcia",
    label: "Bio pessoal",
    description: "Uma apresentação compacta entre tecnologia e música.",
    image: "/desenvolvimento-web/images/bio-antonio-v3.webp",
    url: "https://bio.agmusic.ia.br/",
  },
  {
    title: "Antonio · Loja Labs",
    label: "Bio de produtos",
    description: "Uma apresentação pessoal com acesso direto aos produtos digitais.",
    image: "/desenvolvimento-web/images/bio-lojalabs.webp",
    url: "https://bio.lojalabs.com.br/",
  },
  {
    title: "Achadinhos da Amazon",
    label: "Vitrine de produtos",
    description: "Curadoria de produtos com busca e caminhos diretos para a compra.",
    image: "/desenvolvimento-web/images/bio-afag.webp",
    url: "https://afag.shop/",
  },
];

export const portfolioBioProjects = Array.from(
  { length: Math.max(Math.ceil(meCardModels.length / 2), publishedBios.length) },
  (_, i) => [
    ...meCardModels.slice(i * 2, i * 2 + 2),
    ...publishedBios.slice(i, i + 1).map(item => ({ ...item, demo: false, tint: "#91acfb" })),
  ],
).flat();
