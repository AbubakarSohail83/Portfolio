import { ArrowDownRight, Check } from "lucide-react";
import { portfolio } from "@/utils/portfolioContent";
import { SectionHeading } from "./SectionHeading";

export function ImpactChapter() {
  return (
    <section className="impact-chapter chapter" aria-labelledby="impact-title">
      <div className="journey-shell">
        <SectionHeading
          id="impact-title"
          chapter="Chapter 04 / Selected impact"
          title="Better is measurable."
          description="Performance work matters when it changes how a product feels, how a team operates, or what a business can reliably do next."
        />

        <div className="impact-ledger">
          {portfolio.impact.map((impact, index) => (
            <article key={impact.label}>
              <div className="impact-ledger__number">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <ArrowDownRight aria-hidden="true" />
              </div>
              <p>{impact.value}</p>
              <h3>{impact.label}</h3>
              <small>{impact.detail}</small>
            </article>
          ))}
        </div>

        <div className="quality-note">
          <span>Reliability is also an outcome</span>
          <p>
            Test-driven delivery reduced avoidable UI regressions, while explicit async workflows
            and better observability made production issues faster to isolate and safer to recover.
          </p>
          <Check aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
