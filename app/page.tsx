import { AboutContactChapter } from "@/components/portfolio/AboutContactChapter";
import { ArchitectureChapter } from "@/components/portfolio/ArchitectureChapter";
import { HeroChapter } from "@/components/portfolio/HeroChapter";
import { ImpactChapter } from "@/components/portfolio/ImpactChapter";
import { JourneyChapter } from "@/components/portfolio/JourneyChapter";
import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter";
import { PortfolioNav } from "@/components/portfolio/PortfolioNav";
import { ProjectsChapter } from "@/components/portfolio/ProjectsChapter";
import { getPublishedPosts } from "@/utils/blogData";
import { portfolio } from "@/utils/portfolioContent";

export const revalidate = 3600;

export default async function Home() {
  const posts = await getPublishedPosts();
  const articlesListSchema =
    posts.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `${portfolio.person.name} Technical Articles`,
          itemListElement: posts.slice(0, 10).map((post, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "TechArticle",
              headline: post.title,
              url: `${portfolio.person.siteUrl}/blog/${post.slug}`,
              datePublished: post.published_at,
              keywords: post.tags.join(", "),
              author: { "@id": `${portfolio.person.siteUrl}/#person` },
            },
          })),
        }
      : null;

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
      {articlesListSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articlesListSchema) }}
        />
      ) : null}
    </div>
  );
}
