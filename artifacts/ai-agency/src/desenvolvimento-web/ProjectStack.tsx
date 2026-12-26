import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, ChevronDown, Eye, ArrowRight } from "lucide-react";
import type { PortfolioProject } from "./projects";

function ProjectCard({ project }: { project: PortfolioProject }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    function dismiss(e: Event) {
      if (!card.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);
  const content = (
    <>
      <img
        src={project.image}
        alt={`Prévia de ${project.title}`}
        loading="lazy"
        decoding="async"
        width="1920"
        height="950"
        style={{ objectPosition: project.imagePosition ?? "top" }}
      />
      <div className="stack-overlay">
        <div>
          <p>
            {project.categoryLabel} · {project.format}
          </p>
          <h3>{project.title}</h3>
        </div>
        {project.url ? (
          <span className="project-arrow">
            {project.study ? <ChevronDown size={21} /> : <ArrowUpRight size={21} aria-hidden="true" />}
          </span>
        ) : null}
      </div>
    </>
  );

  if (project.study && project.url) return (
    <div ref={card} className="stack-card study-card" onKeyDown={e => {
      if (open && e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      {content}
      <button ref={trigger} className="study-trigger" type="button"
        aria-label={`Opções de ${project.title}`} aria-expanded={open}
        onClick={() => setOpen(value => !value)} />
      <div className="study-options" hidden={!open}>
        <a href={project.url} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          <Eye size={17} /> Ver prévia <ArrowUpRight size={15} />
        </a>
        <a href={`/desenvolvimento-web/portfolio/${project.id}`}>
          <ArrowRight size={17} /> Ver detalhes
        </a>
      </div>
    </div>
  );

  return project.url ? (
    <a
      className="stack-card"
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver projeto ${project.title}, em nova aba`}
    >
      {content}
    </a>
  ) : (
    <div className="stack-card">{content}</div>
  );
}

function StackRow({
  i,
  top,
  projects,
  progress,
  range,
  targetScale,
}: {
  i: number;
  top: number;
  projects: PortfolioProject[];
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}) {
  const reduceMotion = useReducedMotion();
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div className="stack-row" style={{ top: top + i * 16 }}>
      <motion.div
        className="stack-row-inner"
        style={{ scale: reduceMotion ? 1 : scale }}
      >
        {projects.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </motion.div>
    </div>
  );
}

const NARROW_QUERY = "(max-width: 760px)";

function watchNarrow(update: () => void) {
  const media = window.matchMedia(NARROW_QUERY);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

/** O HTML do build usa duas colunas; o celular ajusta logo na hidratação. */
function useIsNarrow() {
  return useSyncExternalStore(
    watchNarrow,
    () => window.matchMedia(NARROW_QUERY).matches,
    () => false,
  );
}

/** Two-column rows (one per row on phones) that stick and shrink as the next row scrolls over them. */
export function ProjectStack({ projects }: { projects: PortfolioProject[] }) {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });
  const narrow = useIsNarrow();
  const perRow = narrow ? 1 : 2;
  const rows: PortfolioProject[][] = [];
  for (let i = 0; i < projects.length; i += perRow) {
    rows.push(projects.slice(i, i + perRow));
  }

  return (
    <div
      className={`project-stack${rows.length > 1 ? " is-stacked" : ""}`}
      ref={stackRef}
    >
      {rows.map((row, i) => (
        <StackRow
          key={row[0].id}
          i={i}
          top={narrow ? 72 : 90}
          projects={row}
          progress={scrollYProgress}
          range={[i / rows.length, 1]}
          targetScale={Math.max(0.8, 1 - (rows.length - i - 1) * 0.05)}
        />
      ))}
    </div>
  );
}
