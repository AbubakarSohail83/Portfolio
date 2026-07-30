import { AboutContactChapter } from "@/components/portfolio/AboutContactChapter";
import { ArchitectureChapter } from "@/components/portfolio/ArchitectureChapter";
import { HeroChapter } from "@/components/portfolio/HeroChapter";
import { ImpactChapter } from "@/components/portfolio/ImpactChapter";
import { JourneyChapter } from "@/components/portfolio/JourneyChapter";
import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter";
import { PortfolioNav } from "@/components/portfolio/PortfolioNav";
import { ProjectsChapter } from "@/components/portfolio/ProjectsChapter";

export default function Home() {
  return (
    <div className="journey-site">
      <a className="skip-link" href="#origin">
        Skip to content
      </a>
      <PortfolioNav />
      <main>
        <HeroChapter />
        <JourneyChapter />
        <ProjectsChapter />
        <ArchitectureChapter />
        <ImpactChapter />
        <AboutContactChapter />
      </main>
      <PortfolioFooter />
    </div>
  );
}
