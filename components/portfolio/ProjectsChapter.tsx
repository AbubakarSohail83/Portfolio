import { ArrowUpRight, ChevronDown, GitBranch } from "lucide-react";
import { portfolio, type PortfolioProject } from "@/utils/portfolioContent";
import { SectionHeading } from "./SectionHeading";

function ProjectMission({
  project,
  featured = false,
}: {
  project: PortfolioProject;
  featured?: boolean;
}) {
  return (
    <article className="project-mission" data-featured={featured}>
      <div className="project-mission__visual" aria-hidden="true">
        <span className="project-mission__index">{project.id}</span>
        <div className="project-mission__diagram">
          <i />
          <i />
          <i />
          <i />
          <span>{project.title.slice(0, 2).toUpperCase()}</span>
        </div>
        <span className="project-mission__category">{project.category}</span>
      </div>

      <div className="project-mission__content">
        <div className="project-mission__heading">
          <div>
            <p>Completed mission / {project.category}</p>
            <h3>{project.title}</h3>
          </div>
          {"link" in project && project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${project.title} website`}
            >
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <p className="project-mission__description">{project.description}</p>

        <div className="project-mission__problem">
          <span className="detail-label">Problem</span>
          <p>{project.problem}</p>
        </div>

        <details className="system-notes">
          <summary>
            <GitBranch aria-hidden="true" />
            Open system notes
            <ChevronDown aria-hidden="true" />
          </summary>
          <div className="system-notes__grid">
            <div>
              <span className="detail-label">Architecture</span>
              <p>{project.architecture}</p>
            </div>
            <div>
              <span className="detail-label">Decision</span>
              <p>{project.decisions}</p>
            </div>
            <div>
              <span className="detail-label">Trade-off</span>
              <p>{project.tradeoff}</p>
            </div>
          </div>
        </details>

        <div className="project-mission__footer">
          <p>
            <span>Impact</span>
            {project.impact}
          </p>
          <ul aria-label={`${project.title} technology stack`}>
            {project.stack.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function ProjectsChapter() {
  return (
    <section id="missions" className="missions-chapter chapter" aria-labelledby="missions-title">
      <div className="journey-shell">
        <SectionHeading
          id="missions-title"
          chapter="Chapter 02 / Selected missions"
          title="Systems with a reason to exist."
          description="A small set of product stories: the constraint, the architecture, the decision, and the result. No technology theatre."
        />

        <div className="project-missions">
          {portfolio.projects.map((project, index) => (
            <ProjectMission key={project.title} project={project} featured={index < 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
