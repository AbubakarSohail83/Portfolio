"use client";

import Link from "next/link";
import { BookOpenText, Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { portfolio } from "@/utils/portfolioContent";

export function PortfolioNav() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ["home", ...portfolio.navigation.map(({ href }) => href.slice(1))];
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
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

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
            <a
              href={portfolio.person.resume}
              target="_blank"
              rel="noreferrer"
              className="studio-btn studio-btn--sm studio-btn--ghost nav-cv-btn"
            >
              <Download aria-hidden="true" />
              CV
            </a>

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
              Engineering Notes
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
    </div>
  );
}
