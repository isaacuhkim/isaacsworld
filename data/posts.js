/**
 * Blog & Thoughts Data Source
 * ---------------------------
 * Manually edit this array to publish, reorder, or update posts.
 * Each post renders as a text-only entry on blog.html and opens in
 * the sample3.png essay layout at post.html?id=<post.id>.
 *
 * When migrating to Next.js later, move this file to `data/posts.ts`
 * (or individual MDX files) and map `post.id` to `/blog/[id]`.
 *
 * INLINE FORMATTING:
 *   Wrap phrases in *asterisks* inside any paragraph string for italics.
 *
 * BODY BLOCKS:
 *   Each item in `body` can be either:
 *   1. A plain string (first paragraph is flush; subsequent paragraphs indent automatically)
 *   2. A paragraph object: { type: "paragraph", text: "...", indent: false }
 *   3. A figure object (just like Projects):
 *      {
 *        type: "figure",
 *        src: "./media/hegelsspiral.png", // omit or "" for framed placeholder
 *        alt: "Description",
 *        caption: "Fig. 01 — Caption text",
 *        invert: true // true for black-on-white diagrams
 *      }
 *
 * COPY-PASTE TEMPLATE FOR A NEW POST:
 * {
 *   id: "my-post-slug",
 *   title: "Post Title",
 *   kicker: "STUDIO NOTES", // optional uppercase header above subtitle (defaults to title)
 *   subtitle: "Notes 03",   // shown beneath the display title in post.html
 *   date: "2026-12-09",
 *   category: "Thought",    // e.g. "Thought", "Essay", "Note"
 *   tags: ["Topic A", "Topic B"],
 *   excerpt: "Short italic summary shown on the Blog / Thoughts index.",
 *   preview: "Brief preview paragraph for the index page.",
 *   body: [
 *     "Opening paragraph with *italic emphasis* where needed.",
 *     "Second paragraph automatically receives a book-style first-line indent.",
 *     {
 *       type: "figure",
 *       src: "./media/example.png",
 *       alt: "Figure description",
 *       caption: "Fig. 01 — Optional figure caption",
 *       invert: false
 *     },
 *     "Closing reflection after the figure."
 *   ]
 * }
 */

window.POSTS = [
  {
    id: "on-cognition-and-the-spiral",
    title: "On Cognition and the Spiral",
    kicker: "THOUGHTS",
    subtitle: "Studio Notes 01",
    date: "2026-12-09",
    category: "Thought",
    tags: ["Philosophy", "Hegel", "Notes"],
    excerpt: "Notes on beginning without presupposing the instrument of thought—and why circular movement is rarely mere repetition.",
    preview: "It is a natural supposition that in philosophy, before one gets down to dealing with what is at issue, it is first necessary to come to an understanding about cognition itself.",
    body: [
      "Sit amet, consectetur adipiscing elit. Mauris blandit vitae mauris in tincidunt. Donec posuere pharetra augue. *Cras hendrerit eros dui, eget molestie felis tristique at.* Nunc feugiat mollis interdum. Donec eu orci eget ex faucibus iaculis. Morbi non ligula posuere, varius ex eu, dapibus metus. Praesent ac euismod tortor. Duis ornare finibus nulla, vitae pellentesque metus. Phasellus laoreet lectus vel odio malesuada rutrum.",
      "*Morbi in convallis sapien. Integer sit amet magna leo.* Mauris aliquet tempor sollicitudin. Ut imperdiet nisl quis nunc eleifend ullamcorper. Sed viverra nec leo sed sodales. Integer venenatis scelerisque imperdiet. Cras aliquam lectus sit amet dolor lobortis ultrices. Donec nec dui vel tellus egestas suscipit. Quisque imperdiet lacus a felis semper mattis a non turpis.",
      {
        type: "figure",
        src: "./media/hegelsspiral.png",
        alt: "Hegel's spiral geometric diagram",
        caption: "Fig. 01 — Dialectical spiral diagram, inverted line study",
        invert: true
      },
      "*Suspendisse sed ante eu massa dapibus varius ut ac nisi.* Suspendisse sit amet porttitor eros. Donec consectetur at purus quis semper. Aenean vestibulum ex ut eros fringilla lacinia. Sed faucibus vitae ipsum a imperdiet. Phasellus quis leo sed orci cursus iaculis vel at nisi.",
      "Replace these placeholder paragraphs in data/posts.js with your own writing. Any phrase wrapped in *single asterisks* renders cleanly in editorial italics, and you can insert figure blocks anywhere in the essay."
    ]
  },
  {
    id: "notes-on-quiet-software",
    title: "Notes on Quiet Software",
    kicker: "BLOG",
    subtitle: "Studio Notes 02",
    date: "2026-11-28",
    category: "Essay",
    tags: ["Design", "Web", "Tools"],
    excerpt: "Why plain files, strong typography, and small personal sites age better than heavy frameworks.",
    preview: "A personal site does not need a database on day one. Starting with readable HTML, CSS tokens, and structured data files makes the structure honest before adding complexity.",
    body: [
      "Most personal websites fail not because their stack was too simple, but because maintaining them felt heavier than writing. *When publishing a paragraph requires fighting a build pipeline, the archive goes silent.*",
      "Starting from plain semantic markup and a single structured data file keeps the barrier between having a thought and recording it as low as possible. Later, when moving to Next.js on Vercel, the same data shape transfers directly into static routes without rewriting the content.",
      "Good layout should recede behind the reading experience: generous margins, consistent rules, and typography that rewards slow attention."
    ]
  }
];
