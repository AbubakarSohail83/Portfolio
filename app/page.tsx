import { AboutContactChapter } from "@/components/portfolio/AboutContactChapter";
import { ArchitectureChapter } from "@/components/portfolio/ArchitectureChapter";
import { HeroChapter } from "@/components/portfolio/HeroChapter";
import { ImpactChapter } from "@/components/portfolio/ImpactChapter";
import { JourneyChapter } from "@/components/portfolio/JourneyChapter";
import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter";
import { PortfolioNav } from "@/components/portfolio/PortfolioNav";
import { ProjectsChapter } from "@/components/portfolio/ProjectsChapter";
import { getPublishedPosts } from "@/utils/blogData";

export const revalidate = 3600;

export default async function Home() {
  const posts = await getPublishedPosts();

  return (
    <div className="studio-site">
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <PortfolioNav />
      <main>
        <HeroChapter />
        <JourneyChapter />
        <ProjectsChapter />
        <ArchitectureChapter />
        <ImpactChapter posts={posts} />
        <AboutContactChapter />
      </main>
      <PortfolioFooter />
    </div>
  );
}
