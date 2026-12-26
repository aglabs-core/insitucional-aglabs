import { useState } from "react";
import { ArrowLeft, ArrowUpRight, ArrowRight, ArrowDownUp } from "lucide-react";
import { studies } from "./studies";
import { BioCarousel } from "./BioCarousel";
import { studyPath, type StudyId } from "./paths";

function Demonstration({ id }: { id: string }) {
  const [alternate, setAlternate] = useState(false);
  if (id === "mecard") return <BioCarousel modelsOnly />;
  const screen = alternate ? "/desenvolvimento-web/images/case-funil.webp" : "/desenvolvimento-web/images/case-chat.webp?v=b31f58f7";
  if (id === "tom-crm") return (
    <div className="cs-tour">
      <div role="group" aria-label="Tela do Tom CRM">
        {["Conversas", "Funil"].map((name, i) =>
          <button key={name} aria-pressed={alternate === Boolean(i)} onClick={() => setAlternate(Boolean(i))}>{name}</button>
        )}
      </div>
      <a href={screen} target="_blank" rel="noopener noreferrer">
        <img src={screen} width={alternate ? 1158 : 1440} height={alternate ? 676 : 840}
          loading="lazy" alt={alternate ? "Negócios em colunas por etapa de venda" : "Lista de contatos ao lado da conversa aberta"} />
        Ampliar tela ↗
      </a>
    </div>
  );
  const stops = ["Museu do Amanhã", "Museu de Arte do Rio", "Boulevard Olímpico"];
  if (alternate) [stops[0], stops[1]] = [stops[1], stops[0]];
  return (
    <div className="cs-trip">
      <small>Rio de Janeiro · Dia 01</small>
      <ol aria-live="polite">{stops.map((name,i) => (
        <li key={name}><b>0{i+1}</b>{name}<time>{["10h", "14h", "17h"][i]}</time></li>
      ))}</ol>
      <button onClick={() => setAlternate(!alternate)}><ArrowDownUp size={16} />{alternate ? "Restaurar ordem" : "Trocar os dois museus"}</button>
    </div>
  );
}

export default function StudyPage({ id }: { id: StudyId }) {
  const index = studies.findIndex(item => item.id === id);
  const study = studies[index];
  const next = studies[(index + 1) % studies.length];
  return (
    <main className="cs" style={{ "--accent": study.accent, "--paper": study.paper } as React.CSSProperties}>
      <article>
      <header>
        <nav><a href="/desenvolvimento-web/portfolio#trabalhos"><ArrowLeft size={17} /> Portfólio</a><span>AG LABS</span></nav>
        <div className="cs-hero">
          <div>
            <small>Estudo de caso · 0{index+1} / 03</small>
            <h1>{study.title}<span>.</span><strong>{study.topic}</strong></h1>
            <p>{study.summary}</p>
            <a href={study.url} target="_blank" rel="noopener noreferrer">Conhecer {study.title} <ArrowUpRight size={18} /></a>
          </div>
          <figure><img src={study.cover} alt={`Página inicial do ${study.title}`} width="1440" height="900" fetchPriority="high" /></figure>
        </div>
      </header>
      <div className="cs-copy">
        <small>01 / O desafio</small>
        <h2>{study.headline}</h2>
        <p>{study.challenge}</p>
        <div className="cs-pair">
          <div><h3>02 / Como funciona</h3><p>{study.solution}</p></div>
          <div><h3>03 / Decisões de design</h3><p>{study.design}</p></div>
        </div>
      </div>
      <section>
        <small>04 / Produto</small>
        <h2>{study.demo}</h2>
        <p>{study.caption}</p>
        <Demonstration key={id} id={id} />
      </section>
      <div className="cs-copy">
        <small>05 / Entrega</small>
        <h2>{study.outcome}</h2>
        <p>{study.result}</p>
        <div className="cs-faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Dúvidas sobre o {study.title}</h2>
          {study.faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <a className="button" href="/desenvolvimento-web#orcamento">Conversar sobre meu projeto <ArrowUpRight size={18} /></a>
      </div>
      </article>
      <footer><a href={studyPath(next.id)}>Próximo estudo · {next.title} <ArrowRight /></a></footer>
    </main>
  );
}
