import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { FormattedText } from "@/components/FormattedProse";
import { getOrderedPosts, THOUGHTS_VAULTED } from "@/data/posts";
import { cleanInlineText, splitParagraphs } from "@/lib/prose";

interface PostPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getOrderedPosts().map((post) => ({ id: post.id }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  if (THOUGHTS_VAULTED) {
    return { title: "Thoughts Vaulted" };
  }

  const { id } = await params;
  const post = getOrderedPosts().find((item) => item.id === id);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.title,
    description: cleanInlineText(post.excerpt || post.preview) || `${post.title} — Isaac Kim`,
  };
}

export default async function PostPage({ params }: PostPageProps) {
  if (THOUGHTS_VAULTED) {
    return (
      <div className="post-sheet">
        <div className="vault-placard vault-placard--standalone">
          <span className="section-eyebrow vault-eyebrow">WIP · Thoughts Vaulted</span>
          <h1 className="vault-title">Currently between thoughts.</h1>
          <p className="vault-copy">
            <em>
              Nothing published here yet—the vault opens once a draft survives its second
              reading.
            </em>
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

  const { id } = await params;
  const posts = getOrderedPosts();
  const postIndex = posts.findIndex((item) => item.id === id);

  if (postIndex === -1) {
    notFound();
  }

  const post = posts[postIndex];
  const prevPost = postIndex > 0 ? posts[postIndex - 1] : null;
  const nextPost = postIndex < posts.length - 1 ? posts[postIndex + 1] : null;

  const blocks = Array.isArray(post.body) ? post.body : [post.body];
  const bodyNodes: ReactNode[] = [];
  let paragraphSeenInRun = false;
  let figureCounter = 0;

  blocks.forEach((block, blockIdx) => {
    if (typeof block === "string") {
      splitParagraphs(block).forEach((paraText, pIdx) => {
        const shouldIndent = paragraphSeenInRun;
        bodyNodes.push(
          <p key={`s-${blockIdx}-${pIdx}`} className={shouldIndent ? "indent" : undefined}>
            <FormattedText text={paraText} />
          </p>
        );
        paragraphSeenInRun = true;
      });
      return;
    }

    if (block.type === "paragraph") {
      splitParagraphs(block.text).forEach((paraText, pIdx) => {
        const shouldIndent =
          pIdx === 0 && typeof block.indent === "boolean"
            ? block.indent
            : paragraphSeenInRun;
        bodyNodes.push(
          <p key={`p-${blockIdx}-${pIdx}`} className={shouldIndent ? "indent" : undefined}>
            <FormattedText text={paraText} />
          </p>
        );
        paragraphSeenInRun = true;
      });
      return;
    }

    if (block.type === "figure") {
      figureCounter += 1;
      const figNum = String(figureCounter).padStart(2, "0");

      bodyNodes.push(
        <figure key={`fig-${blockIdx}`} className="post-figure">
          {block.src ? (
            <Image
              src={block.src}
              alt={block.alt || block.caption || `Figure ${figNum}`}
              width={1024}
              height={647}
              sizes="(max-width: 768px) 92vw, 700px"
              className={
                block.invert ? "project-img project-img--invert" : "project-img"
              }
            />
          ) : (
            <div className="project-placeholder" aria-hidden="true">
              <span className="project-placeholder-code">{`FIG. ${figNum}`}</span>
              <span className="project-placeholder-label">{block.caption || post.title}</span>
            </div>
          )}
          {block.caption && (
            <figcaption className="caption project-caption">{block.caption}</figcaption>
          )}
        </figure>
      );
      paragraphSeenInRun = false;
    }
  });

  const subtitleParts = [post.resolvedSubtitle, post.date].filter(Boolean);

  return (
    <div className="post-sheet">
      <div className="post-breadcrumb">
        <Link className="caption meta-link" href="/thoughts">
          ← Thoughts
        </Link>
      </div>

      <article className="post-article">
        <header className="post-header">
          {post.kicker && <div className="post-kicker">{post.kicker}</div>}
          <h1 className="post-display-title">{post.title}</h1>
          {subtitleParts.length > 0 && (
            <p className="post-subtitle">{subtitleParts.join(" · ")}</p>
          )}
          {post.tags && post.tags.length > 0 && (
            <div className="post-tags">{post.tags.join(" / ")}</div>
          )}
        </header>

        <div className="post-body">{bodyNodes}</div>
      </article>

      <hr className="rule" />

      <nav className="post-pager" aria-label="Post navigation">
        <div className="post-pager-slot">
          {prevPost ? (
            <Link className="caption meta-link" href={`/thoughts/${encodeURIComponent(prevPost.id)}`}>
              {`← ${prevPost.title}`}
            </Link>
          ) : (
            <Link className="caption meta-link" href="/thoughts">
              ← All Posts
            </Link>
          )}
        </div>
        <div className="post-pager-slot post-pager-slot--right">
          {nextPost ? (
            <Link className="caption meta-link" href={`/thoughts/${encodeURIComponent(nextPost.id)}`}>
              {`${nextPost.title} →`}
            </Link>
          ) : (
            <Link className="caption meta-link" href="/thoughts">
              All Posts ↗
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
