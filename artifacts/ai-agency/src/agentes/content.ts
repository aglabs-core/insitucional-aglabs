import type { LucideIcon } from "lucide-react";
import { BarChart3, FolderCog, Megaphone, MessageCircle, UserSearch } from "lucide-react";

// Textos da página de agentes de IA. O shell.tsx lê o mesmo arquivo para os
// dados estruturados, então o que o buscador recebe é o que está na tela.
export const PATH = "/agentes-de-ia";
export const LAST_UPDATED = "2026-12-26";

export const seo = {
  title: "Agentes de IA personalizados para empresas | AG LABS",
  description:
    "Agentes de IA sob medida para vendas, relatórios, conteúdo, atendimento e processos internos. A AG LABS faz o diagnóstico e define escopo e valor em proposta.",
};

export const WHATSAPP_URL = `https://wa.me/5564993259857?text=${encodeURIComponent(
  "Olá! Vi a página de agentes de IA e quero falar sobre um agente para a minha empresa.",
)}`;

interface AgentArea {
  icon: LucideIcon;
  title: string;
  description: string;
  example: string;
  link?: { label: string; href: string };
}

export const areas: AgentArea[] = [
  {
    icon: MessageCircle,
    title: "Atendimento no WhatsApp",
    description: "Responde clientes com as informações que você aprovou e passa para a equipe o que não sabe.",
    example: "“Vocês atendem no sábado?”",
    link: { label: "Ver o Atendente de IA e os planos", href: "/atendente-de-ia" },
  },
  {
    icon: UserSearch,
    title: "Vendas",
    description: "Pesquisa possíveis clientes, organiza o que encontrou e separa quem combina com o que você vende.",
    example: "“Liste empresas da região que ainda não têm site.”",
  },
  {
    icon: BarChart3,
    title: "Dados e relatórios",
    description: "Reúne números de planilhas e sistemas, monta o relatório e mostra o que mudou desde o último.",
    example: "“O que mudou nas vendas desta semana?”",
  },
  {
    icon: Megaphone,
    title: "Conteúdo e marketing",
    description: "Prepara textos, roteiros e ideias de campanha no tom da marca, para alguém da equipe revisar.",
    example: "“Escreva três legendas para o lançamento.”",
  },
  {
    icon: FolderCog,
    title: "Processos internos",
    description: "Consulta documentos da empresa, tira dúvidas da equipe e leva cada pedido para a pessoa certa.",
    example: "“Qual é a regra para reembolso de viagem?”",
  },
];

export const comparison = [
  { topic: "Como trabalha", automation: "Segue sempre os mesmos passos", agent: "Escolhe o próximo passo conforme o caso, dentro dos limites definidos" },
  { topic: "Combina com", automation: "Tarefa repetida, com regra clara", agent: "Tarefa que exige ler, interpretar ou conversar" },
  { topic: "Exemplo", automation: "Enviar um lembrete na véspera do vencimento", agent: "Ler a resposta do cliente ao lembrete e decidir para quem encaminhar" },
];

export const steps = [
  { title: "Diagnóstico", description: "Você mostra a tarefa, quem faz hoje e quais sistemas ela usa. Dizemos se um agente é o caminho ou se uma automação resolve." },
  { title: "Escopo aprovado", description: "A proposta descreve o que o agente faz, os acessos que ele recebe, o que depende de aprovação e o valor." },
  { title: "Construção e teste", description: "Preparamos o agente com as informações da empresa e testamos com situações do seu dia a dia." },
  { title: "Entrega com aceite", description: "O agente entra em uso depois que você confere e aprova. Ajustes e suporte seguem o que foi contratado." },
];

export const faq = [
  {
    question: "O que é um agente de IA?",
    answer:
      "É um sistema de inteligência artificial que recebe um objetivo, consulta informações, usa ferramentas e entrega um resultado. Ele pode responder um cliente, montar um relatório ou organizar uma lista de contatos, dentro dos limites que a empresa define.",
  },
  {
    question: "Agente de IA e atendente de IA são a mesma coisa?",
    answer:
      "O atendente é um tipo de agente, voltado para responder clientes no WhatsApp. A AG LABS também cria agentes para vendas, relatórios, conteúdo e processos internos.",
  },
  {
    question: "Quanto custa um agente de IA?",
    answer:
      "O agente personalizado é o Corporate, com valor definido em proposta depois do diagnóstico, porque depende das tarefas e dos sistemas que serão integrados. Para atender clientes no WhatsApp, há também os planos Start e Pro, com preço publicado.",
  },
  {
    question: "O agente pode usar os sistemas que a empresa já tem?",
    answer:
      "Pode, quando o sistema permite a integração. Isso é verificado no diagnóstico, junto com os acessos que o agente vai receber.",
  },
  {
    question: "O agente de IA pode errar?",
    answer:
      "Pode, como qualquer sistema de inteligência artificial. Por isso definimos quais informações ele usa, o que ele não faz e quais ações esperam a aprovação de uma pessoa.",
  },
  {
    question: "A AG LABS atende empresas de fora de Goiás?",
    answer: "Sim. A AG LABS fica em Rio Verde, Goiás, e atende empresas de todo o Brasil de forma remota.",
  },
];
