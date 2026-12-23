"use client";

import { ArrowUpRight, ChevronDown, GitBranch } from "lucide-react";
import { useState } from "react";
import {
  portfolio,
  type PortfolioProject,
  type ProjectCategoryFilter,
} from "@/utils/portfolioContent";
import { SectionHeading } from "./SectionHeading";

const FILTERS: ProjectCategoryFilter[] = [
  "All",
  "AI & Agents",
  "Enterprise & Integrations",
  "Multi-Tenant SaaS",
  "Marketplaces",
];

function CaseStudyCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="tactile-card tactile-card--interactive case-card">
      <div className="case-card__head">
        <div>
          <span className="studio-pill studio-pill--coral">
            {project.id} · {project.category}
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

      <details className="case-notes">
        <summary>
          <span>
            <GitBranch size={15} aria-hidden="true" />
            Architecture &amp; trade-offs
          </span>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        <div className="case-notes__body">
          <div>
            <strong>Context</strong>
            <p>{project.problem}</p>
          </div>
          <div>
            <strong>Architecture</strong>
            <p>{project.architecture}</p>
          </div>
          <div>
            <strong>Decision</strong>
            <p>{project.decisions}</p>
          </div>
          <div>
            <strong>Trade-off</strong>
            <p>{project.tradeoff}</p>
          </div>
        </div>
      </details>

      <div className="case-card__impact">
        <div className="case-impact-bar">
          <strong>Outcome:</strong>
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
          title="Systems shipped in production."
          description="Filter by area and open any card to inspect the architecture, decisions, and trade-offs."
        />

        <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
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
            <CaseStudyCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
