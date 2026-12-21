import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpenText, CalendarDays, Clock3, Rss } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { getPublishedPosts } from "@/utils/blogData";
import { portfolio } from "@/utils/portfolioContent";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Engineering Notes",
  description:
    "Field notes by Abubakar Sohail (Solutions Engineer at Google Singapore) on AI Solutions Architecture, Forward Deployed Engineering, multi-agent systems, enterprise integrations, and distributed backend design.",
  alternates: {
    canonical: "/blog",
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  keywords: [
    "Forward Deployed Engineering",
    "AI Solutions Architecture",
    "multi-agent systems",
    "distributed systems backpressure",
    "enterprise integrations",
    "production AI",
    "cloud engineering",
    "Singapore",
    "APAC",
    "UK",
    "EMEA",
  ],
  openGraph: {
    type: "website",
    url: "/blog",
    title: `Engineering Notes — ${portfolio.person.name}`,
    description:
      "Field notes on building backend systems, production AI workflows, cloud platforms, and maintainable products.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${portfolio.person.name} Engineering Notes`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Engineering Notes — ${portfolio.person.name}`,
    description:
      "Field notes on backend systems, production AI, architecture, and maintainable products.",
    images: ["/opengraph-image"],
  },
};

function displayDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

type BlogIndexPageProps = {
  searchParams?: Promise<{ tag?: string }>;
};

export default async function BlogIndexPage({ searchParams }: BlogIndexPageProps) {
  const posts = await getPublishedPosts();
  const uniqueTopics = new Set(posts.flatMap((post) => post.tags)).size;
  const { tag } = (await searchParams) ?? {};
  const selectedTag = tag ? decodeURIComponent(tag) : "";
  const visiblePosts = selectedTag
    ? posts.filter((post) =>
        post.tags.some((postTag) => postTag.toLowerCase() === selectedTag.toLowerCase())
      )
    : posts;
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${portfolio.person.name} Engineering Notes`,
    description: metadata.description,
    url: `${portfolio.person.siteUrl}/blog`,
    author: {
      "@type": "Person",
      name: portfolio.person.name,
      url: portfolio.person.siteUrl,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: `${portfolio.person.siteUrl}/blog/${post.slug}`,
      datePublished: post.published_at,
      keywords: post.tags.join(", "),
    })),
  };

  return (
    <div className="journal-site">
      <header className="journal-nav">
        <Link href="/">
          <span>{portfolio.person.initials}</span>
          {portfolio.person.name}
        </Link>
        <div className="journal-nav__actions">
          <Link href="/">
            <ArrowLeft aria-hidden="true" />
            Portfolio
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="journal-shell">
        <header className="journal-hero">
          <div className="journal-hero__copy">
            <p>Field Notes</p>
            <h1>Notes from building real systems.</h1>
            <p>
              Practical writeups on backend architecture, AI workflows, and the small engineering
              calls that keep software calm under load.
            </p>
            <div className="journal-hero__actions">
              <Link href="#articles-title" className="journal-cta journal-cta--primary">
                <BookOpenText aria-hidden="true" />
                Read latest
              </Link>
              <a href="/feed.xml" className="journal-cta">
                <Rss aria-hidden="true" />
                RSS feed
              </a>
            </div>
          </div>
          <div className="journal-signal" aria-label="Notebook overview">
            <span>From the desk</span>
            <strong>Short, practical, and honest about trade-offs.</strong>
            <p>Written while solving real problems—not textbook theory.</p>
            <dl>
              <div>
                <dt>{posts.length}</dt>
                <dd>Notes</dd>
              </div>
              <div>
                <dt>{uniqueTopics}</dt>
                <dd>Topics</dd>
              </div>
            </dl>
          </div>
        </header>

        <section className="journal-index" aria-labelledby="articles-title">
          <div className="journal-index__heading">
            <h2 id="articles-title">
              {selectedTag ? `Articles tagged ${selectedTag}` : "Published articles"}
            </h2>
            <span>{visiblePosts.length} entries</span>
          </div>

          {selectedTag ? (
            <Link className="journal-filter-reset" href="/blog#articles-title">
              Show all articles
            </Link>
          ) : null}

          {visiblePosts.length ? (
            <div className="journal-list">
              {visiblePosts.map((post, index) => (
                <article key={post.id}>
                  <span className="journal-list__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="journal-list__body">
                    <div className="journal-list__meta">
                      <span>{post.category}</span>
                      <time dateTime={post.published_at}>
                        <CalendarDays aria-hidden="true" />
                        {displayDate(post.published_at)}
                      </time>
                      <span>
                        <Clock3 aria-hidden="true" />
                        {post.read_time}
                      </span>
                    </div>
                    <h2>
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p>{post.excerpt}</p>
                    <ul aria-label={`${post.title} topics`}>
                      {post.tags.map((tag) => (
                        <li key={tag}>
                          <Link href={`/blog?tag=${encodeURIComponent(tag)}#articles-title`}>
                            {tag}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    className="journal-list__link"
                    href={`/blog/${post.slug}`}
                    aria-label={`Read ${post.title}`}
                  >
                    <span>Read</span>
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="journal-empty">No published articles are available yet.</p>
          )}
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
    </div>
  );
}
