import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { portfolio } from "@/utils/portfolioContent";

export function PortfolioFooter() {
  return (
    <footer className="portfolio-footer">
      <div className="journey-shell">
        <p>
          <span>{portfolio.person.initials}</span>
          Designed & engineered by {portfolio.person.name}
        </p>
        <Link href="/blog">Engineering notes</Link>
        <Link href="#origin">
          Back to origin
          <ArrowUp aria-hidden="true" />
        </Link>
      </div>
    </footer>
  );
}
