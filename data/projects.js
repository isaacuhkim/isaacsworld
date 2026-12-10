/**
 * Projects Data Source
 * --------------------
 * Manually edit this array to add, reorder, or update projects.
 * When migrating to Next.js later, move this file to `data/projects.ts`
 * and replace `window.PROJECTS =` with `export const projects: Project[] =`.
 *
 * COPY-PASTE TEMPLATE FOR A NEW PROJECT:
 * {
 *   id: "project-slug",
 *   title: "Project Title",
 *   year: "2026",
 *   status: "In Progress", // optional: "Shipped", "In Progress", "Archive"
 *   image: "./media/projects/example.png", // optional: omit or leave "" for editorial placeholder
 *   imageAlt: "Short description of the project image",
 *   caption: "Figure caption · 2026", // optional: shown beneath the image
 *   invertImage: false, // set true for black-on-white line drawings
 *   stack: ["Next.js", "TypeScript", "PostgreSQL"],
 *   lead: "Opening italic summary paragraph explaining what this project is and why it exists.",
 *   paragraphs: [
 *     "First body paragraph describing the problem, architecture, or motivation.",
 *     "Second body paragraph (automatically rendered with a book-style first-line indent)."
 *   ],
 *   links: [
 *     { label: "Live ↗", href: "https://example.com" },
 *     { label: "GitHub ↗", href: "https://github.com/username/repo" }
 *   ],
 *   featured: false
 * }
 */

window.PROJECTS = [
  {
    id: "personal-editorial-site",
    title: "Personal Editorial Site & Notes",
    year: "2026",
    status: "In Progress",
    image: "./media/hegelsspiral.png",
    imageAlt: "Hegel's spiral geometric diagram rendered in white linework on dark canvas",
    caption: "Fig. 01 — Editorial front page study, 2026",
    invertImage: true,
    stack: ["HTML", "CSS", "JavaScript", "Next.js (Planned)", "Vercel"],
    lead: "A minimal dark editorial home for writing, personal projects, and archival lists—modeled on Swiss typographic grids and designed for quiet longevity.",
    paragraphs: [
      "Built first as a zero-dependency standalone prototype with a custom Node.js live-reload script so layout, pacing, and typography can be refined quickly before moving to Next.js App Router on Vercel.",
      "Every page shares a strict three-column hairline masthead, tabular 24-hour clock, and Newsreader/Inter/IBM Plex Mono type hierarchy. Project entries are driven from a single structured data file so new work can be added without duplicating markup."
    ],
    links: [
      { label: "Front Page ↗", href: "./index.html" }
    ],
    featured: true
  },
  {
    id: "project-two-placeholder",
    title: "Project Two (Placeholder)",
    year: "2025",
    status: "Archive",
    image: "",
    imageAlt: "",
    caption: "Fig. 02 — Add a screenshot in ./media/projects/ when ready",
    invertImage: false,
    stack: ["TypeScript", "React", "Node.js", "PostgreSQL"],
    lead: "Replace this entry in data/projects.js with one of your projects—its motivation, key design decisions, and what you learned while building it.",
    paragraphs: [
      "Projects without an image path automatically display a framed typographic placeholder on the left so you can draft write-ups first and drop in screenshots or diagrams later.",
      "Each subsequent paragraph in the paragraphs array automatically picks up the book-style indent from the editorial template, keeping longer technical notes comfortable to read."
    ],
    links: [
      { label: "GitHub ↗", href: "https://github.com/" }
    ],
    featured: false
  }
];
