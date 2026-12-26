import { useState } from "react";
import { ArrowDown, ArrowRight, Check, Plus, X } from "lucide-react";
import {
  type AgentRole,
  type Selection,
  ORCHESTRATOR,
  areas,
  avatar,
  countAgents,
  describeSelection,
  presets,
  roles,
  selectionMessage,
  whatsappUrl,
} from "./content";
import { button, container, focus } from "./styles";

const START: Selection = presets[0].selection;

function sameSelection(a: Selection, b: Selection) {
  const key = (selection: Selection) =>
    Object.keys(selection).sort().map((id) => `${id}:${[...selection[id]].sort().join()}`).join("|");
  return key(a) === key(b);
}

interface RoleCardProps {
  role: AgentRole;
  chosen?: string[];
  onToggleRole: () => void;
  onToggleModule: (id: string) => void;
}

/** Retrato do cargo. Escolhido, o retrato acende e abre a ficha ao lado. */
function RoleCard({ role, chosen, onToggleRole, onToggleModule }: RoleCardProps) {
  const { id, title, description, included, approval, modules, link } = role;
  const active = chosen !== undefined;
  return (
    <li className={`overflow-hidden rounded-3xl bg-white md:rounded-[2rem] ${active ? "col-span-2 md:grid md:grid-cols-2" : ""}`}>
      <button
        type="button"
        aria-pressed={active}
        onClick={onToggleRole}
        className={`portrait group relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-blue-600 ${active ? "self-start" : ""}`}
      >
        <span className={`block overflow-hidden rounded-3xl md:rounded-[2rem] ${active ? "studio-on" : "studio"}`}>
          <img src={avatar(id)} alt="" width={720} height={900} loading="lazy" className={`w-full object-contain object-bottom ${active ? "aspect-square md:aspect-4/5" : "aspect-4/5"}`} />
        </span>
        <span
          aria-hidden="true"
          className={`absolute right-3 top-3 flex size-10 items-center justify-center rounded-full transition-colors md:right-5 md:top-5 md:size-12 ${
            active ? "bg-white text-blue-700" : "bg-[#03050b] text-white group-hover:bg-blue-600"
          }`}
        >
          {active ? <Check className="size-5" strokeWidth={3} /> : <Plus className="size-5" />}
        </span>
        <span className="block p-4 pb-6 md:p-6">
          <span className="role-name block">{title}</span>
          <span className="mt-2 block text-[0.9375rem] leading-snug text-[#3b465c] md:text-base">{description}</span>
        </span>
      </button>

      <div hidden={!active} className="p-6 text-[#0b1020] md:p-8 [&[hidden]]:hidden">
        <h4 className="font-semibold">Já vem com ele</h4>
        <ul className="mt-2 space-y-1 text-[#3b465c]">
          {included.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <h4 className="mt-6 font-semibold">Depende de você</h4>
        <p className="mt-2 text-[#3b465c]">{approval}</p>
        <fieldset className="mt-6">
          <legend className="font-semibold">Módulos para acrescentar</legend>
          <div className="mt-2 divide-y divide-[#d5deee] border-y border-[#d5deee]">
            {modules.map((module) => {
              const checked = chosen?.includes(module.id) ?? false;
              return (
                <label key={module.id} className="flex cursor-pointer items-start justify-between gap-4 rounded-lg py-3.5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue-600">
                  <span className="leading-snug">
                    <span className="block font-medium">{module.title}</span>
                    <span className="mt-0.5 block text-sm text-[#4a566e]">{module.description}</span>
                  </span>
                  <input type="checkbox" className="sr-only" checked={checked} onChange={() => onToggleModule(module.id)} />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${checked ? "justify-end bg-blue-600" : "bg-[#7a879f]"}`}
                  >
                    <span className="size-5 rounded-full bg-white" />
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
        {link && (
          <a href={link.href} className={`mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-blue-700 underline-offset-4 hover:underline ${focus}`}>
            {link.label}
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </a>
        )}
      </div>
    </li>
  );
}

function CustomAgent({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="relative mt-5 overflow-hidden rounded-[2rem] bg-[#03050b] text-white">
      <img
        src={avatar("sobmedida")}
        alt=""
        width={720}
        height={900}
        loading="lazy"
        className="mx-auto -mb-24 w-64 md:absolute md:-bottom-10 md:right-10 md:mb-0 md:w-72 lg:w-[26rem] xl:right-28"
      />
      <div className="relative bg-linear-to-t from-[#03050b] from-85% to-transparent p-6 pt-24 md:max-w-[58%] md:bg-none md:p-14">
        <h3 className="display display-lg">Ou invente um cargo</h3>
        <label htmlFor="funcao" className="mt-6 block max-w-xl text-lg leading-relaxed text-white/85">
          Conte o que você quer passar para um agente. A gente cria sob medida, e ele entra na sua equipe.
        </label>
        <textarea
          id="funcao"
          rows={3}
          maxLength={300}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Ex.: conferir as notas de entrega e avisar quando faltar item"
          className={`mt-5 w-full resize-y rounded-2xl border border-white/45 bg-[#03050b]/85 p-5 text-lg leading-relaxed text-white placeholder:text-white/65 ${focus}`}
        />
      </div>
    </div>
  );
}

interface TeamPhotoProps {
  selection: Selection;
  custom: string;
  onRemove: (id: string) => void;
  onRemoveCustom: () => void;
}

/** A foto do time: os escolhidos lado a lado, com o orquestrador atrás. */
function TeamPhoto({ selection, custom, onRemove, onRemoveCustom }: TeamPhotoProps) {
  const agents = countAgents(selection, custom);
  const people = [
    ...roles.filter(({ id }) => selection[id]).map(({ id, title, modules }) => ({
      id,
      title,
      extra: modules.filter((module) => selection[id].includes(module.id)).map((module) => module.title).join(", "),
      remove: () => onRemove(id),
    })),
    ...(custom.trim() ? [{ id: "sobmedida", title: "Agente sob medida", extra: custom.trim(), remove: onRemoveCustom }] : []),
  ];
  // Com muita gente, a foto ganha outra fileira.
  const perRow = 7;
  const rows = Array.from({ length: Math.ceil(people.length / perRow) }, (_, i) => people.slice(i * perRow, (i + 1) * perRow));

  return (
    <section id="foto" aria-label="Sua equipe" className="scroll-mt-0 overflow-hidden bg-[#03050b] pt-24 text-white md:pt-36">
      <div className={`${container} text-center`}>
        <h2 aria-live="polite" className="display display-xl">{describeSelection(selection, custom)}</h2>
        {agents === 1 && (
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            Escolha mais um agente e o orquestrador entra de bônus para coordenar a equipe.
          </p>
        )}
        {agents > 1 && (
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            Com o {ORCHESTRATOR.title.toLowerCase()} de bônus. Ele distribui as tarefas, acompanha as entregas e manda um resumo para você.
          </p>
        )}
      </div>

      {agents > 0 && (
        <div aria-hidden="true" className="relative mt-10 bg-[radial-gradient(60%_75%_at_50%_100%,#2563eb_0%,#123a9c_45%,transparent_100%)] md:mt-14">
          {agents > 1 && (
            <img src={avatar("orquestrador")} alt="" width={720} height={900} className="relative mx-auto -mb-[14%] w-[44%] max-w-[26rem] mask-b-from-60% mask-b-to-95% md:-mb-32" />
          )}
          {rows.map((row, i) => (
            <div key={i} className={`relative mx-auto flex max-w-[1680px] items-end justify-center px-5 ${i > 0 ? "-mt-[8%]" : ""}`}>
              {row.map(({ id }) => (
                <img key={id} src={avatar(id)} alt="" width={720} height={900} className="-mx-[1.5%] w-0 min-w-0 max-w-[24rem] flex-1 drop-shadow-[0_0_28px_rgba(3,5,11,0.75)]" />
              ))}
            </div>
          ))}
        </div>
      )}

      <div className="relative bg-white py-14 text-[#0b1020] md:py-20">
        <div className={container}>
          {agents > 0 && (
            <ul className="grid gap-x-10 border-t border-[#0b1020]/20 sm:grid-cols-2 lg:grid-cols-3">
              {people.map(({ id, title, extra, remove }) => (
                <li key={id} className="flex items-start justify-between gap-4 border-b border-[#0b1020]/20 py-5">
                  <div className="min-w-0">
                    <p className="text-xl font-semibold">{title}</p>
                    {extra && <p className="mt-1 break-words text-[#3b465c]">{id === "sobmedida" ? extra : `Com ${extra}`}</p>}
                  </div>
                  <button type="button" aria-label={`Tirar ${title}`} onClick={remove} className={`-m-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-[#e6ebf4] ${focus}`}>
                    <X className="size-5" aria-hidden="true" />
                  </button>
                </li>
              ))}
              {agents > 1 && (
                <li className="border-b border-[#0b1020]/20 py-5">
                  <p className="flex items-center gap-3 text-xl font-semibold">
                    {ORCHESTRATOR.title}
                    <span className="rounded-full bg-blue-600 px-3 py-1 text-sm text-white">Bônus</span>
                  </p>
                </li>
              )}
            </ul>
          )}
          <div className="mt-10 flex flex-col items-center gap-5 text-center">
            {agents > 0 ? (
              <a href={whatsappUrl(selectionMessage(selection, custom))} target="_blank" rel="noopener noreferrer" className={`${button} bg-blue-600 text-lg text-white hover:bg-blue-700`}>
                Pedir proposta no WhatsApp
              </a>
            ) : (
              <a href="#equipe" className={`${button} bg-blue-600 text-lg text-white hover:bg-blue-700`}>Escolher um agente</a>
            )}
            <p className="max-w-xl leading-relaxed text-[#3b465c]">
              O CRM já vem incluso. A contratação é no Corporate, e o valor final sai na proposta, depois do diagnóstico.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TeamBuilder() {
  const [selection, setSelection] = useState<Selection>(START);
  const [custom, setCustom] = useState("");
  const [area, setArea] = useState(areas[0]);
  const agents = countAgents(selection, custom);
  const faces = [...roles.filter(({ id }) => selection[id]).map(({ id }) => id), ...(custom.trim() ? ["sobmedida"] : [])];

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
      <section id="equipe" className="bg-[#e6ebf4] pb-6 pt-24 text-[#0b1020] md:pt-36">
        <div className={container}>
          <h2 className="display display-xl">Quem entra na sua equipe?</h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#3b465c] md:text-xl">
            Escolha os cargos por área ou comece por um exemplo. A lista é um ponto de partida: cada agente é personalizado, e
            também criamos cargos que não estão aqui.
          </p>

          <div role="group" aria-label="Exemplos de equipe" className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
            {presets.map((preset) => {
              const active = sameSelection(preset.selection, selection);
              return (
                <button
                  key={preset.title}
                  type="button"
                  aria-pressed={active}
                  onClick={() => applyPreset(preset.selection)}
                  className={`min-h-11 shrink-0 cursor-pointer rounded-full px-5 font-medium transition-colors ${focus} ${
                    active ? "bg-[#0b1020] text-white" : "bg-white hover:bg-[#d5deee]"
                  }`}
                >
                  {preset.title}
                </button>
              );
            })}
          </div>

          <div role="group" aria-label="Áreas" className="mt-16 flex flex-wrap gap-x-6 gap-y-1 md:mt-24 md:gap-x-10">
            {areas.map((name) => {
              const active = name === area;
              const chosen = roles.filter((role) => role.area === name && selection[role.id]).length;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setArea(name)}
                  className={`display flex min-h-12 cursor-pointer items-start text-[clamp(1.6rem,3.6vw,3.6rem)] transition-colors ${focus} ${
                    active ? "text-blue-600" : "text-[#5d6a83] hover:text-[#0b1020]"
                  }`}
                >
                  {name}
                  {chosen > 0 && (
                    <span className="ml-1.5 flex size-6 items-center justify-center rounded-full bg-blue-600 text-sm leading-none tracking-normal text-white">
                      {chosen}
                      <span className="sr-only"> na equipe</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            {/* Todas as áreas ficam no HTML para o buscador; só a escolhida aparece. */}
            {areas.map((name) => (
              <div key={name} hidden={name !== area}>
                <h3 className="sr-only">{name}</h3>
                <ul className="grid grid-flow-dense grid-cols-2 items-start gap-2.5 md:gap-5 lg:grid-cols-4">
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
          {agents > 0 && (
            <div className="pointer-events-none sticky bottom-4 z-10 mt-6 flex justify-center">
              <a
                href="#foto"
                className={`pointer-events-auto flex min-h-16 max-w-full items-center gap-4 rounded-full bg-[#03050b] py-2 pl-3 pr-6 font-semibold text-white shadow-[0_18px_50px_-12px_rgba(3,5,11,0.7)] ${focus}`}
              >
                <span aria-hidden="true" className="flex -space-x-3">
                  {faces.slice(0, 5).map((id, i) => (
                    <span key={id} className={`studio-on size-12 overflow-hidden rounded-full ring-2 ring-[#03050b] ${i > 2 ? "max-sm:hidden" : ""}`}>
                      <img src={avatar(id)} alt="" width={720} height={900} className="w-full scale-125" />
                    </span>
                  ))}
                </span>
                <span className="whitespace-nowrap">{agents === 1 ? "Ver seu agente" : `Ver a equipe de ${agents}`}</span>
                <ArrowDown className="size-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}
          </div>
          <CustomAgent value={custom} onChange={setCustom} />
        </div>
      </section>
      <TeamPhoto selection={selection} custom={custom} onRemove={toggleRole} onRemoveCustom={() => setCustom("")} />
    </>
  );
}
