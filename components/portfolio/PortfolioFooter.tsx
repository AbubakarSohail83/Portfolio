import Link from "next/link";
import { ArrowUp, Rss } from "lucide-react";
import { portfolio } from "@/utils/portfolioContent";

export function PortfolioFooter() {
  return (
    <footer className="studio-footer">
      <div className="studio-shell studio-footer__inner">
        <p style={{ margin: 0 }}>
          <strong>{portfolio.person.name}</strong> · Built in Singapore
        </p>

        <div className="studio-footer__links">
          <Link href="/blog">Engineering Notes</Link>
          <a href="/feed.xml" style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
            <Rss size={14} aria-hidden="true" />
            RSS
          </a>
          <a href={portfolio.person.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={portfolio.person.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <Link href="#home" className="studio-btn studio-btn--sm studio-btn--ghost">
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
