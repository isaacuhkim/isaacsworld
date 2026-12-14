import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { countPostFigures, getOrderedPosts, THOUGHTS_VAULTED } from "@/data/posts";
import { cleanInlineText } from "@/lib/prose";

export const metadata: Metadata = {
  title: "Thoughts",
  description: "Essays, studio notes, and thoughts by Isaac Kim.",
};

export default function ThoughtsPage() {
  const posts = getOrderedPosts();

  const content = (
    <>
      <section className="display-hero" aria-label="Page title">
        <h1 className="display-title">Thoughts</h1>
      </section>

      <hr className="rule" />

      <section id="blog-list" className="blog-list" aria-label="Posts">
        {posts.length === 0 ? (
          <p className="caption projects-empty">
            No posts published yet. Add entries in data/posts.ts.
          </p>
        ) : (
          posts.map((post, index) => {
            const postHref = `/thoughts/${encodeURIComponent(post.id)}`;
            const figCount = countPostFigures(post.body);

            return (
              <Fragment key={post.id}>
                {index > 0 && <hr className="rule" />}
                <article id={post.id} className="blog-entry">
                  <div className="blog-meta-col">
                    <div className="blog-index-line">
                      {[post.noteNumber, post.date].filter(Boolean).join(" · ")}
                    </div>
                    {(post.category || post.resolvedSubtitle) && (
                      <div className="caption meta-label blog-meta-sub">
                        {[post.category, post.resolvedSubtitle].filter(Boolean).join(" — ")}
                      </div>
                    )}
                    {post.tags && post.tags.length > 0 && (
                      <div className="blog-tags">{post.tags.join(" / ")}</div>
                    )}
                    {figCount > 0 && (
                      <div className="blog-fig-count">
                        {`${figCount} ${figCount === 1 ? "Fig." : "Figs."}`}
                      </div>
                    )}
                  </div>

                  <div className="essay-col blog-content-col">
                    <h2 className="blog-entry-title">
                      <Link className="blog-title-link" href={postHref}>
                        {post.title}
                      </Link>
                    </h2>

                    {post.excerpt && (
                      <p className="blog-excerpt">
                        <em>{cleanInlineText(post.excerpt)}</em>
                      </p>
                    )}

                    {post.preview && (
                      <p className="para-gap blog-preview">{cleanInlineText(post.preview)}</p>
                    )}

                    <div className="blog-read-row">
                      <Link className="caption meta-link" href={postHref}>
                        Read →
                      </Link>
                    </div>
                  </div>
                </article>
              </Fragment>
            );
          })
        )}
      </section>
    </>
  );

  if (!THOUGHTS_VAULTED) {
    return content;
  }

  return (
    <div className="vault-stage is-vaulted">
      <div className="vault-underlay" aria-hidden="true" inert>
        {content}
      </div>

      <div
        className="vault-cover"
        role="status"
        aria-label="Thoughts section is currently vaulted"
      >
        <div className="vault-placard">
          <span className="section-eyebrow vault-eyebrow">WIP · Thoughts Vaulted</span>
          <h1 className="vault-title">Currently between thoughts.</h1>
          <p className="vault-copy">
            <em>
              Nothing published here yet—the vault opens once a draft survives its second
              reading.
            </em>
          </p>
          <div className="vault-links">
            <Link className="caption meta-link" href="/projects">
              Projects →
            </Link>
            <Link className="caption meta-link" href="/film-book">
              Film / Book →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
