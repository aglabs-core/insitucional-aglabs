// Endereços do serviço de Desenvolvimento web no site. Ficam separados dos
// textos porque a entrada do navegador só precisa saber qual página montar.
export const SERVICE_PATH = "/desenvolvimento-web";
export const PORTFOLIO_PATH = `${SERVICE_PATH}/portfolio`;

export const STUDY_IDS = ["viajeki", "tom-crm", "mecard"] as const;
export type StudyId = (typeof STUDY_IDS)[number];

export const studyPath = (id: StudyId) => `${PORTFOLIO_PATH}/${id}`;
