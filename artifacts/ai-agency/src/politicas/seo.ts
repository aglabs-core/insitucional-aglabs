export interface PolicySeo {
  title: string;
  description: string;
  path: string;
  /** Dia da última atualização, quando a página o informa. */
  lastmod?: string;
}

export const privacySeo: PolicySeo = {
  title: "Política de Privacidade | AG LABS",
  description:
    "Quais dados pessoais a AG LABS coleta no site e nos serviços, para que são usados, como são protegidos e como você exerce os seus direitos.",
  path: "/politica-de-privacidade",
  lastmod: "2027-01-02",
};

export const termsSeo: PolicySeo = {
  title: "Termos de Uso | AG LABS",
  description:
    "Regras de uso do site e dos serviços da AG LABS: responsabilidades, propriedade intelectual, limites e como falar com a nossa equipe.",
  path: "/termos-de-uso",
};
