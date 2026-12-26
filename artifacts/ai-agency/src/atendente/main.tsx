import type { ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { ChatbotProvider } from "./ChatbotContext";
import { GUIDE_PATHS } from "./paths";
import "./atendente.css";

// Entrada própria: o Atendente tem visual claro, separado do tema escuro do
// resto do site, e não carrega o código nem o CSS da home.
const root = document.getElementById("root")!;
const path = window.location.pathname.replace(/\/$/, "");
const guide = GUIDE_PATHS.find((item) => item === path);

const page: Promise<ReactNode> = guide
  ? import("./guide-page").then(({ default: GuidePage }) => <GuidePage path={guide} />)
  : import("./service-page").then(({ default: ServicePage }) => <ServicePage />);

void page.then((content) => {
  const app = <ChatbotProvider>{content}</ChatbotProvider>;
  // No desenvolvimento o HTML vem vazio; no build, já vem com a página inteira.
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
});
