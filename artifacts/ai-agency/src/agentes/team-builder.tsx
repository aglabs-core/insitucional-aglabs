import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { type AgentRole, type Selection, describeSelection, presets, roles, selectionMessage, whatsappUrl } from "./content";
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
      <h3>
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
      </h3>

      <div className="mt-6 grid gap-6 border-t border-white/10 pt-6 md:grid-cols-2 md:gap-8">
        <div className="text-sm leading-relaxed">
          <h4 className="font-semibold text-white">Já vem com ele</h4>
          <ul className="mt-3 space-y-2 text-white/75">
            {included.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <h4 className="mt-5 font-semibold text-white">Fica com você</h4>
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

function Summary({ selection }: { selection: Selection }) {
  const chosen = roles.filter(({ id }) => selection[id]);
  return (
    <aside aria-label="Sua equipe" className="rounded-3xl bg-white p-6 text-neutral-900 md:p-8 lg:sticky lg:top-6">
      <p aria-live="polite" className="text-2xl font-semibold leading-tight text-balance">{describeSelection(selection)}</p>
      {chosen.length > 0 && (
        <ul className="mt-5 divide-y divide-neutral-200 border-y border-neutral-200">
          {chosen.map(({ id, title, modules }) => (
            <li key={id} className="py-4">
              <p className="font-semibold">{title}</p>
              {modules.filter((module) => selection[id].includes(module.id)).map((module) => (
                <p key={module.id} className="mt-1 text-sm text-neutral-600">+ {module.title}</p>
              ))}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-5 text-sm leading-relaxed text-neutral-600">
        Contratação no Corporate. O valor final sai na proposta, depois do diagnóstico.
      </p>
      {chosen.length > 0 && (
        <a
          href={whatsappUrl(selectionMessage(selection))}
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

  function toggleRole(id: string) {
    setSelection(({ [id]: current, ...others }) => (current ? others : { ...others, [id]: [] }));
  }

  // Marcar um módulo já inclui o agente dele.
  function toggleModule(roleId: string, moduleId: string) {
    setSelection((current) => {
      const modules = current[roleId] ?? [];
      const next = modules.includes(moduleId) ? modules.filter((id) => id !== moduleId) : [...modules, moduleId];
      return { ...current, [roleId]: next };
    });
  }

  return (
    <section id="equipe" className={`${container} scroll-mt-6 py-20 md:py-28`}>
      <h2 className={heading}>Escolha quem entra na equipe</h2>
      <p className={lead}>
        Marque os agentes e os módulos ou comece por um exemplo. Se a função que você procura não está aqui, conte para a
        gente: também criamos outros agentes.
      </p>
      <div role="group" aria-label="Exemplos de equipe" className="mt-8 flex flex-wrap gap-3">
        {presets.map((preset) => {
          const active = sameSelection(preset.selection, selection);
          return (
            <button
              key={preset.title}
              type="button"
              aria-pressed={active}
              onClick={() => setSelection(preset.selection)}
              className={`min-h-11 cursor-pointer rounded-full border px-5 text-sm font-medium transition-colors ${focus} ${
                active ? "border-white bg-white text-neutral-900" : "border-white/25 text-white hover:border-white/60"
              }`}
            >
              {preset.title}
            </button>
          );
        })}
      </div>
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1fr_340px]">
        <ul className="grid gap-4">
          {roles.map((role) => (
            <RoleCard
              key={role.id}
              role={role}
              chosen={selection[role.id]}
              onToggleRole={() => toggleRole(role.id)}
              onToggleModule={(id) => toggleModule(role.id, id)}
            />
          ))}
        </ul>
        <Summary selection={selection} />
      </div>
    </section>
  );
}
