import { Check, ChevronDown, Clock, UserCheck } from "lucide-react";
import { Footer } from "@/components/ui/footer-section";
import { concepts, faq, steps, whatsappUrl } from "./content";
import { TeamBuilder } from "./team-builder";
import { container, focus, heading, lead } from "./styles";

const CONTACT_URL = whatsappUrl("Olá! Vi a página de agentes de IA e quero falar sobre um agente para a minha empresa.");

// Sai pronta no HTML do build (shell.tsx) e o React só a hidrata. Por isso
// nada aqui pode depender de window durante o render.


const button = `inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold transition-colors ${focus}`;

function ContactButton({ children }: { children: string }) {
  return (
    <a
      href={CONTACT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${button} bg-blue-600 text-white hover:bg-blue-500`}
    >
      {children}
    </a>
  );
}

function Header() {
  const link = `text-sm text-white/70 transition-colors hover:text-white ${focus}`;
  return (
    <header className={`${container} flex items-center justify-between gap-6 py-6`}>
      <a href="/" className={`text-xl font-bold tracking-wider text-white ${focus}`}>
        AG LABS
      </a>
      <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
        <a href="#equipe" className={link}>Monte a equipe</a>
        <a href="#limites" className={link}>Limites</a>
        <a href="#projeto" className={link}>Como contratar</a>
        <a href="#duvidas" className={link}>Dúvidas</a>
      </nav>
      <a
        href={CONTACT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm font-medium text-white transition-colors hover:border-white/60 ${focus}`}
      >
        Falar com a equipe
      </a>
    </header>
  );
}

const chat = [
  { from: "client", text: "Quero 20 canecas com a logo da empresa." },
  { from: "agent", text: "Certo, 20 canecas com a sua logo. O total é R$ 700. Posso enviar o Pix?" },
  { from: "client", text: "Pode. Acabei de pagar." },
  { from: "agent", text: "Pagamento confirmado. Seu pedido já foi para a produção." },
];

