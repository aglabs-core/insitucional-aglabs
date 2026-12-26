import { SERVICE_PATH } from "./paths";

// Textos da página do Atendente de IA. O JSON-LD (structured-data.ts) lê os mesmos dados, então
// preço e resposta mudam aqui uma vez só e a página nunca diverge do que os
// buscadores leem.

export const SITE_URL = "https://aglabs.ia.br";
export const WHATSAPP_CONTACT = "https://wa.me/5564993259857";
/** Entra no sitemap: mude quando o texto destas páginas mudar. */
export const LAST_UPDATED = "2026-12-26";

export const serviceSeo = {
  title: "Atendente de IA para WhatsApp | AG LABS",
  description:
    "Atendente de IA que responde seus clientes no WhatsApp 24 horas por dia. De Rio Verde (GO) para empresas de todo o Brasil. Planos a partir de R$ 297 por mês.",
  path: SERVICE_PATH,
};

export function whatsapp(message: string) {
  return `${WHATSAPP_CONTACT}?text=${encodeURIComponent(message)}`;
}

export interface Plan {
  name: "Pro" | "Corporate";
  description: string;
  /** Mensalidade em reais. */
  price: number;
  /** Implantação cobrada à parte, em reais. */
  setup: number;
  setupLabel: string;
  /** O Corporate é orçado por projeto: os dois valores são pisos. */
  startingAt?: boolean;
  recommended?: boolean;
  features: string[];
}

// A fonte dos planos é a ficha "Produto - Atendente de IA" do ag-labs-knowledge.
// O Pro aceita um único módulo, o de agenda, na agenda do próprio painel.
// Pedidos, pagamentos e agenda em sistema externo ficam no Corporate. O módulo de
// pagamentos nunca conta entre os 2 inclusos: é sempre somado.
export const plans: Plan[] = [
  {
    name: "Pro",
    description: "Responde com base nos documentos do seu negócio e retoma contatos conforme regras combinadas.",
    price: 297,
    setup: 197,
    setupLabel: "+ implantação de R$ 197",
    recommended: true,
    features: [
      "Responde no WhatsApp 24 horas por dia e registra nome e contato",
      "Respostas pela sua documentação: lista de preços, políticas, contratos",
      "Follow-up com regras, limites e critérios de parada",
      "Relatório mensal de atendimentos e leads",
      "Módulo de agenda opcional por mais R$ 97/mês, com implantação a partir de R$ 197",
    ],
  },
  {
    name: "Corporate",
    description: "Operação sob medida: canais, integrações e permissões definidos em diagnóstico.",
    price: 597,
    setup: 397,
    setupLabel: "+ implantação a partir de R$ 397",
    startingAt: true,
    features: [
      "1 agente avançado, com a personalidade da marca",
      "Até 2 módulos inclusos, como agenda, pedidos e catálogo",
      "Módulo de pagamentos à parte por mais R$ 197/mês, com implantação a partir de R$ 497",
      "Integrações conforme o escopo: CRM, APIs e MCPs",
      "Canais adicionais avaliados, por exemplo Telegram",
      "Aprovação sua nas ações que você escolher",
      "Escopo, limites e preço final em proposta",
    ],
  },
];

/** Funções que um agente pode assumir na empresa. O atendimento é uma delas. */
export const agentRoles = [
  { icon: "chat", color: "#0f7a55", title: "Atendimento ao cliente", description: "Responde políticas, prazos e dúvidas frequentes." },
  { icon: "tool", color: "#1777b8", title: "Suporte técnico", description: "Consulta os manuais e ajuda a resolver o problema." },
  { icon: "file", color: "#43209f", title: "Equipe comercial", description: "Explica contratos e condições na hora da negociação." },
  { icon: "team", color: "#8a5a12", title: "Colaboradores internos", description: "Tira as dúvidas rápidas da equipe no dia a dia." },
  { icon: "cart", color: "#a83244", title: "E-commerce", description: "Informa entregas e trocas. No Corporate, com os módulos, monta o pedido e confirma o pagamento." },
  { icon: "calendar", color: "#b84e2b", title: "Agendamentos", description: "Marca e remarca reuniões e consultas, com o módulo de agenda, no Pro ou no Corporate." },
] as const;

