import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpenText } from "lucide-react";
import { portfolio } from "@/utils/portfolioContent";
import { SectionHeading } from "./SectionHeading";

export function ImpactChapter() {
  return (
    <section id="writing" className="studio-section" aria-labelledby="writing-title">
      <div className="studio-shell">
        <SectionHeading
          id="writing-title"
          chapter="Writing"
          title="Notes from the field."
          description="Short, practical writeups on AI reliability, distributed systems, and engineering lessons that stick."
        />

        <div className="dispatches-grid">
          {portfolio.dispatches.map((item) => (
            <article key={item.id} className="tactile-card tactile-card--interactive dispatch-card">
              <div className="dispatch-card__top">
                <span className="studio-pill studio-pill--marigold">{item.badge}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--muted)" }}>
                  {item.date}
                </span>
              </div>

              <h3>{item.title}</h3>
              <p className="dispatch-card__summary">{item.summary}</p>

              <ul className="dispatch-takeaways">
                {item.takeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="dispatch-card__cta"
                >
                  {item.cta}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <Link href={item.href} className="dispatch-card__cta">
                  <BookOpenText size={16} aria-hidden="true" />
                  {item.cta}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
