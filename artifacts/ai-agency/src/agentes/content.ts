import type { LucideIcon } from "lucide-react";
import { FolderCheck, Handshake, Images, Megaphone, MessageCircle, UserSearch, Wallet } from "lucide-react";

// Textos da página de agentes de IA. O shell.tsx lê o mesmo arquivo para os
// dados estruturados, então o que o buscador recebe é o que está na tela.
export const PATH = "/agentes-de-ia";
export const LAST_UPDATED = "2026-12-26";

export const seo = {
  title: "Equipe de agentes de IA para empresas | AG LABS",
  description:
    "Monte sua equipe de agentes de IA para atendimento, vendas, marketing e administrativo. Escolha os cargos e os módulos e receba a proposta.",
};

export function whatsappUrl(message: string) {
  return `https://wa.me/5564993259857?text=${encodeURIComponent(message)}`;
}

/** Um agente é um cargo; um módulo amplia o mesmo cargo; dois agentes ou mais formam uma equipe. */
export interface AgentRole {
  id: string;
  area: string;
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
    area: "Atendimento",
    icon: MessageCircle,
    title: "Atendente",
    description: "Conversa com os clientes no WhatsApp e passa para a equipe o que não sabe.",
    included: ["Respostas com a informação que você aprovou", "Repasse da conversa para a sua equipe", "CRM incluso, com contatos e conversas"],
    approval: "Desconto, reclamação e devolução de dinheiro.",
    modules: [
      { id: "catalogo", title: "Catálogo na conversa", description: "Mostra os produtos em carrossel, com foto e descrição." },
      { id: "agenda", title: "Agenda", description: "Consulta os horários livres e marca o compromisso." },
      { id: "pedidos", title: "Pedidos", description: "Monta o pedido na conversa e registra para a equipe." },
      { id: "pagamentos", title: "Confirmação de pagamento", description: "Confere no banco se o valor caiu e libera o pedido para a produção." },
    ],
    link: { label: "Só precisa responder no WhatsApp? Veja os planos", href: "/atendente-de-ia#planos" },
  },
  {
    id: "prospeccao",
    area: "Comercial",
    icon: UserSearch,
    title: "Prospecção",
    description: "Encontra empresas que combinam com o que você vende.",
    included: ["Pesquisa por região e segmento", "Lista qualificada, registrada no CRM"],
    approval: "O primeiro contato com cada empresa.",
    modules: [
      { id: "abordagem", title: "Rascunho da abordagem", description: "Escreve a primeira mensagem para a sua equipe revisar e enviar." },
    ],
  },
  {
    id: "acompanhamento",
    area: "Comercial",
    icon: Handshake,
    title: "Acompanhamento de clientes",
    description: "Cuida de quem já conversou com a empresa para nenhuma proposta ficar esquecida.",
    included: ["Propostas sem resposta", "Avisos de vencimento", "Próximos contatos no CRM"],
    approval: "Negociação e mudança de condição.",
    modules: [
      { id: "posvenda", title: "Pós-venda", description: "Pergunta como foi a entrega e leva o problema para a equipe." },
      { id: "renovacao", title: "Renovação", description: "Procura o cliente antes de o contrato vencer." },
    ],
  },
  {
    id: "marketing",
    area: "Marketing",
    icon: Megaphone,
    title: "Marketing",
    description: "Pesquisa o mercado e planeja o que a empresa vai comunicar.",
    included: ["Pesquisa de temas e concorrentes", "Calendário de conteúdo", "Ideias de campanha"],
    approval: "Verba e campanha nova.",
    modules: [
      { id: "artigos", title: "Artigos para o blog", description: "Escreve o texto e deixa pronto para revisão." },
      { id: "resultados", title: "Relatório de resultados", description: "Mostra o que funcionou e sugere o próximo passo." },
    ],
  },
  {
    id: "social",
    area: "Marketing",
    icon: Images,
    title: "Social media",
    description: "Cria e publica os posts no tom da sua marca. O designer já vem junto.",
    included: ["Legendas", "Artes dos posts", "Publicação nas redes conectadas"],
    approval: "A aprovação de cada post.",
    modules: [
      { id: "videos", title: "Vídeos curtos", description: "Prepara roteiro e vídeo para reels e stories." },
      { id: "comentarios", title: "Resposta a comentários", description: "Responde o que é simples e avisa quando precisa de você." },
    ],
  },
  {
    id: "financeiro",
    area: "Administrativo",
    icon: Wallet,
    title: "Financeiro",
    description: "Organiza as contas e mostra como está o caixa.",
    included: ["Contas a pagar e a receber", "Resumo do caixa"],
    approval: "Todo pagamento.",
    modules: [
      { id: "recebimentos", title: "Conferência de recebimentos", description: "Compara o que entrou com o que era esperado." },
      { id: "cobranca", title: "Lembrete de cobrança", description: "Avisa o cliente sobre o vencimento, com o texto que você aprovou." },
    ],
  },
  {
    id: "contabil",
    area: "Administrativo",
    icon: FolderCheck,
    title: "Assistente contábil",
    description: "Deixa documentos e prazos em ordem para o contador trabalhar.",
    included: ["Organização de documentos", "Controle de prazos e pendências"],
    approval: "Apuração e envio, sempre com o contador.",
    modules: [
      { id: "documentos", title: "Cobrança de documentos", description: "Pede o que falta e acompanha até receber." },
    ],
  },
];

export const areas = [...new Set(roles.map(({ area }) => area))];

/** Entra sem custo a partir do segundo agente. */
export const ORCHESTRATOR = {
  title: "Orquestrador",
  description: "Distribui as tarefas, acompanha as entregas e manda um resumo para você.",
};

export type Selection = Record<string, string[]>;

/** Pontos de partida. O visitante ajusta e o valor sai na proposta. */
export const presets: { title: string; selection: Selection }[] = [
  { title: "Vender pelo WhatsApp", selection: { atendente: ["catalogo", "pedidos", "pagamentos"] } },
  { title: "Atender com hora marcada", selection: { atendente: ["agenda"] } },
  { title: "Equipe de vendas", selection: { prospeccao: [], atendente: [], acompanhamento: [] } },
  { title: "Equipe de marketing", selection: { marketing: [], social: [] } },
  { title: "Equipe administrativa", selection: { financeiro: [], contabil: [] } },
  { title: "Equipe completa", selection: Object.fromEntries(roles.map(({ id }) => [id, []])) },
];

export function isTeam(selection: Selection) {
  return Object.keys(selection).length > 1;
}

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
  if (isTeam(selection)) lines.push(`- ${ORCHESTRATOR.title} (bônus)`);
  const intro = isTeam(selection) ? "Montei esta equipe" : "Escolhi este agente";
  return [`Olá! ${intro} no site e quero uma proposta:`, ...lines].join("\n");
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
      "É um módulo quando a função atende as mesmas pessoas, busca o mesmo resultado e tem o mesmo responsável na empresa. Marcar horário, por exemplo, amplia o atendente. Quando uma dessas respostas muda, é outro agente. Cuidar das redes sociais, por exemplo, é trabalho do social media.",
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
    question: "O que o orquestrador faz?",
    answer: "Ele distribui as tarefas entre os agentes, acompanha as entregas e envia um resumo para você. Entra como bônus em toda equipe, a partir do segundo agente.",
  },
  {
    question: "Quem cuida dos agentes depois que eles entram em uso?",
    answer: "A AG LABS. O monitoramento faz parte da entrega: acompanhamos o funcionamento e corrigimos o que parar.",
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
