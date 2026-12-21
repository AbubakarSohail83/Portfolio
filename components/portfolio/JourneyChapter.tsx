import { Award, Briefcase, ChevronDown, GraduationCap, MapPin } from "lucide-react";
import { portfolio } from "@/utils/portfolioContent";
import { SectionHeading } from "./SectionHeading";

export function JourneyChapter() {
  return (
    <section id="experience" className="studio-section" aria-labelledby="experience-title">
      <div className="studio-shell">
        <SectionHeading
          id="experience-title"
          chapter="Experience · 2020 → Present"
          title="Where I've built."
          description="From shipping 20+ client apps and launching PUCIT's first CodeFest to enterprise SAP integrations, multi-tenant SaaS, and Google Singapore."
        />

        <div className="quest-list">
          {portfolio.experience.map((item, index) => {
            const isActive = index === 0;
            return (
              <details
                key={item.id}
                className="tactile-card quest-card"
                data-active-quest={isActive}
                open={index < 2}
              >
                <summary className="quest-card__summary">
                  <span className="quest-num" aria-hidden="true">
                    {item.sequence}
                  </span>

                  <div>
                    <div className="quest-meta-row">
                      <span
                        className={`studio-pill ${
                          isActive
                            ? "studio-pill--emerald"
                            : index === 2
                              ? "studio-pill--marigold"
                              : "studio-pill--cobalt"
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="studio-pill">{item.period}</span>
                    </div>

                    <h3 className="quest-card__title">
                      {item.role} · {item.company}
                    </h3>

                    <div className="quest-card__sub">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                        <MapPin size={14} aria-hidden="true" />
                        {item.location}
                      </span>
                      <span>·</span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                        <Briefcase size={14} aria-hidden="true" />
                        {item.domain}
                      </span>
                    </div>

                    <p className="quest-card__lead">{item.summary}</p>
                  </div>

                  <span className="quest-toggle-icon" aria-hidden="true">
                    <ChevronDown size={18} />
                  </span>
                </summary>

                <div className="quest-card__body">
                  <div className="quest-details-grid">
                    <div className="quest-detail-box">
                      <span>The Problem Space</span>
                      <p>{item.challenge}</p>
                    </div>
                    <div className="quest-detail-box">
                      <span>What I Shipped</span>
                      <p>{item.built}</p>
                    </div>
                    <div className="quest-detail-box">
                      <span>Outcome &amp; Collaboration</span>
                      <p>
                        {item.result} {item.leadership}
                      </p>
                    </div>
                  </div>

                  <ul className="chip-list" aria-label={`${item.company} skills and tools`}>
                    {item.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </details>
            );
          })}
        </div>

        {/* Credentials & Education */}
        <div className="credentials-grid" aria-label="Education and certifications">
          {portfolio.credentials.map((cred) => (
            <article key={cred.title} className="tactile-card credential-card">
              <div className="credential-card__top">
                <span className="studio-pill studio-pill--marigold">
                  {cred.badge === "Degree" ? (
                    <GraduationCap size={13} aria-hidden="true" />
                  ) : (
                    <Award size={13} aria-hidden="true" />
                  )}
                  {cred.badge}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--muted)" }}>
                  {cred.date}
                </span>
              </div>
              <h3>{cred.title}</h3>
              <p className="credential-card__issuer">{cred.issuer}</p>
              <p>{cred.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
