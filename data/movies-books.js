/**
 * Movies & Books Data Source
 * --------------------------
 * Manually edit this array to log films and books you want to archive.
 * Follows the same structured data pattern as data/projects.js so it
 * migrates directly to `data/movies-books.ts` in Next.js later.
 *
 * COPY-PASTE TEMPLATE FOR A NEW ENTRY:
 * (Use backticks `...` for multi-line leads & paragraphs — leave a blank line
 *  between paragraphs and wrap phrases in *asterisks* for italics.)
 * {
 *   id: "entry-slug",
 *   type: "Book", // "Book" or "Film" (also accepts "Movie")
 *   title: "Title of Film or Book",
 *   creator: "Author or Director",
 *   year: "2024",
 *   loggedDate: "2026-12", // optional: when you read/watched it
 *   rating: "5 / 5",       // optional: omit or leave "" if unrated
 *   image: "./media/cover/example.png", // optional: omit or "" for framed placeholder
 *   imageAlt: "Cover or film still description",
 *   caption: "Fig. 01 — Cover / Still · 2024",
 *   invertImage: false,
 *   tags: ["Philosophy", "Drama"],
 *   lead: `
 *     Opening italic quote, impression, or summary.
 *     Can wrap freely across multiple lines.
 *   `,
 *   paragraphs: `
 *     First paragraph of your thoughts or review. Just press Enter freely
 *     within a paragraph, and leave a blank line to start a new one.
 *
 *     Second paragraph automatically renders with a book-style indent.
 *   `,
 *   links: [
 *     { label: "Letterboxd ↗", href: "https://letterboxd.com/" }
 *   ]
 * }
 */

window.MOVIES_BOOKS = [
  {
    id: "What-is-Enlightenment",
    type: "Book",
    title: "An Answer to the Question: 'What is Enlightenment?'",
    creator: "Immanuel Kant",
    year: "1784",
    loggedDate: "2026-12",
    rating: "",
    image: "./media/cover/kantshort.png",
    imageAlt: "What is Enlightenment Cover Page",
    caption: "Cover of An Answer to the Question: 'What is Enlightenment?' - Penguin Edition",
    invertImage: false,
    tags: ["Philosophy"],
    lead: `
      Let us show that everything evil standing in its way derives from the fact
      that the political moralist begins where the moral politician rightly ends,
      and that since he thus subordinates principles to the goal (putting the cart before the horse), he defeats
      his own purpose of bringing politics into agreement with
      morality.
    `,
    paragraphs: `
      Replace this starter book entry in data/movies-books.js with your own notes,
      favorite passages, and reflections.

      Like Projects, each entry pairs a sticky cover or film still on the left with
      long-form editorial notes on the right, separated by hairline rules.
    `,
    links: []
  }
];

/**
 * Books Read (2026 onward)
 * ------------------------
 * Displayed inside the scrollable "Books Read (2026–)" popup on movies-books.html.
 * Entries with yearRead < 2026 are automatically filtered out.
 *
 * COPY-PASTE TEMPLATE:
 * {
 *   title: "Book Title",
 *   author: "Author Name",
 *   yearRead: 2026,
 *   dateRead: "2026-12", // optional (YYYY-MM or Month YYYY)
 *   note: "Optional one-line note or impression."
 * }
 */
window.BOOKS_READ = [
  {
    title: "What Is Enlightenment?",
    author: "Immanuel Kant",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "On Suicide",
    author: "David Hume",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "No Longer Human",
    author: "Osamu Dazai",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "The Theory of Light and Matter",
    author: "Andrew Porter",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "Meditations",
    author: "Marcus Aurelius",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "Too Late to Awaken",
    author: "Slavoj Žižek",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "The Sailor Who Fell from Grace with the Sea",
    author: "Yukio Mishima",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "Love in Exile",
    author: "Shon Faye",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "On Palestine",
    author: "Noam Chomsky & Ilan Pappé",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "Letter to the Father",
    author: "Franz Kafka",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "Breakfast at Tiffany's",
    author: "Truman Capote",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "About Love",
    author: "Anton Chekhov",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "The Communist Manifesto",
    author: "Karl Marx",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "Industrial Society and Its Future",
    author: "Theodore Kaczynski",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "White Nights",
    author: "Fyodor Dostoevsky",
    yearRead: 2026,
    dateRead: "",
    note: ""
  },
  {
    title: "Lessons in Chemistry",
    author: "Bonnie Garmus",
    yearRead: 2026,
    dateRead: "",
    note: ""
  }
];

/**
 * Books Wanted to Read
 * --------------------
 * Displayed inside the scrollable "Want to Read" popup on movies-books.html.
 *
 * COPY-PASTE TEMPLATE:
 * {
 *   title: "Book Title",
 *   author: "Author Name",
 *   category: "Philosophy", // optional genre or topic
 *   note: "Optional reason it's on your list."
 * }
 */
window.BOOKS_WANT_TO_READ = [
  {
    title: "The Master and Margarita",
    author: "Mikhail Bulgakov",
    category: "",
    note: ""
  },
  {
    title: "A Spy in the House of Love",
    author: "Anaïs Nin",
    category: "",
    note: ""
  },
  {
    title: "Unterm Rad",
    author: "Hermann Hesse",
    category: "",
    note: ""
  },
  {
    title: "Niederungen",
    author: "Herta Müller",
    category: "",
    note: ""
  },
  {
    title: "The Merchant of Venice",
    author: "William Shakespeare",
    category: "",
    note: ""
  },
  {
    title: "The Sublime Object of Ideology",
    author: "Slavoj Žižek",
    category: "",
    note: ""
  },
  {
    title: "Hamlet",
    author: "William Shakespeare",
    category: "",
    note: ""
  },
  {
    title: "Basic Writings of Kant",
    author: "Immanuel Kant",
    category: "",
    note: ""
  }
];
