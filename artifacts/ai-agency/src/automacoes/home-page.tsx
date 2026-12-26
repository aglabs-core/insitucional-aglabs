import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { HeroIntro } from "./HeroIntro";
import { FounderQuote } from "./FounderQuote";
import { WorkflowShowcase } from "./WorkflowShowcase";
import { ProjectsGallery } from "./ProjectsGallery";
import { TechStack } from "./TechStack";
import { HowItWorks } from "./HowItWorks";
import { TrustBento } from "./TrustBento";
import { AutomationAnimation } from "./AutomationAnimation";
import { AboutAgLabs } from "./AboutAgLabs";
import { CtaSection } from "./CtaSection";
import { Footer } from "./Footer";

// Sai pronta no HTML do build (shell.tsx) e o React só a hidrata. Por isso
// nada aqui pode depender de window durante o render.
export default function HomePage() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <HeroIntro />
      <HowItWorks />
      <WorkflowShowcase />
      <ProjectsGallery />
      <TechStack />
      <TrustBento />
      <FounderQuote />
      <AboutAgLabs />
      <AutomationAnimation />
      <CtaSection />
      <Footer />
    </main>
  );
}
