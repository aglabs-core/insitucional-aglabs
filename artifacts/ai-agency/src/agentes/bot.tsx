import { useEffect, useRef } from "react";
import type { AvatarOptions, MountedAvatar } from "open-bot-avatar/dom";
import { botColor, bots } from "./bots";

interface BotProps {
  id: string;
  className?: string;
  /** Pisca, respira e acompanha o cursor. Sem isso, fica só a imagem. */
  live?: boolean;
  state?: AvatarOptions["state"];
}

/**
 * O personagem de um cargo. A imagem pronta vem no HTML; na tela, o vivo entra
 * por cima dela. Fora da tela ele é desmontado, porque cada um custa quadros.
 */
export function Bot({ id, className = "", live = false, state = "idle" }: BotProps) {
  const host = useRef<HTMLSpanElement>(null);
  const avatar = useRef<MountedAvatar | null>(null);
  const current = useRef(state);
  current.current = state;

  useEffect(() => {
    if (!live || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = host.current!;
    let visible = false;
    let stopped = false;

    function leave() {
      avatar.current?.destroy();
      avatar.current = null;
      delete element.parentElement!.dataset.alive;
    }
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) return leave();
      void Promise.all([import("open-bot-avatar/dom"), import("open-bot-avatar/materials/fluffy")]).then(([{ mountAvatar }, { fluffy }]) => {
        if (stopped || !visible || avatar.current) return;
        avatar.current = mountAvatar(element, {
          definition: bots[id],
          color: botColor(id),
          material: fluffy,
          state: current.current,
          followPointer: true,
          label: "",
        });
        element.parentElement!.dataset.alive = "";
      });
    });
    sight.observe(element);
    return () => {
      stopped = true;
      sight.disconnect();
      leave();
    };
  }, [id, live]);

  useEffect(() => avatar.current?.update({ state }), [state]);

  return (
    <span aria-hidden="true" className={`group/bot relative block aspect-square ${className}`}>
      <img
        src={`/agentes/${id}.webp`}
        alt=""
        width={360}
        height={360}
        loading="lazy"
        className="absolute -inset-[1.1%] size-[102.2%] max-w-none group-data-alive/bot:invisible"
      />
      <span ref={host} className="absolute inset-0" />
    </span>
  );
}
