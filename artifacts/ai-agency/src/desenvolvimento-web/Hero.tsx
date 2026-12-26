import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolioProjects, type PortfolioProject } from "./projects";

const AuroraBackground = lazy(() => import("./AuroraBackground"));

const featuredProjects = ["ag-labs-app-lp", "viajeki", "members"]
  .map((id) => portfolioProjects.find((project) => project.id === id))
  .filter(
    (project): project is PortfolioProject =>
      Boolean(project?.featured && project.url),
  );

export function Hero() {
  const [showAurora, setShowAurora] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 761px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncAurora = () => setShowAurora(desktop.matches && !motion.matches);
    syncAurora();
    desktop.addEventListener("change", syncAurora);
    motion.addEventListener("change", syncAurora);

    return () => {
      desktop.removeEventListener("change", syncAurora);
      motion.removeEventListener("change", syncAurora);
    };
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <Suspense fallback={null}>
        {showAurora && <AuroraBackground />}
      </Suspense>
      <div className="hero-copy section-shell">
        <p className="eyebrow">Design e desenvolvimento web</p>
        <h1 id="hero-title">
          Um site à altura
          <br />
          <span>do seu negócio.</span>
        </h1>
        <p className="hero-description">
          Design que representa sua marca. Uma experiência que aproxima
          clientes. Seu próximo site começa aqui.
        </p>
        <div className="hero-actions">
          <a href="#orcamento" className="button">
            Faça um orçamento rápido{" "}
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <a href="/desenvolvimento-web/portfolio" className="button portfolio-button">
            Ver portfólio <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </div>
        <p className="hero-note">
          Projetos sob medida. Do primeiro esboço à publicação.
        </p>
      </div>
      <div
        className="hero-showcase section-shell"
        aria-label="Projetos em destaque"
      >
        {featuredProjects.map((project, index) => (
          <a
            className="hero-case"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visitar ${project.title}, em nova aba`}
            key={project.title}
          >
            <figure>
              <div className="hero-case-image">
                <img
                  src={project.image}
                  alt={`Prévia de ${project.title}`}
                  width="1920"
                  height="950"
                  fetchPriority={index === 1 ? "high" : "auto"}
                />
              </div>
              <figcaption>
                <span>
                  {project.title}
                  <small>{project.format}</small>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </figcaption>
            </figure>
          </a>
        ))}
      </div>
    </section>
  );
}
