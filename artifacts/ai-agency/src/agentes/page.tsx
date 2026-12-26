import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { Footer } from "@/components/ui/footer-section";
import { avatar, faq, limits, steps, whatsappUrl } from "./content";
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
      <a href="/" className={`display text-nowrap! text-xl ${focus}`}>AG LABS</a>
      <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
        <a href="#equipe" className={link}>Monte a equipe</a>
        <a href="#limites" className={link}>Limites</a>
        <a href="#projeto" className={link}>Como contratar</a>
        <a href="#duvidas" className={link}>Dúvidas</a>
      </nav>
      <a
        href={CONTACT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-white px-4 sm:px-5 font-semibold text-[#03050b] transition-colors hover:bg-blue-100 ${focus}`}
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
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
          Escolha os cargos que a sua empresa precisa ou invente um. Cada agente é personalizado, aprende a sua operação e tem a
          coordenação da AG LABS.
        </p>
        <a href="#equipe" className={`${button} mt-7 bg-blue-600 text-lg text-white hover:bg-blue-500`}>Montar minha equipe</a>
      </div>
    </div>
  );
}

function Limits() {
  return (
    <section id="limites" className="overflow-hidden bg-blue-600 py-24 text-white md:py-36">
      <div className={container}>
        <h2 className="max-w-3xl text-2xl font-semibold leading-snug md:text-3xl">
          Você define até onde ele vai. A IA pode errar, então combinamos antes o que o agente consulta, o que acessa e quando para.
        </h2>
        <dl className="mt-16 md:mt-24">
          {limits.map(({ title, text }) => (
            <div key={title} className="border-t border-white/50 py-8 md:py-10">
              <dt data-stretch className="display display-xl">{title}</dt>
              <dd className="mt-4 max-w-2xl text-lg leading-relaxed md:text-xl">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Project() {
  return (
    <section id="projeto" className="bg-[#e6ebf4] py-24 text-[#0b1020] md:py-36">
      <div className={container}>
        <h2 className="display display-xl">Da ideia ao primeiro dia de trabalho</h2>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#3b465c] md:text-xl">
          O agente personalizado é contratado no Corporate. Como cada equipe é diferente, o valor final sai na proposta. Se você
          precisa só de atendimento no WhatsApp, veja os{" "}
          <a href="/atendente-de-ia#planos" className={`font-medium text-blue-700 underline underline-offset-4 ${focus}`}>
            planos do Atendente de IA
          </a>
          .
        </p>
        <ol className="mt-16 md:mt-24">
          {steps.map(({ title, description }, index) => (
            <li
              key={title}
              style={{ top: `${5 + index * 1.25}rem` }}
              className="mb-5 grid gap-4 rounded-[2rem] bg-white p-7 shadow-[0_-12px_40px_-24px_rgba(11,16,32,0.45)] md:sticky md:min-h-72 md:grid-cols-[auto_1fr] md:gap-12 md:p-12"
            >
              <span aria-hidden="true" className="display text-7xl text-blue-600 md:w-44 md:text-[11rem] md:leading-[0.8]!">{index + 1}</span>
              <div className="md:pt-2">
                <h3 className="display text-3xl md:text-5xl">{title}</h3>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3b465c] md:text-xl">{description}</p>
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
    <section id="duvidas" className="bg-white py-24 text-[#0b1020] md:py-36">
      <div className={container}>
        <h2 className="display display-xl">Antes de contratar</h2>
        <div className="mt-12 border-t border-[#0b1020]/20 md:mt-20">
          {faq.map(({ question, answer }) => (
            <details key={question} className="group border-b border-[#0b1020]/20">
              <summary className={`flex min-h-20 cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold md:text-2xl [&::-webkit-details-marker]:hidden ${focus}`}>
                {question}
                <ChevronDown className="size-6 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="max-w-3xl pb-8 text-lg leading-relaxed text-[#3b465c]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="relative overflow-hidden bg-[#03050b] pt-24 text-center text-white md:pt-36">
      <div className={container}>
        <h2 className="display display-xl">Que tarefa você passaria para um agente?</h2>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
          Conte como ela é feita hoje. A gente avalia se um agente resolve e explica o próximo passo.
        </p>
        <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className={`${button} mt-8 bg-blue-600 text-lg text-white hover:bg-blue-500`}>
          Contar pelo WhatsApp
        </a>
      </div>
      <div aria-hidden="true" className="mt-12 flex justify-center bg-[radial-gradient(60%_80%_at_50%_100%,#2563eb_0%,#123a9c_45%,transparent_100%)]">
        {["dados", "atendente", "orquestrador", "social", "financeiro"].map((id, i) => (
          <img
            key={id}
            src={avatar(id)}
            alt=""
            width={720}
            height={900}
            loading="lazy"
            className={`-mx-[1.5%] w-[36%] max-w-[24rem] md:w-[21%] ${i === 0 || i === 4 ? "max-md:hidden" : ""}`}
          />
        ))}
      </div>
    </section>
  );
}

/** Os títulos se abrem na largura conforme entram na tela. */
function useStretch() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let revert = () => {};
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-stretch]").forEach((title) =>
          gsap.fromTo(title, { fontStretch: "75%" }, { fontStretch: "125%", ease: "none", scrollTrigger: { trigger: title, start: "top 95%", end: "top 45%", scrub: true } }),
        );
      }, root);
      revert = () => context.revert();
    });
    return () => {
      cancelled = true;
      revert();
    };
  }, []);
  return root;
}

export default function AgentsPage() {
  const root = useStretch();
  return (
    <div className="agents min-h-screen bg-[#03050b]">
      <main ref={root}>
        <Story>
          <Hero />
        </Story>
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
