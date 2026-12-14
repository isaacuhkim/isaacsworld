/**
 * Renders window.PROJECTS into #projects-list using the two-column
 * media-left / editorial-prose-right layout from media/sample2.png.
 */
(function renderProjects() {
  const container = document.getElementById("projects-list");
  if (!container) return;

  const projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];

  function splitParagraphs(input) {
    const chunks = Array.isArray(input) ? input : typeof input === "string" ? [input] : [];
    const result = [];
    chunks.forEach((chunk) => {
      if (typeof chunk !== "string") return;
      chunk
        .trim()
        .split(/\r?\n\s*\r?\n+/)
        .forEach((para) => {
          const cleaned = para.replace(/\s*\r?\n\s*/g, " ").trim();
          if (cleaned) result.push(cleaned);
        });
    });
    return result;
  }

  function appendFormattedText(parent, rawText) {
    const parts = String(rawText || "").split(/(\*[^*]+\*)/g);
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

  if (projects.length === 0) {
    const empty = document.createElement("p");
    empty.className = "caption projects-empty";
    empty.textContent = "No projects listed yet. Add entries in data/projects.js.";
    container.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();

  projects.forEach((project, index) => {
    if (index > 0) {
      const divider = document.createElement("hr");
      divider.className = "rule";
      fragment.appendChild(divider);
    }

    const num = String(index + 1).padStart(2, "0");

    const article = document.createElement("article");
    article.className = "project-entry";
    if (project.id) article.id = project.id;

    // ---- Left column: Image (or framed placeholder) + Caption ----
    const mediaCol = document.createElement("div");
    mediaCol.className = "project-media";

    const figure = document.createElement("figure");
    figure.className = "project-figure";

    if (project.image) {
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = project.imageAlt || project.title || `Project ${num}`;
      img.loading = index === 0 ? "eager" : "lazy";
      img.decoding = "async";
      img.className = project.invertImage
        ? "project-img project-img--invert"
        : "project-img";
      figure.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "project-placeholder";
      placeholder.setAttribute("aria-hidden", "true");

      const figCode = document.createElement("span");
      figCode.className = "project-placeholder-code";
      figCode.textContent = `FIG. ${num}`;

      const figSlug = document.createElement("span");
      figSlug.className = "project-placeholder-label";
      figSlug.textContent = project.year ? `${project.title} · ${project.year}` : project.title;

      placeholder.appendChild(figCode);
      placeholder.appendChild(figSlug);
      figure.appendChild(placeholder);
    }

    const figcaption = document.createElement("figcaption");
    figcaption.className = "caption project-caption";
    figcaption.textContent =
      project.caption || `Fig. ${num} — ${project.title}${project.year ? ` (${project.year})` : ""}`;
    figure.appendChild(figcaption);

    mediaCol.appendChild(figure);

    // ---- Right column: Header, Stack/Links, Italic Lead, Prose ----
    const bodyCol = document.createElement("div");
    bodyCol.className = "essay-col project-body";

    const header = document.createElement("header");
    header.className = "project-header";

    const titleRow = document.createElement("div");
    titleRow.className = "project-title-row";

    const title = document.createElement("h2");
    title.className = "project-title";
    title.textContent = project.title || `Project ${num}`;
    titleRow.appendChild(title);

    const metaParts = [num, project.year, project.status].filter(Boolean);
    if (metaParts.length > 0) {
      const meta = document.createElement("span");
      meta.className = "project-meta";
      meta.textContent = metaParts.join(" · ");
      titleRow.appendChild(meta);
    }

    header.appendChild(titleRow);

    const hasStack = Array.isArray(project.stack) && project.stack.length > 0;
    const hasLinks = Array.isArray(project.links) && project.links.length > 0;

    if (hasStack || hasLinks) {
      const subBar = document.createElement("div");
      subBar.className = "project-subbar";

      if (hasStack) {
        const stackEl = document.createElement("span");
        stackEl.className = "project-stack";
        stackEl.textContent = project.stack.join(" / ");
        subBar.appendChild(stackEl);
      }

      if (hasLinks) {
        const linksEl = document.createElement("div");
        linksEl.className = "project-links";

        project.links.forEach((link) => {
          if (!link || !link.href || !link.label) return;
          const a = document.createElement("a");
          a.className = "caption meta-link";
          a.href = link.href;
          a.textContent = link.label;
          if (/^https?:\/\//i.test(link.href)) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
          }
          linksEl.appendChild(a);
        });

        subBar.appendChild(linksEl);
      }

      header.appendChild(subBar);
    }

    bodyCol.appendChild(header);

    const leadParagraphs = splitParagraphs(project.lead);
    leadParagraphs.forEach((text, lIndex) => {
      const leadP = document.createElement("p");
      leadP.className = lIndex === 0 ? "project-lead" : "project-lead para-gap";
      const em = document.createElement("em");
      em.textContent = text;
      leadP.appendChild(em);
      bodyCol.appendChild(leadP);
    });

    const bodyParagraphs = splitParagraphs(project.paragraphs);
    bodyParagraphs.forEach((text, pIndex) => {
      const p = document.createElement("p");
      p.className = pIndex === 0 ? "para-gap" : "indent";
      appendFormattedText(p, text);
      bodyCol.appendChild(p);
    });

    article.appendChild(mediaCol);
    article.appendChild(bodyCol);
    fragment.appendChild(article);
  });

  container.appendChild(fragment);
})();
