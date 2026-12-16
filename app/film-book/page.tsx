import type { Metadata } from "next";
import { FilmBookClient } from "@/components/FilmBookClient";
import {
  BOOKS_READ,
  BOOKS_WANT_TO_READ,
  CURRENTLY_READING,
  MOVIES_BOOKS,
} from "@/data/movies-books";

export const metadata: Metadata = {
  title: "Film / Book",
  description: "Movies, books, and reading lists archived by Isaac Kim.",
};

export default function FilmBookPage() {
  return (
    <>
      <section className="display-hero" aria-label="Page title">
        <h1 className="display-title">Film / Book</h1>
      </section>

      <hr className="rule" />

      <FilmBookClient
        entries={MOVIES_BOOKS}
        currentlyReading={CURRENTLY_READING}
        booksRead={BOOKS_READ}
        booksWant={BOOKS_WANT_TO_READ}
      />
    </>
  );
}
