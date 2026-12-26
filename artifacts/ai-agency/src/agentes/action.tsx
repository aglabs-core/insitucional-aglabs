import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  BarChart3, CalendarDays, Check, Clock3, CreditCard, FileText, Heart, Mail, MessageCircle, Phone, ScrollText, ShoppingBag, ShoppingCart, Table2, Users,
} from "lucide-react";
import { Bot } from "./bot";
import { approvals, handoff } from "./content";
import { container, focus } from "./styles";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Card({ title, text, className = "", children }: { title: string; text: string; className?: string; children: ReactNode }) {
  return (
    <article className={`relative flex flex-col overflow-hidden rounded-3xl bg-[#0c1222] ring-1 ring-white/10 ${className}`}>
      <div className="relative z-10 p-6 md:p-8">
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 max-w-md leading-relaxed text-white/75">{text}</p>
      </div>
      {children}
    </article>
  );
}

// Dois arcos que giram em sentidos contrários; só o topo aparece no cartão.
const ORBITS = [
  { size: "size-[46rem]", turn: "orbit", items: [MessageCircle, "atendente", CalendarDays, Mail, "social", Phone, ShoppingCart, "financeiro", Table2, MessageCircle, "sdr", CalendarDays, Mail, "interno"] },
  { size: "size-[31rem]", turn: "orbit orbit-back", items: [CreditCard, "estoque", FileText, Users, "acompanhamento", BarChart3, CreditCard, "projetos", FileText] },
];

