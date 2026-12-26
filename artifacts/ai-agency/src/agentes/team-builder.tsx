import { useState } from "react";
import { ArrowRight, Check, Sparkles, X } from "lucide-react";
import {
  type AgentRole,
  type Selection,
  ORCHESTRATOR,
  areas,
  countAgents,
  describeSelection,
  presets,
  roles,
  selectionMessage,
  whatsappUrl,
} from "./content";
import { container, focus, heading, lead } from "./styles";

const START: Selection = presets[0].selection;

function sameSelection(a: Selection, b: Selection) {
  const key = (selection: Selection) =>
    Object.keys(selection).sort().map((id) => `${id}:${[...selection[id]].sort().join()}`).join("|");
  return key(a) === key(b);
}

function CheckMark({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border ${
        checked ? "border-blue-600 bg-blue-600" : "border-white/40"
      }`}
    >
      {checked && <Check className="size-3.5 text-white" strokeWidth={3} />}
    </span>
  );
}

interface RoleCardProps {
  role: AgentRole;
  chosen?: string[];
  onToggleRole: () => void;
  onToggleModule: (id: string) => void;
}

function RoleCard({ role, chosen, onToggleRole, onToggleModule }: RoleCardProps) {
  const { icon: Icon, title, description, included, approval, modules, link } = role;
  const active = chosen !== undefined;
  const option = "flex cursor-pointer gap-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-blue-400";
  return (
    <li className={`rounded-3xl border p-6 transition-colors md:p-8 ${active ? "border-blue-500 bg-[#0b1020]" : "border-white/10 bg-[#0a0a0a]"}`}>
      <h4>
        <label className={`${option} items-start justify-between rounded-lg`}>
          <span className="flex gap-4">
            <Icon className="mt-1 size-6 shrink-0 text-blue-400" aria-hidden="true" />
            <span>
              <span className="block text-xl font-semibold text-white">{title}</span>
              <span className="mt-1 block leading-relaxed text-white/75">{description}</span>
            </span>
          </span>
          <input type="checkbox" className="sr-only" checked={active} onChange={onToggleRole} />
          <CheckMark checked={active} />
        </label>
      </h4>

      {!active && <p className="mt-4 text-sm leading-relaxed text-white/60 md:pl-10">Já vem: {included.map((item) => (item.startsWith("CRM") ? item : item[0].toLowerCase() + item.slice(1))).join("; ")}.</p>}

      {/* Escondido até o agente ser escolhido, para a lista de cargos caber na leitura. */}
      <div hidden={!active} className="mt-6 grid gap-6 border-t border-white/10 pt-6 md:grid-cols-2 md:gap-8 [&[hidden]]:hidden">
        <div className="text-sm leading-relaxed">
          <h5 className="font-semibold text-white">Já vem com ele</h5>
          <ul className="mt-3 space-y-2 text-white/75">
            {included.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <h5 className="mt-5 font-semibold text-white">Depende de você</h5>
          <p className="mt-2 text-white/75">{approval}</p>
          {link && (
            <a href={link.href} className={`mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-blue-400 hover:text-blue-300 ${focus}`}>
              {link.label}
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
        <fieldset>
          <legend className="text-sm font-semibold text-white">Módulos para acrescentar</legend>
          <div className="mt-1">
            {modules.map((module) => {
              const checked = chosen?.includes(module.id) ?? false;
              return (
                <label key={module.id} className={`${option} rounded-lg py-2.5`}>
                  <input type="checkbox" className="sr-only" checked={checked} onChange={() => onToggleModule(module.id)} />
                  <CheckMark checked={checked} />
                  <span className="text-sm leading-relaxed">
                    <span className="block font-medium text-white">{module.title}</span>
                    <span className="block text-white/70">{module.description}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>
    </li>
  );
}

function CustomAgent({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const active = value.trim() !== "";
  return (
    <div className={`rounded-3xl border p-6 transition-colors md:p-8 ${active ? "border-blue-500 bg-[#0b1020]" : "border-white/25 bg-[#0a0a0a]"}`}>
      <div className="flex gap-4">
        <Sparkles className="mt-1 size-6 shrink-0 text-blue-400" aria-hidden="true" />
        <div>
          <h3 className="text-xl font-semibold text-white">Agente sob medida</h3>
          <p className="mt-1 leading-relaxed text-white/75">
            Não achou o cargo? Conte o que você quer passar para um agente, e ele entra na sua equipe.
          </p>
        </div>
      </div>
      <label htmlFor="funcao" className="mt-6 block text-sm font-semibold text-white">O que ele vai fazer</label>
      <textarea
        id="funcao"
        rows={3}
        maxLength={300}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ex.: conferir as notas de entrega e avisar quando faltar item"
        className={`mt-2 w-full resize-y rounded-xl border border-white/40 bg-black p-4 text-base leading-relaxed text-white placeholder:text-white/60 ${focus}`}
      />
    </div>
  );
}

interface SummaryProps {
  selection: Selection;
  custom: string;
  onRemove: (id: string) => void;
  onRemoveCustom: () => void;
}

function Summary({ selection, custom, onRemove, onRemoveCustom }: SummaryProps) {
  const agents = countAgents(selection, custom);
  const remove = (title: string, onClick: () => void) => (
    <button
      type="button"
      aria-label={`Tirar ${title}`}
      onClick={onClick}
      className={`-my-2.5 -mr-3 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-600 hover:text-neutral-900 ${focus}`}
    >
      <X className="size-4" aria-hidden="true" />
    </button>
  );
  return (
    <aside aria-label="Sua equipe" className="rounded-3xl bg-white p-6 text-neutral-900 md:p-8 lg:sticky lg:top-6">
      <p aria-live="polite" className="text-2xl font-semibold leading-tight text-balance">{describeSelection(selection, custom)}</p>
      {agents > 0 && (
        <ul className="mt-5 divide-y divide-neutral-200 border-y border-neutral-200">
          {roles.filter(({ id }) => selection[id]).map(({ id, title, modules }) => (
            <li key={id} className="py-4">
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold">{title}</p>
                {remove(title, () => onRemove(id))}
              </div>
              {modules.filter((module) => selection[id].includes(module.id)).map((module) => (
                <p key={module.id} className="mt-1 text-sm text-neutral-600">+ {module.title}</p>
              ))}
            </li>
          ))}
          {custom.trim() && (
            <li className="py-4">
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold">Agente sob medida</p>
                {remove("agente sob medida", onRemoveCustom)}
              </div>
              <p className="mt-1 text-sm break-words text-neutral-600">{custom}</p>
            </li>
          )}
          {agents > 1 && (
            <li className="py-4">
              <p className="flex items-center justify-between gap-3 font-semibold">
                {ORCHESTRATOR.title}
                <span className="rounded-full bg-blue-600 px-3 py-0.5 text-xs text-white">Bônus</span>
              </p>
              <p className="mt-1 text-sm text-neutral-600">{ORCHESTRATOR.description}</p>
            </li>
          )}
        </ul>
      )}
      {agents === 1 && (
        <p className="mt-5 text-sm leading-relaxed text-neutral-900">
          Escolha mais um agente e o orquestrador entra de bônus para coordenar a equipe.
        </p>
      )}
      <p className="mt-5 text-sm leading-relaxed text-neutral-600">
        O CRM já vem incluso. A contratação é no Corporate, e o valor final sai na proposta, depois do diagnóstico.
      </p>
      {agents > 0 && (
        <a
          href={whatsappUrl(selectionMessage(selection, custom))}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-6 flex min-h-12 items-center justify-center rounded-full bg-blue-600 px-6 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700 ${focus}`}
        >
          Pedir proposta no WhatsApp
        </a>
      )}
    </aside>
  );
}

