"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteFooter() {
  const pathname = usePathname();
  const isFront = pathname === "/" || pathname === "/front";
  const isPostDetail = pathname.startsWith("/thoughts/");

  return (
    <footer className="site-footer">
      <div className="footer-row">
        <div className="footer-col">
          {isFront ? (
            <span className="caption" />
          ) : isPostDetail ? (
            <Link className="caption meta-link" href="/thoughts">
              ← Back to Thoughts
            </Link>
          ) : (
            <Link className="caption meta-link" href="/front">
              ← Back to Front Page
            </Link>
          )}
        </div>
        <div className="footer-col">
          <span className="caption">© Isaac Kim</span>
        </div>
      </div>
      <hr className="rule" />
    </footer>
  );
}