export const faq = [
  {
    question: "O que é um atendente de IA para WhatsApp?",
    answer:
      "É um assistente que responde os clientes no WhatsApp da empresa usando as informações que ela aprovou. O da AG LABS atende 24 horas por dia e registra nome e contato. Com os módulos, também agenda, monta pedidos e confirma pagamentos.",
  },
  {
    question: "Ele agenda, registra pedidos e confirma pagamentos?",
    answer:
      "Sim. Ele mostra os horários livres e marca, monta o pedido na conversa e confere no banco se o pagamento caiu, sem esperar alguém da equipe. A agenda do painel pode entrar no Pro, como módulo. Pedidos, pagamentos e agenda em outro sistema são módulos do Corporate, e o diagnóstico confirma a integração.",
  },
  {
    question: "Quanto custa?",
    answer:
      "O Pro custa R$ 297 por mês, com implantação de R$ 197, e aceita o módulo de agenda por mais R$ 97 por mês, com implantação a partir de R$ 197. O Corporate, com 1 agente e até 2 módulos, parte de R$ 597 por mês, com implantação a partir de R$ 397. O módulo de pagamentos é somado à parte: R$ 197 por mês, com implantação a partir de R$ 497.",
  },
  {
    question: "Posso configurar sozinho?",
    answer:
      "Pode, no Tom CRM, a ferramenta da AG LABS para atender no WhatsApp. O CRM é grátis. Com a IA, que responde e passa a conversa para a equipe, custa R$ 149 por mês, e você mesmo cadastra as informações e conecta o número. No Pro e no Corporate, a AG LABS entrega o atendente pronto.",
  },
  {
    question: "Existe algum custo além da mensalidade?",
    answer:
      "Sim. O uso da inteligência artificial é pago por você direto ao provedor, e a API oficial do WhatsApp tem tarifa da Meta por mensagem depois da franquia mensal. A AG LABS não cobra por conversa. A equipe estima esses custos com você antes de fechar.",
  },
  {
    question: "Em quanto tempo ele começa a atender?",
    answer:
      "Em cerca de 12 dias úteis, contados do pagamento da implantação e do recebimento de materiais e acessos. Com a API oficial, a análise da Meta leva em torno de 20 dias e depende só dela. São estimativas, confirmadas no diagnóstico.",
  },
  {
    question: "E se ele não souber a resposta?",
    answer: "Ele não inventa. Avisa o cliente e passa a conversa para uma pessoa da sua equipe.",
  },
  {
    question: "Funciona com a API oficial ou por QR code?",
    answer:
      "Com as duas. A API oficial é a conexão da Meta, no portfólio da sua empresa. O QR code conecta o número como um aparelho, sem a análise da Meta, e pode pedir nova conexão. A equipe recomenda a melhor opção para a sua operação.",
  },
  {
    question: "A AG LABS atende fora de Rio Verde?",
    answer: "Sim. A AG LABS fica em Rio Verde, Goiás, e implanta o atendente de forma remota em empresas de todo o Brasil.",
  },
];

export interface DemoMessage {
  text: string;
  time: string;
  /** Documento de onde a resposta saiu. */
  source?: string;
}

// Negócios fictícios. As mensagens alternam cliente e atendente.
export const demos: { name: string; initial: string; color: string; messages: DemoMessage[] }[] = [
  {
    name: "Barbearia do Léo",
    initial: "B",
    color: "#B84E2B",
    messages: [
      { text: "Fazem corte infantil? Quanto fica?", time: "19:12" },
      { text: "Fazemos sim. O corte infantil custa R$ 40, de terça a sábado.", time: "19:12", source: "Tabela de serviços" },
      { text: "Consigo levar meus dois filhos amanhã às 10h?", time: "19:13" },
      { text: "Consegue! Tenho 10h e 10h40 livres. Quer que eu marque os dois?", time: "19:13", source: "Agenda" },
      { text: "Pode marcar. Theo e Caio.", time: "19:14" },
      { text: "Marcado! Theo às 10h e Caio às 10h40, amanhã. Se precisar mudar, é só me chamar aqui.", time: "19:14" },
    ],
  },
  {
    name: "Clínica Vida Leve",
    initial: "C",
    color: "#1777B8",
    messages: [
      { text: "Boa noite, vocês atendem por convênio?", time: "21:05" },
      { text: "Boa noite! Sim, por convênio de segunda a quinta. Consulta particular, também às sextas.", time: "21:05", source: "Convênios aceitos" },
      { text: "Quero marcar com a dermatologista na terça.", time: "21:06" },
      { text: "Na terça ela tem 9h20 e 15h. Qual fica melhor?", time: "21:06", source: "Agenda" },
      { text: "15h.", time: "21:07" },
      { text: "Consulta marcada: terça, às 15h. Leve a carteirinha e um documento com foto.", time: "21:07" },
    ],
  },
  {
    name: "Loja Trama",
    initial: "L",
    color: "#8A5A12",
    messages: [
      { text: "Comprei um vestido e ficou grande. Troca?", time: "12:31" },
      { text: "Troca sim, em até 30 dias, com a etiqueta.", time: "12:31", source: "Política de trocas" },
      { text: "Perdi a nota. E agora?", time: "12:32" },
      { text: "Sem problema. Achei a compra pelo seu número: vestido midi, tamanho M. Quer trocar pelo P?", time: "12:32", source: "Pedidos" },
      { text: "Quero!", time: "12:33" },
      { text: "Troca registrada. O P está separado no seu nome até sábado.", time: "12:33" },
    ],
  },
  {
    name: "Cantina da Praça",
    initial: "R",
    color: "#A83244",
    messages: [
      { text: "Quero uma lasanha e um suco de uva para entregar.", time: "20:18" },
      { text: "Lasanha R$ 42, suco R$ 10 e entrega R$ 6. Total de R$ 58. Vou mandar o Pix copia e cola, tudo bem?", time: "20:18", source: "Cardápio" },
      { text: "Paguei.", time: "20:21" },
      { text: "Pagamento confirmado! Seu pedido já foi para a cozinha e chega em cerca de 40 minutos.", time: "20:21", source: "Conta da loja" },
    ],
  },
];
