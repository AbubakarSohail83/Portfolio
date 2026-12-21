import { getPublishedPosts } from "@/utils/blogData";
import { portfolio } from "@/utils/portfolioContent";

export const revalidate = 3600;

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const posts = await getPublishedPosts();
  const siteUrl = portfolio.person.siteUrl;
  const items = posts
    .map(
      (post) => `
        <item>
          <title>${escapeXml(post.title)}</title>
          <link>${siteUrl}/blog/${encodeURIComponent(post.slug)}</link>
          <guid isPermaLink="true">${siteUrl}/blog/${encodeURIComponent(post.slug)}</guid>
          <description>${escapeXml(post.excerpt)}</description>
          <pubDate>${new Date(post.published_at).toUTCString()}</pubDate>
          <author>${escapeXml(portfolio.person.email)} (${escapeXml(portfolio.person.name)})</author>
          ${post.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join("")}
        </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
      <channel>
        <title>${escapeXml(portfolio.person.name)} — Engineering Notes</title>
        <link>${siteUrl}/blog</link>
        <description>Field notes on Forward Deployed Engineering, AI Solutions Architecture, agentic workflows, enterprise integrations, and distributed systems from Singapore.</description>
        <language>en</language>
        <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
        ${items}
      </channel>
    </rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
