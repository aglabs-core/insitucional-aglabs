import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

const isReplit = process.env.REPL_ID !== undefined;
const isDev = process.env.NODE_ENV !== "production";

const port = Number(process.env.PORT) || 3000;
const basePath = process.env.BASE_PATH || "/";

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    {
      // No desenvolvimento, as páginas de cada serviço usam a entrada própria.
      name: "servicos-dev",
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (/^\/atendente-de-ia\/[\w-]+\/?(\?|$)/.test(req.url ?? "")) req.url = "/atendente-de-ia.html";
          if (/^\/automacoes(\/solucoes)?\/?(\?|$)/.test(req.url ?? "")) req.url = "/automacoes.html";
          if (/^\/desenvolvimento-web\/portfolio(\/[\w-]+)?\/?(\?|$)/.test(req.url ?? "")) req.url = "/desenvolvimento-web.html";
          next();
        });
      },
    },
    ...(isDev && isReplit
      ? [
          (await import("@replit/vite-plugin-runtime-error-modal")).default(),
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, ".."),
            }),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, "index.html"),
        // Visual da home, com a página inteira no HTML (src/agentes).
        agentes: path.resolve(import.meta.dirname, "agentes-de-ia.html"),
        // Visual próprio, sem o CSS e o código da home (uma pasta de src por serviço).
        atendente: path.resolve(import.meta.dirname, "atendente-de-ia.html"),
        // Idem, para as Automações (src/automacoes).
        automacoes: path.resolve(import.meta.dirname, "automacoes.html"),
        // Base das páginas de política e termos, que são do app da home (src/politicas).
        politicas: path.resolve(import.meta.dirname, "politica-de-privacidade.html"),
        admin: path.resolve(import.meta.dirname, "admin.html"),
        desenvolvimentoWeb: path.resolve(import.meta.dirname, "desenvolvimento-web.html"),
      },
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("react-dom") || id.includes("react/")) return "vendor";
            if (id.includes("framer-motion")) return "motion";
            if (id.includes("@supabase")) return "supabase";
            // Parser de HTML dos posts guardados em HTML: chunk próprio, baixado sob demanda.
            if (id.includes("rehype-raw") || id.includes("hast-util-raw") || id.includes("parse5") || id.includes("hast-util-from-parse5") || id.includes("hast-util-to-parse5")) return "html-raw";
            if (id.includes("react-markdown") || id.includes("remark") || id.includes("rehype") || id.includes("mdast") || id.includes("micromark") || id.includes("unified")) return "markdown";
            if (id.includes("@paper-design/shaders")) return "shaders";
            if (id.includes("lucide-react")) return "icons";
          }
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
  server: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
