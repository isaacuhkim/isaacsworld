/**
 * Projects Data Source
 * --------------------
 * Edit this array to add, reorder, or update projects.
 * Use backtick strings (`...`) for multi-line leads & paragraphs:
 * leave a blank line to start a new paragraph, and wrap phrases in *asterisks* for italics.
 *
 * COPY-PASTE TEMPLATE FOR A NEW PROJECT:
 * {
 *   id: "project-slug",
 *   title: "Project Title",
 *   year: "2026",
 *   status: "Shipped",
 *   image: "/media/logo/example.png",
 *   imageAlt: "Short description of the project image",
 *   caption: "Fig. 06 — Project caption · 2026",
 *   invertImage: false,
 *   stack: ["Next.js", "TypeScript", "PostgreSQL"],
 *   lead: `
 *     Opening italic summary paragraph explaining what this project is and why it exists.
 *   `,
 *   paragraphs: `
 *     First body paragraph describing the problem, architecture, or motivation.
 *
 *     Second body paragraph (blank line starts a new paragraph with automatic indent).
 *   `,
 *   links: [
 *     { label: "Live ↗", href: "https://example.com" },
 *     { label: "GitHub ↗", href: "https://github.com/username/repo" }
 *   ],
 *   featured: false
 * }
 */

export interface ExternalLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  year: string;
  status?: string;
  image?: string;
  imageAlt?: string;
  caption?: string;
  invertImage?: boolean;
  stack: string[];
  lead?: string;
  paragraphs: string | string[];
  links?: ExternalLink[];
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: "cleanbucket",
    title: "CleanBucket",
    year: "2025",
    status: "iOS App",
    image: "/media/logo/trashbucket.png",
    imageAlt: "Trash bucket emblem for CleanBucket",
    caption: "Fig. 01 — CleanBucket iOS app · 2025",
    invertImage: true,
    stack: ["SwiftUI", "Swift", "Python", "Fetch.ai", "Cloudflare", "MongoDB"],
    lead: `
      An interactive iOS application that makes recycling social by letting users
      share, discover, and rate short recycling videos.
    `,
    paragraphs: `
      Built in Swift and SwiftUI with a Python and MongoDB backend, CleanBucket turns
      everyday recycling habits into a lightweight community feed where users post
      clips and engage with one another's efforts.

      Integrated AI models running on Cloudflare for automated video analysis,
      ranking, and personalized recommendations, alongside Fetch.ai agents that
      generate automated comments and sustain community engagement.
    `,
    links: [{ label: "GitHub ↗", href: "https://github.com/isaacuhkim/CleanBucket" }],
    featured: true,
  },
  {
    id: "plain",
    title: "plain",
    year: "2025",
    status: "Desktop App",
    image: "/media/logo/star.png",
    imageAlt: "Star emblem for the plain aircraft sizing desktop tool",
    caption: "Fig. 02 — plain 3D aircraft sizing desktop tool · 2025",
    invertImage: true,
    stack: ["Electron", "Three.js", "JavaScript", "MATLAB", "Python", "Tailwind CSS"],
    lead: `
      A desktop aircraft sizing and 3D visualization app wrapping University of
      Michigan's FAST (Future Aircraft Sizing Tool) in an interactive Electron and
      Three.js interface.
    `,
    paragraphs: `
      Built collaboratively to bring parametric sizing models for conventional and
      electrified aircraft (based on the AIAA SciTech 2025 FAST framework) out of raw
      scripts and into a visual desktop environment.

      Pairs a MATLAB and Python computation pipeline with a Vite, Tailwind CSS, and
      Three.js GLTF viewer for inspecting 3D aircraft configurations such as the
      Antonov An-178 and twin-turboprop STOL utility aircraft.
    `,
    links: [{ label: "GitHub ↗", href: "https://github.com/hawonc/plain" }],
    featured: true,
  },
  {
    id: "t4sg-ballet-books",
    title: "Ballet & Books",
    year: "2025",
    status: "Tech for Social Good",
    image: "/media/logo/dance.png",
    imageAlt: "Choreographic notation diagram for Ballet & Books",
    caption: "Fig. 03 — Ballet & Books platform (U-M Tech for Social Good) · 2025",
    invertImage: true,
    stack: ["TypeScript", "Next.js", "React", "Tailwind CSS", "GraphQL", "AWS EC2"],
    lead: `
      A web platform built with University of Michigan's Tech for Social Good for
      Ballet & Books, a nonprofit combining literacy mentorship with dance education.
    `,
    paragraphs: `
      Developed on a TypeScript, Next.js, Tailwind CSS, and GraphQL codebase to
      support program operations and community access for chapters and volunteers.

      Led the migration of Ballet & Books' cloud infrastructure from Firebase to AWS
      EC2, giving the engineering team greater deployment flexibility, clearer
      operational control, and room to scale.
    `,
    links: [{ label: "GitHub ↗", href: "https://github.com/isaacuhkim/T4SG-BalletBooks" }],
    featured: true,
  },
  {
    id: "washtenaw-welcome",
    title: "WashtenawWelcome",
    year: "2023–2024",
    status: "Tech for Social Good",
    image: "/media/logo/lighthouse.png",
    imageAlt: "Lighthouse silhouette emblem for WashtenawWelcome",
    caption: "Fig. 04 — WashtenawWelcome resource hub · 2023–2024",
    invertImage: true,
    stack: ["React", "HTML", "CSS", "JavaScript", "WCAG Accessibility"],
    lead: `
      A central resource hub for local immigrant families, international,
      out-of-state, and first-generation students navigating life in Washtenaw County.
    `,
    paragraphs: `
      Consolidates essential local information—including Ann Arbor transit and M-bus
      routes, grocery access, campus and community events, and international center
      resources—into one straightforward portal.

      Re-architected the frontend into reusable React components with responsive,
      mobile-first layouts and WCAG-compliant accessibility so residents can navigate
      critical services reliably on any device.
    `,
    links: [
      { label: "Live ↗", href: "https://mandyschen.github.io/WashtenawWelcome/" },
      { label: "GitHub ↗", href: "https://github.com/mandyschen/WashtenawWelcome" },
    ],
    featured: true,
  },
  {
    id: "unsicher",
    title: "Unsicher",
    year: "2024",
    status: "SpartanHack",
    image: "/media/logo/panorama.png",
    imageAlt: "Radiating panorama emblem for Unsicher",
    caption: "Fig. 05 — Unsicher counterparty safety check · 2024",
    invertImage: true,
    stack: ["Node.js", "JavaScript", "Python", "OpenAI API", "Google Cloud", "SQL", "HTML/CSS"],
    lead: `
      A web application built at SpartanHack to help people vet online
      counterparties—such as marketplace buyers and sellers—before meeting or
      transacting.
    `,
    paragraphs: `
      Generates a shareable verification link that captures IP-based location signals
      and flags discrepancies against the location or details claimed by the
      counterparty, paired with an OpenAI API integration that summarizes each
      interaction into a risk level with a plain-language explanation.

      Implemented link generation, authentication, and custom location inputs in
      Node.js, then collaborated with Michigan State developers to deploy on Google
      Cloud and tune risk thresholds through record analysis in Python.
    `,
    links: [{ label: "GitHub ↗", href: "https://github.com/hawonc/Unsicher" }],
    featured: false,
  },
];
