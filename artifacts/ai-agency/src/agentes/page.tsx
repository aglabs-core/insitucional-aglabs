import { ArrowRight, Check, ChevronDown, Clock, UserCheck } from "lucide-react";
import { Footer } from "@/components/ui/footer-section";
import { WHATSAPP_URL, areas, comparison, faq, steps } from "./content";

// Sai pronta no HTML do build (shell.tsx) e o React só a hidrata. Por isso
// nada aqui pode depender de window durante o render.

const container = "mx-auto w-full max-w-6xl px-6";
const heading = "text-3xl font-semibold leading-tight text-white text-balance md:text-4xl";
const lead = "mt-4 max-w-2xl leading-relaxed text-white/70";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400";

function ContactButton({ children }: { children: string }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-500 ${focus}`}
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
        <a href="#areas" className={link}>O que fazem</a>
        <a href="#limites" className={link}>Limites</a>
        <a href="#projeto" className={link}>Como contratar</a>
        <a href="#duvidas" className={link}>Dúvidas</a>
      </nav>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm font-medium text-white transition-colors hover:border-white/60 ${focus}`}
      >
        Falar com a equipe
      </a>
    </header>
  );
}

const taskSteps = [
  "Leu as vendas da semana na planilha",
  "Comparou com a semana anterior",
  "Escreveu o resumo e montou o relatório",
];

/** Exemplo de tarefa: o agente trabalha sozinho até o ponto que pede uma pessoa. */
function TaskExample() {
  return (
    <figure className="w-full">
      <div className="rounded-3xl border border-white/10 bg-[#0b1020] p-6 shadow-[0_30px_80px_-30px_rgba(37,99,235,0.55)] md:p-8">
        <p className="text-sm text-white/60">Pedido</p>
        <p className="mt-1 text-lg font-medium leading-snug text-white">
          Toda segunda, envie o relatório de vendas para a diretoria.
        </p>
        <ul className="mt-6 space-y-4 border-t border-white/10 pt-6">
          {taskSteps.map((step) => (
            <li key={step} className="flex items-start gap-3 text-sm text-white/80">
              <Check className="mt-0.5 size-4 shrink-0 text-blue-400" aria-hidden="true" />
              {step}
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-2xl bg-blue-600 p-5 text-white">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <UserCheck className="size-4 shrink-0" aria-hidden="true" />
            Esperando a sua aprovação
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/90">
            O relatório está pronto. Ele só segue para a diretoria depois que você conferir.
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-white/60">Exemplo de tarefa, criado para esta página.</figcaption>
    </figure>
  );
}

function Hero() {
  return (
    <section className={`${container} grid items-center gap-12 pb-20 pt-10 md:pb-28 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16`}>
      <div>
        <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white text-balance md:text-5xl lg:text-6xl">
          Agentes de IA personalizados para a sua empresa
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
          O agente recebe uma tarefa, consulta as informações da empresa, usa os sistemas que você liberou e entrega o
          resultado. Cada um é feito sob medida para uma função.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ContactButton>Falar sobre um agente</ContactButton>
          <a href="#areas" className={`text-sm font-medium text-white underline underline-offset-4 ${focus}`}>
            Ver o que eles fazem
          </a>
        </div>
      </div>
      <TaskExample />
    </section>
  );
}

function Areas() {
  return (
    <section id="areas" className="scroll-mt-6 border-t border-white/10 bg-[#0a0a0a] py-20 md:py-28">
      <div className={container}>
        <h2 className={heading}>O que um agente pode fazer</h2>
        <p className={lead}>
          Cada agente é criado para uma função. Estes são alguns exemplos, e o que cabe no seu caso depende dos sistemas que
          a empresa usa.
        </p>
        <ul className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {areas.map(({ icon: Icon, title, description, example, link }) => (
            <li key={title} className="grid gap-4 py-8 md:grid-cols-[1fr_1.4fr_1fr] md:gap-10">
              <h3 className="flex items-start gap-3 text-xl font-semibold text-white">
                <Icon className="mt-1 size-5 shrink-0 text-blue-400" aria-hidden="true" />
                {title}
              </h3>
              <div>
                <p className="leading-relaxed text-white/75">{description}</p>
                {link && (
                  <a
                    href={link.href}
                    className={`mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 ${focus}`}
                  >
                    {link.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </div>
              <p className="text-sm leading-relaxed text-white/60">
                <span className="block text-xs text-white/60">Pedido de exemplo</span>
                {example}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Comparison() {
  return (
    <section className={`${container} py-20 md:py-28`}>
      <h2 className={heading}>Agente ou automação?</h2>
      <p className={lead}>
        Se a tarefa tem sempre os mesmos passos, uma automação costuma bastar e é mais simples de manter. O agente entra
        quando é preciso interpretar. Os dois também funcionam juntos.
      </p>
      <table className="mt-10 block w-full text-left md:table">
        <thead className="sr-only md:not-sr-only md:table-header-group">
          <tr className="text-sm text-white/60">
            <td className="w-1/5 pb-4" />
            <th scope="col" className="w-2/5 pb-4 pr-8 font-medium">Automação</th>
            <th scope="col" className="w-2/5 pb-4 font-medium">Agente de IA</th>
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {comparison.map(({ topic, automation, agent }) => (
            <tr key={topic} className="block border-t border-white/10 py-6 md:table-row md:py-0">
              <th scope="row" className="block font-semibold text-white md:table-cell md:py-6 md:pr-8 md:align-top">{topic}</th>
              <td className="mt-3 block leading-relaxed text-white/75 md:mt-0 md:table-cell md:py-6 md:pr-8 md:align-top">
                <span aria-hidden="true" className="block text-xs text-white/60 md:hidden">Automação</span>
                {automation}
              </td>
              <td className="mt-3 block leading-relaxed text-white md:mt-0 md:table-cell md:py-6 md:align-top">
                <span aria-hidden="true" className="block text-xs text-white/60 md:hidden">Agente de IA</span>
                {agent}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <a
        href="/automacoes"
        className={`mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 ${focus}`}
      >
        Conhecer as automações
        <ArrowRight className="size-4" aria-hidden="true" />
      </a>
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
            O agente personalizado é o nosso Corporate: não tem pacote fechado, e o valor sai em proposta depois do
            diagnóstico. Se você precisa só de atendimento no WhatsApp, veja os{" "}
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
        <Areas />
        <Comparison />
        <Limits />
        <Project />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
