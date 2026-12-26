import { createRoot, hydrateRoot } from "react-dom/client";
import AgentsPage from "./page";
import "@/index.css";

// Usa o visual do site institucional, mas com entrada própria: a página chega
// inteira no HTML e não carrega o código da home.
const root = document.getElementById("root")!;
// No desenvolvimento o HTML vem vazio; no build, já vem com a página inteira.
if (root.hasChildNodes()) hydrateRoot(root, <AgentsPage />);
else createRoot(root).render(<AgentsPage />);
