/**
 * Renders window.MOVIES_BOOKS into #media-log-list using the same two-column
 * editorial format as Projects (media/sample2.png), plus a text-only filter
 * for All / Movies / Books.
 */
(function initMoviesBooks() {
  const container = document.getElementById("media-log-list");
  const filterButtons = Array.from(document.querySelectorAll("[data-media-filter]"));
  if (!container) return;

  const allEntries = Array.isArray(window.MOVIES_BOOKS) ? window.MOVIES_BOOKS : [];
  let activeFilter = "all";

  function renderEntries(filter) {
    container.textContent = "";

    const entries = allEntries.filter((entry) => {
      if (!entry) return false;
      if (filter === "all") return true;
      const type = String(entry.type || "").toLowerCase();
      if (filter === "film") return type === "film" || type === "movie";
      return type === filter;
    });

    if (entries.length === 0) {
      const empty = document.createElement("p");
      empty.className = "caption projects-empty";
      empty.textContent =
        allEntries.length === 0
          ? "No movies or books logged yet. Add entries in data/movies-books.js."
          : `No ${filter} entries logged yet.`;
      container.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();

    entries.forEach((entry, index) => {
      if (index > 0) {
        const divider = document.createElement("hr");
        divider.className = "rule";
        fragment.appendChild(divider);
      }

      const num = String(index + 1).padStart(2, "0");

      const article = document.createElement("article");
      article.className = "project-entry";
      if (entry.id) article.id = entry.id;

      // ---- Left column: Poster / Book Cover (or placeholder) + Caption ----
      const mediaCol = document.createElement("div");
      mediaCol.className = "project-media";

      const figure = document.createElement("figure");
      figure.className = "project-figure";

      if (entry.image) {
        const img = document.createElement("img");
        img.src = entry.image;
        img.alt = entry.imageAlt || entry.title || `Entry ${num}`;
        img.loading = index === 0 ? "eager" : "lazy";
        img.decoding = "async";
        img.className = entry.invertImage
          ? "project-img project-img--invert"
          : "project-img";
        figure.appendChild(img);
      } else {
        const placeholder = document.createElement("div");
        placeholder.className = "project-placeholder project-placeholder--media";
        placeholder.setAttribute("aria-hidden", "true");

        const code = document.createElement("span");
        code.className = "project-placeholder-code";
        code.textContent = `${String(entry.type || "ITEM").toUpperCase()} · ${num}`;

        const label = document.createElement("span");
        label.className = "project-placeholder-label";
        label.textContent = [entry.title, entry.year].filter(Boolean).join(" · ");

        placeholder.appendChild(code);
        placeholder.appendChild(label);
        figure.appendChild(placeholder);
      }

      const figcaption = document.createElement("figcaption");
      figcaption.className = "caption project-caption";
      figcaption.textContent =
        entry.caption ||
        `Fig. ${num} — ${entry.title}${entry.year ? ` (${entry.year})` : ""}`;
      figure.appendChild(figcaption);

      mediaCol.appendChild(figure);

      // ---- Right column: Title, Creator, Metadata, Italic Lead, Notes ----
      const bodyCol = document.createElement("div");
      bodyCol.className = "essay-col project-body";

      const header = document.createElement("header");
      header.className = "project-header";

      const titleRow = document.createElement("div");
      titleRow.className = "project-title-row";

      const title = document.createElement("h2");
      title.className = "project-title";
      title.textContent = entry.title || `Entry ${num}`;
      titleRow.appendChild(title);

      const metaParts = [entry.type, entry.year, entry.rating].filter(Boolean);
      if (metaParts.length > 0) {
        const meta = document.createElement("span");
        meta.className = "project-meta";
        meta.textContent = metaParts.join(" · ");
        titleRow.appendChild(meta);
      }

      header.appendChild(titleRow);

      const subLeftParts = [
        entry.creator,
        Array.isArray(entry.tags) && entry.tags.length > 0 ? entry.tags.join(" / ") : ""
      ].filter(Boolean);
      const hasLinks = Array.isArray(entry.links) && entry.links.length > 0;

      if (subLeftParts.length > 0 || hasLinks || entry.loggedDate) {
        const subBar = document.createElement("div");
        subBar.className = "project-subbar";

        if (subLeftParts.length > 0) {
          const leftMeta = document.createElement("span");
          leftMeta.className = "project-stack";
          leftMeta.textContent = subLeftParts.join(" — ");
          subBar.appendChild(leftMeta);
        }

        const rightGroup = document.createElement("div");
        rightGroup.className = "project-links";

        if (entry.loggedDate) {
          const logged = document.createElement("span");
          logged.className = "project-meta";
          logged.textContent = `Logged ${entry.loggedDate}`;
          rightGroup.appendChild(logged);
        }

        if (hasLinks) {
          entry.links.forEach((link) => {
            if (!link || !link.href || !link.label) return;
            const a = document.createElement("a");
            a.className = "caption meta-link";
            a.href = link.href;
            a.textContent = link.label;
            if (/^https?:\/\//i.test(link.href)) {
              a.target = "_blank";
              a.rel = "noopener noreferrer";
            }
            rightGroup.appendChild(a);
          });
        }

        if (rightGroup.childNodes.length > 0) {
          subBar.appendChild(rightGroup);
        }

        header.appendChild(subBar);
      }

      bodyCol.appendChild(header);

      if (entry.lead) {
        const leadP = document.createElement("p");
        leadP.className = "project-lead";
        const em = document.createElement("em");
        em.textContent = entry.lead;
        leadP.appendChild(em);
        bodyCol.appendChild(leadP);
      }

      if (Array.isArray(entry.paragraphs)) {
        entry.paragraphs.forEach((text, pIndex) => {
          if (!text) return;
          const p = document.createElement("p");
          p.className = pIndex === 0 ? "para-gap" : "indent";
          p.textContent = text;
          bodyCol.appendChild(p);
        });
      }

      article.appendChild(mediaCol);
      article.appendChild(bodyCol);
      fragment.appendChild(article);
    });

    container.appendChild(fragment);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-media-filter") || "all";
      if (next === activeFilter) return;
      activeFilter = next;

      filterButtons.forEach((b) => {
        const isSelected = b.getAttribute("data-media-filter") === activeFilter;
        b.classList.toggle("meta-link--active", isSelected);
        b.setAttribute("aria-pressed", String(isSelected));
      });

      renderEntries(activeFilter);
    });
  });

  renderEntries(activeFilter);
})();
