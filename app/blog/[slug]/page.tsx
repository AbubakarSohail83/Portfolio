import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { getPublishedPost, getPublishedPosts } from "@/utils/blogData";
import { isHtmlContent, plainTextParagraphs, sanitizeBlogHtml } from "@/utils/blogContent";
import { portfolio } from "@/utils/portfolioContent";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);

  if (!post) {
    return {
      title: "Article not found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalPath = `/blog/${post.slug}`;

  return {
    title: post.title,
    description: `${post.excerpt} — by ${portfolio.person.name}, Solutions Engineer at Google.`,
    authors: [{ name: portfolio.person.name, url: portfolio.person.siteUrl }],
    creator: portfolio.person.name,
    publisher: portfolio.person.name,
    category: post.category,
    keywords: [
      ...post.tags,
      post.category,
      portfolio.person.name,
      "Solutions Engineer",
      "Customer Engineer",
      "Software Engineer",
      "AI Engineer",
      "Google",
      "Singapore",
    ],
    alternates: {
      canonical: canonicalPath,
      types: {
        "application/rss+xml": "/feed.xml",
      },
    },
    openGraph: {
      type: "article",
      url: canonicalPath,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.published_at,
      authors: [portfolio.person.siteUrl],
      section: post.category,
      tags: [...post.tags],
      images: [
        {
          url: `${canonicalPath}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${post.title} — ${portfolio.person.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [`${canonicalPath}/opengraph-image`],
    },
  };
}

function displayDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([getPublishedPost(slug), getPublishedPosts()]);

  if (!post) notFound();

  const content = post.content ?? "";
  const hasHtmlContent = isHtmlContent(content);
  const sanitizedHtml = hasHtmlContent ? sanitizeBlogHtml(content) : "";
  const plainWordCount = content.replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  const articleUrl = `${portfolio.person.siteUrl}/blog/${post.slug}`;

  // Surface up to 2 related articles (prioritizing shared tags) for internal topic clustering
  const postTagSet = new Set(post.tags.map((t) => t.toLowerCase()));
  const relatedPosts = allPosts
    .filter((candidate) => candidate.slug !== post.slug)
    .sort((a, b) => {
      const scoreA = a.tags.filter((t) => postTagSet.has(t.toLowerCase())).length;
      const scoreB = b.tags.filter((t) => postTagSet.has(t.toLowerCase())).length;
      return scoreB - scoreA;
    })
    .slice(0, 2);

  const minutesMatch = post.read_time.match(/\d+/);
  const isoDuration = minutesMatch ? `PT${minutesMatch[0]}M` : undefined;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": ["TechArticle", "BlogPosting"],
    "@id": `${articleUrl}#article`,
    mainEntityOfPage: articleUrl,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at,
    dateModified: post.published_at,
    wordCount: plainWordCount,
    ...(isoDuration ? { timeRequired: isoDuration } : {}),
    proficiencyLevel: "Expert",
    image: `${articleUrl}/opengraph-image`,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    about: post.tags.map((tag) => ({ "@type": "Thing", name: tag })),
    inLanguage: "en",
    author: {
      "@type": "Person",
      "@id": `${portfolio.person.siteUrl}/#person`,
      name: portfolio.person.name,
      jobTitle: "Solutions Engineer",
      worksFor: { "@type": "Organization", name: "Google" },
      url: portfolio.person.siteUrl,
      sameAs: [portfolio.person.linkedin, portfolio.person.github],
    },
    publisher: {
      "@type": "Person",
      "@id": `${portfolio.person.siteUrl}/#person`,
      name: portfolio.person.name,
      url: portfolio.person.siteUrl,
    },
    isPartOf: {
      "@type": "Blog",
      name: `${portfolio.person.name} Engineering Notes`,
      url: `${portfolio.person.siteUrl}/blog`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: portfolio.person.name,
        item: portfolio.person.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Engineering Notes",
        item: `${portfolio.person.siteUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <div className="journal-site">
      <header className="journal-nav">
        <Link href="/">
          <span>{portfolio.person.initials}</span>
          {portfolio.person.name}
        </Link>
        <div className="journal-nav__actions">
          <Link href="/blog">
            <ArrowLeft aria-hidden="true" />
            All notes
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="article-shell">
        <article>
          <header className="article-header">
            <nav aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/blog">Notes</Link>
              <span>/</span>
              <span aria-current="page">{post.category}</span>
            </nav>
            <p className="article-category">{post.category}</p>
            <h1>{post.title}</h1>
            <p className="article-excerpt">{post.excerpt}</p>
            <div className="article-meta">
              <span>
                By <Link href="/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>{portfolio.person.name}</Link>
              </span>
              <time dateTime={post.published_at}>
                <CalendarDays aria-hidden="true" />
                {displayDate(post.published_at)}
              </time>
              <span>
                <Clock3 aria-hidden="true" />
                {post.read_time}
              </span>
            </div>
            <ul className="article-tags" aria-label="Article topics">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Link href={`/blog?tag=${encodeURIComponent(tag)}#articles-title`}>{tag}</Link>
                </li>
              ))}
            </ul>
          </header>

          {hasHtmlContent ? (
            <div
              className="article-content blog-content"
              dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
            />
          ) : (
            <div className="article-content blog-content">
              {plainTextParagraphs(content).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          )}

          {relatedPosts.length > 0 ? (
            <section className="related-notes" aria-labelledby="related-heading">
              <h2 id="related-heading">More notes</h2>
              <div className="related-notes__grid">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.id}
                    href={`/blog/${related.slug}`}
                    className="tactile-card tactile-card--interactive related-note-card"
                  >
                    <span>{related.category}</span>
                    <strong>{related.title}</strong>
                    <small>
                      Read <ArrowRight size={13} aria-hidden="true" />
                    </small>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <footer className="article-footer">
            <div>
              <strong>
                <Link href="/">{portfolio.person.name}</Link>
              </strong>
              <p style={{ margin: "0.2rem 0 0", color: "var(--copy)" }}>
                Solutions Engineer at Google in Singapore. Writing on backend systems, integrations, and applied AI.
              </p>
            </div>
            <Link href="/blog" className="journal-cta journal-cta--primary">
              <ArrowLeft aria-hidden="true" />
              All notes
            </Link>
          </footer>
        </article>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([articleSchema, breadcrumbSchema]),
        }}
      />
    </div>
  );
}
