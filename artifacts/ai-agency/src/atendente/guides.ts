import type { DemoMessage, Plan } from "./content";
import type { GuidePath } from "./paths";

// Textos das páginas por segmento e de custos. Preço de plano vem sempre de
// content.ts; condições comerciais, da ficha "Produto - Atendente de IA"
// do ag-labs-knowledge. As conversas são fictícias. Não citar cliente nem
// quantidade de clientes.

interface Question {
  question: string;
  answer: string;
}

interface GuideBase {
  path: GuidePath;
  /** Nome curto, usado nos links entre páginas. */
  label: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Mensagem do WhatsApp: diz de qual página o contato veio. */
  message: string;
  faq: Question[];
}

export interface SegmentGuide extends GuideBase {
  kind: "segment";
  chat: { name: string; messages: DemoMessage[] };
  routing: {
    heading: string;
    intro: string;
    rows: { asks: string; source: string; outcome: string; team?: boolean }[];
  };
  material: { heading: string; intro: string; items: string[] };
  care: { heading: string; items: { title: string; text: string; link?: { label: string; href: string } }[] };
  plan: { name: Plan["name"]; why: string; upgrade: string };
}

export interface CostGuide extends GuideBase {
  kind: "cost";
}

export type Guide = SegmentGuide | CostGuide;

