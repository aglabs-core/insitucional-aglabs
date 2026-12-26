import type { ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { PORTFOLIO_PATH, STUDY_IDS, studyPath } from "./paths";
import "./desenvolvimento-web.css";

// Entrada própria: o serviço mantém o visual que tinha em lp.aglabs.ia.br e
// não carrega o código nem o CSS da home.
const root = document.getElementById("root")!;
const path = window.location.pathname.replace(/\/$/, "");
const study = STUDY_IDS.find((id) => studyPath(id) === path);

const page: Promise<ReactNode> = study
  ? import("./study-page").then(({ default: StudyPage }) => <StudyPage id={study} />)
  : path === PORTFOLIO_PATH
    ? import("./portfolio-page").then(({ default: PortfolioPage }) => <PortfolioPage />)
    : import("./home-page").then(({ default: HomePage }) => <HomePage />);

void page.then((content) => {
  // No desenvolvimento o HTML vem vazio; no build, já vem com a página inteira.
  if (root.hasChildNodes()) hydrateRoot(root, content);
  else createRoot(root).render(content);
});
