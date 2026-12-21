"use client";

import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { portfolio } from "@/utils/portfolioContent";
import { SectionHeading } from "./SectionHeading";
import { useStudio } from "./StudioProvider";

export function AboutContactChapter() {
  const { unlockStamp } = useStudio();
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.person.email);
      setCopied(true);
      unlockStamp("connect");
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${portfolio.person.email}`;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) {
        throw new Error("Could not deliver right now");
      }

      setStatus("sent");
      setStatusMessage("Message sent! Thanks for reaching out — I'll reply soon.");
      setName("");
      setEmail("");
      setMessage("");
      unlockStamp("connect");
    } catch {
      setStatus("error");
      setStatusMessage(
        `Email relay isn't active here — you can reach me directly at ${portfolio.person.email}.`
      );
    }
  };

  return (
    <>
      <section className="studio-section studio-section--tinted" aria-labelledby="principles-title">
        <div className="studio-shell">
          <SectionHeading
            id="principles-title"
            chapter="How I Work"
            title="Pragmatic code, human conversations."
            description="Good systems fail if nobody understands them or enjoys maintaining them. A few simple habits I try to bring to every team."
          />

          <div className="about-principles-grid">
            <div className="tactile-card human-story-card">
              <p>
                I like working where <strong>hands-on engineering</strong> meets{" "}
                <strong>real business problems</strong>. Whether I&apos;m automating ad workflows at{" "}
                <strong>Google Singapore</strong>, wiring up an SAP S/4HANA integration, or shipping
                an LLM analytics pipeline, the goal is always the same: build something reliable
                that teams can actually trust.
              </p>
              <p>
                I&apos;m equally comfortable debugging a slow SQL query and walking non-technical
                stakeholders through an architecture trade-off. Based in{" "}
                <strong>Singapore</strong>, I enjoy collaborating with distributed teams across
                Asia-Pacific, the UK, Europe, and beyond.
              </p>
            </div>

            <div className="principles-stack">
              {portfolio.principles.map((principle) => (
                <article key={principle.number} className="tactile-card principle-tile">
                  <span className="principle-tile__num">{principle.number}</span>
                  <div>
                    <h3>{principle.title}</h3>
                    <p>{principle.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="studio-section" aria-labelledby="contact-title">
        <div className="studio-shell contact-grid-layout">
          <div className="tactile-card contact-info-card">
            <span className="studio-pill studio-pill--emerald">
              <span className="pulse-dot" aria-hidden="true" />
              Based in Singapore
            </span>

            <h2 id="contact-title">Let&apos;s build something thoughtful.</h2>

            <p>
              Always up for a good conversation about AI systems, solutions architecture, complex
              integrations, or interesting engineering problems.
            </p>

            <div className="contact-action-stack">
              <button type="button" className="contact-row-link" onClick={copyEmail}>
                <span className="contact-row-link__left">
                  {copied ? (
                    <Check size={18} color="var(--emerald)" />
                  ) : (
                    <Mail size={18} color="var(--coral)" />
                  )}
                  <span style={{ textAlign: "left" }}>
                    {copied ? "Email copied!" : portfolio.person.email}
                    <small>{copied ? "Ready to paste" : "Click to copy"}</small>
                  </span>
                </span>
                <Copy size={16} aria-hidden="true" />
              </button>

              <a
                href={portfolio.person.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-row-link"
              >
                <span className="contact-row-link__left">
                  <Linkedin size={18} color="var(--cobalt)" aria-hidden="true" />
                  <span>
                    LinkedIn
                    <small>Notes, career log &amp; DMs</small>
                  </span>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>

              <a
                href={portfolio.person.github}
                target="_blank"
                rel="noreferrer"
                className="contact-row-link"
              >
                <span className="contact-row-link__left">
                  <Github size={18} aria-hidden="true" />
                  <span>
                    GitHub
                    <small>Code &amp; side projects</small>
                  </span>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>

              <a
                href={portfolio.person.resume}
                target="_blank"
                rel="noreferrer"
                className="contact-row-link"
              >
                <span className="contact-row-link__left">
                  <Download size={18} color="var(--emerald)" aria-hidden="true" />
                  <span>
                    Download CV
                    <small>PDF summary</small>
                  </span>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="tactile-card contact-form-card">
            <span className="studio-pill studio-pill--coral" style={{ marginBottom: "0.9rem" }}>
              Say hi
            </span>
            <h3
              style={{
                margin: "0 0 0.35rem",
                fontFamily: "var(--font-display)",
                fontSize: "1.45rem",
                fontWeight: 800,
              }}
            >
              Send a quick note
            </h3>
            <p style={{ margin: "0 0 1.25rem", fontSize: "0.9rem", color: "var(--copy)" }}>
              Tell me what you&apos;re working on or just say hello.
            </p>

            <form className="studio-form" onSubmit={handleSubmit}>
              <div className="studio-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </div>

              <div className="studio-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>

              <div className="studio-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="What's on your mind?"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="studio-btn studio-btn--primary"
                disabled={status === "sending"}
              >
                <Send size={16} aria-hidden="true" />
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              {status === "sent" ? (
                <div className="studio-form-status studio-form-status--ok" role="status">
                  {statusMessage}
                </div>
              ) : null}

              {status === "error" ? (
                <div className="studio-form-status studio-form-status--err" role="alert">
                  {statusMessage}{" "}
                  <a
                    href={`mailto:${portfolio.person.email}?subject=${encodeURIComponent(
                      `Hello from ${name || "Portfolio"}`
                    )}&body=${encodeURIComponent(message)}`}
                    style={{ textDecoration: "underline" }}
                  >
                    Open in Mail →
                  </a>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
