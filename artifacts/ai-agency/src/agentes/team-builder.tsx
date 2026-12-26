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

/** Cartão do cargo. Escolhido, ele acende; os detalhes abrem abaixo da lista. */
function RoleCard({ role, active, live, onToggle }: { role: AgentRole; active: boolean; live: boolean; onToggle: () => void }) {
  const { id, title, description } = role;
  return (
    <li className="flex">
      <button
        type="button"
        aria-pressed={active}
        onClick={onToggle}
        className={`portrait group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-3xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${active ? "studio-on text-white" : "bg-white"}`}
      >
        <span className={`flex w-full items-center justify-center py-6 ${active ? "" : "studio"}`}>
          <Bot id={id} live={live || active} className="bot w-24 md:w-32" />
        </span>
        <span
          aria-hidden="true"
          className={`absolute right-3 top-3 flex size-8 items-center justify-center rounded-sm transition-colors ${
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
    </li>
  );
}

/** Ficha curta de um cargo escolhido: o que vem, o que depende do cliente e os módulos. */
function RoleDetails({ role, chosen, onToggleModule }: { role: AgentRole; chosen?: string[]; onToggleModule: (id: string) => void }) {
  const { id, title, included, approval, modules, link } = role;
  return (
    <li hidden={!chosen} className="grid gap-5 rounded-3xl bg-white p-5 text-[0.9375rem] md:p-6 lg:grid-cols-[1fr_1.5fr] lg:gap-10 [&[hidden]]:hidden">
      <div>
        <div className="flex items-center gap-3">
          <Bot id={id} className="w-11 shrink-0" />
          <h4 className="text-lg font-bold tracking-tight">{title}</h4>
        </div>
        <dl className="mt-3 space-y-2 leading-snug text-[#3b465c]">
          <div>
            <dt className="inline font-semibold text-[#0b1020]">Já vem com: </dt>
            <dd className="inline">{included.join(". ")}.</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[#0b1020]">Depende de você: </dt>
            <dd className="inline">{approval}</dd>
          </div>
        </dl>
        {link && (
          <a href={link.href} className={`mt-2 inline-flex min-h-11 items-center gap-2 font-medium text-blue-700 underline-offset-4 hover:underline ${focus}`}>
            {link.label}
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </a>
        )}
      </div>
      {modules.length > 0 && (
        <fieldset>
          <legend className="font-semibold">Módulos para acrescentar</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {modules.map((module) => {
              const checked = chosen?.includes(module.id) ?? false;
              return (
                <label
                  key={module.id}
                  className={`relative flex cursor-pointer gap-3 rounded-lg p-3 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue-600 ${
                    checked ? "bg-blue-50 ring-2 ring-blue-600" : "ring-1 ring-[#c3cde0] hover:bg-[#f2f5fa]"
                  }`}
                >
                  <input type="checkbox" className="sr-only" checked={checked} onChange={() => onToggleModule(module.id)} />
                  <span aria-hidden="true" className={`mt-px flex size-5 shrink-0 items-center justify-center rounded-sm ${checked ? "bg-blue-600 text-white" : "ring-1 ring-[#7a879f]"}`}>
                    {checked && <Check className="size-3.5" strokeWidth={3} />}
                  </span>
                  <span className="leading-snug">
                    <span className="block font-medium">{module.title}</span>
                    <span className="mt-0.5 block text-sm text-[#4a566e]">{module.description}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}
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
                <button type="button" aria-label={`Tirar ${title}`} onClick={() => onRemove(id)} className={`absolute -right-1 -top-3 flex size-11 cursor-pointer items-center justify-center rounded-sm text-white/75 hover:bg-white/15 hover:text-white ${focus}`}>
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
                  className={`min-h-11 shrink-0 cursor-pointer rounded-sm px-3.5 text-[0.9375rem] font-medium transition-colors ${focus} ${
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
            {areas.map((name) => {
              const list = [...roles.filter((role) => role.area === name), CUSTOM];
              return (
                <div key={name} hidden={name !== area}>
                  <h3 className="sr-only">{name}</h3>
                  <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
                    {list.map((role) => (
                      <RoleCard key={role.id} role={role} active={!!selection[role.id]} live={desktop} onToggle={() => toggleRole(role.id)} />
                    ))}
                  </ul>
                  <ul aria-label="Detalhes dos escolhidos" className="mt-3 space-y-3 md:mt-4 md:space-y-4">
                    {list.map((role) => (
                      <RoleDetails key={role.id} role={role} chosen={selection[role.id]} onToggleModule={(id) => toggleModule(role.id, id)} />
                    ))}
                  </ul>
                </div>
              );
            })}
            {team.length > 0 && (
              <div className="pointer-events-none sticky bottom-4 z-10 mt-6 flex justify-center">
                <a
                  href="#foto"
                  className={`pointer-events-auto flex min-h-14 items-center gap-3 rounded-sm bg-[#03050b] py-1.5 pl-4 pr-5 font-semibold text-white shadow-[0_14px_40px_-12px_rgba(3,5,11,0.7)] ${focus}`}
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
