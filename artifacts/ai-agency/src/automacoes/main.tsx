import type { ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { SOLUTIONS_PATH } from "./paths";
import "./automacoes.css";

// Entrada própria: as Automações têm visual e fonte próprios e não carregam
// o código nem o CSS da home.
const root = document.getElementById("root")!;
const path = window.location.pathname.replace(/\/$/, "");

const page: Promise<ReactNode> =
  path === SOLUTIONS_PATH
    ? import("./solutions-page").then(({ default: SolutionsPage }) => <SolutionsPage />)
    : import("./home-page").then(({ default: HomePage }) => <HomePage />);

void page.then((content) => {
  // No desenvolvimento o HTML vem vazio; no build, já vem com a página inteira.
  if (root.hasChildNodes()) hydrateRoot(root, content);
  else createRoot(root).render(content);
});
