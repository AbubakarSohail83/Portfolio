import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import type { BlogPost } from "@/utils/blogTypes";
import { portfolio } from "@/utils/portfolioContent";
import { SectionHeading } from "./SectionHeading";

function formatShortDate(date: string) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(date));
  } catch {
    return date;
  }
}

export function ImpactChapter({ posts = [] }: { posts?: BlogPost[] }) {
  const recentPosts = posts.slice(0, 3);

  return (
    <section id="writing" className="studio-section" aria-labelledby="writing-title">
      <div className="studio-shell">
        <SectionHeading
          id="writing-title"
          chapter="Writing"
          title="Engineering notes."
          description="Practical writeups on backend architecture, distributed systems, security, and applied AI."
        />

        {recentPosts.length > 0 ? (
          <div className="dispatches-grid">
            {recentPosts.map((post) => (
              <article key={post.id} className="tactile-card tactile-card--interactive dispatch-card">
                <div className="dispatch-card__top">
                  <span className="studio-pill studio-pill--marigold">{post.category}</span>
                  <span className="dispatch-meta-date">
                    <CalendarDays size={12} aria-hidden="true" />
                    {formatShortDate(post.published_at)}
                  </span>
                </div>

                <h3>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="dispatch-card__summary">{post.excerpt}</p>

                {post.tags.length > 0 ? (
                  <ul className="chip-list dispatch-tags" aria-label={`${post.title} topics`}>
                    {post.tags.slice(0, 4).map((tag) => (
                      <li key={tag}>
                        <Link href={`/blog?tag=${encodeURIComponent(tag)}#articles-title`}>
                          {tag}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="dispatch-card__foot">
                  <span className="dispatch-meta-date">
                    <Clock3 size={12} aria-hidden="true" />
                    {post.read_time}
                  </span>
                  <Link href={`/blog/${post.slug}`} className="dispatch-card__cta">
                    Read article
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : null}

        <div className="linkedin-strip">
          {portfolio.linkedinNotes.map((note) => (
            <a
              key={note.id}
              href={note.href}
              target="_blank"
              rel="noreferrer"
              className="tactile-card tactile-card--interactive linkedin-note-card"
            >
              <div className="dispatch-card__top">
                <span className="studio-pill studio-pill--cobalt">{note.badge}</span>
                <span className="dispatch-meta-date">{note.date}</span>
              </div>
              <h3>{note.title}</h3>
              <p>{note.summary}</p>
              <span className="dispatch-card__cta">
                Read on LinkedIn
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>

        <div style={{ marginTop: "1.6rem" }}>
          <Link href="/blog" className="studio-btn studio-btn--ghost">
            View all engineering notes
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