function Orbits() {
  return (
    <div aria-hidden="true" className="relative min-h-60 flex-1 bg-[radial-gradient(70%_90%_at_50%_100%,#1d4ed8_0%,transparent_100%)] md:min-h-72">
      {ORBITS.map(({ size, turn, items }, i) => (
        <div key={size} className={`absolute left-1/2 -translate-x-1/2 ${size} ${i ? "top-28" : "top-2"}`}>
          <div className={`size-full ${turn}`}>
            {items.map((Item, k) => (
              <div key={k} className="absolute inset-0" style={{ rotate: `${(k * 360) / items.length}deg` }}>
                {typeof Item === "string" ? (
                  <Bot id={Item} className="mx-auto w-[4.75rem]" />
                ) : (
                  <span className="mx-auto flex size-[4.5rem] items-center justify-center rounded-2xl bg-[#05080f] shadow-lg ring-1 ring-white/10">
                    <Item className="size-7 text-blue-200" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const MEMORIES = [
  { icon: Clock3, label: "Conversas anteriores", start: "8%" },
  { icon: Heart, label: "Preferências do cliente", start: "34%" },
  { icon: ScrollText, label: "Regras da empresa", start: "14%" },
  { icon: ShoppingBag, label: "Pedido em aberto", start: "42%" },
];

function Memories() {
  return (
    <ul className="flex flex-1 flex-col justify-center gap-4 pb-8 pt-2">
      {MEMORIES.map(({ icon: Icon, label, start }, i) => (
        <li key={label} className="bg-linear-to-r from-transparent via-white/8 to-transparent" style={{ paddingLeft: start }}>
          <span className="drift inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[#17233f] px-4 py-2 text-[0.9375rem] font-medium ring-1 ring-white/15" style={{ animationDelay: `${i * -2.3}s` }}>
            <Icon className="size-4 text-blue-300" aria-hidden="true" />
            {label}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Pedido de aprovação que o visitante responde de verdade. */
function Approval() {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<"sim" | "ajuste" | null>(null);
  const { bot, name, request, approved, adjusted } = approvals[index];

  useEffect(() => {
    if (!answer) return;
    const timer = setTimeout(() => {
      setAnswer(null);
      setIndex((value) => (value + 1) % approvals.length);
    }, 3200);
    return () => clearTimeout(timer);
  }, [answer]);

  return (
    <div className="mt-auto p-4 pt-0 md:p-5 md:pt-0">
      <div className="rounded-2xl bg-white p-5 text-[#0b1020]">
        <div className="flex items-center gap-3">
          <Bot key={bot} id={bot} live state={answer === "sim" ? "done" : answer ? "working" : "waiting"} className="w-16 shrink-0" />
          <div>
            <p className="font-semibold">{name}</p>
            <p className="text-sm text-[#4a566e]">Exemplo de pedido</p>
          </div>
        </div>
        <p aria-live="polite" className="mt-3 min-h-18 leading-relaxed">
          {answer === "sim" ? approved : answer ? adjusted : request}
        </p>
        <div className="mt-3 flex gap-2">
          <button type="button" disabled={!!answer} onClick={() => setAnswer("sim")} className={`inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-blue-600 px-4 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-default disabled:opacity-45 ${focus}`}>
            <Check className="size-4" aria-hidden="true" />
            Aprovar
          </button>
          <button type="button" disabled={!!answer} onClick={() => setAnswer("ajuste")} className={`min-h-11 flex-1 cursor-pointer rounded-full bg-[#e6ebf4] px-4 font-semibold transition-colors hover:bg-[#d5deee] disabled:cursor-default disabled:opacity-45 ${focus}`}>
            Pedir ajuste
          </button>
        </div>
      </div>
    </div>
  );
}

/** Um pedido andando pela equipe: cada agente trabalha e passa adiante. */
function Handoff() {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reducedMotion()) return setStep(handoff.length - 1);
    let timer: ReturnType<typeof setInterval> | undefined;
    const sight = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(() => setStep((value) => (value + 1) % handoff.length), 2800);
    });
    sight.observe(root.current!);
    return () => {
      clearInterval(timer);
      sight.disconnect();
    };
  }, []);

  return (
    <div ref={root} className="mt-auto bg-[radial-gradient(80%_100%_at_70%_100%,#5b34c9_0%,transparent_100%)] px-4 pb-8 pt-4 md:px-8 md:pb-10">
      <ol className="grid grid-cols-4">
        {handoff.map(({ bot, name, task }, i) => (
          <li key={bot} className="relative text-center">
            {i > 0 && (
              <span aria-hidden="true" className="absolute right-1/2 top-[2.4rem] h-0.5 w-full bg-white/15 md:top-14">
                <span className={`block h-full origin-left bg-white transition-transform duration-700 ${i <= step ? "" : "scale-x-0"}`} />
              </span>
            )}
            <span className={`relative z-10 mx-auto flex size-[4.8rem] items-center justify-center rounded-full transition-colors duration-500 md:size-28 ${i === step ? "bg-[#26365f]" : "bg-[#121a2e]"}`}>
              <Bot id={bot} live state={i === step ? "working" : "idle"} className="w-[72%]" />
              {i < step && (
                <span aria-hidden="true" className="absolute bottom-0 right-0 flex size-6 items-center justify-center rounded-full bg-[#1fbf68] text-[#03050b] md:bottom-1 md:right-1 md:size-7">
                  <Check className="size-4" strokeWidth={3} />
                </span>
              )}
            </span>
            <p className="mt-3 text-sm font-semibold md:text-base">{name}</p>
            <p className={`mx-auto mt-1 hidden max-w-36 text-sm leading-snug transition-colors sm:block ${i === step ? "text-white" : "text-white/65"}`}>{task}</p>
          </li>
        ))}
      </ol>
      <p aria-hidden="true" className="mt-4 text-center text-white/90 sm:hidden">{handoff[step].task}</p>
    </div>
  );
}

export function Action() {
  return (
    <section id="em-acao" className="bg-[#03050b] py-20 text-white md:py-28">
      <div className={container}>
        <h2 className="display display-xl max-w-3xl">Como a equipe trabalha no dia a dia</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
          Os agentes usam os seus canais, guardam o contexto e chamam você na hora de decidir.
        </p>
        <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-5">
          <Card className="lg:col-span-3" title="Ligada ao que a empresa já usa" text="Mensagens, telefone, agenda, planilhas e loja. O diagnóstico confirma quais sistemas permitem a integração.">
            <Orbits />
          </Card>
          <Card className="lg:col-span-2" title="Guarda o contexto" text="O cliente não precisa repetir a história, e o agente segue as regras que você passou.">
            <Memories />
          </Card>
          <Card className="lg:col-span-2" title="Pede a sua aprovação" text="Você escolhe o que precisa do seu sim. Experimente responder.">
            <Approval />
          </Card>
          <Card className="lg:col-span-3" title="Um agente passa o trabalho para o outro" text="Veja um pedido andando pela equipe, do primeiro contato até a entrega.">
            <Handoff />
          </Card>
        </div>
      </div>
    </section>
  );
}
