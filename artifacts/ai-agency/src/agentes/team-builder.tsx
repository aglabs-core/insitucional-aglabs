import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, Check, Plus, X } from "lucide-react";
import { Bot } from "./bot";
import {
  type AgentRole, type Selection, CUSTOM, ORCHESTRATOR, areas, chosenRoles, describeSelection, presets, roles, selectionMessage, whatsappUrl,
} from "./content";
import { button, container, focus } from "./styles";

const START: Selection = presets[0].selection;

function sameSelection(a: Selection, b: Selection) {
  const key = (selection: Selection) =>
    Object.keys(selection).sort().map((id) => `${id}:${[...selection[id]].sort().join()}`).join("|");
  return key(a) === key(b);
}

/** No celular os personagens ficam parados na lista, para poupar bateria. */
function useDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => setDesktop(window.matchMedia("(hover: hover) and (min-width: 1024px)").matches), []);
  return desktop;
}

interface RoleCardProps {
  role: AgentRole;
  chosen?: string[];
  live: boolean;
  onToggleRole: () => void;
  onToggleModule: (id: string) => void;
}

/** Cartão do cargo. Escolhido, ele acende e abre a ficha ao lado. */
function RoleCard({ role, chosen, live, onToggleRole, onToggleModule }: RoleCardProps) {
  const { id, title, description, included, approval, modules, link } = role;
  const active = chosen !== undefined;
  return (
    <li className={`flex flex-col overflow-hidden rounded-3xl bg-white ${active ? "col-span-2 md:grid md:grid-cols-2" : ""}`}>
      <button
        type="button"
        aria-pressed={active}
        onClick={onToggleRole}
        className={`portrait group relative flex w-full flex-1 cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-blue-500 ${active ? "studio-on text-white" : ""}`}
      >
        <span className={`flex w-full items-center justify-center ${active ? "pb-1 pt-8 md:pt-12" : "studio py-6"}`}>
          <Bot id={id} live={live || active} className={`bot ${active ? "w-40 md:w-44" : "w-24 md:w-32"}`} />
        </span>
        <span
          aria-hidden="true"
          className={`absolute right-3 top-3 flex size-9 items-center justify-center rounded-full transition-colors ${
            active ? "bg-white text-[#0b1020]" : "bg-[#0b1020] text-white group-hover:bg-blue-600"
          }`}
        >
          {active ? <Check className="size-4" strokeWidth={3} /> : <Plus className="size-4" />}
        </span>
        <span className="block p-4 pb-5 md:p-5">
          <span className="block text-base font-bold leading-tight tracking-tight md:text-lg">{title}</span>
          <span className={`mt-1.5 block text-sm leading-snug md:text-[0.9375rem] ${active ? "text-white/80" : "text-[#3b465c]"}`}>{description}</span>
        </span>
      </button>

      <div hidden={!active} className="p-5 text-[0.9375rem] text-[#0b1020] md:p-6 [&[hidden]]:hidden">
        <h4 className="font-semibold">Já vem com ele</h4>
        <ul className="mt-1.5 space-y-1 text-[#3b465c]">
          {included.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <h4 className="mt-5 font-semibold">Depende de você</h4>
        <p className="mt-1.5 text-[#3b465c]">{approval}</p>
        {modules.length > 0 && (
          <fieldset className="mt-5">
            <legend className="font-semibold">Módulos para acrescentar</legend>
            <div className="mt-1.5 divide-y divide-[#d5deee] border-y border-[#d5deee]">
              {modules.map((module) => {
                const checked = chosen?.includes(module.id) ?? false;
                return (
                  <label key={module.id} className="flex cursor-pointer items-start justify-between gap-4 rounded-lg py-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue-600">
                    <span className="leading-snug">
                      <span className="block font-medium">{module.title}</span>
                      <span className="mt-0.5 block text-sm text-[#4a566e]">{module.description}</span>
                    </span>
                    <input type="checkbox" className="sr-only" checked={checked} onChange={() => onToggleModule(module.id)} />
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 transition-colors ${checked ? "justify-end bg-blue-600" : "bg-[#7a879f]"}`}
                    >
                      <span className="size-5 rounded-full bg-white" />
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}
        {link && (
          <a href={link.href} className={`mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-blue-700 underline-offset-4 hover:underline ${focus}`}>
            {link.label}
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </a>
        )}
      </div>
    </li>
  );
}

/** Os escolhidos lado a lado, com o orquestrador junto a partir do segundo. */
function Team({ selection, onRemove }: { selection: Selection; onRemove: (id: string) => void }) {
  const team = chosenRoles(selection);
  // Muitos personagens vivos ao mesmo tempo pesam na página.
  const live = team.length <= 6;
  return (
    <section id="foto" aria-label="Sua equipe" className="bg-[#03050b] py-20 text-white md:py-28">
      <div className={`${container} text-center`}>
        <h2 aria-live="polite" className="display display-xl">{describeSelection(selection)}</h2>
        {team.length > 0 && (
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            {team.length > 1
              ? `Com o ${ORCHESTRATOR.title.toLowerCase()} de bônus. Ele distribui as tarefas, acompanha as entregas e manda um resumo para você.`
              : "Escolha mais um agente e o orquestrador entra de bônus para coordenar a equipe."}
          </p>
        )}

        {team.length > 0 && (
          <ul className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-8 bg-[radial-gradient(closest-side,#1d4ed8_0%,transparent_100%)] py-10 md:mt-12 md:gap-x-8">
            {team.length > 1 && (
              <li className="w-32 md:w-40">
                <Bot id="orquestrador" live={live} className="mx-auto w-28 md:w-32" />
                <p className="mt-3 font-semibold leading-tight">{ORCHESTRATOR.title}</p>
                <p className="mt-1 text-sm text-white/80">Bônus da equipe</p>
              </li>
            )}
            {team.map(({ id, title, modules }) => (
              <li key={id} className="relative w-32 md:w-40">
                <Bot id={id} live={live} className="mx-auto w-28 md:w-32" />
                <button type="button" aria-label={`Tirar ${title}`} onClick={() => onRemove(id)} className={`absolute -right-1 -top-3 flex size-11 cursor-pointer items-center justify-center rounded-full text-white/75 hover:bg-white/15 hover:text-white ${focus}`}>
                  <X className="size-4" aria-hidden="true" />
                </button>
                <p className="mt-3 font-semibold leading-tight">{title}</p>
                {modules.length > 0 && <p className="mt-1 text-sm leading-snug text-white/80">{modules.map((module) => module.title).join(", ")}</p>}
              </li>
            ))}
          </ul>
        )}

        {team.length > 0 ? (
          <a href={whatsappUrl(selectionMessage(selection))} target="_blank" rel="noopener noreferrer" className={`${button} mt-10 bg-blue-600 text-white hover:bg-blue-500`}>
            Pedir proposta no WhatsApp
          </a>
        ) : (
          <a href="#equipe" className={`${button} mt-8 bg-blue-600 text-white hover:bg-blue-500`}>Escolher um agente</a>
        )}
        <p className="mx-auto mt-5 max-w-lg leading-relaxed text-white/75">
          O CRM já vem incluso. A contratação é no Corporate, e o valor final sai na proposta, depois do diagnóstico.
        </p>
      </div>
    </section>
  );
}

export function TeamBuilder() {
  const [selection, setSelection] = useState<Selection>(START);
  const [area, setArea] = useState(areas[0]);
  const desktop = useDesktop();
  const team = chosenRoles(selection);

  function toggleRole(id: string) {
    setSelection(({ [id]: current, ...others }) => (current ? others : { ...others, [id]: [] }));
  }

  function toggleModule(roleId: string, moduleId: string) {
    setSelection((current) => {
      const modules = current[roleId] ?? [];
      const next = modules.includes(moduleId) ? modules.filter((id) => id !== moduleId) : [...modules, moduleId];
      return { ...current, [roleId]: next };
    });
  }

  // Abre a área do primeiro agente do exemplo, para a escolha aparecer na tela.
  function applyPreset(preset: Selection) {
    setSelection(preset);
    setArea(roles.find(({ id }) => preset[id])?.area ?? areas[0]);
  }

  return (
    <>
      <section id="equipe" className="bg-[#e6ebf4] py-20 text-[#0b1020] md:py-28">
        <div className={container}>
          <h2 className="display display-xl">Quem entra na sua equipe?</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#3b465c]">
            Escolha os cargos por área ou comece por um exemplo. Cada agente é personalizado para a sua empresa.
          </p>

          <div role="group" aria-label="Exemplos de equipe" className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
            {presets.map((preset) => {
              const active = sameSelection(preset.selection, selection);
              return (
                <button
                  key={preset.title}
                  type="button"
                  aria-pressed={active}
                  onClick={() => applyPreset(preset.selection)}
                  className={`min-h-11 shrink-0 cursor-pointer rounded-full px-3.5 text-[0.9375rem] font-medium transition-colors ${focus} ${
                    active ? "bg-[#0b1020] text-white" : "bg-white hover:bg-[#d5deee]"
                  }`}
                >
                  {preset.title}
                </button>
              );
            })}
          </div>

          <div role="group" aria-label="Áreas" className="-mx-5 mt-10 flex gap-6 overflow-x-auto border-b border-[#0b1020]/15 px-5 [scrollbar-width:none] md:mx-0 md:mt-12 md:gap-9 md:px-0">
            {areas.map((name) => {
              const active = name === area;
              const chosen = roles.filter((role) => role.area === name && selection[role.id]).length;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setArea(name)}
                  className={`relative flex min-h-12 shrink-0 cursor-pointer items-center gap-2 border-b-2 text-lg font-semibold tracking-tight transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-500 ${
                    active ? "border-blue-600 text-[#0b1020]" : "border-transparent text-[#55617a] hover:text-[#0b1020]"
                  }`}
                >
                  {name}
                  {chosen > 0 && (
                    <span className="flex size-5 items-center justify-center rounded-full bg-blue-600 text-xs text-white">
                      {chosen}
                      <span className="sr-only"> na equipe</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            {/* Todas as áreas ficam no HTML para o buscador; só a escolhida aparece. */}
            {areas.map((name) => (
              <div key={name} hidden={name !== area}>
                <h3 className="sr-only">{name}</h3>
                <ul className="grid grid-flow-dense grid-cols-2 items-start gap-3 md:gap-4 lg:grid-cols-4">
                  {[...roles.filter((role) => role.area === name), CUSTOM].map((role) => (
                    <RoleCard
                      key={role.id}
                      role={role}
                      chosen={selection[role.id]}
                      live={desktop}
                      onToggleRole={() => toggleRole(role.id)}
                      onToggleModule={(id) => toggleModule(role.id, id)}
                    />
                  ))}
                </ul>
              </div>
            ))}
            {team.length > 0 && (
              <div className="pointer-events-none sticky bottom-4 z-10 mt-6 flex justify-center">
                <a
                  href="#foto"
                  className={`pointer-events-auto flex min-h-14 items-center gap-3 rounded-full bg-[#03050b] py-1.5 pl-4 pr-5 font-semibold text-white shadow-[0_14px_40px_-12px_rgba(3,5,11,0.7)] ${focus}`}
                >
                  <span aria-hidden="true" className="flex -space-x-1.5">
                    {team.slice(0, 4).map(({ id }) => <Bot key={id} id={id} className="w-8 sm:w-10" />)}
                  </span>
                  <span className="whitespace-nowrap">{team.length === 1 ? "Ver seu agente" : `Ver a equipe de ${team.length}`}</span>
                  <ArrowDown className="size-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
      <Team selection={selection} onRemove={toggleRole} />
    </>
  );
}
