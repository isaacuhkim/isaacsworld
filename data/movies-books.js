/**
 * Movies & Books Data Source
 * --------------------------
 * Manually edit this array to log films and books you want to archive.
 * Follows the same structured data pattern as data/projects.js so it
 * migrates directly to `data/movies-books.ts` in Next.js later.
 *
 * COPY-PASTE TEMPLATE FOR A NEW ENTRY:
 * {
 *   id: "entry-slug",
 *   type: "Book", // "Book" or "Film" (also accepts "Movie")
 *   title: "Title of Film or Book",
 *   creator: "Author or Director",
 *   year: "2024",
 *   loggedDate: "2026-12", // optional: when you read/watched it
 *   rating: "5 / 5",       // optional: omit or leave "" if unrated
 *   image: "./media/movies-books/cover.jpg", // optional: omit or "" for framed placeholder
 *   imageAlt: "Cover or film still description",
 *   caption: "Fig. 01 — Cover / Still · 2024",
 *   invertImage: false,
 *   tags: ["Philosophy", "Drama"],
 *   lead: "Opening italic quote, impression, or summary.",
 *   paragraphs: [
 *     "First paragraph of your thoughts or review.",
 *     "Second paragraph (automatically rendered with a book-style first-line indent)."
 *   ],
 *   links: [
 *     { label: "Letterboxd ↗", href: "https://letterboxd.com/" }
 *   ]
 * }
 */

window.MOVIES_BOOKS = [
  {
    id: "phenomenology-of-spirit",
    type: "Book",
    title: "Phenomenology of Spirit",
    creator: "G. W. F. Hegel",
    year: "1807",
    loggedDate: "2026-12",
    rating: "",
    image: "./media/hegelsspiral.png",
    imageAlt: "Hegel's spiral geometric diagram",
    caption: "Fig. 01 — Hegel's spiral diagram (placeholder for book cover)",
    invertImage: true,
    tags: ["Philosophy", "German Idealism"],
    lead: "It is a natural supposition that in philosophy, before one gets down to dealing with what is at issue, it is first necessary to come to an understanding about cognition.",
    paragraphs: [
      "Replace this starter book entry in data/movies-books.js with your own notes, favorite passages, and reflections.",
      "Like Projects, each entry pairs a sticky cover or film still on the left with long-form editorial notes on the right, separated by hairline rules."
    ],
    links: []
  },
  {
    id: "stalker-1979",
    type: "Film",
    title: "Stalker",
    creator: "Dir. Andrei Tarkovsky",
    year: "1979",
    loggedDate: "2026-11",
    rating: "",
    image: "",
    imageAlt: "",
    caption: "Fig. 02 — Add a film still or poster in ./media/movies-books/ when ready",
    invertImage: false,
    tags: ["Cinema", "Sci-Fi", "Philosophy"],
    lead: "Replace this starter film entry in data/movies-books.js with a movie you watched recently—notes on pacing, cinematography, or ideas that lingered.",
    paragraphs: [
      "Entries without an image render a quiet typographic frame on the left so you can log films and books immediately and drop in posters or stills whenever you like.",
      "Use the All / Movies / Books text filter at the top of the page to browse everything together or view one medium at a time."
    ],
    links: []
  }
];
