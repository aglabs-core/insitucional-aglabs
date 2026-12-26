// Textos da página de agentes de IA. O shell.tsx lê o mesmo arquivo para os
// dados estruturados, então o que o buscador recebe é o que está na tela.
export const PATH = "/agentes-de-ia";
export const LAST_UPDATED = "2026-12-26";

export const seo = {
  title: "Equipe de agentes de IA para empresas | AG LABS",
  description:
    "Monte sua equipe de agentes de IA para atendimento, vendas, marketing, financeiro, RH e operação. Escolha os cargos ou peça um agente sob medida.",
};

export function whatsappUrl(message: string) {
  return `https://wa.me/5564993259857?text=${encodeURIComponent(message)}`;
}

/** Um agente é um cargo; um módulo amplia o mesmo cargo; dois agentes ou mais formam uma equipe. */
export interface AgentRole {
  id: string;
  area: string;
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
    title: "Atendente",
    description: "Conversa com os clientes no WhatsApp. Com os módulos, agenda, monta pedidos e confirma pagamentos.",
    included: ["Respostas com a informação que você aprovou", "Repasse da conversa para a sua equipe", "CRM incluso, com contatos e conversas"],
    approval: "Desconto, reclamação e devolução de dinheiro.",
    modules: [
      { id: "catalogo", title: "Catálogo na conversa", description: "Mostra os produtos em carrossel, com foto e descrição." },
      { id: "agenda", title: "Agenda", description: "Consulta os horários livres e marca o compromisso." },
      { id: "pedidos", title: "Pedidos", description: "Monta o pedido na conversa, confirma com o cliente e registra no seu sistema." },
      { id: "pagamentos", title: "Confirmação de pagamento", description: "Confere no banco se o valor caiu e libera o pedido para a produção." },
    ],
    link: { label: "Só precisa responder no WhatsApp? Veja os planos", href: "/atendente-de-ia#planos" },
  },
  {
    id: "suporte",
    area: "Atendimento",
    title: "Suporte ao cliente",
    description: "Resolve dúvidas de quem já comprou e acompanha cada chamado.",
    included: ["Registro do chamado", "Solução com a informação que você aprovou", "Aviso de prazo"],
    approval: "O caso que não tem resposta na base.",
    modules: [
      { id: "satisfacao", title: "Pesquisa de satisfação", description: "Pergunta como foi o atendimento e reúne as respostas." },
    ],
  },
  {
    id: "telefone",
    area: "Atendimento",
    title: "Recepcionista por telefone",
    description: "Atende a ligação e leva o recado para a pessoa certa.",
    included: ["Atendimento da ligação", "Recado anotado", "Encaminhamento para a equipe"],
    approval: "Assunto urgente ou delicado.",
    modules: [
      { id: "agenda", title: "Agenda", description: "Marca o horário durante a ligação." },
    ],
  },
  {
    id: "sdr",
    area: "Comercial",
    title: "Vendedor (SDR)",
    description: "Qualifica o interessado e entrega o contato pronto para o seu vendedor.",
    included: ["Perguntas para entender a necessidade", "Contato qualificado no CRM"],
    approval: "Negociação e fechamento.",
    modules: [
      { id: "reunioes", title: "Agenda de reuniões", description: "Marca a conversa com o vendedor." },
      { id: "proposta", title: "Rascunho de proposta", description: "Preenche o seu modelo para alguém revisar." },
    ],
  },
  {
    id: "prospeccao",
    area: "Comercial",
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
    title: "Marketing",
    description: "Pesquisa o mercado e planeja o que a empresa vai comunicar.",
    included: ["Pesquisa de temas e concorrentes", "Calendário de conteúdo", "Ideias de campanha"],
    approval: "Verba e campanha nova.",
    modules: [
      { id: "resultados", title: "Relatório de resultados", description: "Mostra o que funcionou e sugere o próximo passo." },
    ],
  },
  {
    id: "social",
    area: "Marketing",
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
    id: "seo",
    area: "Marketing",
    title: "SEO e conteúdo",
    description: "Escreve para o site aparecer nas buscas do seu cliente.",
    included: ["Pesquisa de termos", "Artigos para o site"],
    approval: "A aprovação de cada artigo.",
    modules: [
      { id: "posicoes", title: "Acompanhamento de posições", description: "Mostra como o site está nas buscas." },
    ],
  },
  {
    id: "email",
    area: "Marketing",
    title: "E-mail marketing",
    description: "Prepara os e-mails que mantêm a sua lista por perto.",
    included: ["Textos", "Sequências de mensagens", "Calendário de envio"],
    approval: "A lista de contatos e a aprovação do envio.",
    modules: [
      { id: "resultados", title: "Relatório de resultados", description: "Mostra aberturas, cliques e o que ajustar." },
    ],
  },
  {
    id: "financeiro",
    area: "Financeiro",
    title: "Financeiro",
    description: "Organiza as contas e mostra como está o caixa.",
    included: ["Contas a pagar e a receber", "Resumo do caixa"],
    approval: "Todo pagamento.",
    modules: [
      { id: "recebimentos", title: "Conferência de recebimentos", description: "Compara o que entrou com o que era esperado." },
    ],
  },
  {
    id: "cobranca",
    area: "Financeiro",
    title: "Cobrança",
    description: "Lembra o cliente da conta vencida, com o texto que você aprovou.",
    included: ["Lembretes de contas vencidas", "Registro das respostas"],
    approval: "Desconto, acordo e negativação.",
    modules: [
      { id: "pix", title: "Envio de Pix ou boleto", description: "Manda os dados para pagamento na conversa." },
    ],
  },
  {
    id: "contabil",
    area: "Financeiro",
    title: "Assistente contábil",
    description: "Deixa documentos e prazos em ordem para o contador trabalhar.",
    included: ["Organização de documentos", "Controle de prazos e pendências"],
    approval: "Apuração e envio, sempre com o contador.",
    modules: [
      { id: "documentos", title: "Cobrança de documentos", description: "Pede o que falta e acompanha até receber." },
    ],
  },
  {
    id: "recrutamento",
    area: "Pessoas",
    title: "Recrutamento",
    description: "Divulga a vaga e organiza quem se candidatou.",
    included: ["Anúncio da vaga", "Organização dos currículos"],
    approval: "Aprovar ou recusar candidato.",
    modules: [
      { id: "entrevistas", title: "Agenda de entrevistas", description: "Combina o horário com cada candidato." },
    ],
  },
  {
    id: "rh",
    area: "Pessoas",
    title: "Assistente de RH",
    description: "Acompanha os documentos e os prazos de quem trabalha na empresa.",
    included: ["Documentos da equipe", "Férias e prazos"],
    approval: "Folha, férias e desligamento.",
    modules: [
      { id: "integracao", title: "Integração de novos funcionários", description: "Orienta os primeiros dias e acompanha o que falta." },
    ],
  },
  {
    id: "interno",
    area: "Pessoas",
    title: "Assistente da equipe",
    description: "Responde às dúvidas de quem trabalha com você, com base nos seus documentos.",
    included: ["Respostas sobre manuais e processos", "Fonte indicada em cada resposta"],
    approval: "Exceções e dados restritos.",
    modules: [
      { id: "solicitacoes", title: "Solicitações internas", description: "Recebe o pedido e leva para o responsável." },
    ],
  },
  {
    id: "estoque",
    area: "Operação",
    title: "Estoque e compras",
    description: "Avisa antes de faltar produto e sugere a reposição.",
    included: ["Alerta de falta", "Sugestão de reposição"],
    approval: "Toda compra.",
    modules: [
      { id: "cotacoes", title: "Comparação de cotações", description: "Coloca preços e prazos lado a lado." },
    ],
  },
  {
    id: "marketplace",
    area: "Operação",
    title: "Marketplace",
    description: "Cuida da sua loja nos marketplaces.",
    included: ["Anúncios", "Resposta a perguntas", "Acompanhamento da reputação"],
    approval: "Preço e disputa.",
    modules: [
      { id: "concorrentes", title: "Acompanhamento de concorrentes", description: "Mostra mudanças nos anúncios parecidos com os seus." },
    ],
  },
  {
    id: "contratos",
    area: "Operação",
    title: "Contratos e documentos",
    description: "Prepara documentos pelo seu modelo e acompanha os prazos.",
    included: ["Rascunho pelo seu modelo", "Resumo do documento", "Controle de prazos"],
    approval: "A revisão de um advogado e a assinatura.",
    modules: [
      { id: "assinatura", title: "Envio para assinatura", description: "Manda o documento aprovado e avisa quando voltar." },
    ],
  },
  {
    id: "dados",
    area: "Operação",
    title: "Analista de dados",
    description: "Reúne os números da empresa e explica o que mudou.",
    included: ["Relatório no dia combinado", "Acesso só de leitura"],
    approval: "A decisão sobre os números.",
    modules: [
      { id: "alertas", title: "Alertas", description: "Avisa quando um número sai do limite que você definiu." },
    ],
  },
  {
    id: "executivo",
    area: "Operação",
    title: "Assistente executivo",
    description: "Organiza a rotina de quem dirige a empresa.",
    included: ["Agenda", "E-mails e resumos", "Lembretes"],
    approval: "O envio de mensagens em seu nome.",
    modules: [
      { id: "preparo", title: "Preparação de reuniões", description: "Reúne o contexto e os pontos para decidir." },
    ],
  },
  {
    id: "projetos",
    area: "Operação",
    title: "Gestor de projetos",
    description: "Acompanha as tarefas e avisa quando um prazo está em risco.",
    included: ["Tarefas e prazos", "Aviso de atraso"],
    approval: "Mudança de prazo ou prioridade.",
    modules: [
      { id: "relatorio", title: "Relatório do projeto", description: "Resume o que andou e o que está parado." },
    ],
  },
];

