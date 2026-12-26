import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioBioProjects, meCardModels } from "./projects";

function wrap(value: number, length: number) {
  return ((value % length) + length) % length;
}

function Phone({ position, i, length, item, offset, activate }: {
  position: MotionValue<number>; i: number; length: number;
  item: (typeof portfolioBioProjects)[number]; offset: number; activate: (by: number) => void;
}) {
  const distance = useTransform(position, pos => wrap(i - pos + length / 2, length) - length / 2);
  const transform = useTransform(distance, x => {
    const d = Math.abs(x);
    return `translate3d(${x * 89}%, ${d * 2}%, 0) rotateY(${x * -12}deg) rotateZ(${x * 3}deg) scale(${1 - d * .12})`;
  });
  const opacity = useTransform(distance, x => Math.min(1, Math.max(0, 3 - Math.abs(x))));
  const zIndex = useTransform(distance, x => 40 - Math.round(Math.abs(x) * 10));
  return (
    <motion.button type="button" tabIndex={-1} data-offset={offset}
      aria-label={offset ? `Mostrar ${item.title}` : `Abrir ${item.title} em nova aba`}
      onClick={e => { if (!e.detail) activate(offset); }}
      className="bio-phone" style={{ transform, zIndex, opacity, pointerEvents: Math.abs(offset) > 2 ? "none" : "auto" }}>
      <img src={item.image} alt="" width="585" height="1170" loading="lazy" draggable={false} />
    </motion.button>
  );
}

export function BioCarousel({ modelsOnly = false }) {
  const items = modelsOnly ? meCardModels : portfolioBioProjects;
  const [index, setIndex] = useState(0);
  const position = useMotionValue(0);
  const target = useRef(0);
  const reduce = useReducedMotion();
  const gesture = useRef<{
    id: number; x: number; y: number; from: number; step: number; moved: boolean;
  } | null>(null);
  const length = items.length;
  const current = items[index];
  const activate = (offset: number) => {
    if (offset === 0) window.open(current.url, "_blank", "noopener,noreferrer");
    else move(offset);
  };
  function settle(next: number) {
    target.current = next;
    setIndex(wrap(next, length));
    if (reduce) position.jump(next);
    else animate(position, next, { type: "spring", stiffness: 380, damping: 37, mass: .85 });
  }
  function move(by: number) {
    if (!gesture.current) settle(target.current + by);
  }
  function cancel(id: number) {
    if (gesture.current?.id !== id) return;
    gesture.current = null;
    settle(target.current);
  }
  return (
    <div className="bio-reel" role="region" aria-roledescription="carrossel"
      aria-label={modelsOnly ? "Modelos do MeCard" : "Links na bio"}
      tabIndex={0} onKeyDown={e => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        move(e.key === "ArrowLeft" ? -1 : 1);
      }}>
      <div className="bio-stage"
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return;
          const phone = e.currentTarget.querySelector<HTMLElement>(".bio-phone");
          if (!phone) return;
          position.stop();
          gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY,
            step: phone.offsetWidth * .89, from: position.get(), moved: false };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={e => {
          const g = gesture.current;
          if (!g || g.id !== e.pointerId) return;
          const dx = e.clientX - g.x;
          if (!g.moved && Math.abs(dx) < 5) return;
          g.moved = true;
          position.set(g.from - Math.max(-1, Math.min(1, dx / g.step)));
        }}
        onPointerUp={e => {
          const g = gesture.current;
          if (!g || g.id !== e.pointerId) return;
          gesture.current = null;
          const dx = e.clientX - g.x;
          if (g.moved || Math.abs(dx) > 5 || Math.abs(e.clientY - g.y) > 6) {
            const flick = Math.abs(dx) > 12 && position.getVelocity() * -Math.sign(dx) > 1.25;
            const advance = Math.abs(dx) > g.step * .24 || flick;
            settle(advance ? Math.round(g.from) - Math.sign(dx) : target.current);
          } else {
            const card = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-offset]");
            settle(target.current);
            if (card && e.currentTarget.contains(card)) activate(Number(card.dataset.offset));
          }
        }}
        onPointerCancel={e => cancel(e.pointerId)}
        onLostPointerCapture={e => cancel(e.pointerId)}>
        <div className="bio-glow" style={{ backgroundColor: current.tint }} />
        {items.map((item, i) => {
          const half = Math.floor(length / 2);
          const offset = (i - index + length + half) % length - half;
          if (Math.abs(offset) > 3) return null;
          return <Phone key={item.url} {...{position, i, length, item, offset, activate}} />;
        })}
      </div>
      <div className="bio-controls">
        <button type="button" aria-label="Página anterior" onClick={() => move(-1)}><ArrowLeft /></button>
        <div aria-live="polite" aria-atomic="true">
          <small>{String(index + 1).padStart(2, "0")} / {length} · {current.demo ? "Modelo MeCard" : "Página publicada"}</small>
          <strong>{current.title}</strong>
          <a href={current.url} target="_blank" rel="noopener noreferrer">
            {current.label} · {current.demo ? "Ver modelo" : "Visitar página"} <ArrowUpRight size={15} />
          </a>
        </div>
        <button type="button" aria-label="Próxima página" onClick={() => move(1)}><ArrowRight /></button>
      </div>
    </div>
  );
}
