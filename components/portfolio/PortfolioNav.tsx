"use client";

import Link from "next/link";
import { ArrowDownToLine, BookOpenText, Command, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { portfolio } from "@/utils/portfolioContent";

export function PortfolioNav() {
  const [activeSection, setActiveSection] = useState("origin");
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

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
      { rootMargin: "-18% 0px -60% 0px", threshold: [0, 0.2, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));

    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        progressRef.current?.style.setProperty("--page-progress", String(progress));
      });
    };

    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((value) => !value);
      }
      if (event.key === "Escape") {
        setPaletteOpen(false);
        setMenuOpen(false);
      }
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("keydown", handleShortcut);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  const navigate = () => {
    setMenuOpen(false);
    setPaletteOpen(false);
  };

  return (
    <>
      <header className="journey-nav">
        <div ref={progressRef} className="journey-progress" aria-hidden="true" />
        <div className="journey-nav__inner">
          <Link href="#origin" className="journey-brand" onClick={navigate}>
            <span className="journey-brand__mark">{portfolio.person.initials}</span>
            <span>
              {portfolio.person.name}
              <small>Systems / Product / AI</small>
            </span>
          </Link>

          <nav className="journey-nav__links" aria-label="Portfolio chapters">
            {portfolio.navigation.map((item, index) => {
              const id = item.href.slice(1);
              return (
                <Link
                  href={item.href}
                  key={item.href}
                  data-active={activeSection === id}
                  aria-current={activeSection === id ? "location" : undefined}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            className="command-trigger"
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Open quick navigation"
          >
            <Command aria-hidden="true" />
            <span>Navigate</span>
            <kbd>⌘ K</kbd>
          </button>

          <Link href="/blog" className="nav-blog-cta" aria-label="Open engineering notes">
            <BookOpenText aria-hidden="true" />
            Notes
          </Link>

          <ThemeToggle />

          <button
            className="mobile-menu-trigger"
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="sr-only">Toggle navigation</span>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation">
            {portfolio.navigation.map((item, index) => (
              <Link key={item.href} href={item.href} onClick={navigate}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </Link>
            ))}
            <a href={portfolio.person.resume} target="_blank" rel="noreferrer">
              <ArrowDownToLine aria-hidden="true" />
              Résumé
            </a>
            <Link href="/blog" onClick={navigate}>
              <BookOpenText aria-hidden="true" />
              Engineering notes
            </Link>
            <ThemeToggle className="theme-toggle--mobile" />
          </nav>
        )}
      </header>

      {paletteOpen && (
        <div className="command-layer" role="presentation" onMouseDown={() => setPaletteOpen(false)}>
          <div
            className="command-palette"
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="command-palette__label">
              <Command aria-hidden="true" />
              Jump to a chapter
              <kbd>esc</kbd>
            </div>
            <div className="command-palette__options">
              {portfolio.navigation.map((item, index) => (
                <Link key={item.href} href={item.href} onClick={navigate} autoFocus={index === 0}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item.label}</strong>
                  <small>{item.href}</small>
                </Link>
              ))}
              <a href={portfolio.person.resume} target="_blank" rel="noreferrer" onClick={navigate}>
                <ArrowDownToLine aria-hidden="true" />
                <strong>Download résumé</strong>
                <small>PDF</small>
              </a>
              <Link href="/blog" onClick={navigate}>
                <BookOpenText aria-hidden="true" />
                <strong>Engineering notes</strong>
                <small>/blog</small>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
