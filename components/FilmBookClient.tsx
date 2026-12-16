"use client";

import Image from "next/image";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import type {
  BookCurrentlyReading,
  BookRead,
  BookWantToRead,
  MediaEntry,
} from "@/data/movies-books";
import { splitParagraphs } from "@/lib/prose";
import { FormattedText } from "./FormattedProse";

type MediumFilter = "all" | "film" | "book";
type ReadingModalTab = "read" | "want";

const MIN_READ_YEAR = 2026;

interface FilmBookClientProps {
  entries: MediaEntry[];
  currentlyReading: BookCurrentlyReading[];
  booksRead: BookRead[];
  booksWant: BookWantToRead[];
}

export function FilmBookClient({
  entries,
  currentlyReading,
  booksRead,
  booksWant,
}: FilmBookClientProps) {
  const [filter, setFilter] = useState<MediumFilter>("all");
  const [modalTab, setModalTab] = useState<ReadingModalTab | null>(null);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const modalBodyRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const eligibleBooksRead = useMemo(
    () => booksRead.filter((book) => Number.isFinite(book.yearRead) && book.yearRead >= MIN_READ_YEAR),
    [booksRead]
  );

  const booksReadByYear = useMemo(() => {
    const grouped = new Map<number, BookRead[]>();
    for (const book of eligibleBooksRead) {
      const existing = grouped.get(book.yearRead) ?? [];
      existing.push(book);
      grouped.set(book.yearRead, existing);
    }
    return Array.from(grouped.entries()).sort(([a], [b]) => b - a);
  }, [eligibleBooksRead]);

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      if (filter === "all") return true;
      const type = entry.type.toLowerCase();
      if (filter === "film") return type === "film" || type === "movie";
      return type === filter;
    });
  }, [entries, filter]);

  const isModalOpen = modalTab !== null;

  useEffect(() => {
    if (!isModalOpen) return;

    document.body.classList.add("modal-open");
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalTab(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [isModalOpen]);

  useEffect(() => {
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }
  }, [modalTab]);

  const openModal = (tab: ReadingModalTab, trigger: HTMLElement | null) => {
    lastTriggerRef.current = trigger;
    setModalTab(tab);
  };

  const closeModal = () => {
    setModalTab(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  return (
    <>
      {/* Quiet text-only filter bar (All / Films / Books) */}
      <div className="filter-bar" role="group" aria-label="Filter by medium">
        <span className="caption meta-label">Filter</span>
        <div className="filter-options">
          {(
            [
              ["all", "All"],
              ["film", "Films"],
              ["book", "Books"],
            ] as const
          ).map(([value, label]) => {
            const isSelected = filter === value;
            return (
              <button
                key={value}
                type="button"
                className={`caption meta-link filter-btn${isSelected ? " meta-link--active" : ""}`}
                aria-pressed={isSelected}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="rule" />

      {/* Scrollable reading list popups (Books Read since 2026 & Want to Read) */}
      <div className="filter-bar" role="group" aria-label="Reading lists">
        <span className="caption meta-label">Reading Lists</span>
        <div className="filter-options">
          <button
            type="button"
            className="caption meta-link filter-btn reading-trigger"
            aria-haspopup="dialog"
            onClick={(e) => openModal("read", e.currentTarget)}
          >
            Books Read (2026–) <span className="reading-count">({eligibleBooksRead.length})</span> ↗
          </button>
          <button
            type="button"
            className="caption meta-link filter-btn reading-trigger"
            aria-haspopup="dialog"
            onClick={(e) => openModal("want", e.currentTarget)}
          >
            Want to Read <span className="reading-count">({booksWant.length})</span> ↗
          </button>
        </div>
      </div>

      <hr className="rule" />

      {/* Inline Currently Reading strip */}
      <div className="filter-bar currently-reading-bar" aria-label="Currently reading">
        <span className="caption meta-label">Currently Reading</span>
        <div className="currently-reading-list">
          {currentlyReading.length === 0 ? (
            <span className="currently-reading-empty">Between books.</span>
          ) : (
            currentlyReading.map((book, idx) => (
              <div key={`${book.title}-${idx}`} className="currently-reading-item">
                <div className="currently-reading-line">
                  <em className="currently-reading-title">{book.title}</em>
                  {book.author && (
                    <span className="caption currently-reading-author">
                      {`— ${book.author}`}
                    </span>
                  )}
                  {book.startedDate && (
                    <span className="currently-reading-meta">{`since ${book.startedDate}`}</span>
                  )}
                </div>
                {book.note && <p className="currently-reading-note">{book.note}</p>}
              </div>
            ))
          )}
        </div>
      </div>

      <hr className="rule" />

      {/* Film & Book entries */}
      <section id="media-log-list" className="projects-list" aria-label="Movies and books archive">
        {filteredEntries.length === 0 ? (
          <p className="caption projects-empty">
            {entries.length === 0
              ? "No movies or books logged yet. Add entries in data/movies-books.ts."
              : `No ${filter} entries logged yet.`}
          </p>
        ) : (
          filteredEntries.map((entry, index) => {
            const num = String(index + 1).padStart(2, "0");
            const metaParts = [entry.type, entry.year, entry.rating].filter(Boolean);
            const subLeftParts = [
              entry.creator,
              entry.tags && entry.tags.length > 0 ? entry.tags.join(" / ") : "",
            ].filter(Boolean);
            const leadParagraphs = splitParagraphs(entry.lead);
            const bodyParagraphs = splitParagraphs(entry.paragraphs);
            const hasLinks = Boolean(entry.links && entry.links.length > 0);

            return (
              <Fragment key={entry.id}>
                {index > 0 && <hr className="rule" />}
                <article id={entry.id} className="project-entry">
                  <div className="project-media">
                    <figure className="project-figure">
                      {entry.image ? (
                        <Image
                          src={entry.image}
                          alt={entry.imageAlt || entry.title}
                          width={400}
                          height={500}
                          sizes="(max-width: 768px) 220px, 245px"
                          priority={index === 0}
                          className={
                            entry.invertImage
                              ? "project-img project-img--invert"
                              : "project-img"
                          }
                        />
                      ) : (
                        <div
                          className="project-placeholder project-placeholder--media"
                          aria-hidden="true"
                        >
                          <span className="project-placeholder-code">
                            {`${entry.type.toUpperCase()} · ${num}`}
                          </span>
                          <span className="project-placeholder-label">
                            {[entry.title, entry.year].filter(Boolean).join(" · ")}
                          </span>
                        </div>
                      )}
                      <figcaption className="caption project-caption">
                        {entry.caption ||
                          `Fig. ${num} — ${entry.title}${entry.year ? ` (${entry.year})` : ""}`}
                      </figcaption>
                    </figure>
                  </div>

                  <div className="essay-col project-body">
                    <header className="project-header">
                      <div className="project-title-row">
                        <h2 className="project-title">{entry.title}</h2>
                        {metaParts.length > 0 && (
                          <span className="project-meta">{metaParts.join(" · ")}</span>
                        )}
                      </div>

                      {(subLeftParts.length > 0 || hasLinks || entry.loggedDate) && (
                        <div className="project-subbar">
                          {subLeftParts.length > 0 && (
                            <span className="project-stack">{subLeftParts.join(" — ")}</span>
                          )}
                          {(entry.loggedDate || hasLinks) && (
                            <div className="project-links">
                              {entry.loggedDate && (
                                <span className="project-meta">{`Logged ${entry.loggedDate}`}</span>
                              )}
                              {entry.links?.map((link) => (
                                <a
                                  key={`${link.label}-${link.href}`}
                                  className="caption meta-link"
                                  href={link.href}
                                  target={/^https?:\/\//i.test(link.href) ? "_blank" : undefined}
                                  rel={
                                    /^https?:\/\//i.test(link.href)
                                      ? "noopener noreferrer"
                                      : undefined
                                  }
                                >
                                  {link.label}
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </header>

                    {leadParagraphs.map((text, lIdx) => (
                      <p
                        key={lIdx}
                        className={lIdx === 0 ? "project-lead" : "project-lead para-gap"}
                      >
                        <em>{text}</em>
                      </p>
                    ))}

                    {bodyParagraphs.map((text, pIdx) => (
                      <p key={pIdx} className={pIdx === 0 ? "para-gap" : "indent"}>
                        <FormattedText text={text} />
                      </p>
                    ))}
                  </div>
                </article>
              </Fragment>
            );
          })
        )}
      </section>

      {/* Scrollable Editorial Reading List Popup */}
      {isModalOpen && (
        <div
          className="reading-modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            className="reading-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reading-modal-title"
          >
            <header className="reading-modal-header">
              <div className="reading-modal-top">
                <span className="section-eyebrow reading-modal-eyebrow">
                  {modalTab === "read" ? "Reading Log · Since 2026" : "Reading Queue"}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="caption meta-link filter-btn"
                  aria-label="Close reading list"
                  onClick={closeModal}
                >
                  Close ×
                </button>
              </div>

              <div className="reading-modal-title-row">
                <h2 id="reading-modal-title" className="reading-modal-title">
                  {modalTab === "read" ? "Books Read (2026–)" : "Want to Read"}
                </h2>
                <span className="project-meta">
                  {modalTab === "read"
                    ? `${eligibleBooksRead.length} ${eligibleBooksRead.length === 1 ? "book" : "books"}`
                    : `${booksWant.length} ${booksWant.length === 1 ? "book" : "books"}`}
                </span>
              </div>

              <div className="reading-modal-tabs" role="tablist" aria-label="Switch reading list">
                <button
                  type="button"
                  role="tab"
                  aria-selected={modalTab === "read"}
                  className={`caption meta-link filter-btn${modalTab === "read" ? " meta-link--active" : ""}`}
                  onClick={() => setModalTab("read")}
                >
                  Books Read (2026–)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={modalTab === "want"}
                  className={`caption meta-link filter-btn${modalTab === "want" ? " meta-link--active" : ""}`}
                  onClick={() => setModalTab("want")}
                >
                  Want to Read
                </button>
              </div>
            </header>

            <div ref={modalBodyRef} className="reading-modal-body" tabIndex={0}>
              {modalTab === "read" ? (
                booksReadByYear.length === 0 ? (
                  <p className="caption reading-empty">
                    No books logged for 2026 onward yet. Add entries in data/movies-books.ts.
                  </p>
                ) : (
                  booksReadByYear.map(([year, yearBooks]) => (
                    <section key={year} className="reading-year-group">
                      <div className="reading-year-heading">
                        <span className="reading-year-label">{year}</span>
                        <span className="project-meta">
                          {`${yearBooks.length} ${yearBooks.length === 1 ? "title" : "titles"}`}
                        </span>
                      </div>
                      <ol className="reading-list">
                        {yearBooks.map((book, idx) => (
                          <li key={`${year}-${book.title}-${idx}`} className="reading-item">
                            <div className="reading-item-row">
                              <div className="reading-item-main">
                                <span className="reading-item-index">
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                                <div className="reading-item-text">
                                  <span className="reading-item-title">{book.title}</span>
                                  {book.author && (
                                    <span className="caption reading-item-author">
                                      {book.author}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <span className="reading-item-meta">
                                {book.dateRead || String(year)}
                              </span>
                            </div>
                            {book.note && <p className="reading-item-note">{book.note}</p>}
                          </li>
                        ))}
                      </ol>
                    </section>
                  ))
                )
              ) : booksWant.length === 0 ? (
                <p className="caption reading-empty">
                  No books on the reading queue yet. Add entries in data/movies-books.ts.
                </p>
              ) : (
                <ol className="reading-list">
                  {booksWant.map((book, idx) => (
                    <li key={`${book.title}-${idx}`} className="reading-item">
                      <div className="reading-item-row">
                        <div className="reading-item-main">
                          <span className="reading-item-index">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <div className="reading-item-text">
                            <span className="reading-item-title">{book.title}</span>
                            {book.author && (
                              <span className="caption reading-item-author">{book.author}</span>
                            )}
                          </div>
                        </div>
                        {book.category && (
                          <span className="reading-item-meta">{book.category}</span>
                        )}
                      </div>
                      {book.note && <p className="reading-item-note">{book.note}</p>}
                    </li>
                  ))}
                </ol>
              )}
            </div>

            <footer className="reading-modal-footer">
              <span className="caption meta-label">
                {modalTab === "read"
                  ? "Logged chronologically from 2026 onward · data/movies-books.ts"
                  : "Books queued up next · data/movies-books.ts"}
              </span>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
