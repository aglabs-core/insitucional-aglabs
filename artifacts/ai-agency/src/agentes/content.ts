import type { LucideIcon } from "lucide-react";
import { BarChart3, FolderCog, Megaphone, MessageCircle, UserSearch } from "lucide-react";

// Textos da página de agentes de IA. O shell.tsx lê o mesmo arquivo para os
// dados estruturados, então o que o buscador recebe é o que está na tela.
export const PATH = "/agentes-de-ia";
export const LAST_UPDATED = "2026-12-26";

export const seo = {
  title: "Equipe de agentes de IA para empresas | AG LABS",
  description:
    "Monte uma equipe de agentes de IA: atendente, social media, pesquisador de clientes, analista e assistente interno. Escolha os módulos e receba a proposta.",
};

export function whatsappUrl(message: string) {
  return `https://wa.me/5564993259857?text=${encodeURIComponent(message)}`;
}

/** Um agente é um cargo; um módulo amplia o mesmo cargo; dois agentes ou mais formam uma equipe. */
export interface AgentRole {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  /** Já vem no agente, sem módulo. */
  included: string[];
  approval: string;
  modules: { id: string; title: string; description: string }[];
  link?: { label: string; href: string };
}

export const roles: AgentRole[] = [
  {
    id: "atendente",
    icon: MessageCircle,
    title: "Atendente",
    description: "Conversa com os clientes no WhatsApp e passa para a equipe o que não sabe.",
    included: ["Respostas com a informação que você aprovou", "CRM incluso, com conversas e contatos organizados"],
    approval: "Desconto, reclamação e exceção vão para uma pessoa.",
    modules: [
      { id: "catalogo", title: "Catálogo na conversa", description: "Mostra os produtos em carrossel, com foto e descrição." },
      { id: "agenda", title: "Agenda", description: "Consulta os horários livres e marca o compromisso." },
      { id: "pedidos", title: "Pedidos", description: "Monta o pedido na conversa e registra para a equipe." },
      { id: "pagamentos", title: "Confirmação de pagamento", description: "Confere o valor recebido e libera o pedido para a produção." },
    ],
    link: { label: "Só precisa de atendimento? Veja os planos", href: "/atendente-de-ia#planos" },
  },
  {
    id: "social",
    icon: Megaphone,
    title: "Social media",
    description: "Cuida das redes da ideia à publicação, no tom da sua marca.",
    included: ["Pauta e legendas", "Criação das imagens", "Publicação nas redes conectadas"],
    approval: "O post só vai ao ar depois que você aprova.",
    modules: [
      { id: "videos", title: "Vídeos curtos", description: "Prepara roteiro e vídeo para reels e stories." },
      { id: "desempenho", title: "Relatório das redes", description: "Mostra o que funcionou e sugere a próxima pauta." },
    ],
  },
  {
    id: "vendas",
    icon: UserSearch,
    title: "Pesquisador de clientes",
    description: "Procura empresas que combinam com o que você vende e organiza os contatos.",
    included: ["Pesquisa por região e segmento", "Lista com os dados públicos de cada empresa"],
    approval: "Quem decide abordar cada contato é a sua equipe.",
    modules: [
      { id: "retomada", title: "Retomada de contatos", description: "Lembra quem ficou sem resposta e prepara a mensagem." },
      { id: "proposta", title: "Rascunho de proposta", description: "Monta a proposta com o seu modelo para alguém revisar." },
    ],
  },
  {
    id: "dados",
    icon: BarChart3,
    title: "Analista de dados",
    description: "Reúne os números das planilhas e dos sistemas e explica o que mudou.",
    included: ["Relatório no dia combinado", "Respostas sobre os números da empresa"],
    approval: "Ele lê os dados e não altera nenhum cadastro.",
    modules: [
      { id: "alertas", title: "Alertas", description: "Avisa quando um número sai do limite que você definiu." },
    ],
  },
  {
    id: "interno",
    icon: FolderCog,
    title: "Assistente da equipe",
    description: "Responde às dúvidas de quem trabalha na empresa com base nos seus documentos.",
    included: ["Consulta a manuais, contratos e políticas", "Resposta com a fonte indicada"],
    approval: "Cada pessoa só vê o que tem permissão para ver.",
    modules: [
      { id: "solicitacoes", title: "Solicitações internas", description: "Recebe o pedido e leva para o responsável." },
    ],
  },
];

