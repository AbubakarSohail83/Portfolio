import type { MetadataRoute } from "next";
import { portfolio } from "@/utils/portfolioContent";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/"],
    },
    sitemap: `${portfolio.person.siteUrl}/sitemap.xml`,
    host: portfolio.person.siteUrl,
  };
}
