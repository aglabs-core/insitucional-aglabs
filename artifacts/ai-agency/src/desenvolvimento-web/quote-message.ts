type Quote = { business: string; project: string; idea: string };

// A pessoa pode revisar ou retirar a indicação antes de enviar a mensagem.
// Nunca copie parâmetros da URL, o endereço da página ou dados de navegação.
export function isBlogReferral(search: string) {
  const origins = new URLSearchParams(search).getAll("origem");
  return origins.length === 1 && origins[0] === "blog-sites";
}

export function quoteMessage({ business, project, idea }: Quote, search: string) {
  const fromBlog = isBlogReferral(search);
  return [
    fromBlog
      ? "Olá! Vim pelo blog da AG LABS e quero um orçamento para meu projeto."
      : "Olá, AG LABS! Quero um orçamento para meu projeto.",
    `Negócio: ${business}`,
    `O que preciso: ${project}`,
    ...(idea ? [`Sobre o projeto: ${idea}`] : []),
  ].join("\n\n");
}