export const areas = [...new Set(roles.map(({ area }) => area))];

/** Quando a função não está na lista. Entra na seleção como os outros cargos. */
export const CUSTOM: AgentRole = {
  id: "sobmedida",
  area: "",
  title: "Agente sob medida",
  description: "Para uma função que não está nesta lista, definida junto com você.",
  included: ["Função e rotina da sua empresa", "Preparo com os seus documentos e regras"],
  approval: "O que combinarmos no diagnóstico.",
  modules: [],
};

const catalog = [...roles, CUSTOM];

/** Entra sem custo a partir do segundo agente. */
export const ORCHESTRATOR = {
  title: "Orquestrador",
  description: "Distribui as tarefas, acompanha as entregas e manda um resumo para você.",
};

export type Selection = Record<string, string[]>;

/** Pontos de partida. O visitante ajusta e o valor sai na proposta. */
export const presets: { title: string; selection: Selection }[] = [
  { title: "Equipe de loja online", selection: { atendente: ["catalogo", "pagamentos"], marketplace: [], estoque: [] } },
  { title: "Vender pelo WhatsApp", selection: { atendente: ["catalogo", "pedidos", "pagamentos"] } },
  { title: "Hora marcada", selection: { atendente: ["agenda"] } },
  { title: "Equipe de vendas", selection: { prospeccao: [], sdr: [], acompanhamento: [] } },
  { title: "Equipe de marketing", selection: { marketing: [], social: [], seo: [] } },
  { title: "Equipe financeira", selection: { financeiro: [], cobranca: [], contabil: [] } },
  { title: "Equipe de RH", selection: { recrutamento: [], rh: [] } },
];

