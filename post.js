/**
 * Renders a single post from window.POSTS based on ?id=<slug>
 * using the editorial reading sheet format from media/sample3.png,
 * with support for inline *italic* passages and optional figure blocks.
 */
(function renderPost() {
  const articleEl = document.getElementById("post-article");
  const navEl = document.getElementById("post-pager");
  if (!articleEl) return;

  if (window.THOUGHTS_VAULTED === true) {
    document.title = "Thoughts Vaulted — Isaac Kim";
    const vaulted = document.createElement("div");
    vaulted.className = "vault-placard vault-placard--standalone";

    const eyebrow = document.createElement("span");
    eyebrow.className = "section-eyebrow vault-eyebrow";
    eyebrow.textContent = "WIP · Thoughts Vaulted";

    const h1 = document.createElement("h1");
    h1.className = "vault-title";
    h1.textContent = "Currently between thoughts.";

    const p = document.createElement("p");
    p.className = "vault-copy";
    const em = document.createElement("em");
    em.textContent =
      "Nothing published here yet—the vault opens once a draft survives its second reading.";
    p.appendChild(em);

    const back = document.createElement("a");
    back.className = "caption meta-link";
    back.href = "./index.html";
    back.textContent = "← Back to Front Page";

    vaulted.appendChild(eyebrow);
    vaulted.appendChild(h1);
    vaulted.appendChild(p);
    vaulted.appendChild(back);
    articleEl.appendChild(vaulted);
    return;
  }

  const posts =
    typeof window.getOrderedPosts === "function"
      ? window.getOrderedPosts()
      : Array.isArray(window.POSTS)
        ? window.POSTS
        : [];
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");

  let postIndex = -1;
  if (requestedId) {
    postIndex = posts.findIndex((item) => item && item.id === requestedId);
  } else if (posts.length > 0) {
    postIndex = 0;
  }

  if (postIndex === -1) {
    document.title = "Post Not Found — Isaac Kim";
    const missing = document.createElement("div");
    missing.className = "post-missing";

    const h1 = document.createElement("h1");
    h1.className = "post-display-title";
    h1.textContent = "Post Not Found";

    const p = document.createElement("p");
    p.className = "caption";
    p.textContent = "This entry could not be found in data/posts.js.";

    const back = document.createElement("a");
    back.className = "caption meta-link";
    back.href = "./blog.html";
    back.textContent = "← Return to Thoughts";

    missing.appendChild(h1);
    missing.appendChild(p);
    missing.appendChild(back);
    articleEl.appendChild(missing);
    return;
  }

  const post = posts[postIndex];
  document.title = `${post.title} — Isaac Kim`;

  function splitParagraphs(rawText) {
    if (typeof rawText !== "string") return [];
    return rawText
      .trim()
      .split(/\r?\n\s*\r?\n+/)
      .map((para) => para.replace(/\s*\r?\n\s*/g, " ").trim())
      .filter(Boolean);
  }

  /**
   * Safely parses *italic* spans into DOM text and <em> nodes (no innerHTML).
   */
  function appendFormattedText(parent, rawText) {
    const text = String(rawText || "");
    const parts = text.split(/(\*[^*]+\*)/g);
    parts.forEach((part) => {
      if (!part) return;
      if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
        const em = document.createElement("em");
        em.textContent = part.slice(1, -1);
        parent.appendChild(em);
      } else {
        parent.appendChild(document.createTextNode(part));
      }
    });
  }

  // ---- Header band (mirrors sample3.png: grand serif title + subtitle) ----
  const header = document.createElement("header");
  header.className = "post-header";

  if (post.kicker) {
    const kicker = document.createElement("div");
    kicker.className = "post-kicker";
    kicker.textContent = post.kicker;
    header.appendChild(kicker);
  }

  const title = document.createElement("h1");
  title.className = "post-display-title";
  title.textContent = post.title;
  header.appendChild(title);

  const fallbackNum = String(posts.length - postIndex).padStart(2, "0");
  const resolvedSubtitle =
    post.resolvedSubtitle || post.subtitle || `Studio Notes ${fallbackNum}`;
  const subtitleParts = [resolvedSubtitle, post.date].filter(Boolean);
  if (subtitleParts.length > 0) {
    const subtitle = document.createElement("p");
    subtitle.className = "post-subtitle";
    subtitle.textContent = subtitleParts.join(" · ");
    header.appendChild(subtitle);
  }

  if (Array.isArray(post.tags) && post.tags.length > 0) {
    const tags = document.createElement("div");
    tags.className = "post-tags";
    tags.textContent = post.tags.join(" / ");
    header.appendChild(tags);
  }

  articleEl.appendChild(header);

  // ---- Essay Body (paragraphs + optional figures) ----
  const body = document.createElement("div");
  body.className = "post-body";

  const blocks = Array.isArray(post.body)
    ? post.body
    : typeof post.body === "string"
      ? [post.body]
      : [];
  let paragraphSeenInRun = false;
  let figureCounter = 0;

  blocks.forEach((block) => {
    if (typeof block === "string") {
      splitParagraphs(block).forEach((paraText) => {
        const p = document.createElement("p");
        if (paragraphSeenInRun) {
          p.className = "indent";
        }
        appendFormattedText(p, paraText);
        body.appendChild(p);
        paragraphSeenInRun = true;
      });
      return;
    }

    if (!block || typeof block !== "object") return;

    if (block.type === "paragraph") {
      splitParagraphs(block.text).forEach((paraText, idx) => {
        const p = document.createElement("p");
        const shouldIndent =
          idx === 0 && typeof block.indent === "boolean"
            ? block.indent
            : paragraphSeenInRun;
        if (shouldIndent) p.className = "indent";
        appendFormattedText(p, paraText);
        body.appendChild(p);
        paragraphSeenInRun = true;
      });
      return;
    }

    if (block.type === "figure") {
      figureCounter += 1;
      const figNum = String(figureCounter).padStart(2, "0");

      const figure = document.createElement("figure");
      figure.className = "post-figure";

      if (block.src) {
        const img = document.createElement("img");
        img.src = block.src;
        img.alt = block.alt || block.caption || `Figure ${figNum}`;
        img.loading = "lazy";
        img.decoding = "async";
        img.className = block.invert
          ? "project-img project-img--invert"
          : "project-img";
        figure.appendChild(img);
      } else {
        const placeholder = document.createElement("div");
        placeholder.className = "project-placeholder";
        placeholder.setAttribute("aria-hidden", "true");

        const code = document.createElement("span");
        code.className = "project-placeholder-code";
        code.textContent = `FIG. ${figNum}`;

        const label = document.createElement("span");
        label.className = "project-placeholder-label";
        label.textContent = block.caption || post.title;

        placeholder.appendChild(code);
        placeholder.appendChild(label);
        figure.appendChild(placeholder);
      }

      if (block.caption) {
        const figcaption = document.createElement("figcaption");
        figcaption.className = "caption project-caption";
        figcaption.textContent = block.caption;
        figure.appendChild(figcaption);
      }

      body.appendChild(figure);
      // Reset indent right after a figure so the next paragraph starts flush
      paragraphSeenInRun = false;
    }
  });

  articleEl.appendChild(body);

  // ---- Previous / All / Next Post Pager ----
  if (navEl) {
    const prevPost = postIndex > 0 ? posts[postIndex - 1] : null;
    const nextPost = postIndex < posts.length - 1 ? posts[postIndex + 1] : null;

    const leftSlot = document.createElement("div");
    leftSlot.className = "post-pager-slot";
    if (prevPost) {
      const a = document.createElement("a");
      a.className = "caption meta-link";
      a.href = `./post.html?id=${encodeURIComponent(prevPost.id)}`;
      a.textContent = `← ${prevPost.title}`;
      leftSlot.appendChild(a);
    } else {
      const a = document.createElement("a");
      a.className = "caption meta-link";
      a.href = "./blog.html";
      a.textContent = "← All Posts";
      leftSlot.appendChild(a);
    }

    const rightSlot = document.createElement("div");
    rightSlot.className = "post-pager-slot post-pager-slot--right";
    if (nextPost) {
      const a = document.createElement("a");
      a.className = "caption meta-link";
      a.href = `./post.html?id=${encodeURIComponent(nextPost.id)}`;
      a.textContent = `${nextPost.title} →`;
      rightSlot.appendChild(a);
    } else {
      const a = document.createElement("a");
      a.className = "caption meta-link";
      a.href = "./blog.html";
      a.textContent = "All Posts ↗";
      rightSlot.appendChild(a);
    }

    navEl.appendChild(leftSlot);
    navEl.appendChild(rightSlot);
  }
})();