export function TeamBuilder() {
  const [selection, setSelection] = useState<Selection>(START);
  const [custom, setCustom] = useState("");
  const [area, setArea] = useState(areas[0]);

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
    <section id="equipe" className={`${container} scroll-mt-6 py-20 md:py-28`}>
      <h2 className={heading}>Escolha quem entra na equipe</h2>
      <p className={lead}>
        Comece por um exemplo ou escolha os cargos por área. A lista é um ponto de partida: cada agente é personalizado, e
        também criamos cargos que não estão aqui.
      </p>
      <div role="group" aria-label="Exemplos de equipe" className="-mx-6 mt-8 flex gap-3 overflow-x-auto px-6 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
        {presets.map((preset) => {
          const active = sameSelection(preset.selection, selection);
          return (
            <button
              key={preset.title}
              type="button"
              aria-pressed={active}
              onClick={() => applyPreset(preset.selection)}
              className={`min-h-11 shrink-0 cursor-pointer rounded-full border px-5 text-sm font-medium transition-colors ${focus} ${
                active ? "border-white bg-white text-neutral-900" : "border-white/25 text-white hover:border-white/60"
              }`}
            >
              {preset.title}
            </button>
          );
        })}
      </div>
      <div role="group" aria-label="Áreas" className="mt-12 grid grid-cols-2 gap-x-4 border-white/20 sm:grid-cols-3 lg:flex lg:gap-8 lg:border-b">
        {areas.map((name) => {
          const active = name === area;
          const chosen = roles.filter((role) => role.area === name && selection[role.id]).length;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={active}
              onClick={() => setArea(name)}
              className={`flex min-h-12 cursor-pointer items-center gap-2 border-b-2 text-left font-medium transition-colors lg:-mb-px ${focus} ${
                active ? "border-blue-400 text-white" : "border-white/15 text-white/70 hover:text-white lg:border-transparent"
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
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_340px]">
        <div className="grid gap-6">
          {/* Todas as áreas ficam no HTML para o buscador; só a escolhida aparece. */}
          {areas.map((name) => (
            <div key={name} hidden={name !== area}>
              <h3 className="sr-only">{name}</h3>
              <ul className="grid gap-4">
                {roles.filter((role) => role.area === name).map((role) => (
                  <RoleCard
                    key={role.id}
                    role={role}
                    chosen={selection[role.id]}
                    onToggleRole={() => toggleRole(role.id)}
                    onToggleModule={(id) => toggleModule(role.id, id)}
                  />
                ))}
              </ul>
            </div>
          ))}
          <CustomAgent value={custom} onChange={setCustom} />
        </div>
        <Summary selection={selection} custom={custom} onRemove={toggleRole} onRemoveCustom={() => setCustom("")} />
      </div>
    </section>
  );
}
