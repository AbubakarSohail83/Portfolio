import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/utils/blogData";
import { portfolio } from "@/utils/portfolioContent";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  const siteUrl = portfolio.person.siteUrl;

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: posts[0]?.published_at ? new Date(posts[0].published_at) : new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.created_at || post.published_at),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];
}
