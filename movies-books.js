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

  /**
   * Splits a single multi-line template string (or an array of strings) into
   * clean paragraphs separated by blank lines, collapsing soft line-wraps.
   */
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

  /**
   * Safely parses *italic* spans into DOM text and <em> nodes (no innerHTML).
   */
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

      const leadParagraphs = splitParagraphs(entry.lead);
      leadParagraphs.forEach((text, lIndex) => {
        const leadP = document.createElement("p");
        leadP.className = lIndex === 0 ? "project-lead" : "project-lead para-gap";
        const em = document.createElement("em");
        em.textContent = text;
        leadP.appendChild(em);
        bodyCol.appendChild(leadP);
      });

      const bodyParagraphs = splitParagraphs(entry.paragraphs);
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

  // ========================================================================
  // Scrollable Reading List Popups: Books Read (2026+) & Want to Read
  // ========================================================================
  const MIN_READ_YEAR = 2026;

  function getBookYear(book) {
    if (!book) return NaN;
    if (typeof book.yearRead === "number") return book.yearRead;
    if (typeof book.yearRead === "string" && /^\d{4}/.test(book.yearRead)) {
      return Number(book.yearRead.slice(0, 4));
    }
    if (typeof book.dateRead === "string" && /^\d{4}/.test(book.dateRead)) {
      return Number(book.dateRead.slice(0, 4));
    }
    return NaN;
  }

  const booksRead = (Array.isArray(window.BOOKS_READ) ? window.BOOKS_READ : []).filter((book) => {
    const year = getBookYear(book);
    return Number.isFinite(year) && year >= MIN_READ_YEAR;
  });

  const booksWant = (
    Array.isArray(window.BOOKS_WANT_TO_READ) ? window.BOOKS_WANT_TO_READ : []
  ).filter(Boolean);

  // Populate live counts on the Reading Lists bar
  const readCountEl = document.querySelector('[data-reading-count="read"]');
  const wantCountEl = document.querySelector('[data-reading-count="want"]');
  if (readCountEl) readCountEl.textContent = `(${booksRead.length})`;
  if (wantCountEl) wantCountEl.textContent = `(${booksWant.length})`;

  const backdrop = document.getElementById("reading-modal-backdrop");
  const closeBtn = document.getElementById("reading-modal-close");
  const eyebrowEl = document.getElementById("reading-modal-eyebrow");
  const titleEl = document.getElementById("reading-modal-title");
  const totalEl = document.getElementById("reading-modal-total");
  const bodyEl = document.getElementById("reading-modal-body");
  const footnoteEl = document.getElementById("reading-modal-footnote");
  const openTriggers = Array.from(document.querySelectorAll("[data-reading-open]"));
  const modalTabs = Array.from(document.querySelectorAll("[data-reading-tab]"));

  if (!backdrop || !bodyEl) return;

  let activeModalList = "read";
  let lastTrigger = null;

  function buildReadingRow(indexLabel, titleText, authorText, rightMeta, noteText) {
    const li = document.createElement("li");
    li.className = "reading-item";

    const mainRow = document.createElement("div");
    mainRow.className = "reading-item-row";

    const left = document.createElement("div");
    left.className = "reading-item-main";

    const num = document.createElement("span");
    num.className = "reading-item-index";
    num.textContent = indexLabel;

    const info = document.createElement("div");
    info.className = "reading-item-text";

    const title = document.createElement("span");
    title.className = "reading-item-title";
    title.textContent = titleText || "Untitled";
    info.appendChild(title);

    if (authorText) {
      const author = document.createElement("span");
      author.className = "caption reading-item-author";
      author.textContent = authorText;
      info.appendChild(author);
    }

    left.appendChild(num);
    left.appendChild(info);
    mainRow.appendChild(left);

    if (rightMeta) {
      const meta = document.createElement("span");
      meta.className = "reading-item-meta";
      meta.textContent = rightMeta;
      mainRow.appendChild(meta);
    }

    li.appendChild(mainRow);

    if (noteText) {
      const note = document.createElement("p");
      note.className = "reading-item-note";
      note.textContent = noteText;
      li.appendChild(note);
    }

    return li;
  }

  function renderReadingModal(listType) {
    activeModalList = listType;
    bodyEl.textContent = "";
    bodyEl.scrollTop = 0;

    modalTabs.forEach((tab) => {
      const isSelected = tab.getAttribute("data-reading-tab") === listType;
      tab.classList.toggle("meta-link--active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    if (listType === "read") {
      if (eyebrowEl) eyebrowEl.textContent = "Reading Log · Since 2026";
      if (titleEl) titleEl.textContent = "Books Read (2026–)";
      if (totalEl) {
        totalEl.textContent = `${booksRead.length} ${booksRead.length === 1 ? "book" : "books"}`;
      }
      if (footnoteEl) {
        footnoteEl.textContent = "Logged chronologically from 2026 onward · data/movies-books.js";
      }

      if (booksRead.length === 0) {
        const empty = document.createElement("p");
        empty.className = "caption reading-empty";
        empty.textContent = "No books logged for 2026 onward yet. Add entries in data/movies-books.js.";
        bodyEl.appendChild(empty);
        return;
      }

      // Group books by yearRead (descending: 2027, 2026, ...)
      const byYear = new Map();
      booksRead.forEach((book) => {
        const year = getBookYear(book);
        if (!byYear.has(year)) byYear.set(year, []);
        byYear.get(year).push(book);
      });

      const years = Array.from(byYear.keys()).sort((a, b) => b - a);
      const fragment = document.createDocumentFragment();

      years.forEach((year) => {
        const yearBooks = byYear.get(year);

        const group = document.createElement("section");
        group.className = "reading-year-group";

        const heading = document.createElement("div");
        heading.className = "reading-year-heading";

        const yearLabel = document.createElement("span");
        yearLabel.className = "reading-year-label";
        yearLabel.textContent = String(year);

        const yearCount = document.createElement("span");
        yearCount.className = "project-meta";
        yearCount.textContent = `${yearBooks.length} ${yearBooks.length === 1 ? "title" : "titles"}`;

        heading.appendChild(yearLabel);
        heading.appendChild(yearCount);
        group.appendChild(heading);

        const ul = document.createElement("ol");
        ul.className = "reading-list";

        yearBooks.forEach((book, idx) => {
          const num = String(idx + 1).padStart(2, "0");
          const rightMeta = book.dateRead || String(year);
          ul.appendChild(buildReadingRow(num, book.title, book.author, rightMeta, book.note));
        });

        group.appendChild(ul);
        fragment.appendChild(group);
      });

      bodyEl.appendChild(fragment);
      return;
    }

    // ---- Want to Read ----
    if (eyebrowEl) eyebrowEl.textContent = "Reading Queue";
    if (titleEl) titleEl.textContent = "Want to Read";
    if (totalEl) {
      totalEl.textContent = `${booksWant.length} ${booksWant.length === 1 ? "book" : "books"}`;
    }
    if (footnoteEl) {
      footnoteEl.textContent = "Books queued up next · data/movies-books.js";
    }

    if (booksWant.length === 0) {
      const empty = document.createElement("p");
      empty.className = "caption reading-empty";
      empty.textContent = "No books on the reading queue yet. Add entries in data/movies-books.js.";
      bodyEl.appendChild(empty);
      return;
    }

    const ul = document.createElement("ol");
    ul.className = "reading-list";

    booksWant.forEach((book, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      ul.appendChild(buildReadingRow(num, book.title, book.author, book.category, book.note));
    });

    bodyEl.appendChild(ul);
  }

  function openModal(listType, triggerEl) {
    lastTrigger = triggerEl || document.activeElement;
    renderReadingModal(listType);
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  openTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-reading-open") || "read";
      openModal(type, btn);
    });
  });

  modalTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const type = tab.getAttribute("data-reading-tab") || "read";
      if (type !== activeModalList) {
        renderReadingModal(type);
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !backdrop.hidden) {
      closeModal();
    }
  });
})();
