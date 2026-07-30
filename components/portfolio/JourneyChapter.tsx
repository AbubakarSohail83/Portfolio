import { ChevronDown, MapPin } from "lucide-react";
import { portfolio } from "@/utils/portfolioContent";
import { SectionHeading } from "./SectionHeading";

export function JourneyChapter() {
  return (
    <section id="journey" className="journey-chapter chapter" aria-labelledby="journey-title">
      <div className="journey-shell">
        <SectionHeading
          id="journey-title"
          chapter="Chapter 01 / Career route"
          title="Built through ownership."
          description="The route from end-to-end client delivery to leading production work across multi-tenant platforms, AI pipelines, and international product teams."
        />

        <div className="career-route">
          <div className="career-route__rail" aria-hidden="true">
            <span>2020</span>
            <span>Now</span>
          </div>
          <div className="career-route__stages">
            {portfolio.experience.map((experience, index) => (
              <details className="career-stage" key={experience.company} open={index === 0}>
                <summary>
                  <span className="career-stage__node" aria-hidden="true">
                    {experience.sequence}
                  </span>
                  <span className="career-stage__identity">
                    <small>{experience.period}</small>
                    <strong>{experience.role}</strong>
                    <span>
                      {experience.company}
                      <i>·</i>
                      <MapPin aria-hidden="true" />
                      {experience.location}
                    </span>
                  </span>
                  <span className="career-stage__result">{experience.result}</span>
                  <ChevronDown className="career-stage__chevron" aria-hidden="true" />
                </summary>

                <div className="career-stage__details">
                  <div>
                    <span className="detail-label">The challenge</span>
                    <p>{experience.challenge}</p>
                  </div>
                  <div>
                    <span className="detail-label">What I built</span>
                    <p>{experience.built}</p>
                  </div>
                  <div>
                    <span className="detail-label">Leadership signal</span>
                    <p>{experience.leadership}</p>
                  </div>
                  <ul aria-label={`${experience.company} technologies`}>
                    {experience.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
