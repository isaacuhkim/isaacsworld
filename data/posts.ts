/**
 * Thoughts / Blog Data Source
 * ---------------------------
 * Edit this file to publish, reorder, or update essays and notes.
 * Each post renders as a text-only entry on /thoughts and opens at /thoughts/[id].
 *
 * INLINE FORMATTING:
 *   Wrap phrases in *asterisks* inside any paragraph string for italics.
 *
 * BODY FORMAT:
 *   - For text-only posts, `body` can be a single multi-line backtick string (`...`)
 *     with blank lines separating paragraphs.
 *   - To mix figures into a post, use an array of backtick strings and figure objects:
 *       {
 *         type: "figure",
 *         src: "/media/hegelsspiral.png",
 *         alt: "Description",
 *         caption: "Fig. 01 — Caption text",
 *         invert: true
 *       }
 *
 * COPY-PASTE TEMPLATE FOR A NEW POST:
 * {
 *   id: "my-post-slug",
 *   title: "Post Title",
 *   kicker: "THOUGHTS",
 *   date: "2026-12-15", // YYYY-MM-DD — auto-sorts newest first & auto-numbers ("Studio Notes 02", ...)
 *   category: "Thought",
 *   tags: ["Topic A", "Topic B"],
 *   excerpt: `Short italic summary shown on the Thoughts index.`,
 *   preview: `Brief preview paragraph for the index page.`,
 *   // subtitle: "Custom Subtitle", // optional: omit to auto-generate "Studio Notes XX"
 *   body: [
 *     `
 *     Opening paragraph with *italic emphasis* where needed.
 *
 *     Second paragraph starts after a blank line—no extra quotes needed.
 *     `,
 *     {
 *       type: "figure",
 *       src: "/media/example.png",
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

export interface PostParagraphBlock {
  type: "paragraph";
  text: string;
  indent?: boolean;
}

export interface PostFigureBlock {
  type: "figure";
  src?: string;
  alt?: string;
  caption?: string;
  invert?: boolean;
}

export type PostBodyBlock = string | PostParagraphBlock | PostFigureBlock;

export interface Post {
  id: string;
  title: string;
  kicker?: string;
  subtitle?: string;
  date: string;
  category?: string;
  tags?: string[];
  excerpt?: string;
  preview?: string;
  body: string | PostBodyBlock[];
}

export interface OrderedPost extends Post {
  noteNumber: string;
  resolvedSubtitle: string;
}

// Set to `false` when you're ready to un-vault /thoughts and individual posts.
export const THOUGHTS_VAULTED = true;

export const POSTS: Post[] = [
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
        src: "/media/hegelsspiral.png",
        alt: "Hegel's spiral geometric diagram",
        caption: "Fig. 01 — Dialectical spiral diagram, inverted line study",
        invert: true,
      },
      `
      *Suspendisse sed ante eu massa dapibus varius ut ac nisi.* Suspendisse sit amet porttitor
      eros. Donec consectetur at purus quis semper. Aenean vestibulum ex ut eros fringilla
      lacinia. Sed faucibus vitae ipsum a imperdiet. Phasellus quis leo sed orci cursus iaculis
      vel at nisi.

      Replace these placeholder paragraphs in data/posts.ts with your own writing. Any phrase
      wrapped in *single asterisks* renders cleanly in editorial italics, and you can insert
      figure blocks anywhere in the essay.
      `,
    ],
  },
];

/**
 * Returns posts sorted newest-first by `date` (YYYY-MM-DD), with automatic
 * chronological numbering where oldest = 01 and newest = N ("Studio Notes N").
 */
export function getOrderedPosts(): OrderedPost[] {
  const sorted = POSTS.map((post, originalIndex) => ({ post, originalIndex })).sort(
    (a, b) => {
      const dateA = a.post.date || "";
      const dateB = b.post.date || "";
      if (dateA !== dateB) return dateB.localeCompare(dateA);
      return a.originalIndex - b.originalIndex;
    }
  );

  const total = sorted.length;
  return sorted.map(({ post }, idx) => {
    const number = total - idx;
    const noteNumber = String(number).padStart(2, "0");
    const resolvedSubtitle = post.subtitle || `Studio Notes ${noteNumber}`;
    return { ...post, noteNumber, resolvedSubtitle };
  });
}

export function countPostFigures(body: string | PostBodyBlock[]): number {
  if (!Array.isArray(body)) return 0;
  return body.filter(
    (block): block is PostFigureBlock =>
      typeof block === "object" && block !== null && block.type === "figure"
  ).length;
}
