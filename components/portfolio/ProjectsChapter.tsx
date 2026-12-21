"use client";

import { ArrowUpRight, ChevronDown, GitBranch } from "lucide-react";
import { useState } from "react";
import {
  portfolio,
  type PortfolioProject,
  type ProjectCategoryFilter,
} from "@/utils/portfolioContent";
import { SectionHeading } from "./SectionHeading";
import { useStudio } from "./StudioProvider";

const FILTERS: ProjectCategoryFilter[] = [
  "All",
  "AI & Agents",
  "Enterprise & Integrations",
  "Multi-Tenant SaaS",
  "Marketplaces",
];

function CaseStudyCard({
  project,
  onInspect,
}: {
  project: PortfolioProject;
  onInspect: () => void;
}) {
  return (
    <article className="tactile-card tactile-card--interactive case-card">
      <div className="case-card__head">
        <div>
          <span className="studio-pill studio-pill--coral">
            Case {project.id} · {project.category}
          </span>
          <h3>{project.title}</h3>
          <p className="case-card__tagline">{project.tagline}</p>
        </div>

        {"link" in project && project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="case-card__ext"
            aria-label={`Visit ${project.title}`}
            title={`Visit ${project.title}`}
          >
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ) : null}
      </div>

      {/* Visual Architecture Flow Strip */}
      <div className="case-diagram" aria-label={`${project.title} system flow`}>
        {project.diagramNodes.map((node, idx) => (
          <span key={node} style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <span className="case-diagram__node">{node}</span>
            {idx < project.diagramNodes.length - 1 ? (
              <span className="case-diagram__arrow" aria-hidden="true">→</span>
            ) : null}
          </span>
        ))}
      </div>

      <p className="case-card__desc">{project.description}</p>

      <div className="case-metrics">
        {project.metrics.map((metric) => (
          <span key={metric} className="studio-pill studio-pill--cobalt">
            {metric}
          </span>
        ))}
      </div>

      <details
        className="case-notes"
        onToggle={(event) => {
          if ((event.currentTarget as HTMLDetailsElement).open) {
            onInspect();
          }
        }}
      >
        <summary>
          <span>
            <GitBranch size={15} aria-hidden="true" />
            Inspect Architecture, Decisions &amp; Trade-offs
          </span>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        <div className="case-notes__body">
          <div>
            <strong>The Bottleneck</strong>
            <p>{project.problem}</p>
          </div>
          <div>
            <strong>Architecture</strong>
            <p>{project.architecture}</p>
          </div>
          <div>
            <strong>Key Decision</strong>
            <p>{project.decisions}</p>
          </div>
          <div>
            <strong>Honest Trade-off</strong>
            <p>{project.tradeoff}</p>
          </div>
        </div>
      </details>

      <div className="case-card__impact">
        <div className="case-impact-bar">
          <strong>Impact:</strong>
          {project.impact}
        </div>

        <ul className="chip-list" aria-label={`${project.title} stack`}>
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function ProjectsChapter() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategoryFilter>("All");
  const { unlockStamp } = useStudio();

  const visibleProjects =
    activeFilter === "All"
      ? portfolio.projects
      : portfolio.projects.filter((project) => project.filterCategory === activeFilter);

  return (
    <section
      id="work"
      className="studio-section studio-section--tinted"
      aria-labelledby="work-title"
    >
      <div className="studio-shell">
        <SectionHeading
          id="work-title"
          chapter="Selected Work"
          title="Systems shipped for real teams."
          description="Filter by domain and open any card to see the architecture, key decisions, and honest trade-offs."
        />

        <div className="filter-bar" role="tablist" aria-label="Filter case studies by domain">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              className="filter-pill"
              data-active={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="cases-grid">
          {visibleProjects.map((project) => (
            <CaseStudyCard
              key={project.id}
              project={project}
              onInspect={() => unlockStamp("inspect-case")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
