# AGENTS.md — Project Context & Conventions

This file preserves the design decisions, architecture, authoring workflows, and guardrails for **Isaac Kim — Thought Projects Life** so future agent sessions (including on a new machine after `git clone`) can pick up seamlessly.

---

## 1. Overview & Stack

- **Site**: Personal editorial site for Isaac Kim (`Thought Projects Life`).
- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript (`strict: true`).
- **Hosting**: Vercel via Git integration (`github.com/isaacuhkim/isaacsworld`, production branch `main`, Framework Preset: **Next.js**). Pushing to `main` auto-deploys.
- **Commands**:
  - `npm run dev` — Local dev server with Turbopack (`http://localhost:3000`)
  - `npm run typecheck` — `tsc --noEmit`
  - `npm run build` — Production static/SSG build
- **Migration history**: See `MIGRATION.md` for full details on how this project moved from the original Cargo-inspired static HTML/CSS/JS prototype to Next.js.

---

## 2. Aesthetic & Design System

Preserve this quiet, dark Cargo-editorial aesthetic unless explicitly asked to change it:

- **Palette** (`app/globals.css`):
  - Outer canvas: `#09090a` (`--bg-outer`)
  - Framed sheet: `#0c0c0d` (`--bg-sheet`)
  - Primary / emphasis ink: `#ecebe6` (`--ink-primary`), `#f7f6f1` (`--ink-emphasis`)
  - Secondary / muted ink: `rgba(236, 235, 230, 0.72)` / `rgba(236, 235, 230, 0.45)`
  - Outer frame border: `0.1rem solid rgba(255, 255, 255, 0.4)` (`--border-frame`)
  - Interior hairline rules: `1px solid rgba(255, 255, 255, 0.22)` (`--border-rule`)
- **Layout Width**: `.page-layout` is intentionally narrowed to `max-width: 960px` (centered on the dark canvas, ~2/3 desktop width).
- **Typography** (self-hosted via `next/font/google` in `app/layout.tsx`):
  - **Newsreader** (`--font-serif`, normal & italic): Editorial body copy, masthead name (`Isaac Kim`), post titles, highlighted institution names (`*University of Michigan*`, `*University of Freiburg*`), and modal book titles. Follow-up paragraphs use classic book-style first-line indentation (`.indent`).
  - **Inter** (`--font-sans`, `400/500/600`): Captions, navigation links, and centered display page titles (`About Me`, `Projects`, `Thoughts`, `Film / Book`).
  - **IBM Plex Mono** (`--font-mono`, `400`): Tabular 24-hour live clock (`HH:MM:SS`), index numbers, dates, stack categories, and figure captions.
- **UI Restraint**:
  - Prefer text-only links/buttons with subtle hover underlines (`.meta-link`, `.meta-link--active`) over pill badges, boxed buttons, or heavy cards.
  - Keep secondary utility triggers understated (e.g., the Resume PDF popup sits quietly as the bottom row of `.profile-facts` below `Languages`, not as a loud hero CTA).
