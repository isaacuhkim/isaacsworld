"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DigitalClock } from "./DigitalClock";

const NAV_ITEMS = [
  { label: "About Me", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Thoughts", href: "/thoughts" },
  { label: "Film / Book", href: "/film-book" },
] as const;

const CONTACT_ITEMS = [
  { label: "Email", href: "mailto:uihyeon.kim03@gmail.com" },
  { label: "LinkedIn ↗", href: "https://www.linkedin.com/in/isaacuhk/" },
  { label: "GitHub ↗", href: "https://github.com/isaacuhkim" },
  { label: "IG ↗", href: "https://www.instagram.com/isaac.kim03/" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const isFront = pathname === "/" || pathname === "/front";

  return (
    <header className="site-header" aria-label="Site header">
      <hr className="rule" />

      <div className="meta-row meta-row--masthead">
        <div className="meta-col">
          {isFront ? (
            <h1 className="site-name">
              <Link className="site-name-link" href="/front">
                Isaac Kim
              </Link>
            </h1>
          ) : (
            <div className="site-name">
              <Link className="site-name-link" href="/front">
                Isaac Kim
              </Link>
            </div>
          )}
        </div>
        <div className="meta-col">
          <span className="caption">Thought Projects Life</span>
        </div>
        <div className="meta-col meta-col--right">
          <DigitalClock />
        </div>
      </div>

      <hr className="rule" />

      <div className="meta-row">
        <div className="meta-col">
          <span className="caption meta-label">Contact Infos</span>
        </div>
        <div className="meta-col meta-col--span2 nav-tabs">
          {CONTACT_ITEMS.map((item) => (
            <a
              key={item.label}
              className="caption meta-link"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <hr className="rule" />

      <nav className="meta-row meta-row--nav" aria-label="Pages">
        <div className="meta-col">
          <span className="caption meta-label">Pages</span>
        </div>
        <div className="meta-col meta-col--span2 nav-tabs">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href === "/thoughts" && pathname.startsWith("/thoughts/"));

            return (
              <Link
                key={item.href}
                className={`caption meta-link${isActive ? " meta-link--active" : ""}`}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      <hr className="rule" />
    </header>
  );
}
