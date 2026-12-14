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
 * BODY FORMAT:
 *   - For text-only posts, `body` can be a single multi-line backtick string `...`
 *     with blank lines separating paragraphs.
 *   - To mix figures into a post, use an array of backtick strings and figure objects:
 *       {
 *         type: "figure",
 *         src: "./media/hegelsspiral.png", // omit or "" for framed placeholder
 *         alt: "Description",
 *         caption: "Fig. 01 — Caption text",
 *         invert: true // true for black-on-white diagrams
 *       }
 *
 * COPY-PASTE TEMPLATE FOR A NEW POST:
 * {
 *   id: "my-post-slug",
 *   title: "Post Title",
 *   kicker: "THOUGHTS",     // optional uppercase display header in post.html
 *   date: "2026-12-15",     // YYYY-MM-DD — posts auto-sort newest first & auto-number ("Studio Notes 03", ...)
 *   category: "Thought",    // e.g. "Thought", "Essay", "Note"
 *   tags: ["Topic A", "Topic B"],
 *   excerpt: `Short italic summary shown on the Thoughts index.`,
 *   preview: `Brief preview paragraph for the index page.`,
 *   // subtitle: "Custom Subtitle", // optional: omit to auto-generate "Studio Notes XX"
 *   body: [
 *     `
 *     Opening paragraph with *italic emphasis* where needed.
 *
 *     Second paragraph just starts after a blank line—no extra quotes needed.
 *     `,
 *     {
 *       type: "figure",
 *       src: "./media/example.png",
 *       alt: "Figure description",
 *       caption: "Fig. 01 — Optional figure caption",
 *       invert: false
 *     },
 *     `
 *     Closing reflection after the figure.
 *     `
 *   ]
 * }
 */

// Set to `false` when you're ready to un-vault the Thoughts page & individual posts.
window.THOUGHTS_VAULTED = true;

window.POSTS = [
  {
    id: "on-cognition-and-the-spiral",
    title: "On Cognition and the Spiral",
    kicker: "THOUGHTS",
    date: "2026-12-14",
    category: "Thought",
    tags: ["Philosophy", "Hegel", "Notes"],
    excerpt: `
      Notes on beginning without presupposing the instrument of thought—and why
      circular movement is rarely mere repetition.
    `,
    preview: `
      It is a natural supposition that in philosophy, before one gets down to
      dealing with what is at issue, it is first necessary to come to an
      understanding about cognition itself.
    `,
    body: [
      `
      Sit amet, consectetur adipiscing elit. Mauris blandit vitae mauris in tincidunt.
      Donec posuere pharetra augue. *Cras hendrerit eros dui, eget molestie felis tristique at.*
      Nunc feugiat mollis interdum. Donec eu orci eget ex faucibus iaculis. Morbi non ligula
      posuere, varius ex eu, dapibus metus. Praesent ac euismod tortor. Duis ornare finibus
      nulla, vitae pellentesque metus. Phasellus laoreet lectus vel odio malesuada rutrum.

      *Morbi in convallis sapien. Integer sit amet magna leo.* Mauris aliquet tempor
      sollicitudin. Ut imperdiet nisl quis nunc eleifend ullamcorper. Sed viverra nec leo sed
      sodales. Integer venenatis scelerisque imperdiet. Cras aliquam lectus sit amet dolor
      lobortis ultrices. Donec nec dui vel tellus egestas suscipit. Quisque imperdiet lacus a
      felis semper mattis a non turpis.
      `,
      {
        type: "figure",
        src: "./media/hegelsspiral.png",
        alt: "Hegel's spiral geometric diagram",
        caption: "Fig. 01 — Dialectical spiral diagram, inverted line study",
        invert: true
      },
      `
      *Suspendisse sed ante eu massa dapibus varius ut ac nisi.* Suspendisse sit amet porttitor
      eros. Donec consectetur at purus quis semper. Aenean vestibulum ex ut eros fringilla
      lacinia. Sed faucibus vitae ipsum a imperdiet. Phasellus quis leo sed orci cursus iaculis
      vel at nisi.

      Replace these placeholder paragraphs in data/posts.js with your own writing. Any phrase
      wrapped in *single asterisks* renders cleanly in editorial italics, and you can insert
      figure blocks anywhere in the essay.
      `
    ]
  }
];

/**
 * Returns posts sorted newest-first by `date` (YYYY-MM-DD), with automatic
 * chronological numbering where oldest = 01 and newest = N ("Studio Notes N").
 */
window.getOrderedPosts = function getOrderedPosts() {
  const raw = Array.isArray(window.POSTS) ? window.POSTS.filter(Boolean) : [];
  const sorted = raw
    .map((post, originalIndex) => ({ post, originalIndex }))
    .sort((a, b) => {
      const dateA = String(a.post.date || "");
      const dateB = String(b.post.date || "");
      if (dateA !== dateB) return dateB.localeCompare(dateA);
      return a.originalIndex - b.originalIndex;
    });

  const total = sorted.length;
  return sorted.map(({ post }, idx) => {
    const number = total - idx;
    const noteNumber = String(number).padStart(2, "0");
    const resolvedSubtitle = post.subtitle || `Studio Notes ${noteNumber}`;
    return Object.assign({}, post, { noteNumber, resolvedSubtitle });
  });
};
