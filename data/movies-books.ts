/**
 * Film & Book Data Source
 * -----------------------
 * Manually edit these arrays to log films, books, and your reading lists.
 * Use backticks (`...`) for multi-line leads & paragraphs — leave a blank line
 * between paragraphs and wrap phrases in *asterisks* for italics.
 *
 * COPY-PASTE TEMPLATE FOR A NEW FILM / BOOK ENTRY:
 * {
 *   id: "entry-slug",
 *   type: "Book", // "Book" or "Film" (also accepts "Movie")
 *   title: "Title of Film or Book",
 *   creator: "Author or Director",
 *   year: "2024",
 *   loggedDate: "2026-12",
 *   rating: "",
 *   image: "/media/cover/example.png",
 *   imageAlt: "Cover or film still description",
 *   caption: "Fig. 01 — Cover / Still · 2024",
 *   invertImage: false,
 *   tags: ["Philosophy", "Drama"],
 *   lead: `
 *     Opening italic quote, impression, or summary.
 *   `,
 *   paragraphs: `
 *     First paragraph of your thoughts or review.
 *
 *     Second paragraph automatically renders with a book-style indent.
 *   `,
 *   links: [{ label: "Letterboxd ↗", href: "https://letterboxd.com/" }]
 * }
 */

import type { ExternalLink } from "./projects";

export type MediaType = "Book" | "Film" | "Movie";

export interface MediaEntry {
  id: string;
  type: MediaType;
  title: string;
  creator?: string;
  year?: string;
  loggedDate?: string;
  rating?: string;
  image?: string;
  imageAlt?: string;
  caption?: string;
  invertImage?: boolean;
  tags?: string[];
  lead?: string;
  paragraphs: string | string[];
  links?: ExternalLink[];
}

export interface BookRead {
  title: string;
  author: string;
  yearRead: number;
  dateRead?: string;
  note?: string;
}

export interface BookWantToRead {
  title: string;
  author: string;
  category?: string;
  note?: string;
}

export interface BookCurrentlyReading {
  title: string;
  author: string;
  startedDate?: string;
  note?: string;
}

export const MOVIES_BOOKS: MediaEntry[] = [
  {
    id: "What-is-Enlightenment",
    type: "Book",
    title: "An Answer to the Question: 'What is Enlightenment?'",
    creator: "Immanuel Kant",
    year: "1784",
    loggedDate: "2026-12",
    rating: "",
    image: "/media/cover/kantshort.png",
    imageAlt: "What is Enlightenment Cover Page",
    caption: "Fig. 01 — An Answer to the Question: 'What is Enlightenment?'",
    invertImage: false,
    tags: ["Philosophy"],
    lead: `
      Let us show that everything evil standing in its way derives from the fact that the political moralist begins where the moral politician rightly ends, and that since he thus subordinates principles to the goal (putting the cart before the horse), he defeats his own purpose of bringing politics into agreement with morality.
    `,
    paragraphs: `
      The book covers Kant's notable essays like What is Enlightenment, Perpetual Peace, Is the Human Race Continually Improving, and Conjectures on the Beginning of Human History. The book was a good introduction to Kant for my journey from Greek stocism to German Idealism. After learning a little bit more about Hume's skepticism, it is a nice break from feeling the need to deconstructing old philosophical thoughts.  

      I found the point on the Republic and the moral politics fairly convincing, while I found revolution being discouraged somewhat dubious (e.g., slave revolts in the US, Ghetto Uprising, etc). "Public" use of reason is requisit for finding and implementing the truth, guided by the "Providence." In the age of disinformation and censorship, however, I wonder if such public debate among the citizens can properly function with their edited "experience." Though discouraged, our own "instinct" is also affected by the acts of passion to do good.
    `,
    links: [],
  },
];

/**
 * Currently Reading
 * Shown inline on /film-book right below Reading Lists.
 *
 * COPY-PASTE TEMPLATE:
 * {
 *   title: "Book Title",
 *   author: "Author Name",
 *   startedDate: "2026-12", // optional
 *   note: "Optional short impression." // optional
 * }
 */