export type Selection = Record<string, string[]>;

/** Pontos de partida. O visitante ajusta e o valor sai na proposta. */
export const presets: { title: string; selection: Selection }[] = [
  { title: "Vender pelo WhatsApp", selection: { atendente: ["catalogo", "pedidos", "pagamentos"] } },
  { title: "Atender com hora marcada", selection: { atendente: ["agenda"] } },
  { title: "Atender e divulgar", selection: { atendente: ["catalogo"], social: [] } },
  { title: "Equipe comercial", selection: { atendente: [], vendas: ["retomada", "proposta"], dados: [] } },
];

export function describeSelection(selection: Selection) {
  const agents = Object.keys(selection).length;
  const modules = Object.values(selection).flat().length;
  const extra = modules === 0 ? "" : modules === 1 ? " com 1 módulo" : ` com ${modules} módulos`;
  if (agents === 0) return "Escolha o primeiro agente";
  return agents === 1 ? `Um agente${extra}` : `Equipe de ${agents} agentes${extra}`;
}

export function selectionMessage(selection: Selection) {
  const lines = roles
    .filter(({ id }) => selection[id])
    .map(({ id, title, modules }) => {
      const names = modules.filter((module) => selection[id].includes(module.id)).map((module) => module.title);
      return names.length ? `- ${title}: ${names.join(", ")}` : `- ${title}`;
    });
  return ["Olá! Montei esta equipe no site e quero uma proposta:", ...lines].join("\n");
}

export const concepts = [
  { title: "Agente", text: "Ocupa um cargo, com um objetivo e uma rotina.", example: "Um atendente que cuida do WhatsApp." },
  { title: "Módulo", text: "Dá uma função nova ao mesmo agente.", example: "O atendente passa a marcar horário." },
  { title: "Equipe", text: "Junta agentes de cargos diferentes.", example: "O atendente e o social media." },
];

export const steps = [
  { title: "Você monta a ideia", description: "Escolha os agentes e os módulos aqui ou conte a tarefa para a gente. Se uma automação simples resolver, avisamos." },
  { title: "Fazemos o diagnóstico", description: "Vemos como a tarefa é feita hoje, quais sistemas ela usa e se eles permitem a integração." },
  { title: "Você recebe a proposta", description: "Ela traz o escopo, os acessos, o que depende de aprovação e o valor final." },
  { title: "Testamos com você", description: "O agente entra em uso depois que você confere. Outros módulos podem entrar mais tarde." },
];

export const faq = [
  {
    question: "Qual é a diferença entre um módulo e outro agente?",
    answer:
      "Se a função ajuda no mesmo trabalho, é um módulo. Marcar horário, por exemplo, amplia o atendente. Se o objetivo e a rotina são outros, é um novo agente. Cuidar das redes sociais, por exemplo, é trabalho de um agente de social media.",
  },
  {
    question: "Quanto custa um agente personalizado?",
    answer:
      "Ele é contratado no Corporate, e o valor final sai na proposta, porque muda com os agentes, os módulos e os sistemas integrados. Quem precisa só de atendimento no WhatsApp também pode escolher os planos Start e Pro.",
  },
  {
    question: "Posso começar com um agente e aumentar depois?",
    answer: "Pode. Você começa com um cargo e acrescenta módulos ou outros agentes quando fizer sentido. Cada mudança tem o escopo e o valor combinados antes.",
  },
  {
    question: "O agente usa os sistemas que a empresa já tem?",
    answer: "Usa quando o sistema permite a integração. Isso é verificado no diagnóstico, junto com os acessos que o agente vai receber.",
  },
  {
    question: "Preciso de um agente ou de uma automação?",
    answer: "Se a tarefa segue sempre os mesmos passos, uma automação costuma bastar. O agente entra quando é preciso ler, interpretar ou conversar. Os dois também funcionam juntos.",
  },
  {
    question: "O agente de IA pode errar?",
    answer: "Pode, como qualquer sistema de inteligência artificial. Por isso definimos quais informações ele usa, o que ele não faz e quais ações esperam a aprovação de uma pessoa.",
  },
  {
    question: "A AG LABS atende empresas de fora de Goiás?",
    answer: "Sim. A AG LABS fica em Rio Verde, Goiás, e atende empresas de todo o Brasil de forma remota.",
  },
];
