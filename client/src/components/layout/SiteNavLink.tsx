import { MouseEvent } from "react";
import { Link, useLocation } from "wouter";
import { scrollToSection } from "@/components/landing/landingUtils";
import type { PrimaryNavItem } from "@/lib/siteRoutes";

interface SiteNavLinkProps {
  item: PrimaryNavItem;
  active?: boolean;
  className?: string;
}

/** Real `<a href>` nav link; smooth-scrolls to homepage sections when already on `/`. */
export function SiteNavLink({ item, active = false, className }: SiteNavLinkProps) {
  const [location] = useLocation();
  const isHome = location === "/";

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isHome || !item.homeSectionId || !item.href.startsWith("/#")) {
      return;
    }
    event.preventDefault();
    scrollToSection(item.homeSectionId);
    window.history.replaceState(null, "", item.href);
  };

  return (
    <Link href={item.href} onClick={handleClick} className={className} aria-current={active ? "page" : undefined}>
      {item.label}
    </Link>
  );
}
