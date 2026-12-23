import { portfolio } from "@/utils/portfolioContent";
import { SectionHeading } from "./SectionHeading";

export function ArchitectureChapter() {
  return (
    <section
      id="architecture"
      className="studio-section studio-section--tinted"
      aria-labelledby="architecture-title"
    >
      <div className="studio-shell">
        <SectionHeading
          id="architecture-title"
          chapter="Architecture"
          title="How I put systems together."
          description="Clear boundaries between UI, API contracts, domain logic, data flow, and cloud operations keep products easy to scale and debug."
        />

        <ol className="blueprint-rail">
          {portfolio.architecture.map((layer, index) => (
            <li key={layer.id} className="tactile-card blueprint-step">
              <div className="blueprint-step__num">
                <span>0{index + 1}</span>
              </div>
              <h3>{layer.label}</h3>
              <p>{layer.purpose}</p>
              <ul className="chip-list">
                {layer.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="impact-strip" aria-label="Selected production impact">
          {portfolio.impact.map((item) => (
            <article key={item.label} className="tactile-card impact-tile">
              <p className="impact-tile__val">{item.value}</p>
              <h3>{item.label}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