export function chosenRoles(selection: Selection) {
  return catalog
    .filter(({ id }) => selection[id])
    .map((role) => ({ ...role, modules: role.modules.filter(({ id }) => selection[role.id].includes(id)) }));
}

export function describeSelection(selection: Selection) {
  const agents = Object.keys(selection).length;
  const modules = Object.values(selection).flat().length;
  const extra = modules === 0 ? "" : modules === 1 ? " com 1 módulo" : ` com ${modules} módulos`;
  if (agents === 0) return "Escolha o primeiro agente";
  return agents === 1 ? `Um agente${extra}` : `Equipe de ${agents} agentes${extra}`;
}

export function selectionMessage(selection: Selection) {
  const team = chosenRoles(selection);
  const lines = team.map(({ title, modules }) => (modules.length ? `- ${title}: ${modules.map((module) => module.title).join(", ")}` : `- ${title}`));
  if (team.length > 1) lines.push(`- ${ORCHESTRATOR.title} (bônus)`);
  return [`Olá! ${team.length > 1 ? "Montei esta equipe" : "Escolhi este agente"} no site e quero uma proposta:`, ...lines].join("\n");
}

export const concepts = [
  { title: "Agente", headline: "Um agente ocupa um cargo", text: "Ele tem um objetivo, uma rotina e um responsável na sua empresa. O atendente, por exemplo, cuida das conversas no WhatsApp." },
  { title: "Módulo", headline: "Módulos dão novas funções", text: "O mesmo atendente passa a marcar horário, montar o pedido e confirmar o pagamento, sem trocar de agente." },
  { title: "Equipe", headline: "Cargos juntos formam uma equipe", text: "Um agente passa o trabalho para o outro. A partir do segundo, o orquestrador entra de bônus para coordenar todos." },
];