export const CURRENTLY_READING: BookCurrentlyReading[] = [
  {
    title: "Hamlet",
    author: "William Shakespeare",
    startedDate: "",
    note: "",
  },
  {
    title: "(re)programming - Strategies for Self-Renewal",
    author: "Marta Peirano",
    startedDate: "",
    note: "",
  },
];

/**
 * Books Read (2026 onward)
 * Entries with yearRead < 2026 are automatically excluded in the popup.
 */
export const BOOKS_READ: BookRead[] = [
  { title: "MAGNIFICA HUMANITAS?", author: "POPE LEO XIV", yearRead: 2026, dateRead: "", note: "" },
  { title: "What Is Enlightenment?", author: "Immanuel Kant", yearRead: 2026, dateRead: "", note: "" },
  { title: "On Suicide", author: "David Hume", yearRead: 2026, dateRead: "", note: "" },
  { title: "No Longer Human", author: "Osamu Dazai", yearRead: 2026, dateRead: "", note: "" },
  { title: "The Theory of Light and Matter", author: "Andrew Porter", yearRead: 2026, dateRead: "", note: "" },
  { title: "Meditations", author: "Marcus Aurelius", yearRead: 2026, dateRead: "", note: "" },
  { title: "Too Late to Awaken", author: "Slavoj Žižek", yearRead: 2026, dateRead: "", note: "" },
  { title: "The Sailor Who Fell from Grace with the Sea", author: "Yukio Mishima", yearRead: 2026, dateRead: "", note: "" },
  { title: "Love in Exile", author: "Shon Faye", yearRead: 2026, dateRead: "", note: "" },
  { title: "On Palestine", author: "Noam Chomsky & Ilan Pappé", yearRead: 2026, dateRead: "", note: "" },
  { title: "Letter to the Father", author: "Franz Kafka", yearRead: 2026, dateRead: "", note: "" },
  { title: "Breakfast at Tiffany's", author: "Truman Capote", yearRead: 2026, dateRead: "", note: "" },
  { title: "About Love", author: "Anton Chekhov", yearRead: 2026, dateRead: "", note: "" },
  { title: "The Communist Manifesto", author: "Karl Marx", yearRead: 2026, dateRead: "", note: "" },
  { title: "Industrial Society and Its Future", author: "Theodore Kaczynski", yearRead: 2026, dateRead: "", note: "" },
  { title: "White Nights", author: "Fyodor Dostoevsky", yearRead: 2026, dateRead: "", note: "" },
  { title: "Lessons in Chemistry", author: "Bonnie Garmus", yearRead: 2026, dateRead: "", note: "" },
];

/**
 * Books Wanted to Read (Reading Queue)
 * { title: "", author: "", category: "", note: "" },
 */
export const BOOKS_WANT_TO_READ: BookWantToRead[] = [
  { title: "The Master and Margarita", author: "Mikhail Bulgakov", category: "", note: "" },
  { title: "A Spy in the House of Love", author: "Anaïs Nin", category: "", note: "" },
  { title: "Unterm Rad", author: "Hermann Hesse", category: "", note: "" },
  { title: "Niederungen", author: "Herta Müller", category: "", note: "" },
  { title: "The Merchant of Venice", author: "William Shakespeare", category: "", note: "" },
  { title: "The Sublime Object of Ideology", author: "Slavoj Žižek", category: "", note: "" },
  { title: "Basic Writings of Kant", author: "Immanuel Kant", category: "", note: "" },
  { title: "Perfection", author: "Vincenzo Latronico", category: "", note: "" },
  { title: "Small Boat", author: "Vincent Delacroix", category: "", note: "" },
  { title: "Stoner", author: "John Williams", category: "", note: "" },
  { title: "Society of the Spectacle", author: "Guy Debord", category: "", note: "" },
  { title: "Technological Slavery", author: "Theodore Kaczynski", category: "", note: "" },
  { title: "In Praise of the Shadows", author: "Junichiro Tanizaki", category: "", note: "" },
];

