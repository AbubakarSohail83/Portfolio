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
import { useEffect, useRef, useState, type FormEvent } from "react";
import { portfolio } from "@/utils/portfolioContent";
import { SectionHeading } from "./SectionHeading";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      render: (
        container: HTMLElement,
        params: {
          sitekey: string;
          theme?: "light" | "dark";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";

export function AboutContactChapter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const recaptchaContainerRef = useRef<HTMLDivElement>(null);
  const recaptchaWidgetIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY) return;

    let cancelled = false;

    const renderWidget = () => {
      if (cancelled || !recaptchaContainerRef.current || !window.grecaptcha) return;
      if (recaptchaWidgetIdRef.current !== null) return;

      window.grecaptcha.ready(() => {
        if (cancelled || !recaptchaContainerRef.current || recaptchaWidgetIdRef.current !== null) {
          return;
        }
        const currentTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
        recaptchaWidgetIdRef.current = window.grecaptcha!.render(recaptchaContainerRef.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          theme: currentTheme,
          callback: (token) => setRecaptchaToken(token),
          "expired-callback": () => setRecaptchaToken(""),
          "error-callback": () => setRecaptchaToken(""),
        });
      });
    };

    if (window.grecaptcha) {
      renderWidget();
      return () => {
        cancelled = true;
      };
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src^="https://www.google.com/recaptcha/api.js"]'
    );
    if (existingScript) {
      existingScript.addEventListener("load", renderWidget);
      return () => {
        cancelled = true;
        existingScript.removeEventListener("load", renderWidget);
      };
    }

    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = renderWidget;
    document.head.appendChild(script);

    return () => {
      cancelled = true;
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${portfolio.person.email}`;
    }
  };

  const resetRecaptcha = () => {
    setRecaptchaToken("");
    if (window.grecaptcha && recaptchaWidgetIdRef.current !== null) {
      window.grecaptcha.reset(recaptchaWidgetIdRef.current);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (RECAPTCHA_SITE_KEY && !recaptchaToken) {
      setStatus("error");
      setStatusMessage("Please complete the reCAPTCHA check before sending.");
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website, recaptchaToken }),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error || "Could not deliver right now.");
      }

      setStatus("sent");
      setStatusMessage("Message sent. Thanks for reaching out, I'll reply soon.");
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
      resetRecaptcha();
    } catch (err) {
      setStatus("error");
      setStatusMessage(
        err instanceof Error && err.message
          ? err.message
          : `Could not send right now. You can reach me directly at ${portfolio.person.email}.`
      );
      resetRecaptcha();
    }
  };

  return (
    <>
      <section className="studio-section studio-section--tinted" aria-labelledby="principles-title">
        <div className="studio-shell">
          <SectionHeading
            id="principles-title"
            chapter="Engineering Approach"
            title="Simple, observable, built to hold up."
            description="A few principles that guide how I design systems and work with teams."
          />

          <div className="about-principles-grid">
            <div className="tactile-card human-story-card">
              <p>
                My best work happens where <strong>hands-on software engineering</strong> meets{" "}
                <strong>customer and business context</strong>. At{" "}
                <strong>Google Singapore</strong>, I pitch and architect scalable partner
                solutions, build custom AI pipelines, and debug apps across Java, Android, iOS, and
                Unity alongside Core Engineering, Product, and Sales.
              </p>
              <p>
                Before Google, I engineered SAP S/4HANA integration layers in Java and Micronaut,
                and spent three years building multi-tenant SaaS backends, GraphQL APIs, and
                FastAPI LLM services. I enjoy collaborating with distributed teams across
                Asia-Pacific, the UK, Europe, and the US.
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
              Singapore
            </span>

            <h2 id="contact-title">Get in touch.</h2>

            <p>
              Happy to chat about systems architecture, applied AI, partner engineering, or
              interesting technical problems.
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
                    {copied ? "Email copied" : portfolio.person.email}
                    <small>{copied ? "Copied to clipboard" : "Click to copy"}</small>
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
                    <small>Experience &amp; posts</small>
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
                    <small>Repositories &amp; code</small>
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
                    <small>PDF</small>
                  </span>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="tactile-card contact-form-card">
            <h3
              style={{
                margin: "0 0 0.35rem",
                fontFamily: "var(--font-display)",
                fontSize: "1.45rem",
                fontWeight: 800,
              }}
            >
              Send a message
            </h3>
            <p style={{ margin: "0 0 1.25rem", fontSize: "0.9rem", color: "var(--copy)" }}>
              Drop a quick note and I&apos;ll get back to you.
            </p>

            <form className="studio-form" onSubmit={handleSubmit}>
              {/* Hidden honeypot field */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "-9999px",
                  width: "1px",
                  height: "1px",
                  overflow: "hidden",
                }}
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>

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
                  placeholder="What are you working on?"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                />
              </div>

              {RECAPTCHA_SITE_KEY ? (
                <div ref={recaptchaContainerRef} style={{ minHeight: "78px" }} />
              ) : null}

              <button
                type="submit"
                className="studio-btn studio-btn--primary"
                disabled={
                  status === "sending" ||
                  !name.trim() ||
                  !email.trim() ||
                  !message.trim() ||
                  (Boolean(RECAPTCHA_SITE_KEY) && !recaptchaToken)
                }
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
