import ChatButton from "./ChatButton";
import { Agents, Closing, Demo, Faq, Footer, Header, Hero, HowItWorks, Limits, Plans } from "./sections";

// Sai pronta no HTML do build (shell.tsx) e o React só a hidrata. Por isso
// nada aqui pode depender de window durante o render.
export default function ServicePage() {
  return (
    <div className="lp">
      <Header />
      <main id="topo">
        <Hero />
        <Demo />
        <HowItWorks />
        <Limits />
        <Agents />
        <Plans />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <ChatButton />
    </div>
  );
}