const clinics: SegmentGuide = {
  kind: "segment",
  path: "/atendente-de-ia/clinicas",
  label: "Clínicas e consultórios",
  title: "Atendente de IA para clínicas no WhatsApp | AG LABS",
  description:
    "Atendente de IA que responde pacientes no WhatsApp sobre convênio, preparo e valores. Com o módulo de agenda, marca a consulta sozinho.",
  h1: "Atendente de IA para clínicas e consultórios",
  lead: "Responde no WhatsApp sobre convênio, preparo de exame, valores e endereço, mesmo com a recepção ocupada. Com o módulo de agenda, marca e remarca consultas sozinho. Dúvida de saúde vai para a sua equipe.",
  message: "Oi, Maia! Vi a página para clínicas e quero saber mais.",
  chat: {
    name: "Clínica Vida Leve",
    messages: [
      { text: "Preciso de jejum para a glicemia de amanhã?", time: "20:41" },
      { text: "Para a glicemia de jejum, a clínica orienta 8 horas sem comer. Água pode.", time: "20:41", source: "Preparo de exames" },
      { text: "E minha consulta de quinta, dá para passar para sexta?", time: "20:42" },
      { text: "Dá sim. Na sexta tenho 10h40 e 14h. Qual prefere?", time: "20:42", source: "Agenda" },
      { text: "14h.", time: "20:43" },
      { text: "Pronto, remarquei para sexta, às 14h. O horário de quinta foi liberado.", time: "20:43" },
    ],
  },
  routing: {
    heading: "O que o paciente pergunta e quem responde",
    intro: "A divisão é combinada com a clínica antes de o atendente entrar no ar. Um ponto de partida:",
    rows: [
      { asks: "Vocês atendem o meu convênio?", source: "Lista de convênios e planos aceitos", outcome: "Ele responde" },
      { asks: "Como é o preparo do exame?", source: "Orientações escritas pela clínica", outcome: "Ele responde" },
      { asks: "Quanto custa a consulta particular?", source: "Tabela de valores", outcome: "Ele responde" },
      { asks: "Preciso remarcar minha consulta.", source: "Módulo de agenda, no Pro ou no Corporate", outcome: "Ele remarca" },
      { asks: "Meu exame deu alterado. É grave?", source: "Não busca resposta", outcome: "A equipe responde", team: true },
      { asks: "Estou passando mal agora.", source: "Aviso de urgência definido pela clínica", outcome: "Avisa e chama a equipe", team: true },
    ],
  },
  material: {
    heading: "O que separar antes de começar",
    intro: "Quanto mais claro o material, menos conversa volta para a recepção.",
    items: [
      "Convênios aceitos, com os planos e os dias de cada um",
      "Preparo de cada exame, no texto que a clínica já entrega ao paciente",
      "Valores particulares e formas de pagamento",
      "Endereço, estacionamento, horários e documentos para levar",
      "Lista de assuntos que sempre ficam com a equipe",
    ],
  },
  care: {
    heading: "Cuidados que mudam numa clínica",
    items: [
      {
        title: "O paciente precisa saber que fala com uma IA",
        text: "A Resolução CFM 2.454/2026 dá ao paciente o direito de ser informado sobre o uso de IA e proíbe o médico de delegar a ela a comunicação de diagnóstico. Dentistas, psicólogos e outros profissionais devem conferir a regra do próprio conselho.",
        link: { label: "Ler a resolução", href: "https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2026/2454_2026.pdf" },
      },
      {
        title: "Dado de saúde é dado sensível",
        text: "A LGPD dá proteção maior a essa informação. Por isso o atendente deve pedir só o necessário para encaminhar, sem coletar sintomas ou laudos quando a clínica não precisa deles na conversa.",
        link: { label: "Ler a LGPD", href: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" },
      },
    ],
  },
  plan: {
    name: "Pro",
    why: "Responde pelos documentos da clínica: convênios, preparos e valores. Com o módulo de agenda, por mais R$ 97 por mês e implantação a partir de R$ 197, também marca, remarca e confirma consultas na agenda do painel.",
    upgrade: "Se a clínica já usa outro sistema de agenda, a integração é feita no Corporate. O diagnóstico verifica se o sistema permite.",
  },
  faq: [
    {
      question: "O atendente de IA marca consulta sozinho?",
      answer: "Marca, com o módulo de agenda. Ele mostra os horários livres, marca, remarca e confirma sem passar pela recepção. No Pro, usa a agenda do próprio painel. Para usar o sistema que a clínica já tem, o plano é o Corporate, e o diagnóstico verifica a integração. Sem o módulo, o pedido de horário fica registrado para a recepção.",
    },
    {
      question: "Ele pode dar orientação médica?",
      answer: "Não deve. Ele repassa orientações que a clínica escreveu e aprovou, como o preparo de um exame. Sintoma, resultado, remédio e diagnóstico ficam com a equipe.",
    },
    {
      question: "Dá para usar o número que a clínica já tem?",
      answer: "Em geral, sim. A conexão pode ser pela API oficial da Meta ou por QR code, e a equipe avalia qual serve para o número e a rotina da clínica.",
    },
  ],
};

const stores: SegmentGuide = {
  kind: "segment",
  path: "/atendente-de-ia/lojas",
  label: "Lojas",
  title: "Atendente de IA para lojas no WhatsApp | AG LABS",
  description:
    "Atendente de IA que responde clientes da loja no WhatsApp sobre preço, troca e entrega. Com pedidos e pagamentos integrados, fecha a venda na conversa.",
  h1: "Atendente de IA para lojas que vendem pelo WhatsApp",
  lead: "Responde sobre preço, troca, entrega e pagamento enquanto você atende no balcão. Com pedidos e pagamentos integrados, fecha a venda na própria conversa. Desconto e reclamação vão para a sua equipe.",
  message: "Oi, Maia! Vi a página para lojas e quero saber mais.",
  chat: {
    name: "Loja Trama",
    messages: [
      { text: "Vocês entregam no Jardim América?", time: "13:22" },
      { text: "Entregamos sim. A taxa é R$ 12, e pedido feito até as 15h sai no mesmo dia.", time: "13:22", source: "Entrega e taxas" },
      { text: "Então quero o vestido azul, tamanho M.", time: "13:23" },
      { text: "Tenho o M. Com a entrega, fica R$ 141. Vou mandar o Pix copia e cola, tudo bem?", time: "13:23", source: "Estoque" },
      { text: "Paguei.", time: "13:25" },
      { text: "Pagamento confirmado! Seu pedido sai hoje para o Jardim América.", time: "13:25", source: "Conta da loja" },
    ],
  },
  routing: {
    heading: "O que o cliente pergunta e quem responde",
    intro: "Você decide onde ele para. Para uma loja, a divisão costuma começar assim:",
    rows: [
      { asks: "Posso trocar se não servir?", source: "Política de trocas", outcome: "Ele responde" },
      { asks: "Entrega no meu bairro? Quanto é?", source: "Bairros, taxas e prazos", outcome: "Ele responde" },
      { asks: "Parcela em quantas vezes?", source: "Condições de pagamento", outcome: "Ele responde" },
      { asks: "Tem esse no tamanho M?", source: "Estoque integrado, no Corporate", outcome: "Ele responde" },
      { asks: "Quero comprar. Como pago?", source: "Pedidos e pagamentos, no Corporate", outcome: "Ele fecha o pedido" },
      { asks: "Faz um desconto?", source: "Regra de negociação da loja", outcome: "A vendedora responde", team: true },
      { asks: "Chegou com defeito.", source: "Nome, pedido e foto, se você quiser", outcome: "A equipe assume", team: true },
    ],
  },
  material: {
    heading: "O que separar antes de começar",
    intro: "Comece pelo que a equipe mais repete no WhatsApp. O resto pode entrar depois.",
    items: [
      "Preços dos produtos mais procurados, com a data em que valem",
      "Política de troca e devolução por escrito",
      "Bairros de entrega, taxas e horário de corte",
      "Formas de pagamento e parcelamento",
      "Guia de medidas ou especificações dos produtos",
    ],
  },
  care: {
    heading: "Cuidados que mudam numa loja",
    items: [
      {
        title: "Troca e arrependimento são coisas diferentes",
        text: "Quem compra fora do estabelecimento tem 7 dias para desistir, pelo artigo 49 do Código de Defesa do Consumidor. A política que o atendente lê precisa separar essa regra da troca por tamanho ou gosto.",
        link: { label: "Ler o Código de Defesa do Consumidor", href: "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm" },
      },
      {
        title: "Preço velho vira promessa",
        text: "Se a promoção acabou e o arquivo não mudou, o atendente continua informando o valor antigo. Deixe a validade no próprio material e combine quem atualiza.",
      },
    ],
  },
  plan: {
    name: "Pro",
    why: "Serve para a loja com algumas dezenas de itens e preço que muda pouco. As respostas saem da sua lista e das suas políticas.",
    upgrade: "Catálogo com centenas de itens, consulta de estoque, pedido montado na conversa e confirmação de pagamento entram no Corporate, com a integração do seu sistema. O módulo de pagamentos é somado à parte.",
  },
  faq: [
    {
      question: "O atendente de IA consulta o estoque da loja?",
      answer: "Consulta, no Corporate, com o sistema ou a planilha da loja integrados. O diagnóstico verifica se a integração é possível. No Pro, ele registra o produto procurado para a equipe.",
    },
    {
      question: "Ele fecha a venda e recebe o pagamento?",
      answer: "Sim, no Corporate. Ele monta o pedido na conversa, envia o Pix, confere se o valor caiu e libera o pedido, sem esperar a equipe. No Pro, ele tira a dúvida e passa o cliente para a equipe fechar.",
    },
    {
      question: "E quando o preço muda?",
      answer: "No Pro, a lista usada pelo atendente precisa ser atualizada. No Corporate, ele pode ler uma planilha compartilhada, conforme o escopo aprovado.",
    },
  ],
};

const accounting: SegmentGuide = {
  kind: "segment",
  path: "/atendente-de-ia/contabilidade",
  label: "Escritórios de contabilidade",
  title: "Atendente de IA para contabilidade no WhatsApp | AG LABS",
  description:
    "Atendente de IA que responde clientes do escritório contábil no WhatsApp sobre documentos, prazos de envio e rotinas. Cálculo e notificação vão para o contador.",
  h1: "Atendente de IA para escritórios de contabilidade",
  lead: "Responde no WhatsApp quais documentos enviar, até quando e por onde. Cálculo, notificação e decisão continuam com o contador.",
  message: "Oi, Maia! Vi a página para contabilidade e quero saber mais.",
  chat: {
    name: "Escritório Prisma Contábil",
    messages: [
      { text: "Até que dia mando as notas desse mês?", time: "18:36" },
      { text: "Até o dia 5 do mês que vem. Pode enviar em PDF ou XML para o e-mail do fiscal.", time: "18:36", source: "Calendário do escritório" },
      { text: "Chegou uma notificação da Receita aqui.", time: "18:37" },
      { text: "Essa precisa do contador. Já avisei a equipe. Guarde o documento e a data em que recebeu.", time: "18:37" },
    ],
  },
  routing: {
    heading: "O que o cliente pergunta e quem responde",
    intro: "A rotina do escritório vira resposta pronta. O que exige análise segue para uma pessoa.",
    rows: [
      { asks: "Quais documentos preciso para abrir empresa?", source: "Checklist do escritório", outcome: "Ele responde" },
      { asks: "Até quando envio a folha de ponto?", source: "Calendário de envios", outcome: "Ele responde" },
      { asks: "Como emito a nota no portal?", source: "Passo a passo escrito por vocês", outcome: "Ele responde" },
      { asks: "Perdi a guia, manda de novo?", source: "Sistema integrado, no Corporate", outcome: "Ele confere quem pede e envia" },
      { asks: "Quanto vou pagar de imposto?", source: "Não busca resposta", outcome: "O contador responde", team: true },
      { asks: "Quero demitir um funcionário.", source: "Nome, empresa e contato", outcome: "O departamento pessoal assume", team: true },
    ],
  },
  material: {
    heading: "O que separar antes de começar",
    intro: "Boa parte já existe no escritório, espalhada em e-mails e mensagens prontas.",
    items: [
      "Checklists de abertura, alteração e encerramento de empresa",
      "Calendário mensal de envio de documentos",
      "Passo a passo dos portais que os clientes mais usam",
      "Contato de cada setor: fiscal, pessoal, contábil e societário",
      "Lista de assuntos que só o contador responde",
    ],
  },
  care: {
    heading: "Cuidados que mudam num escritório contábil",
    items: [
      {
        title: "O número de telefone não prova quem é",
        text: "Guia, folha e balanço são dados do cliente. Antes de enviar qualquer um deles, o atendente precisa confirmar quem está pedindo, com a regra que o escritório definir. Sem essa regra, ele registra o pedido e a equipe envia.",
      },
      {
        title: "Prazo e regra mudam",
        text: "Calendário vencido gera resposta errada. Combine um responsável por revisar o material todo mês e deixe o atendente fora de alíquota, enquadramento e cálculo.",
      },
    ],
  },
  plan: {
    name: "Pro",
    why: "Lê checklists, calendário e passo a passo do escritório e responde por eles. O que foge disso chega ao setor com o pedido já explicado.",
    upgrade: "No Corporate, ele busca a guia no sistema contábil, envia ao cliente e abre chamado em outra ferramenta. O diagnóstico verifica o que o seu sistema permite.",
  },
  faq: [
    {
      question: "O atendente de IA envia guias e documentos?",
      answer: "Envia, no Corporate, com o sistema do escritório integrado e uma regra para confirmar quem está pedindo. O diagnóstico verifica se a integração é possível. No Pro, ele registra o pedido e a equipe envia.",
    },
    {
      question: "Ele responde dúvida de imposto?",
      answer: "Só o que o escritório escreveu e aprovou, como o dia de enviar as notas. Cálculo, enquadramento e notificação ficam com o contador.",
    },
    {
      question: "Ajuda em mês de muita demanda?",
      answer: "Ajuda com a pergunta repetida: documento, prazo e portal. A AG LABS não cobra por conversa, mas o uso da IA e as tarifas da Meta podem subir com o volume.",
    },
  ],
};

const cost: CostGuide = {
  kind: "cost",
  path: "/atendente-de-ia/quanto-custa",
  label: "Quanto custa",
  title: "Quanto custa um atendente de IA para WhatsApp | AG LABS",
  description:
    "Mensalidade a partir de R$ 297, implantação, uso da IA e tarifa da Meta, com uma conta de exemplo e valor confirmado em proposta.",
  h1: "Quanto custa um atendente de IA para WhatsApp",
  lead: "Na AG LABS, a mensalidade começa em R$ 297. A conta completa tem mais duas partes, pagas direto aos fornecedores: o uso da inteligência artificial e, na API oficial, as mensagens da Meta.",
  message: "Oi, Maia! Vi a página de custos e quero uma estimativa.",
  faq: [
    {
      question: "A AG LABS cobra por conversa?",
      answer: "Não. A mensalidade não muda com a quantidade de conversas. O que pode variar é o uso da IA e, na API oficial, a tarifa da Meta, pagos nas contas da sua empresa.",
    },
    {
      question: "Por que o uso da IA é pago à parte?",
      answer: "Porque a conta no provedor é da sua empresa. Você vê o consumo, define limites e troca de plano quando precisar.",
    },
    {
      question: "Com QR code eu pago tarifa da Meta?",
      answer: "Não há tarifa por mensagem nessa conexão. Em troca, ela pode pedir nova leitura do código e está sujeita às regras do WhatsApp. A equipe ajuda a escolher.",
    },
    {
      question: "Quando a integração muda o preço?",
      answer: "O módulo de agenda, no próprio painel, soma R$ 97 por mês ao Pro, com implantação a partir de R$ 197. Pedidos, pagamentos, estoque e agenda em outro sistema entram no Corporate, que inclui 1 agente e até 2 módulos. Ele parte de R$ 597 por mês, com implantação a partir de R$ 397. O módulo de pagamentos é somado à parte: R$ 197 por mês, com implantação a partir de R$ 497. A equipe confirma o valor final na proposta.",
    },
  ],
};

export const guides: Guide[] = [clinics, stores, accounting, cost];

/** Tarifas e estimativas da ficha do produto, conferidas em dezembro de 2026. */
export const usageCosts = {
  ai: 110,
  metaFreeMessages: 1000,
  metaPerMessage: 0.035,
  metaPricingUrl: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
};
