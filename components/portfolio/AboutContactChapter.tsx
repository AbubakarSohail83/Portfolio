import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { portfolio } from "@/utils/portfolioContent";

export function AboutContactChapter() {
  return (
    <>
      <section className="about-chapter chapter" aria-labelledby="about-title">
        <div className="journey-shell about-layout">
          <div>
            <p className="chapter-kicker">Chapter 05 / Operating principles</p>
            <h2 id="about-title">The engineer behind the systems.</h2>
          </div>
          <div className="about-copy">
            <p>
              I approach engineering as a product discipline. The strongest solution is rarely the
              most elaborate one; it is the one that gives users a clear experience, gives teams a
              maintainable path forward, and gives operators enough signal to act when reality
              deviates from the diagram.
            </p>
            <p>
              My work sits naturally between technical depth and product context. I can move from a
              database or distributed workflow to a customer-facing decision, explain the trade-off
              to technical and non-technical stakeholders, and keep momentum without leaving a
              fragile system behind.
            </p>
            <p>
              I am especially interested in AI-enabled products, cloud platforms, developer
              experience, and systems that need to scale across teams and markets. From Glasgow, I
              work comfortably with international teams across the UK, Europe, Singapore, and
              timezone-friendly global environments.
            </p>
          </div>
          <ol className="principles-list">
            {portfolio.principles.map((principle, index) => (
              <li key={principle}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {principle}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="contact-chapter" aria-labelledby="contact-title">
        <div className="contact-grid" aria-hidden="true" />
        <div className="journey-shell contact-chapter__inner">
          <div>
            <p className="chapter-kicker">Final chapter / Start a conversation</p>
            <h2 id="contact-title">
              Have a difficult system or an ambitious product?
              <em> Let&apos;s make it real.</em>
            </h2>
          </div>

          <div className="contact-brief">
            <span className="availability-dot">{portfolio.person.availability}</span>
            <p>
              I&apos;m happy to speak with engineering leaders, founders, recruiters, and technical
              clients about senior product, backend, AI, platform, and consulting work.
            </p>
            <a className="contact-email" href={`mailto:${portfolio.person.email}`}>
              <Mail aria-hidden="true" />
              {portfolio.person.email}
              <ArrowRight aria-hidden="true" />
            </a>
          </div>

          <div className="contact-links">
            <a href={portfolio.person.linkedin} target="_blank" rel="noreferrer">
              <Linkedin aria-hidden="true" />
              <span>
                LinkedIn
                <small>Professional profile</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </a>
            <a href={portfolio.person.github} target="_blank" rel="noreferrer">
              <Github aria-hidden="true" />
              <span>
                GitHub
                <small>Code & open work</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </a>
            <a href={portfolio.person.resume} target="_blank" rel="noreferrer">
              <Download aria-hidden="true" />
              <span>
                Résumé
                <small>Download PDF</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </a>
            <div>
              <MapPin aria-hidden="true" />
              <span>
                Glasgow, UK
                <small>International direction</small>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
