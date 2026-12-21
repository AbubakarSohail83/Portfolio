import Link from "next/link";
import { ArrowRight, BookOpenText, Download, Gamepad2 } from "lucide-react";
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
              Solutions Engineer @ Google · Singapore
            </span>
          </div>

          <h1 id="hero-title" className="hero-title">
            Hi, I&apos;m Abubakar — I build{" "}
            <span className="hero-highlight">practical AI</span>, clean backends, and systems people
            actually enjoy using.
          </h1>

          <p className="hero-lead">
            Currently a <strong>Solutions Engineer at Google in Singapore</strong>—pitching and
            architecting scalable partner solutions, building <strong>custom AI pipelines</strong>,
            and debugging apps across Java, Android, iOS, and Unity alongside Core Eng, Product, and
            Sales. Before that, I built <strong>SAP S/4HANA integrations</strong>, multi-tenant
            SaaS, and production LLM systems.
          </p>

          <div className="hero-cta-row" aria-label="Primary actions">
            <Link href="#sandbox" className="studio-btn studio-btn--primary">
              <Gamepad2 aria-hidden="true" />
              Try the Systems Sandbox
            </Link>
            <Link href="#work" className="studio-btn">
              Selected Work
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/blog" className="studio-btn studio-btn--ghost">
              <BookOpenText aria-hidden="true" />
              Notes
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

          <div className="hero-stat-strip" aria-label="Quick snapshot">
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
