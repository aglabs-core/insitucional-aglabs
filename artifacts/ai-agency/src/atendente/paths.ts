// Endereços do Atendente de IA no site. Ficam separados dos textos porque a
// entrada do navegador só precisa saber qual página montar.
export const SERVICE_PATH = "/atendente-de-ia";

export const GUIDE_PATHS = [
  "/atendente-de-ia/clinicas",
  "/atendente-de-ia/lojas",
  "/atendente-de-ia/contabilidade",
  "/atendente-de-ia/quanto-custa",
] as const;

export type GuidePath = (typeof GUIDE_PATHS)[number];