/** Pedidos de exemplo do cartão de aprovação. */
export const approvals = [
  { bot: "social", name: "Social media", request: "O post de sexta está pronto, com legenda e arte. Posso publicar?", approved: "Combinado. O post sai na sexta, no horário marcado.", adjusted: "Certo. Me diga o que mudar e eu mando outra versão." },
  { bot: "estoque", name: "Estoque e compras", request: "O café acaba em quatro dias. Posso pedir mais 20 pacotes ao fornecedor?", approved: "Pedido enviado. Aviso quando o fornecedor confirmar.", adjusted: "Certo. Qual quantidade você prefere?" },
  { bot: "cobranca", name: "Cobrança", request: "Uma conta venceu ontem. Posso mandar o lembrete com o texto que você aprovou?", approved: "Lembrete enviado. Registro aqui quando houver resposta.", adjusted: "Certo. Espero o novo texto antes de enviar." },
];

/** Um pedido passando por quatro agentes. */
export const handoff = [
  { bot: "atendente", name: "Atendente", task: "Monta o pedido na conversa" },
  { bot: "financeiro", name: "Financeiro", task: "Confere se o valor entrou" },
  { bot: "estoque", name: "Estoque", task: "Dá baixa nos itens" },
  { bot: "acompanhamento", name: "Pós-venda", task: "Pergunta se chegou bem" },
];

export const limits = [
  { bot: "dados", state: "working", title: "Faz sozinho", text: "Consultar, organizar, resumir e preparar o que foi combinado no escopo." },
  { bot: "sdr", state: "waiting", title: "Espera aprovação", text: "O que a empresa quiser conferir antes, como enviar, publicar ou alterar um cadastro." },
  { bot: "atendente", state: "blocked", title: "Passa para você", text: "O que ele não sabe responder e as decisões que você não quer deixar com a IA." },
] as const;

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
      "Ele é contratado no Corporate, que parte de R$ 597 por mês, com implantação a partir de R$ 397, e inclui 1 agente e até 2 módulos. O valor final sai na proposta, porque muda com os agentes, os módulos e os sistemas integrados. Quem precisa só de atendimento no WhatsApp pode escolher o Start ou o Pro, que aceita o módulo de agenda.",
  },
  {
    question: "Posso começar com um agente e aumentar depois?",
    answer: "Pode. Você começa com um cargo e acrescenta módulos ou outros agentes quando fizer sentido. Cada mudança tem o escopo e o valor combinados antes.",
  },
  {
    question: "E se o cargo que eu preciso não estiver na lista?",
    answer: "Criamos um agente sob medida. A lista é um ponto de partida: você descreve a função, e o diagnóstico define o que ele faz, quais sistemas acessa e o que depende de uma pessoa.",
  },
  {
    question: "O agente já chega sabendo o trabalho?",
    answer: "Ele é preparado com os documentos, as regras e os exemplos da sua empresa. Antes de entrar em uso, passa por um período de teste com você, e a AG LABS coordena os ajustes.",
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
