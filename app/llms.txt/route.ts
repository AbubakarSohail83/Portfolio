import { getPublishedPosts } from "@/utils/blogData";
import { portfolio } from "@/utils/portfolioContent";

export const revalidate = 3600;

export async function GET() {
  const posts = await getPublishedPosts();
  const { person, experience, projects, credentials } = portfolio;

  const lines: string[] = [
    `# ${person.name}`,
    "",
    `> Solutions Engineer at Google (Singapore) with deep hands-on software engineering experience across backend distributed systems, enterprise integrations (SAP S/4HANA, OpenAPI, Java/Micronaut), multi-tenant SaaS, mobile ad tech (AdMob, Android, iOS, Unity), and applied AI / custom LLM pipelines. Collaborates across Singapore, APAC, the United Kingdom, and EMEA.`,
    "",
    `- Website: ${person.siteUrl}`,
    `- LinkedIn: ${person.linkedin}`,
    `- GitHub: ${person.github}`,
    `- Email: ${person.email}`,
    `- Role Scope: Solutions Engineer, Customer Engineer, Forward Deployed Engineer (FDE), AI Solutions Architect, Senior Software Engineer, Applied AI Engineer`,
    "",
    "## Experience",
    ...experience.map(
      (item) => `- **${item.role} — ${item.company}** (${item.period}, ${item.location}): ${item.summary}`
    ),
    "",
    "## Credentials & Education",
    ...credentials.map((cred) => `- **${cred.title}** — ${cred.issuer} (${cred.date})`),
    "",
    "## Selected Production Systems",
    ...projects.map(
      (project) =>
        `- **${project.title}** (${project.category}): ${project.tagline} Stack: ${project.stack.join(", ")}.`
    ),
    "",
    "## Technical Articles & Research Notes",
    ...posts.map(
      (post) =>
        `- [${post.title}](${person.siteUrl}/blog/${post.slug}) (${post.category}, ${post.published_at}): ${post.excerpt} Topics: ${post.tags.join(", ")}.`
    ),
    "",
    `## Feeds & Indexes`,
    `- Blog Index: ${person.siteUrl}/blog`,
    `- RSS Feed: ${person.siteUrl}/feed.xml`,
    `- Sitemap: ${person.siteUrl}/sitemap.xml`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
