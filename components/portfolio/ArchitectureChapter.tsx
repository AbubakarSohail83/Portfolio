import { ArrowRight, Radar } from "lucide-react";
import { portfolio } from "@/utils/portfolioContent";
import { SectionHeading } from "./SectionHeading";

export function ArchitectureChapter() {
  return (
    <section id="systems" className="systems-chapter chapter" aria-labelledby="systems-title">
      <div className="journey-shell">
        <SectionHeading
          id="systems-title"
          chapter="Chapter 03 / Systems thinking"
          title="Architecture is a chain of promises."
          description="Each layer has one job: protect the layer behind it from accidental complexity while keeping the whole path observable."
        />

        <div className="architecture-board">
          <div className="architecture-board__topline">
            <span>
              <Radar aria-hidden="true" />
              Reference flow / production product
            </span>
            <span>Request → response → signal</span>
          </div>

          <ol className="architecture-flow">
            {portfolio.architecture.map((layer, index) => (
              <li key={layer.id}>
                <div className="architecture-flow__sequence">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {index < portfolio.architecture.length - 1 ? (
                    <ArrowRight aria-hidden="true" />
                  ) : null}
                </div>
                <div className="architecture-layer">
                  <h3>{layer.label}</h3>
                  <p>{layer.purpose}</p>
                  <ul aria-label={`${layer.label} technologies`}>
                    {layer.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <div className="architecture-observability">
            <span>Cross-cutting signal</span>
            <p>
              Prometheus · Grafana · Datadog · structured logs · traces · deployment health
            </p>
          </div>
        </div>

        <div className="systems-explanation">
          <p>How I use the stack</p>
          <div>
            <span>AI / RAG systems</span>
            <p>
              Retrieval, evaluation, fallbacks, human-readable outputs, and cost are designed as
              product concerns—not added after the model works.
            </p>
          </div>
          <div>
            <span>Async processing</span>
            <p>
              Queues and events absorb variable work while idempotency, retries, and visibility
              keep failures safe to operate.
            </p>
          </div>
          <div>
            <span>Cloud infrastructure</span>
            <p>
              Containers, infrastructure as code, and CI/CD turn delivery into a repeatable system
              instead of a collection of heroic steps.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
