import Link from "next/link";
import { ArrowRight, BookOpenText, Download, Mail } from "lucide-react";
import { portfolio } from "@/utils/portfolioContent";
import { SystemSignal } from "./SystemSignal";

export function HeroChapter() {
  return (
    <section id="home" className="studio-hero" aria-labelledby="hero-title">
      <div className="studio-shell hero-layout">
        <div>
          <div className="hero-badges">
            <span className="studio-pill studio-pill--emerald">
              <span className="pulse-dot" aria-hidden="true" />
              Solutions Engineer at Google · Singapore
            </span>
          </div>

          <h1 id="hero-title" className="hero-title">
            Building <span className="hero-highlight">scalable systems</span>, enterprise
            integrations, and practical AI.
          </h1>

          <p className="hero-lead">
            I&apos;m Abubakar Sohail, a <strong>Solutions Engineer at Google in Singapore</strong>.
            I pitch and architect scalable partner solutions, build{" "}
            <strong>custom AI pipelines</strong>, and troubleshoot production apps across Java,
            Android, iOS, and Unity alongside Core Eng, Product, and Sales. Previously shipped{" "}
            <strong>SAP S/4HANA integrations</strong>, multi-tenant SaaS, and production LLM
            services.
          </p>

          <div className="hero-cta-row" aria-label="Primary actions">
            <Link href="#work" className="studio-btn studio-btn--primary">
              Selected work
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/blog" className="studio-btn">
              <BookOpenText aria-hidden="true" />
              Read notes
            </Link>
            <Link href="#contact" className="studio-btn studio-btn--ghost">
              <Mail aria-hidden="true" />
              Get in touch
            </Link>
            <a
              href={portfolio.person.resume}
              target="_blank"
              rel="noreferrer"
              className="studio-btn studio-btn--ghost"
            >
              <Download aria-hidden="true" />
              CV
            </a>
          </div>

          <div className="hero-stat-strip" aria-label="Career snapshot">
            {portfolio.heroStats.map((stat) => (
              <div className="hero-stat-tile" key={stat.label}>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
                <small>{stat.note}</small>
              </div>
            ))}
          </div>
        </div>

        <SystemSignal />
      </div>
    </section>
  );
}
