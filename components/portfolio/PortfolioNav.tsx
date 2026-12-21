"use client";

import Link from "next/link";
import {
  Award,
  BookOpenText,
  CheckCircle2,
  Circle,
  Download,
  FileText,
  Gamepad2,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { portfolio } from "@/utils/portfolioContent";
import { STUDIO_STAMPS, useStudio } from "./StudioProvider";

export function PortfolioNav() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [passOpen, setPassOpen] = useState(false);
  const { stamps, scanMode, toggleScanMode } = useStudio();

  useEffect(() => {
    const sectionIds = portfolio.navigation.map(({ href }) => href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -58% 0px", threshold: [0, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setPassOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const progressPercent = Math.round((stamps.length / STUDIO_STAMPS.length) * 100);

  return (
    <div className="studio-nav-wrap">
      <div className="studio-shell">
        <header className="studio-nav">
          <Link href="#home" className="studio-brand" onClick={() => setMenuOpen(false)}>
            <span className="studio-brand__avatar">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={portfolio.person.portrait} alt={portfolio.person.name} />
            </span>
            <span className="studio-brand__text">
              <strong>{portfolio.person.name}</strong>
              <small>Google · Singapore</small>
            </span>
          </Link>

          <nav className="studio-nav__links" aria-label="Primary navigation">
            {portfolio.navigation.map((item) => {
              const id = item.href.slice(1);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={activeSection === id}
                  aria-current={activeSection === id ? "location" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/blog">Notes</Link>
          </nav>

          <div className="studio-nav__tools">
            <button
              type="button"
              className="xp-hud"
              onClick={() => setPassOpen((open) => !open)}
              aria-expanded={passOpen}
              aria-label="Open Explorer Field Pass progress"
              title="Explorer Field Pass"
            >
              <Award aria-hidden="true" />
              <span>
                {stamps.length}/{STUDIO_STAMPS.length}
              </span>
              <span className="xp-hud__bar" aria-hidden="true">
                <span style={{ width: `${progressPercent}%` }} />
              </span>
            </button>

            <button
              type="button"
              className="mode-toggle"
              data-scan={scanMode}
              onClick={toggleScanMode}
              aria-pressed={scanMode}
              title={
                scanMode
                  ? "Switch back to Playful Studio mode"
                  : "Switch to Recruiter Quick-Scan mode"
              }
            >
              {scanMode ? <Gamepad2 aria-hidden="true" /> : <FileText aria-hidden="true" />}
              <span>{scanMode ? "Play Mode" : "Quick Scan"}</span>
            </button>

            <ThemeToggle />

            <button
              type="button"
              className="nav-mobile-btn"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label="Toggle mobile menu"
            >
              {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </header>

        {menuOpen ? (
          <nav className="nav-mobile-drawer" aria-label="Mobile navigation">
            {portfolio.navigation.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/blog" onClick={() => setMenuOpen(false)}>
              Engineering Notes (/blog)
            </Link>
            <div className="nav-mobile-drawer__row">
              <a
                href={portfolio.person.resume}
                target="_blank"
                rel="noreferrer"
                className="studio-btn studio-btn--sm studio-btn--ghost"
              >
                <Download aria-hidden="true" />
                Download CV
              </a>
              <Link
                href="/blog"
                className="studio-btn studio-btn--sm studio-btn--ghost"
                onClick={() => setMenuOpen(false)}
              >
                <BookOpenText aria-hidden="true" />
                Notes
              </Link>
            </div>
          </nav>
        ) : null}
      </div>

      {passOpen && !scanMode ? (
        <div className="stamp-popover" role="dialog" aria-label="Explorer Field Pass">
          <div className="stamp-popover__head">
            <strong>Explorer Field Pass ({stamps.length}/{STUDIO_STAMPS.length})</strong>
            <button type="button" onClick={() => setPassOpen(false)} aria-label="Close field pass">
              <X size={15} />
            </button>
          </div>
          <p>
            A lighthearted way to poke around my studio. Every section is open right away—collect
            all 5 stamps if you enjoy exploring!
          </p>
          <ul className="stamp-list">
            {STUDIO_STAMPS.map((stamp) => {
              const done = stamps.includes(stamp.id);
              return (
                <li key={stamp.id} data-done={done}>
                  {done ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                  <span>
                    {stamp.label} — <small>{stamp.hint}</small>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
