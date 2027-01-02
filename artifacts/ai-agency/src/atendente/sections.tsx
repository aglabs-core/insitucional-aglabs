import { agentRoles, faq, plans } from "./content";
import { DemoChat } from "./DemoChat";
import { MobileMenu } from "./MobileMenu";
import { Bubble, ButtonLink, Logo, Maia, WhatsAppLink } from "./parts";
import { ShopScene } from "./ShopScene";

export const navLinks = [
  { label: "Demonstração", href: "#demo" },
  { label: "Como funciona", href: "#como" },
  { label: "Agentes", href: "#agentes" },
  { label: "Planos", href: "#planos" },
  { label: "Dúvidas", href: "#duvidas" },
];

interface HeaderProps {
  links?: typeof navLinks;
}

export function Header({ links = navLinks }: HeaderProps) {
  return (
    <header className="lp-header">
      <div className="lp-wrap">
        <a href="/" className="lp-logo" aria-label="AG LABS, página inicial"><Logo /></a>
        <nav aria-label="Principal">
          {links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <WhatsAppLink message="Oi, Maia!" className="lp-btn-small">Falar com a Maia</WhatsAppLink>
        <MobileMenu links={links} />
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <div className="lp-hero-wrap">
      <section className="lp-hero">
        <ShopScene time="night" />
        <div className="lp-hero-text">
          <h1>Atendente de IA para WhatsApp que não fecha às 18h</h1>
          <p>
            Responde seus clientes 24 horas por dia com as informações que você aprovou. Com os módulos, também agenda,
            monta pedidos e confirma pagamentos.
          </p>
          <div className="lp-actions">
            <WhatsAppLink message="Oi, Maia! Quero ver como você atende.">Testar no WhatsApp</WhatsAppLink>
            <ButtonLink outline href="#planos">Ver planos</ButtonLink>
          </div>
        </div>
        <div className="lp-hero-chat">
          <Bubble time="22:47">Oi, ainda dá pra encomendar bolo pra sábado?</Bubble>
          <Bubble time="22:47" sent read>Dá sim! Para sábado, a encomenda fecha na quinta. É para quantas pessoas?</Bubble>
        </div>
      </section>
    </div>
  );
}

export function Demo() {
  return (
    <section id="demo" className="lp-wrap lp-section">
      <div className="lp-heading">
        <h2>Escolha uma conversa e veja ele atender</h2>
        <p>Toque em um negócio. Repare em duas coisas: de onde sai cada resposta e como ele resolve o pedido até o fim.</p>
      </div>
      <DemoChat />
      <p className="lp-note">Negócios e conversas de exemplo. A agenda é um módulo do Pro ou do Corporate. Pedidos e pagamentos fazem parte do Corporate.</p>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="como" className="lp-mint">
      <div className="lp-wrap lp-section">
        <div className="lp-columns lp-how">
          <div>
            <h2>Ele só responde o que está no seu material</h2>
            <p>
              Uma IA genérica não conhece seu preço nem sua política de troca. Esta lê os documentos que você enviar e
              mostra de onde tirou a resposta.
            </p>
          </div>
          <div className="lp-how-example">
            <div className="lp-sheet">
              <p>Tabela de preços.pdf</p>
              <dl>
                <div><dt>Plano semanal</dt><dd>R$ 39</dd></div>
                <div className="lp-sheet-marked"><dt>Plano mensal</dt><dd>R$ 89</dd></div>
                <div><dt>Plano anual</dt><dd>R$ 890</dd></div>
              </dl>
            </div>
            <div className="lp-how-answer">
              <Maia className="lp-maia-small" />
              <div className="lp-bubble lp-bubble-maia">
                O plano mensal custa <mark>R$ 89</mark>. Quer marcar uma aula experimental?
                <small>Fonte: Tabela de preços</small>
              </div>
            </div>
          </div>
        </div>
        <ol className="lp-three lp-steps">
          <li>
            <h3>Você envia o material</h3>
            <p>Tabela de preços, contratos, planilhas, perguntas frequentes, site.</p>
          </li>
          <li>
            <h3>A gente monta e testa</h3>
            <p>Tom de voz, limites e a hora de chamar uma pessoa são combinados com você.</p>
          </li>
          <li>
            <h3>Ele entra no seu WhatsApp</h3>
            <p>Responde em segundos, registra nome e contato e resolve o que você combinou com a gente.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function Limits() {
  return (
    <section className="lp-dark">
      <div className="lp-wrap lp-section">
        <div className="lp-heading">
          <h2>Você decide até onde ele vai</h2>
          <p>
            Antes de entrar no ar, a gente combina o que ele resolve sozinho e o que você prefere deixar com a sua equipe.
          </p>
        </div>
        <div className="lp-limits">
          <div className="lp-limit-alone">
            <h3>Ele resolve sozinho</h3>
            <Bubble time="12:05">Vocês abrem no sábado?</Bubble>
            <Bubble time="12:05" sent read>Abrimos, das 9h às 13h. Às 10h tem horário livre. Quer marcar?</Bubble>
            <Bubble time="12:06">Quero, pode ser às 10h.</Bubble>
            <Bubble time="12:06" sent read>Marcado! Sábado, às 10h. Até lá.</Bubble>
          </div>
          <div className="lp-limit-team">
            <h3>Ele chama uma pessoa</h3>
            <Bubble time="16:20">Meu pedido veio errado, quero falar com alguém.</Bubble>
            <Bubble time="16:20" sent read>Entendi. Vou chamar uma pessoa da equipe e já deixo seu caso explicado.</Bubble>
            <p>A equipe assumiu a conversa</p>
            <Bubble time="16:24" sent read className="lp-bubble-person">Oi! Aqui é a Júlia. Já vi seu pedido, vamos resolver.</Bubble>
          </div>
        </div>
        <dl className="lp-facts">
          <div>
            <dt>Antes de pagar</dt>
            <dd>Você confirma escopo, integrações, prazo, cobrança e cancelamento.</dd>
          </div>
          <div>
            <dt>Dados dos clientes</dt>
            <dd>Privacidade conforme a LGPD. <a href="/politica-de-privacidade#atendimento-whatsapp">Ver política</a></dd>
          </div>
          <div>
            <dt>Quem responde</dt>
            <dd>AG LABS INTELLIGENCE LTDA<br />CNPJ 69.251.515/0001-60</dd>
          </div>
          <div>
            <dt>Onde fica</dt>
            <dd>Rio Verde, Goiás. Atende empresas de todo o Brasil.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

const roleIcons: Record<(typeof agentRoles)[number]["icon"], string> = {
  chat: "M4 5h16v11H10l-4 4v-4H4z",
  tool: "M14.5 6.5a4 4 0 0 1 5-1l-2.7 2.7 1.5 1.5L21 7a4 4 0 0 1-5.6 5L8 19.4 4.6 16l7.4-7.4a4 4 0 0 1 2.5-2.1z",
  file: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  team: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6M18 14.500c2.200.8 3.500 2.600 3.500 5.500",
  cart: "M3 4h3l2.500 11h9L20 7.500H7M9.500 20h.01M17 20h.01",
  calendar: "M4 6h16v14H4zM4 10.500h16M8 3v4M16 3v4M9 15l2 2 4-4",
};

export function Agents() {
  return (
    <section id="agentes" className="lp-wrap lp-section">
      <div className="lp-heading">
        <h2>Agentes para cada parte da empresa</h2>
        <p>O atendente do WhatsApp é um deles. Um agente que conhece os documentos do seu negócio também ajuda aqui.</p>
      </div>
      <ul className="lp-agents">
        {agentRoles.map(({ icon, color, title, description }) => (
          <li key={title}>
            <span className="lp-avatar" style={{ background: color }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={roleIcons[icon]} />
              </svg>
            </span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="lp-agents-custom">
        <p>Precisa de um agente para outra tarefa? Ele é feito sob medida no Corporate.</p>
        <ButtonLink outline href="/agentes-de-ia">Ver agentes personalizados</ButtonLink>
      </div>
    </section>
  );
}

export function Plans() {
  return (
    <section id="planos" className="lp-wrap lp-section">
      <div className="lp-heading">
        <h2>Planos do atendente de IA</h2>
        <p>
          A AG LABS monta, testa e entrega o atendente funcionando. Suporte, manutenção e limites de uso são definidos na
          contratação.
        </p>
      </div>
      <div className="lp-three">
        {plans.map((plan) => (
          <article key={plan.name} className={plan.recommended ? "lp-plan lp-plan-recommended" : "lp-plan"}>
            <div className="lp-plan-name">
              <h3>{plan.name}</h3>
              {plan.recommended && <span>Recomendado</span>}
            </div>
            <p className="lp-plan-description">{plan.description}</p>
            <div>
              <p className="lp-plan-prefix">{plan.startingAt && "a partir de"}</p>
              <p className="lp-price"><span>R$ </span>{plan.price}<span>/mês</span></p>
              <p className="lp-plan-setup">{plan.setupLabel}</p>
            </div>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                    <path d="M3 9.5l4 4L15 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {feature.replace(/R\$ /g, "R$\u00a0")}
                </li>
              ))}
            </ul>
            <WhatsAppLink outline={!plan.recommended} message={`Olá! Tenho interesse no plano ${plan.name} do Atendente IA.`}>
              Quero o {plan.name}
            </WhatsAppLink>
          </article>
        ))}
        <aside className="lp-plan-self">
          <h3>Prefere configurar sozinho?</h3>
          <p>
            No Tom CRM, sua equipe atende o WhatsApp em um só lugar. O CRM é grátis. Com a IA que responde os clientes,
            custa R$&nbsp;149 por mês, e você mesmo cadastra as informações.
          </p>
          <a href="https://tom.aglabs.ia.br/">Conhecer o Tom CRM</a>
        </aside>
      </div>
      <p className="lp-plans-note">
        Antes do pagamento, nossa equipe confirma o escopo, as integrações, o prazo e as condições de cobrança e
        cancelamento.
      </p>
    </section>
  );
}

export function Faq() {
  return (
    <section id="duvidas" className="lp-wrap lp-columns lp-faq">
      <h2>O que todo dono quer saber antes</h2>
      <div className="lp-faq-ask">
        <div className="lp-bubble lp-bubble-maia">
          Não achou a sua? Pergunte para mim. Sou a Maia e atendo o WhatsApp da AG LABS.
        </div>
        <Maia />
        <WhatsAppLink outline message="Oi, Maia! Tenho uma dúvida.">Perguntar para a Maia</WhatsAppLink>
      </div>
      <div className="lp-questions">
        {faq.map(({ question, answer }, index) => (
          <details key={question} open={index < 2}>
            <summary>
              {question}
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </summary>
            {/* Espaço fixo para "R$" não ficar sozinho no fim da linha. */}
            <p>{answer.replace(/R\$ /g, "R$\u00a0")}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <div className="lp-hero-wrap">
      <section className="lp-hero lp-hero-day">
        <ShopScene time="day" />
        <div className="lp-hero-text">
          <h2>Abra a loja com as conversas em dia</h2>
          <p>Mande um oi para a Maia e conte como é o seu atendimento hoje. O diagnóstico é gratuito.</p>
          <div className="lp-actions">
            <WhatsAppLink message="Oi, Maia! Quero um diagnóstico." className="lp-btn-dark">Pedir diagnóstico gratuito</WhatsAppLink>
          </div>
        </div>
        <div className="lp-hero-chat">
          <Bubble time="07:58">
            <strong>Resumo da noite</strong>
            <br />
            Bolo para sábado, 40 pessoas: pedido registrado e pagamento confirmado. Retirada às 10h.
          </Bubble>
        </div>
      </section>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="lp-wrap lp-footer">
      <div className="lp-columns">
        <div>
          <p className="lp-logo"><Logo /></p>
          <p>Agência de IA em Rio Verde, Goiás, com atendimento em todo o Brasil. Também criamos sites, automações e sistemas
            sob medida.</p>
        </div>
        <nav aria-label="Rodapé">
          <a href="/atendente-de-ia/clinicas">Para clínicas</a>
          <a href="/atendente-de-ia/lojas">Para lojas</a>
          <a href="/atendente-de-ia/contabilidade">Para contabilidade</a>
          <a href="/atendente-de-ia/quanto-custa">Quanto custa</a>
          <a href="/agentes-de-ia">Agentes personalizados</a>
          <a href="/">Site da AG LABS</a>
          <a href="https://aglabs.app.br/">App AGLabs</a>
          <a href="https://www.instagram.com/ag_labs/">Instagram</a>
          <a href="https://www.linkedin.com/company/ag-labs">LinkedIn</a>
          <a href="/termos-de-uso">Termos</a>
          <a href="/politica-de-privacidade">Privacidade</a>
        </nav>
      </div>
      <p className="lp-legal">
        WhatsApp é uma marca da Meta. A AG LABS é uma empresa independente, sem vínculo, patrocínio ou endosso do
        WhatsApp ou da Meta.
      </p>
    </footer>
  );
}
