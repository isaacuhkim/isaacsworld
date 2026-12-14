/**
 * Renders window.POSTS into #blog-list on blog.html.
 * Image-free editorial index where each post title links to ./post.html?id=<slug>.
 */
(function renderBlogIndex() {
  const container = document.getElementById("blog-list");
  if (!container) return;

  const stage = document.getElementById("thoughts-vault-stage");
  const underlay = document.getElementById("thoughts-vault-underlay");
  const cover = document.getElementById("thoughts-vault-cover");
  const isVaulted = window.THOUGHTS_VAULTED === true;

  if (stage && underlay && cover) {
    stage.classList.toggle("is-vaulted", isVaulted);
    cover.hidden = !isVaulted;
    if (isVaulted) {
      underlay.setAttribute("aria-hidden", "true");
      underlay.setAttribute("inert", "");
    } else {
      underlay.removeAttribute("aria-hidden");
      underlay.removeAttribute("inert");
    }
  }

  const posts =
    typeof window.getOrderedPosts === "function"
      ? window.getOrderedPosts()
      : Array.isArray(window.POSTS)
        ? window.POSTS
        : [];

  if (posts.length === 0) {
    const empty = document.createElement("p");
    empty.className = "caption projects-empty";
    empty.textContent = "No posts published yet. Add entries in data/posts.js.";
    container.appendChild(empty);
    return;
  }

  function cleanProse(raw) {
    return String(raw || "").replace(/\s*\r?\n\s*/g, " ").trim();
  }

  const fragment = document.createDocumentFragment();

  posts.forEach((post, index) => {
    if (index > 0) {
      const divider = document.createElement("hr");
      divider.className = "rule";
      fragment.appendChild(divider);
    }

    const num = post.noteNumber || String(posts.length - index).padStart(2, "0");
    const subtitleText = post.resolvedSubtitle || post.subtitle || `Studio Notes ${num}`;
    const postHref = `./post.html?id=${encodeURIComponent(post.id || String(index))}`;
    const figCount = Array.isArray(post.body)
      ? post.body.filter((block) => block && typeof block === "object" && block.type === "figure").length
      : 0;

    const article = document.createElement("article");
    article.className = "blog-entry";
    if (post.id) article.id = post.id;

    // ---- Left metadata column (no images) ----
    const metaCol = document.createElement("div");
    metaCol.className = "blog-meta-col";

    const indexDate = document.createElement("div");
    indexDate.className = "blog-index-line";
    indexDate.textContent = [num, post.date].filter(Boolean).join(" · ");
    metaCol.appendChild(indexDate);

    if (subtitleText || post.category) {
      const sub = document.createElement("div");
      sub.className = "caption meta-label blog-meta-sub";
      sub.textContent = [post.category, subtitleText].filter(Boolean).join(" — ");
      metaCol.appendChild(sub);
    }

    if (Array.isArray(post.tags) && post.tags.length > 0) {
      const tags = document.createElement("div");
      tags.className = "blog-tags";
      tags.textContent = post.tags.join(" / ");
      metaCol.appendChild(tags);
    }

    if (figCount > 0) {
      const figs = document.createElement("div");
      figs.className = "blog-fig-count";
      figs.textContent = `${figCount} ${figCount === 1 ? "Fig." : "Figs."}`;
      metaCol.appendChild(figs);
    }

    // ---- Right editorial entry column (title links to post) ----
    const contentCol = document.createElement("div");
    contentCol.className = "essay-col blog-content-col";

    const heading = document.createElement("h2");
    heading.className = "blog-entry-title";

    const link = document.createElement("a");
    link.className = "blog-title-link";
    link.href = postHref;
    link.textContent = post.title || `Untitled Post ${num}`;
    heading.appendChild(link);

    contentCol.appendChild(heading);

    if (post.excerpt) {
      const excerpt = document.createElement("p");
      excerpt.className = "blog-excerpt";
      const em = document.createElement("em");
      em.textContent = cleanProse(post.excerpt);
      excerpt.appendChild(em);
      contentCol.appendChild(excerpt);
    }

    if (post.preview) {
      const preview = document.createElement("p");
      preview.className = "para-gap blog-preview";
      preview.textContent = cleanProse(post.preview);
      contentCol.appendChild(preview);
    }

    const readRow = document.createElement("div");
    readRow.className = "blog-read-row";
    const readLink = document.createElement("a");
    readLink.className = "caption meta-link";
    readLink.href = postHref;
    readLink.textContent = "Read →";
    readRow.appendChild(readLink);
    contentCol.appendChild(readRow);

    article.appendChild(metaCol);
    article.appendChild(contentCol);
    fragment.appendChild(article);
  });

  container.appendChild(fragment);
})();
