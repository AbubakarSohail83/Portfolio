import { AboutContactChapter } from "@/components/portfolio/AboutContactChapter";
import { ArchitectureChapter } from "@/components/portfolio/ArchitectureChapter";
import { HeroChapter } from "@/components/portfolio/HeroChapter";
import { ImpactChapter } from "@/components/portfolio/ImpactChapter";
import { JourneyChapter } from "@/components/portfolio/JourneyChapter";
import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter";
import { PortfolioNav } from "@/components/portfolio/PortfolioNav";
import { ProjectsChapter } from "@/components/portfolio/ProjectsChapter";
import { StudioProvider } from "@/components/portfolio/StudioProvider";

export default function Home() {
  return (
    <StudioProvider>
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <PortfolioNav />
      <main>
        <HeroChapter />
        <ArchitectureChapter />
        <JourneyChapter />
        <ProjectsChapter />
        <ImpactChapter />
        <AboutContactChapter />
      </main>
      <PortfolioFooter />
    </StudioProvider>
  );
}
