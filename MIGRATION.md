# Static HTML → Next.js App Router Migration

A detailed technical log of transferring **Isaac Kim — Thought Projects Life** from a standalone static HTML/CSS/JS prototype to **Next.js (App Router + TypeScript)** for Vercel deployment, including the rationale, architecture changes, step-by-step migration log, and day-to-day authoring workflow.

---

## Table of Contents

1. [Why Migrate to Next.js](#why-migrate-to-nextjs)
2. [Key Benefits Realized](#key-benefits-realized)
3. [Architecture Comparison (Before vs. After)](#architecture-comparison-before-vs-after)
4. [Step-by-Step Migration Log](#step-by-step-migration-log)
5. [Route & URL Map](#route--url-map)
6. [How to Edit Content Going Forward](#how-to-edit-content-going-forward)
7. [Local Development & Vercel Deployment](#local-development--vercel-deployment)
8. [Verification Checklist](#verification-checklist)

---

## Why Migrate to Next.js

The site originally started as a standalone static prototype (`index.html`, `about.html`, `projects.html`, `blog.html`, `post.html`, `movies-books.html`, `styles.css`, and a custom Node.js `dev.sh` live-reload script) exported from a Cargo.site layout. That approach was ideal for fast initial visual iteration, but as the site grew to six pages, structured data collections, and custom routing, several structural friction points emerged:

1. **Duplicated chrome across 6 HTML files** — Every header link update (adding LinkedIn/GitHub, renaming `Blog / Thoughts` → `Thoughts`, switching to clean URLs) required repeating identical edits across all six HTML documents.
2. **Client-side-only rendering of content** — Projects, Thoughts, individual posts, and Film/Book entries were injected into empty `<section>` containers via browser JavaScript (`projects.js`, `blog.js`, `post.js`, `movies-books.js`). Crawlers, link unfurlers (iMessage, LinkedIn, Discord), and no-JS environments saw blank sections instead of the actual writing.
3. **Query-string post URLs** — Individual Thoughts posts relied on `/post?id=<slug>` rather than canonical static paths (`/thoughts/<slug>`), and every post shared a single static `<title>` / `<meta description>` until JavaScript ran on the client.
4. **Duplicated utility logic** — The multi-line backtick paragraph splitter and `*italic*` parser had to be copied into multiple standalone scripts (`projects.js`, `movies-books.js`, `blog.js`, `post.js`) to avoid extra `<script>` tags.
5. **Unoptimized image payloads & external font hops** — Large source PNGs (such as `dance.png` at ~1.1 MB) were served uncompressed, and Google Fonts loaded via external `<link>` tags at runtime.
6. **Custom dev server maintenance** — Local development required maintaining a custom `dev.sh` script to emulate live reload and Vercel clean-URL rewrites.

---

## Key Benefits Realized

| Area | What Changed | Practical Impact |
| --- | --- | --- |
| **Single Shared Layout** | Moved the page frame, 3-row header, live clock, and footer into `app/layout.tsx`, `components/SiteHeader.tsx`, and `components/SiteFooter.tsx` | Edit navigation or contact info **once**; every route updates automatically with active-tab highlighting via `usePathname()`. |
| **Pre-Rendered HTML & SEO** | Converted `/front`, `/about`, `/projects`, `/thoughts`, and `/thoughts/[id]` into **React Server Components** with static generation (`generateStaticParams`, `generateMetadata`) | Instant first paint, zero client-side content flash, full search-engine indexing, and accurate per-post `<title>` / `<meta description>` link previews. |
| **Canonical Post Routes** | Replaced `/post?id=<slug>` with dynamic static segments `/thoughts/[id]` | Clean, shareable essay URLs (e.g., `/thoughts/on-cognition-and-the-spiral`) pre-built at deploy time. |
| **Type-Safe Content Modules** | Converted `data/*.js` globals (`window.PROJECTS`, `window.POSTS`, `window.MOVIES_BOOKS`) to strict TypeScript modules (`data/*.ts`) | Autocomplete and compile-time validation catch typos, missing fields, or broken structures during `npm run build`. |
| **Automatic Image Optimization** | Migrated public images to `public/media/` and rendered them through `next/image` | Automatic WebP/AVIF conversion, responsive `sizes`, lazy loading, and major payload savings (especially on `dance.png`). |
| **Self-Hosted Editorial Fonts** | Replaced runtime Google Fonts `<link>` tags with `next/font/google` (`Newsreader`, `Inter`, `IBM_Plex_Mono`) | Fonts are downloaded at build time and self-hosted with CSS variables (`--font-newsreader`, `--font-inter`, `--font-ibm-plex-mono`) and zero layout shift. |
| **Privacy Boundary for Assets** | Copied only public site images into `public/media/`; kept private/reference assets (`media/resume.png`, `media/Resume___Isaac_Kim.pdf`, `readinglist.txt`, `media/sample*.png`) outside `public/` and in `.gitignore` | Next.js only serves static files placed inside `public/`, eliminating accidental exposure of local files. |
| **Native Vercel Integration** | Replaced `dev.sh`, `vercel.json`, and `.vercelignore` routing workarounds with `next dev --turbopack` and `next.config.ts` | Zero-config deployment on Vercel with native clean URLs, instant Turbopack HMR locally, and seamless future expansion (MDX, RSS, API routes). |

---

## Architecture Comparison (Before vs. After)

### Before (Static Prototype)

```text
BlogApp/
├── index.html, about.html, projects.html, blog.html, post.html, movies-books.html
├── styles.css
├── clock.js, projects.js, blog.js, post.js, movies-books.js
├── data/
│   ├── projects.js         # window.PROJECTS
│   ├── posts.js            # window.POSTS + window.THOUGHTS_VAULTED
│   └── movies-books.js     # window.MOVIES_BOOKS + window.BOOKS_READ + window.BOOKS_WANT_TO_READ
├── media/                  # Mixed public images + private resume/samples
├── dev.sh                  # Custom Node HTTP + SSE live-reload server
├── vercel.json             # Manual redirects & rewrites
└── .vercelignore
```

### After (Next.js App Router + TypeScript)

```text
BlogApp/
├── app/
│   ├── layout.tsx              # Root frame, next/font/google, SiteHeader, SiteFooter
│   ├── globals.css             # Full dark editorial design system (migrated from styles.css)
│   ├── not-found.tsx           # Framed editorial 404 page
│   ├── page.tsx                # Server redirect "/" -> "/front"
│   ├── front/page.tsx          # Hegel's spiral diagram + 4 philosophical quotes
│   ├── about/page.tsx          # Personal Background, Education, Tech Stack, Experience
│   ├── projects/page.tsx       # Statically rendered Projects archive
│   ├── thoughts/
│   │   ├── page.tsx            # Thoughts index + THOUGHTS_VAULTED opaque cover
│   │   └── [id]/page.tsx       # Pre-rendered essay sheet (sample3.png) + figures + pager
│   └── film-book/page.tsx      # Server page hydrating interactive FilmBookClient
├── components/
│   ├── SiteHeader.tsx          # Shared 3-row Cargo-style header + active route state
│   ├── SiteFooter.tsx          # Route-aware colophon footer
│   ├── DigitalClock.tsx        # Hydration-safe 24h HH:MM:SS live clock ('use client')
│   ├── FormattedProse.tsx      # Safe *italic* renderer (no dangerouslySetInnerHTML)
│   └── FilmBookClient.tsx      # All/Films/Books filter + scrollable Books Read (2026–) / Want to Read modal
├── data/
│   ├── projects.ts             # Typed Project[] (5 pinned GitHub repos + emblems)
│   ├── posts.ts                # Typed Post[], THOUGHTS_VAULTED toggle, getOrderedPosts()
│   └── movies-books.ts         # Typed MediaEntry[], BOOKS_READ (16), BOOKS_WANT_TO_READ (8)
├── lib/
│   └── prose.ts                # Shared splitParagraphs(), cleanInlineText(), parseItalicSegments()
├── public/
│   └── media/                  # Strictly public assets only (hegelsspiral.png, cover/, logo/)
├── next.config.ts              # Legacy *.html -> clean route permanent redirects
├── tsconfig.json               # Strict TypeScript configuration (@/* path alias)
├── package.json                # Next.js 15, React 19, TypeScript
└── MIGRATION.md                # This file
```

---

## Step-by-Step Migration Log

### Step 1 — Isolate Public Media Assets
- Created `public/media/`, `public/media/logo/`, and `public/media/cover/`.
- Copied **only** public site assets (`hegelsspiral.png`, `cover/kantshort.png`, and the 5 monochrome project emblems: `trashbucket.png`, `star.png`, `dance.png`, `lighthouse.png`, `panorama.png`).
- Left private/reference files (`media/resume.png`, `media/Resume___Isaac_Kim.pdf`, `media/sample1–3.png`, `readinglist.txt`, `main.html`, `style.css`) outside `public/` and ensured they are excluded in `.gitignore`.

### Step 2 — Scaffold Next.js & TypeScript Configuration
- Created `package.json` with Next.js 15 (`--turbopack` for local dev), React 19, and TypeScript 5 (`dev`, `build`, `start`, `typecheck` scripts).
- Created strict `tsconfig.json` with `@/*` path aliases.
- Created `next.config.ts` with permanent redirects from legacy `.html` paths (`/index.html`, `/about.html`, `/projects.html`, `/blog.html`, `/post.html`, `/movies-books.html`) to their clean routes.
- Updated `.gitignore` to ignore `node_modules/`, `.next/`, `out/`, `next-env.d.ts`, `.vercel/`, `.env*.local`, `.DS_Store`, `media/Resume___Isaac_Kim.pdf`, and `readinglist.txt`.

### Step 3 — Convert Data Layer to Typed TypeScript Modules
- **`data/projects.ts`**: Migrated all 5 pinned GitHub repositories (`CleanBucket`, `plain`, `Ballet & Books`, `WashtenawWelcome`, `Unsicher`) with their monochrome emblems, `invertImage: true`, multi-line backtick prose, and `Project` / `ExternalLink` interfaces.
- **`data/posts.ts`**: Migrated `THOUGHTS_VAULTED = true`, `POSTS`, `getOrderedPosts()` (automatic newest-first sorting and ascending chronological `Studio Notes XX` numbering), and `countPostFigures()`, updating figure image paths to `/media/...`.
- **`data/movies-books.ts`**: Migrated `MOVIES_BOOKS` (Kant's *What is Enlightenment?* with `/media/cover/kantshort.png` + *Stalker*), all 16 entries in `BOOKS_READ` (2026+), and all 8 entries in `BOOKS_WANT_TO_READ`.

### Step 4 — Consolidate Shared Utilities & Components
- **`lib/prose.ts`**: Centralized `splitParagraphs()`, `cleanInlineText()`, and `parseItalicSegments()` in one module instead of duplicating them across 4 JS files.
- **`components/FormattedProse.tsx`**: Pure React renderer for `*italic*` emphasis (zero raw HTML injection).
- **`components/DigitalClock.tsx`**: Ported `clock.js` into a hydration-safe `'use client'` component using `useEffect`, aligned to exact second boundaries with cleanup on unmount.
- **`components/SiteHeader.tsx` & `components/SiteFooter.tsx`**: Replaced six duplicated HTML headers/footers with single reusable components driven by `usePathname()` and `<Link>`.
- **`components/FilmBookClient.tsx`**: Ported the `All / Films / Books` medium filter and the accessible scrollable `Books Read (2026–)` / `Want to Read` modal (`Esc` key, backdrop dismiss, body scroll lock, focus restoration, sticky year headings, and `>= 2026` filter) into a single client component.

### Step 5 — Build App Router Pages & Global Styles
- **`app/globals.css`**: Ported the full dark editorial design system (`styles.css` — `#09090a` canvas, `#0c0c0d` framed sheet, `960px` max width, inverted white-on-dark blend mode, compact uniform project & cover thumbnails, reading-list modal, and vaulted Thoughts overlay), connecting `--font-serif`, `--font-sans`, and `--font-mono` to `next/font/google` CSS variables.
- **`app/layout.tsx`**: Configured self-hosted `Newsreader`, `Inter`, and `IBM_Plex_Mono` fonts, global metadata title template (`%s — Isaac Kim`), and the shared `.page` / `.page-layout` / `.page-content` frame.
- **`app/page.tsx`**: Server-side redirect from `/` to `/front`.
- **`app/front/page.tsx`**: Ported the centered Hegel's spiral diagram (`next/image` with `priority`) and the 4 philosophical quotes (Kant, Dostoevsky, Žižek/Kierkegaard, Kafka).
- **`app/about/page.tsx`**: Ported Personal Background, Education (*University of Michigan* + *University of Freiburg*), Spoken Languages, Tech Stack, and Experience & Timeline.
- **`app/projects/page.tsx`**: Server-rendered Projects archive using `next/image` and `FormattedText`.
- **`app/thoughts/page.tsx` & `app/thoughts/[id]/page.tsx`**: Server-rendered Thoughts index (preserving the opaque `WIP · Thoughts Vaulted` cover while `THOUGHTS_VAULTED = true`) and statically generated individual post pages (`generateStaticParams` + `generateMetadata`) with inline figures and previous/next post navigation.
- **`app/film-book/page.tsx` & `app/not-found.tsx`**: Wired up Film / Book and a matching editorial 404 view.

### Step 6 — Remove Superseded Static Files & Verify Build
- Removed old static HTML, JS, CSS, `dev.sh`, `vercel.json`, and `.vercelignore` files so Vercel cleanly detects and builds the Next.js App Router app without conflicting static routing rules.
- Installed dependencies (`npm install`), ran TypeScript type checking (`npm run typecheck`), and verified a full production build (`npm run build`).

---

## Route & URL Map

| URL | App Router File | Render Mode |
| --- | --- | --- |
| `/` | `app/page.tsx` | Server redirect → `/front` |
| `/front` | `app/front/page.tsx` | Static (Server Component) |
| `/about` | `app/about/page.tsx` | Static (Server Component) |
| `/projects` | `app/projects/page.tsx` | Static (Server Component) |
| `/thoughts` | `app/thoughts/page.tsx` | Static (Server Component, vaulted via flag) |
| `/thoughts/[id]` | `app/thoughts/[id]/page.tsx` | Static (`generateStaticParams`) |
| `/film-book` | `app/film-book/page.tsx` | Static shell + `FilmBookClient` |
| `/*.html` (legacy) | `next.config.ts` | Permanent `308` redirect to clean URL |

---

## How to Edit Content Going Forward

All content authoring stays identical to the backtick workflow you already use—just in `.ts` files instead of `.js`:

- **Add/edit a project**: Edit `PROJECTS` in `data/projects.ts`. Place new images in `public/media/logo/` (or `public/media/projects/`) and reference them as `"/media/..."`.
- **Add/edit a Thought post**: Edit `POSTS` in `data/posts.ts` with a `date: "YYYY-MM-DD"`. `Studio Notes XX` numbers still auto-increment chronologically.
- **Un-vault Thoughts**: Change `export const THOUGHTS_VAULTED = true;` to `false` in `data/posts.ts`.
- **Add/edit Films, Books, or Reading Lists**: Edit `MOVIES_BOOKS`, `BOOKS_READ` (2026+), or `BOOKS_WANT_TO_READ` in `data/movies-books.ts`. Place covers in `public/media/cover/` and reference as `"/media/cover/..."`.
- **Edit Header / Footer**: Update `components/SiteHeader.tsx` or `components/SiteFooter.tsx` once—all pages update immediately.

---

## Local Development & Vercel Deployment

### Local Development
```bash
npm install      # First time or after dependency updates
npm run dev      # Starts http://localhost:3000 with Turbopack live reload
npm run typecheck
npm run build    # Production verification build
```

### Deploying on Vercel (Git Integration)
1. Commit and push to `origin/main`.
2. In Vercel (**Project Settings → Build & Development Settings**), ensure **Framework Preset** is set to **Next.js** (Vercel auto-detects this on import; if you already imported the static version earlier, switch the preset to **Next.js** and clear any custom Build Command / Output Directory overrides).
3. Every `git push` to `main` automatically builds and deploys the updated site.

---

## Verification Checklist

- [x] Public-only assets isolated in `public/media/` (no resume PNG/PDF exposed)
- [x] All 6 routes + dynamic `/thoughts/[id]` implemented in App Router
- [x] Shared layout, typography (`next/font/google`), and `960px` dark editorial frame preserved
- [x] Thoughts vault toggle (`THOUGHTS_VAULTED`) & auto-numbered Studio Notes preserved
- [x] Film / Book medium filter & scrollable 2026+ reading list popups preserved
- [x] `npm install` completed (27 packages, Next.js `15.5.29` / React `19` / TypeScript `5`)
- [x] `npm run typecheck` (`tsc --noEmit`) passed with 0 errors
- [x] `npm run build` passed — 10/10 static/SSG pages generated in 2.4s:

```text
Route (app)                                     Size  First Load JS
┌ ○ /                                          128 B         103 kB
├ ○ /_not-found                                128 B         103 kB
├ ○ /about                                     128 B         103 kB
├ ○ /film-book                               3.21 kB         111 kB
├ ○ /front                                     165 B         108 kB
├ ○ /projects                                  165 B         108 kB
├ ○ /thoughts                                  488 B         106 kB
└ ● /thoughts/[id]                             172 B         111 kB
    └ /thoughts/on-cognition-and-the-spiral
```
