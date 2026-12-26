import type { StudyId } from "./paths";
import { portfolioProjects } from "./projects";

export interface Study {
  id: StudyId;
  title: string;
  url: string;
  cover: string;
  accent: string;
  paper: string;
  topic: string;
  headline: string;
  summary: string;
  challenge: string;
  solution: string;
  design: string;
  demo: string;
  caption: string;
  outcome: string;
  result: string;
  faq: [question: string, answer: string][];
}

const entries: Omit<Study, "url">[] = [
  {
    id: "viajeki",
    title: "Viajeki",
    cover: "/desenvolvimento-web/images/case-viajeki.webp",
    accent: "#1356cb",
    paper: "#e3efff",
    topic: "Planejador de viagens com IA",
    headline: "Como organizar uma viagem em grupo sem perder as decisões no chat?",
    summary: "Crie um roteiro de viagem em minutos com o Viajeki. Planeje em casal ou em grupo, ajuste o roteiro e veja a rota no mapa e guarde as fotos no álbum da viagem.",
    challenge: "Um casal escolheu o hotel. Os amigos salvaram passeios e restaurantes em três conversas diferentes. Quando alguém muda a data de uma visita, qual versão do roteiro vale?",
    solution: "O grupo compartilha um roteiro por dia. A IA sugere uma primeira versão a partir do destino, das datas e das preferências. Cada pessoa pode editar as paradas, conferir horários e combinar mudanças no chat da viagem.",
    design: "Na lista, você decide o que fazer de manhã e à tarde. No mapa, confere a rota e o tempo entre as paradas. Se sobrar uma hora antes do jantar, as sugestões por perto ajudam a escolher um lugar sem atravessar a cidade.",
    demo: "O museu só abre à tarde. E agora?",
    caption: "Troque as duas primeiras visitas e veja a nova ordem do dia. Esta simulação não calcula trajetos nem consome créditos de IA.",
    outcome: "Do primeiro plano ao álbum de viagem",
    result: "Antes de sair, o grupo pode completar dias do roteiro com IA. Durante o passeio, todos consultam a mesma programação. Depois, o álbum reúne as fotos da viagem para rever em conjunto.",
    faq: [
      ["Posso começar com um roteiro pronto e depois editar?", "Sim. A IA monta uma sugestão de roteiro dia a dia. Você pode mudar a ordem, incluir paradas e retirar o que não combina com a viagem."],
      ["Como planejar uma viagem a dois ou com amigos?", "Crie a viagem e convide quem vai com você. Os participantes com permissão de edição podem ajustar o roteiro, e o chat do grupo mantém a conversa junto do plano."],
      ["O planejador de viagens é gratuito?", "O planejamento manual é gratuito. A geração e a complementação de roteiros com IA dependem dos créditos ou do acesso contratado para a viagem."],
    ],
  },
  {
    id: "tom-crm",
    title: "Tom CRM",
    cover: "/desenvolvimento-web/images/tom-crm.webp",
    accent: "#5941cd",
    paper: "#eae5ff",
    topic: "CRM para WhatsApp com IA",
    headline: "Como atender em equipe no mesmo número de WhatsApp?",
    summary: "O Tom CRM reúne conversas, contatos e funil de vendas no WhatsApp da empresa. A equipe acompanha cada negociação e pode automatizar as respostas mais comuns.",
    challenge: "Uma cliente pede um orçamento pela manhã e volta à tarde para confirmar o pagamento. Quem assume a conversa precisa saber o que foi oferecido, quanto foi combinado e quem ficou de retornar.",
    solution: "Organizamos o histórico por contato, com etiquetas, notas e etapa de venda. A equipe pode usar modelos de resposta e configurar boas-vindas automáticas. Uma palavra-chave como “orçamento” pode acionar um fluxo que encaminha o cliente para vendas.",
    design: "A conversa fica ao lado da lista de clientes. Para retomar um orçamento, o atendente consulta as mensagens. Para decidir quem precisa de retorno hoje, vê as oportunidades agrupadas por etapa no funil.",
    demo: "Da conversa ao funil de vendas",
    caption: "Compare as duas telas da demonstração pública do Tom CRM. Os nomes e negócios são exemplos.",
    outcome: "Um assistente para a equipe e outro para o cliente",
    result: "No plano CRM + Tom, o assistente ajuda a localizar contatos, resumir conversas e redigir mensagens para revisão. O atendente virtual consulta a base de conhecimento da empresa, responde às dúvidas e pode passar a conversa para uma pessoa.",
    faq: [
      ["O que inclui o CRM gratuito para WhatsApp?", "O plano anunciado de R$ 0 atende até três pessoas em um número, com conversas, contatos, etiquetas, funil e fluxos automáticos, sem IA. A Meta pode cobrar pelo uso da API oficial."],
      ["Preciso de IA para enviar uma mensagem de boas-vindas?", "Não. Um chatbot pode seguir um fluxo de opções e encaminhar o cliente ao setor certo. A IA é útil para interpretar perguntas abertas e consultar informações da empresa."],
      ["Posso personalizar o atendimento para pedidos, agenda e pagamentos?", "A AG LABS avalia o sistema de pedidos, a agenda e o provedor de pagamento do negócio. Conexões externas e um agente personalizado têm escopo e orçamento próprios."],
    ],
  },
  {
    id: "mecard",
    title: "MeCard",
    cover: "/desenvolvimento-web/images/case-mecard.webp",
    accent: "#89452f",
    paper: "#f6e8db",
    topic: "Cartão de visita digital e link na bio",
    headline: "Como mostrar seus produtos sem ter uma loja online?",
    summary: "Crie um cartão de visita digital com o MeCard. Use um único link na bio para apresentar serviços, mostrar seu catálogo e receber contatos pelo WhatsApp.",
    challenge: "Uma confeiteira divulga bolos pelo Instagram, mas os sabores ficam nos destaques, os preços em mensagens antigas e as fotos no celular. A cada pedido de orçamento, ela precisa montar o catálogo de novo.",
    solution: "O MeCard permite começar com um modelo gratuito de cartão profissional. Em uma página, o negócio apresenta quem atende, mostra o portfólio e oferece um botão para conversar. O mesmo link funciona na bio, na assinatura de e-mail ou em um QR Code impresso.",
    design: "A confeiteira pode abrir a página com um retrato e mostrar os bolos logo abaixo. Na cerâmica, uma grade permite comparar peças. Para um fotógrafo, a própria imagem de fundo já funciona como amostra do trabalho.",
    demo: "Qual modelo combina com o seu negócio?",
    caption: "Explore oito modelos do MeCard. Toque no cartão central para abrir a demonstração. A seleção inclui opções de planos diferentes.",
    outcome: "Uma página para compartilhar e atualizar",
    result: "Depois de publicar, o profissional pode trocar as fotos e os links sem redistribuir o cartão. As visitas e os cliques por botão ajudam a decidir se vale destacar o catálogo, o agendamento ou o WhatsApp.",
    faq: [
      ["Posso criar um cartão de visita digital grátis?", "Sim. Escolha um dos modelos gratuitos, personalize sua apresentação e publique o cartão sem precisar contratar um domínio próprio."],
      ["Qual a diferença entre link na bio e um minisite?", "O link na bio é o endereço que você divulga no perfil. Ele pode levar a um minisite, também chamado de site de uma página ou site one page, com fotos, serviços e formas de contato."],
      ["Dá para montar um catálogo online e receber pedidos?", "Você pode apresentar produtos em uma galeria. Para montar uma vitrine com pedidos pelo WhatsApp, o MeCard oferece o plano Negócios. O pedido segue para uma conversa com a empresa."],
    ],
  },
];

export const studies: Study[] = entries.map((study) => ({
  ...study,
  url: portfolioProjects.find((project) => project.id === study.id)!.url!,
}));
