import Link from "next/link";
import { ArrowDown, ArrowRight, BookOpenText, Download, MapPin } from "lucide-react";
import { portfolio } from "@/utils/portfolioContent";
import { SystemSignal } from "./SystemSignal";

export function HeroChapter() {
  return (
    <section id="origin" className="hero-chapter" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="journey-shell hero-chapter__inner">
        <div className="hero-copy">
          <p className="hero-overline">
            <span>Chapter 00</span>
            Engineering the journey
          </p>
          <div className="hero-ink" aria-hidden="true">
            <span>Engineering the journey.</span>
            <i />
          </div>
          <h1 id="hero-title">
            Senior Software Engineer building <em>scalable products,</em>{" "}
            intelligent systems, and reliable platforms.
          </h1>
          <p className="hero-summary">
            I work across full-stack product development, backend architecture, production AI,
            cloud infrastructure, and developer experience—turning difficult technical problems
            into systems teams can confidently ship and operate.
          </p>

          <div className="hero-actions" aria-label="Portfolio actions">
            <Link href="#missions" className="action action--primary">
              Explore my work
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="#journey" className="action action--secondary">
              View experience
            </Link>
            <Link href="/blog" className="action action--secondary action--blog">
              <BookOpenText aria-hidden="true" />
              Engineering notes
            </Link>
            <a
              href={portfolio.person.resume}
              target="_blank"
              rel="noreferrer"
              className="action action--text"
            >
              <Download aria-hidden="true" />
              Résumé
            </a>
          </div>

          <div className="hero-meta">
            <span>
              <MapPin aria-hidden="true" />
              {portfolio.person.location}
            </span>
            <span className="availability-dot">Available for selected opportunities</span>
          </div>
        </div>

        <SystemSignal />
      </div>

      <div className="hero-scroll-cue">
        <span>Scroll to begin</span>
        <ArrowDown aria-hidden="true" />
      </div>
    </section>
  );
}