/** Exemplo fictício de uma conversa e do módulo que cuida de cada parte. */
function ChatExample() {
  return (
    <figure className="w-full">
      <div className="rounded-3xl border border-white/10 bg-[#0b1020] p-5 shadow-[0_30px_80px_-30px_rgba(37,99,235,0.55)] md:p-8">
        <p className="text-sm font-semibold text-white">Atendente com três módulos</p>
        <ul className="mt-5 space-y-3">
          {chat.map(({ from, text }) => (
            <li
              key={text}
              className={`w-fit max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                from === "agent" ? "ml-auto rounded-br-sm bg-blue-600 text-white" : "rounded-bl-sm bg-white/10 text-white/90"
              }`}
            >
              {text}
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5">
          {["Catálogo", "Pedidos", "Confirmação de pagamento"].map((name) => (
            <li key={name} className="flex items-center gap-2 text-sm text-white/80">
              <Check className="size-4 shrink-0 text-blue-400" aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-xs text-white/60">Conversa fictícia, criada para esta página.</figcaption>
    </figure>
  );
}

function Hero() {
  return (
    <section className={`${container} grid items-center gap-12 pb-20 pt-10 md:pb-28 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16`}>
      <div>
        <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white text-balance md:text-5xl lg:text-6xl">
          Monte sua equipe de agentes de IA
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
          Escolha os cargos que a sua empresa precisa ou descreva um novo. Cada agente é personalizado, aprende a sua
          operação e tem a coordenação da AG LABS, que também trabalha com agentes no dia a dia.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href="#equipe" className={`${button} bg-blue-600 text-white hover:bg-blue-500`}>Montar minha equipe</a>
          <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center text-sm font-medium text-white underline underline-offset-4 ${focus}`}>
            Prefiro conversar
          </a>
        </div>
      </div>
      <ChatExample />
    </section>
  );
}

function Concepts() {
  return (
    <section className="border-t border-white/10 bg-[#0a0a0a] py-20 md:py-28">
      <div className={container}>
        <h2 className={heading}>Agente, módulo ou equipe?</h2>
        <p className={lead}>
          Se a função ajuda no mesmo trabalho, é um módulo. Se o trabalho é outro, é um novo agente.
        </p>
        <dl className="mt-12 grid gap-10 md:grid-cols-3">
          {concepts.map(({ title, text, example }) => (
            <div key={title} className="border-t border-white/20 pt-6">
              <dt className="text-xl font-semibold text-white">{title}</dt>
              <dd className="mt-3 leading-relaxed text-white/75">{text}</dd>
              <dd className="mt-3 text-sm leading-relaxed text-white/60">Exemplo: {example}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const limits = [
  { icon: Check, title: "Faz sozinho", text: "Consultar, organizar, resumir e preparar o que foi combinado no escopo." },
  { icon: Clock, title: "Espera aprovação", text: "O que a empresa quiser conferir antes, como enviar, publicar ou alterar um cadastro." },
  { icon: UserCheck, title: "Passa para uma pessoa", text: "O que ele não sabe responder e as decisões que você não quer deixar com a IA." },
];

function Limits() {
  return (
    <section id="limites" className="scroll-mt-6 bg-blue-600 py-20 text-white md:py-28">
      <div className={container}>
        <h2 className={heading}>Você define até onde ele vai</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-white">
          A IA pode errar. Antes de o agente começar, combinamos quais informações ele consulta, quais sistemas ele acessa e
          em que momento ele para e chama alguém.
        </p>
        <dl className="mt-12 grid gap-10 md:grid-cols-3">
          {limits.map(({ icon: Icon, title, text }) => (
            <div key={title} className="border-t border-white/40 pt-6">
              <dt className="flex items-center gap-3 text-lg font-semibold">
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                {title}
              </dt>
              <dd className="mt-3 leading-relaxed">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Project() {
  return (
    <section id="projeto" className={`${container} scroll-mt-6 py-20 md:py-28`}>
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 className={heading}>Como contratar</h2>
          <p className={lead}>
            O agente personalizado é contratado no Corporate. Como cada equipe é diferente, o valor final sai na proposta.
            Se você precisa só de atendimento no WhatsApp, veja os{" "}
            <a href="/atendente-de-ia#planos" className={`text-white underline underline-offset-4 ${focus}`}>
              planos do Atendente de IA
            </a>
            .
          </p>
        </div>
        <ol className="space-y-8">
          {steps.map(({ title, description }, index) => (
            <li key={title} className="flex gap-5">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full border border-blue-400/60 text-sm font-semibold text-blue-400"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="duvidas" className="scroll-mt-6 border-t border-white/10 bg-[#0a0a0a] py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className={heading}>Dúvidas sobre agentes de IA</h2>
        <div className="mt-8 border-t border-white/10">
          {faq.map(({ question, answer }) => (
            <details key={question} className="group border-b border-white/10">
              <summary className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-white [&::-webkit-details-marker]:hidden ${focus}`}>
                {question}
                <ChevronDown className="size-4 shrink-0 text-white/60 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="pb-6 leading-relaxed text-white/75">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className={`${container} py-20 text-center md:py-28`}>
      <h2 className={`${heading} mx-auto max-w-2xl`}>Que tarefa você passaria para um agente?</h2>
      <p className="mx-auto mb-8 mt-4 max-w-xl leading-relaxed text-white/70">
        Conte como ela é feita hoje. A equipe avalia se um agente resolve e explica o próximo passo.
      </p>
      <ContactButton>Contar pelo WhatsApp</ContactButton>
    </section>
  );
}

export default function AgentsPage() {
  return (
    <div className="min-h-screen bg-[#050505] font-sans">
      <Header />
      <main>
        <Hero />
        <Concepts />
        <TeamBuilder />
        <Limits />
        <Project />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
