import { ChevronDown } from "lucide-react";
import { Footer } from "@/components/ui/footer-section";
import { Action } from "./action";
import { Bot } from "./bot";
import { faq, limits, steps, whatsappUrl } from "./content";
import { Story } from "./story";
import { TeamBuilder } from "./team-builder";
import { button, container, focus } from "./styles";
import "./agents.css";

const CONTACT_URL = whatsappUrl("Olá! Vi a página de agentes de IA e quero falar sobre um agente para a minha empresa.");

// Sai pronta no HTML do build (shell.tsx) e o React só a hidrata. Por isso
// nada aqui pode depender de window durante o render.

function Header() {
  const link = `text-white/85 transition-colors hover:text-white ${focus}`;
  return (
    <header className={`${container} flex items-center justify-between gap-6 py-6 text-white`}>
      <a href="/" className={`display text-nowrap! text-lg ${focus}`}>AG LABS</a>
      <nav aria-label="Principal" className="hidden items-center gap-8 text-[0.9375rem] lg:flex">
        <a href="#em-acao" className={link}>Como trabalha</a>
        <a href="#equipe" className={link}>Monte a equipe</a>
        <a href="#limites" className={link}>Limites</a>
        <a href="#projeto" className={link}>Como contratar</a>
        <a href="#duvidas" className={link}>Dúvidas</a>
      </nav>
      <a
        href={CONTACT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-sm bg-white px-4 sm:px-5 font-semibold text-[#03050b] transition-colors hover:bg-blue-100 ${focus}`}
      >
        Falar com a gente
      </a>
    </header>
  );
}

function Hero() {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <div data-hero className={`${container} mt-auto pb-8 text-center md:pb-10`}>
        <h1 className="display hero-title text-white">
          <span className="md:block">Monte sua equipe </span>
          <span className="md:block">de agentes de IA</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-balance text-lg leading-relaxed text-white/85">
          Escolha os cargos que a sua empresa precisa. Cada agente é personalizado, aprende a sua operação e tem a coordenação da
          AG LABS.
        </p>
        <a href="#equipe" className={`${button} mt-7 bg-blue-600 text-white hover:bg-blue-500`}>Montar minha equipe</a>
      </div>
    </div>
  );
}

function Limits() {
  return (
    <section id="limites" className="bg-white py-20 text-[#0b1020] md:py-28">
      <div className={container}>
        <h2 className="display display-xl max-w-3xl">Você define até onde ele vai</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#3b465c]">
          A IA pode errar. Por isso combinamos antes o que o agente consulta, o que acessa e quando para.
        </p>
        <ul className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-8">
          {limits.map(({ bot, state, title, text }) => (
            <li key={title} className="max-md:grid max-md:grid-cols-[6rem_1fr] max-md:items-center max-md:gap-x-5">
              <Bot id={bot} state={state} live className="w-24 max-md:row-span-2 md:w-36" />
              <h3 className="text-xl font-bold tracking-tight max-md:self-end md:mt-6">{title}</h3>
              <p className="mt-1.5 max-w-sm leading-relaxed text-[#3b465c] max-md:self-start">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Project() {
  return (
    <section id="projeto" className="bg-[#e6ebf4] py-20 text-[#0b1020] md:py-28">
      <div className={container}>
        <h2 className="display display-xl max-w-3xl">Da ideia ao primeiro dia de trabalho</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#3b465c]">
          O agente personalizado é contratado no Corporate. Como cada equipe é diferente, o valor final sai na proposta. Se você
          precisa só de atendimento no WhatsApp, com ou sem agenda, veja os{" "}
          <a href="/atendente-de-ia#planos" className={`font-medium text-blue-700 underline underline-offset-4 ${focus}`}>
            planos do Atendente de IA
          </a>
          .
        </p>
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 md:mt-14 md:gap-4 lg:grid-cols-4">
          {steps.map(({ title, description }, index) => (
            <li key={title} className="rounded-3xl bg-white p-6">
              <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">{index + 1}</span>
              <h3 className="mt-5 text-lg font-bold leading-tight tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-[#3b465c]">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="duvidas" className="bg-white py-20 text-[#0b1020] md:py-28">
      <div className={container}>
        <h2 className="display display-xl">Antes de contratar</h2>
        <div className="mt-8 max-w-4xl border-t border-[#0b1020]/20 md:mt-12">
          {faq.map(({ question, answer }) => (
            <details key={question} className="group border-b border-[#0b1020]/20">
              <summary className={`flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden ${focus}`}>
                {question}
                <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="max-w-3xl pb-6 leading-relaxed text-[#3b465c]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="overflow-hidden bg-[#03050b] pt-20 text-center text-white md:pt-28">
      <div className={container}>
        <h2 className="display display-xl mx-auto max-w-3xl">Que tarefa você passaria para um agente?</h2>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/85">
          Conte como ela é feita hoje. A gente avalia se um agente resolve e explica o próximo passo.
        </p>
        <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className={`${button} mt-7 bg-blue-600 text-white hover:bg-blue-500`}>
          Contar pelo WhatsApp
        </a>
      </div>
      <div aria-hidden="true" className="mt-12 flex items-end justify-center gap-2 bg-[radial-gradient(60%_100%_at_50%_100%,#1d4ed8_0%,transparent_100%)] px-5 md:gap-5">
        {["marketing", "estoque", "atendente", "financeiro", "rh", "projetos", "sdr"].map((id, i) => (
          <Bot key={id} id={id} live={i > 1 && i < 5} className={`-mb-4 w-24 shrink-0 md:w-32 ${i < 2 || i > 4 ? "max-md:hidden" : ""}`} />
        ))}
      </div>
    </section>
  );
}

export default function AgentsPage() {
  return (
    <div className="agents min-h-screen bg-[#03050b]">
      <main>
        <Story>
          <Hero />
        </Story>
        <Action />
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
