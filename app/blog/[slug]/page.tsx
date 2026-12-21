import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";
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
    description: post.excerpt,
    authors: [{ name: portfolio.person.name, url: portfolio.person.siteUrl }],
    creator: portfolio.person.name,
    category: post.category,
      keywords: [
      ...post.tags,
      post.category,
      "Forward Deployed Engineering",
      "AI Solutions Architecture",
      "software engineering",
      "Singapore",
      portfolio.person.name,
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
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: ["/opengraph-image"],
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
  const post = await getPublishedPost(slug);

  if (!post) notFound();

  const content = post.content ?? "";
  const hasHtmlContent = isHtmlContent(content);
  const sanitizedHtml = hasHtmlContent ? sanitizeBlogHtml(content) : "";
  const articleUrl = `${portfolio.person.siteUrl}/blog/${post.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    mainEntityOfPage: articleUrl,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at,
    dateModified: post.published_at,
    image: `${portfolio.person.siteUrl}/opengraph-image`,
    articleSection: post.category,
    keywords: post.tags,
    inLanguage: "en-GB",
    author: {
      "@type": "Person",
      "@id": `${portfolio.person.siteUrl}/#person`,
      name: portfolio.person.name,
      url: portfolio.person.siteUrl,
    },
    publisher: {
      "@type": "Person",
      "@id": `${portfolio.person.siteUrl}/#person`,
      name: portfolio.person.name,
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
        name: "Portfolio",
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
              <Link href="/">Portfolio</Link>
              <span>/</span>
              <Link href="/blog">Notes</Link>
              <span>/</span>
              <span aria-current="page">{post.category}</span>
            </nav>
            <p className="article-category">{post.category}</p>
            <h1>{post.title}</h1>
            <p className="article-excerpt">{post.excerpt}</p>
            <div className="article-meta">
              <span>By {portfolio.person.name}</span>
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
                <li key={tag}>{tag}</li>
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

          <footer className="article-footer">
            <div>
              <span>Filed from the engineering desk</span>
              <p>Written by {portfolio.person.name}, Solutions Engineer at Google in Singapore.</p>
            </div>
            <Link href="/blog" className="journal-cta journal-cta--primary">
              <ArrowLeft aria-hidden="true" />
              More notes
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
