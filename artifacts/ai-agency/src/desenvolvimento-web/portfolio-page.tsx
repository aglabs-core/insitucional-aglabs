import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import { ProjectStack } from "./ProjectStack";
import {
  clientProjects,
  portfolioCategories,
  portfolioProjects,
  type PortfolioCategory,
} from "./projects";
import { BioCarousel } from "./BioCarousel";
import { studies } from "./studies";

const TEMPLATES_URL = "https://templates.aglabs.ia.br/templates";

const corners = [
  "top-left",
  "top-middle",
  "top-right",
  "middle-left",
  "middle-right",
  "bottom-left",
  "bottom-middle",
  "bottom-right",
];

type SelectionFrameProps = { children: React.ReactNode; className?: string };
function SelectionFrame({ children, className = "" }: SelectionFrameProps) {
  return (
    <div className={`selection-frame ${className}`}>
      {corners.map((corner) => (
        <i
          key={corner}
          className={`selection-handle ${corner}`}
          aria-hidden="true"
        />
      ))}
      {children}
    </div>
  );
}

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<
    PortfolioCategory | "todos"
  >("todos");

  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const listedProjects = portfolioProjects.filter(
    (project) => !project.client && project.category !== "blogs",
  );
  const [query, setQuery] = useState("");
  const normalize = (value: string) =>
    value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const results = query
    ? portfolioProjects.filter((project) => {
        const category = portfolioCategories.find((item) => item.id === project.category);
        const study = studies.find(item => item.id === project.id);
        const text = normalize([
          project.title, category?.title, project.categoryLabel, project.format,
          study?.topic, study?.summary, study?.solution, study?.result, study?.faq.flat().join(" "),
        ].join(" "));
        return normalize(query).split(/\s+/).every((term) => text.includes(term));
      })
    : listedProjects.filter((project) =>
        activeCategory === "todos" || project.category === activeCategory,
      );
  const blogs = portfolioProjects.filter((project) => project.category === "blogs");
  function selectCategory(category: PortfolioCategory | "todos") {
    setQuery("");
    setActiveCategory(category);
  }

  const contentsItems: {
    key: string;
    title: string;
    note: string;
    href: string;
    external?: boolean;
    onClick?: () => void;
  }[] = [
    ...portfolioCategories.filter(({ id }) => id === "sites" || id === "plataformas").map((category) => ({
      key: category.id,
      title: category.title,
      note: category.note,
      href: "#trabalhos",
      onClick: () => {
        selectCategory(category.id);
      },
    })),
    {
      key: "blogs",
      title: "Blogs",
      note: "Design editorial",
      href: "#blogs",
    },
    {
      key: "clientes",
      title: "Últimos clientes",
      note: "Entregas recentes",
      href: "#clientes",
    },
    {
      key: "bios",
      title: "Links na bio",
      note: "Páginas para o celular",
      href: "#links-na-bio",
    },
    {
      key: "templates",
      title: "Mais trabalhos",
      note: "Catálogo de templates",
      href: TEMPLATES_URL,
      external: true,
    },
  ];

  return (
    <div className="portfolio-page">
      <a className="skip-link" href="#portfolio-intro">
        Pular para o conteúdo
      </a>
      <main>
        <section
          className="pf-opening pf-noise-dark"
          aria-labelledby="portfolio-page-title"
        >
          <div className="pf-opening-inner">
            <a href="/desenvolvimento-web" className="pf-back">
              <ArrowLeft size={17} aria-hidden="true" /> AG LABS <span>/</span>{" "}
              Portfólio
            </a>
            <SelectionFrame className="pf-title-frame">
              <p className="pf-overline">Design &amp; desenvolvimento web</p>
              <h1 id="portfolio-page-title" aria-label="Portfólio">
                <span aria-hidden="true">Portf</span>
                <span className="pf-globe" aria-hidden="true">
                  <img src="/desenvolvimento-web/images/hands-globe.webp" alt="" width="900" height="900" />
                </span>
                <span aria-hidden="true">lio</span>
              </h1>
              <span className="pf-signature">AG LABS</span>
            </SelectionFrame>
            <form
              className="pf-search-bar"
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                const form = event.currentTarget;
                setQuery(String(new FormData(form).get("project") ?? "").trim());
                setActiveCategory("todos");
                form.reset();
                document.getElementById("trabalhos")?.focus({ preventScroll: true });
                document.getElementById("trabalhos")?.scrollIntoView();
              }}
            >
              <Search size={17} aria-hidden="true" />
              <input type="search" name="project" aria-label="Buscar projeto ou categoria"
                placeholder="Buscar projeto ou categoria" maxLength={80} />
              <span className="pf-search-caret" aria-hidden="true" />
              <button type="submit">
                Buscar <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </form>
            <a
              href="#portfolio-intro"
              className="pf-scroll"
              aria-label="Ir para a apresentação"
            >
              <ArrowDown size={19} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          className="pf-about pf-paper"
          id="portfolio-intro"
          aria-labelledby="pf-about-title"
        >
          <div className="pf-about-inner">
            <div className="pf-about-copy">
              <p className="pf-section-label">01 / QUEM CRIA</p>
              <h2 id="pf-about-title">
                Olá<span>!</span>
              </h2>
              <p className="pf-person">
                Eu sou Antonio Garcia, <span>fundador da AG LABS.</span>
              </p>
              <p className="pf-intro-strong">
                Ideias claras, design com identidade e tecnologia feita para
                funcionar.
              </p>
              <p className="pf-intro-text">
                Crio experiências digitais que ajudam marcas a mostrar o que
                fazem de um jeito próprio. Aqui você encontra sites, sistemas,
                produtos e experimentos feitos em diferentes momentos do meu
                trabalho.
              </p>
              <p className="pf-intro-text">
                Cada projeto começa com uma pergunta: o que precisa mudar para a
                experiência fazer sentido para quem usa?
              </p>
              <a href="#indice" className="pf-inline-link">
                Veja o que tem por aqui{" "}
                <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
            <img
              className="pf-portrait"
              src="/desenvolvimento-web/images/antonio-pencil-portrait.webp"
              alt="Ilustração a lápis de Antonio Garcia, criada a partir de uma foto dele"
              width="1400"
              height="700"
              loading="lazy"
              decoding="async"
            />
            <span className="pf-photo-note" aria-hidden="true">
              feito com intenção.
            </span>
          </div>
        </section>

        <section
          className="pf-contents pf-paper"
          id="indice"
          aria-labelledby="pf-contents-title"
        >
          <div className="pf-contents-inner">
            <p className="pf-handwriting pf-contents-kicker">Table of</p>
            <h2 id="pf-contents-title">
              Contents<span>.</span>
            </h2>
            <SelectionFrame className="pf-contents-frame">
              <div className="pf-contents-grid">
                {contentsItems.map((item, index) => (
                  <a
                    href={item.href}
                    key={item.key}
                    onClick={item.onClick}
                    className="pf-contents-item"
                    {...(item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <span className="pf-contents-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="pf-contents-name">
                      {item.title}
                      {item.external ? (
                        <ArrowUpRight size={16} aria-hidden="true" />
                      ) : null}
                    </span>
                    <span className="pf-contents-note">{item.note}</span>
                  </a>
                ))}
              </div>
            </SelectionFrame>
          </div>
        </section>

        <section
          className="pf-folio pf-noise-dark"
          aria-labelledby="pf-folio-title"
        >
          <div className="pf-folio-inner">
            <p className="pf-section-label">02 / TRABALHOS SELECIONADOS</p>
            <SelectionFrame className="pf-folio-frame">
              <h2 id="pf-folio-title">
                Web <span>Folio</span>
              </h2>
            </SelectionFrame>
            <p>
              Uma seleção de projetos criados para diferentes marcas, ideias e
              necessidades.
            </p>
            <a href="#trabalhos" className="pf-folio-scroll">
              Explorar os projetos <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          className="pf-work pf-paper"
          id="trabalhos" tabIndex={-1}
          aria-labelledby="pf-work-title"
        >
          <div className="pf-work-inner">
            <p className="pf-section-label">SELEÇÃO</p>
            <div className="pf-work-heading">
              <h2 id="pf-work-title">
                Projetos que falam por si<span>.</span>
              </h2>
              <p>
                Do atendimento pelo WhatsApp no Tom CRM à organização de notas no Orquestra, explore cada projeto pelo que ele resolve.
              </p>
            </div>
            <div
              className="pf-filters"
              role="group"
              aria-label="Filtrar projetos"
            >
              <button
                type="button"
                className={!query && activeCategory === "todos" ? "active" : ""}
                aria-pressed={!query && activeCategory === "todos"}
                onClick={() => selectCategory("todos")}
              >
                Todos <span>{listedProjects.length}</span>
              </button>
              {portfolioCategories.filter(({ id }) => id !== "blogs").map((category) => (
                <button
                  type="button"
                  key={category.id}
                  className={activeCategory === category.id ? "active" : ""}
                  aria-pressed={activeCategory === category.id}
                  onClick={() => selectCategory(category.id)}
                >
                  {category.title}
                </button>
              ))}
              <a href="#blogs">Blogs <ArrowDown size={14} aria-hidden="true" /></a>
            </div>
            <div aria-live="polite">
              {query && (
                <p className="pf-result">
                  {results.length} {results.length === 1 ? "resultado" : "resultados"} para “{query}”
                  <button type="button" onClick={() => selectCategory("todos")}>Limpar busca</button>
                </p>
              )}
              {results.length > 0 && (
                <ProjectStack key={activeCategory + query} projects={results} />
              )}
              {!results.length && <p className="pf-empty">Tente outro nome ou escolha uma categoria acima.</p>}
            </div>
            <div className="pf-templates-link">
              <p>
                Procurando mais ideias de visual? O catálogo VibeKit reúne os
                nossos modelos e experimentos de site.
              </p>
              <a
                href={TEMPLATES_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explorar os templates{" "}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section
          className="pf-folio pf-noise-dark"
          id="blogs"
          aria-labelledby="pf-blogs-sep-title"
        >
          <div className="pf-folio-inner">
            <p className="pf-section-label">03 / DESIGN EDITORIAL</p>
            <SelectionFrame className="pf-folio-frame">
              <h2 id="pf-blogs-sep-title">
                Blog <span>Folio</span>
              </h2>
            </SelectionFrame>
            <p>
              Dos guias de viagem aos artigos sobre tecnologia, cada blog
              tem o jeito de quem escreve e de quem lê.
            </p>
            <a href="#galeria-blogs" className="pf-folio-scroll">
              Explorar os blogs <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          className="pf-work pf-paper"
          id="galeria-blogs"
          aria-labelledby="pf-blogs-title"
        >
          <div className="pf-work-inner">
            <div className="pf-work-heading">
              <h2 id="pf-blogs-title">Blogs e guias<span>.</span></h2>
              <p>Explore as capas e abra cada publicação para conhecer os artigos.</p>
            </div>
            <div className="pf-blog-grid">
              {blogs.map((blog) => (
                <a key={blog.id} href={blog.url} target="_blank" rel="noopener noreferrer">
                  <img src={blog.image} width="1440" height="900" loading="lazy" decoding="async" alt={`Capa de ${blog.title}`} />
                  <strong>{blog.title} <ArrowUpRight size={18} aria-hidden="true" /></strong>
                  <small>{blog.categoryLabel}</small>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section
          className="pf-folio pf-noise-dark"
          aria-labelledby="pf-clients-sep-title"
        >
          <div className="pf-folio-inner">
            <p className="pf-section-label">04 / ÚLTIMOS CLIENTES</p>
            <SelectionFrame className="pf-folio-frame">
              <h2 id="pf-clients-sep-title">
                Novos <span>Clientes</span>
              </h2>
            </SelectionFrame>
            <p>
              Marcas que confiaram no nosso trabalho e já estão com o projeto
              no ar.
            </p>
            <a href="#clientes" className="pf-folio-scroll">
              Ver as entregas <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          className="pf-work pf-paper pf-clients"
          id="clientes"
          aria-labelledby="pf-clients-title"
        >
          <div className="pf-work-inner">
            <p className="pf-section-label">ENTREGAS · 2026</p>
            <div className="pf-work-heading">
              <h2 id="pf-clients-title">
                Entregas recentes<span>.</span>
              </h2>
              <p>
                Os projetos mais novos que saíram do papel para marcas que
                confiaram no nosso trabalho.
              </p>
            </div>
            <ProjectStack projects={clientProjects} />
          </div>
        </section>

        <section
          className="pf-folio pf-noise-dark"
          aria-labelledby="pf-bios-sep-title"
        >
          <div className="pf-folio-inner">
            <p className="pf-section-label">05 / LINKS NA BIO</p>
            <SelectionFrame className="pf-folio-frame">
              <h2 id="pf-bios-sep-title">
                Bio <span>Links</span>
              </h2>
            </SelectionFrame>
            <p>
              Páginas compactas, pensadas para o celular, que levam o público
              direto ao que importa.
            </p>
            <a href="#links-na-bio" className="pf-folio-scroll">
              Ver as páginas <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          className="pf-bios pf-paper"
          id="links-na-bio"
          aria-labelledby="pf-bios-title"
        >
          <div className="pf-bios-inner">
            <div className="pf-bios-copy">
              <p className="pf-section-label">PERFIS · PRODUTOS · VITRINES</p>
              <h2 id="pf-bios-title">
                Pequenas páginas.
                <br />
                <span>Conexões diretas.</span>
              </h2>
            </div>
            <BioCarousel />
            <p className="bio-credit">
              O <a href="/desenvolvimento-web/portfolio/mecard">MeCard</a> é a plataforma da AG LABS para criar cartões digitais.
              {" "}<a href="https://mecard.com.br/modelos">Ver todos os modelos ↗</a>
            </p>
          </div>
        </section>

        <section
          className="pf-closing pf-noise-dark"
          aria-labelledby="pf-closing-title"
        >
          <div className="pf-closing-inner">
            <div className="pf-closing-note" aria-hidden="true">
              <span>o próximo pode ser seu</span>
              <svg viewBox="0 0 110 88" fill="none">
                <path d="M100 4C51 8 14 39 19 67c2 11 16 15 31 7" />
                <path d="m36 57 14 17-20 6" />
              </svg>
            </div>
            <SelectionFrame className="pf-closing-frame">
              <span className="pf-closing-cube pf-closing-cube--top" aria-hidden="true" />
              <h2 id="pf-closing-title">Vamos criar juntos?</h2>
              <span className="pf-closing-cube pf-closing-cube--bottom" aria-hidden="true" />
            </SelectionFrame>
            <p>
              Um site, uma landing page ou uma experiência sob medida. Conte o
              que você precisa e vamos encontrar a melhor forma de construir.
            </p>
            <a className="pf-closing-action" href="/desenvolvimento-web#orcamento">
              Pedir um orçamento <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <footer className="pf-footer">
        <div>
          <a href="/desenvolvimento-web">AG LABS</a>
          <span>Portfólio · Rio Verde, GO</span>
        </div>
        <a href="/desenvolvimento-web">
          Voltar ao site <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </footer>
    </div>
  );
}