- **Monochrome Artwork Blending**:
  - Black-on-white or dark-ink transparent emblems/diagrams (Hegel's spiral + the 5 project emblems) use `filter: invert(1) contrast(1.08); mix-blend-mode: screen; opacity: 0.94;` (`invertImage: true` / `invert: true`) so their backgrounds blend seamlessly into `#0c0c0d`.
- **Compact, Uniform Thumbnails**:
  - `.project-entry` uses a compact left column (`clamp(190px, 22vw, 245px)`) to minimize vertical scrolling.
  - Projects thumbnails use a uniform `1 / 1` box (`object-fit: contain`); Film / Book thumbnails use a uniform `4 / 5` box (`object-fit: contain`). Inline `.post-figure` figures inside Thoughts posts remain full reading width.

---

## 3. Site Structure & Routes

Shared frame (`app/layout.tsx`) wraps every route with `SiteHeader` (3 hairline rows: Masthead + live `DigitalClock`, `Contact Infos`, `Pages`) and `SiteFooter`:

- `/` (`app/page.tsx`) → Server-side redirect to `/front`.
- `/front` (`app/front/page.tsx`) — Centered Hegel's spiral (`public/media/hegelsspiral.png`) + two-column philosophical quotes (Kant, Dostoevsky, Žižek/Kierkegaard, Kafka). No footnote section.
- `/about` (`app/about/page.tsx`) — Personal Background + `.profile-facts` (`Based In`, `Education` with italicized *University of Michigan* & *University of Freiburg*, `Focus`, `Languages`, and `Resume` via `components/ResumeModalTrigger.tsx`), Tech Stack, and numbered Experience & Timeline.
- `/projects` (`app/projects/page.tsx`) — Statically rendered from `data/projects.ts` (5 pinned GitHub repos in order: `CleanBucket`, `plain`, `Ballet & Books`, `WashtenawWelcome`, `Unsicher`, each paired with its monochrome emblem in `public/media/logo/`).
- `/thoughts` (`app/thoughts/page.tsx`) & `/thoughts/[id]` (`app/thoughts/[id]/page.tsx`) — Image-free index linking titles to single-column reading sheets (`sample3.png` layout) with optional inline figures and prev/next pager.
  - **Vaulted by default**: Controlled by `export const THOUGHTS_VAULTED = true` in `data/posts.ts`. Flip to `false` when ready to un-vault `/thoughts` and individual post pages.
- `/film-book` (`app/film-book/page.tsx` + `components/FilmBookClient.tsx`) — Media archive with text-only `All / Films / Books` filter plus scrollable popup modals for **Books Read (2026–)** (enforces `yearRead >= 2026`, grouped by year descending) and **Want to Read**.
- Legacy `*.html` redirects live in `next.config.ts` (do **not** add a conflicting static `vercel.json` routing config).

---

## 4. Content Authoring Conventions

All site content is edited manually in TypeScript modules under `data/` (no user-submitted content):

- **`data/projects.ts`**: `PROJECTS: Project[]`
- **`data/posts.ts`**: `THOUGHTS_VAULTED`, `POSTS: Post[]`, and `getOrderedPosts()`
  - **Automatic Studio Notes numbering**: `getOrderedPosts()` sorts newest-first by `date` (`YYYY-MM-DD`) and assigns `01` to the oldest post and `N` to the newest (`Studio Notes 01`, `02`, …). Omit `subtitle` unless intentionally overriding.
- **`data/movies-books.ts`**: `MOVIES_BOOKS: MediaEntry[]`, `CURRENTLY_READING: BookCurrentlyReading[]`, `BOOKS_READ: BookRead[]`, `BOOKS_WANT_TO_READ: BookWantToRead[]`
- **Multi-line Prose Syntax** (`lib/prose.ts` + `components/FormattedProse.tsx`):
  - Write `lead`, `paragraphs`, `excerpt`, `preview`, and `body` using backtick template literals (`` `...` ``).
  - Blank lines split into separate paragraphs (subsequent paragraphs auto-indent); single line-wraps inside a paragraph collapse cleanly into spaces.
  - Wrap phrases in `*asterisks*` for editorial italics (parsed safely into React `<em>` elements—never use `dangerouslySetInnerHTML`).
- **Resume PDF Viewer** (`components/ResumeModalTrigger.tsx`):
  - Serves `/media/resume.pdf` (`public/media/resume.pdf`) inside a portal modal `<iframe>` with `#navpanes=0&pagemode=none&toolbar=0&view=FitH` so browser PDF sidebars/TOCs stay hidden. To update the resume later, just replace `public/media/resume.pdf`.

---

## 5. Privacy, Git & Workspace Guardrails

- **Never put Isaac's phone number** into page text, headers, or metadata.
- **Public vs. private assets**: Only place intentionally public files inside `public/media/`. Keep reference/private files (`media/resume.png`, `media/Resume___Isaac_Kim.pdf`, `media/sample*.png`, `readinglist.txt`, `main.html`, `style.css`) outside `public/` and listed in `.gitignore`.
- **Git hygiene**: Avoid unnecessary file renames that complicate Git history.
- **Verification**: Run `npm run typecheck` after TypeScript/React changes (and `npm run build` after route/config changes).
- **VS Code prose comfort** (`.vscode/settings.json`, gitignored):
  ```json
  {
    "editor.wordWrap": "bounded",
    "editor.wordWrapColumn": 85,
    "editor.wrappingIndent": "same",
    "editor.rulers": [85]
  }
  ```
