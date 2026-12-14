import Link from "next/link";

export default function NotFound() {
  return (
    <div className="post-sheet">
      <div className="vault-placard vault-placard--standalone">
        <span className="section-eyebrow vault-eyebrow">404 · Not Found</span>
        <h1 className="vault-title">This page does not exist.</h1>
        <p className="vault-copy">
          <em>The address may have moved or has not been written yet.</em>
        </p>
        <div className="vault-links">
          <Link className="caption meta-link" href="/front">
            ← Back to Front Page
          </Link>
        </div>
      </div>
    </div>
  );
}
