import { useEffect, useRef, type ReactNode } from "react";
import { concepts } from "./content";
import { RESTING, startFigure } from "./figure";
import { container } from "./styles";

/**
 * A figura fica parada na tela enquanto os textos passam por ela: primeiro a
 * abertura, depois o agente, os módulos e a equipe. O texto está no fluxo
 * normal da página, então nada some sem JavaScript.
 */
export function Story({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { ...RESTING };
    // Em tela estreita a figura recua, para os objetos caberem em volta.
    const narrow = window.innerWidth < 768;
    const figure = startFigure(canvas.current!, state, still);
    if (!figure) return;
    let cancelled = false;
    let revert = () => {};

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        const scene = (trigger: string, to: gsap.TweenVars, start = "top 85%", end = "top 15%") =>
          gsap.to(state, {
            ...to,
            ease: "none",
            immediateRender: false,
            onUpdate: still ? figure.redraw : undefined,
            scrollTrigger: { trigger, start, end, scrub: still ? true : 0.6 },
          });
        scene("[data-scene='0']", { zoom: 1.12, lift: 0.06 });
        scene("[data-scene='1']", { modules: 1, zoom: narrow ? 0.62 : 0.84, lift: narrow ? 0.4 : 0.02 });
        scene("[data-scene='2']", { modules: 0, team: 1, zoom: narrow ? 0.5 : 0.7, lift: narrow ? 0.6 : 0.16 });
        scene("[data-scene='2']", { scatter: 1 }, "bottom 75%", "bottom 5%");
        if (!still) {
          gsap.to("[data-hero]", { yPercent: -35, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "+=100%", scrub: true } });
          gsap.utils.toArray<HTMLElement>("[data-scene] .display").forEach((title) =>
            gsap.fromTo(title, { fontStretch: "75%" }, { fontStretch: "125%", ease: "none", scrollTrigger: { trigger: title, start: "top 100%", end: "top 55%", scrub: true } }),
          );
        }
      }, root);
      revert = () => context.revert();
    });

    return () => {
      cancelled = true;
      revert();
      figure.stop();
    };
  }, []);

  return (
    <div ref={root} className="relative bg-[#03050b]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#03050b] via-[#03050b]/55 to-transparent" />
      </div>
      <div className="relative -mt-[100svh]">
        {children}
        <h2 className="sr-only">Agente, módulo e equipe</h2>
        {concepts.map(({ title, headline, text }, index) => (
          <section key={title} data-scene={index} className="flex min-h-[135svh] items-end pb-[8svh] [text-shadow:0_0_14px_#03050b,0_0_28px_#03050b,0_0_44px_#03050b]">
            <div className={`${container} text-center`}>
              <h3 className="display display-xl text-white">{headline}</h3>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">{text}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
