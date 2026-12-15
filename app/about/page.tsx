import type { Metadata } from "next";
import { ResumeModalTrigger } from "@/components/ResumeModalTrigger";

export const metadata: Metadata = {
  title: "About Me",
  description: "About Isaac Kim — personal background and technical stack.",
};

export default function AboutPage() {
  return (
    <>
      <section className="display-hero" aria-label="Page title">
        <h1 className="display-title">About Me</h1>
      </section>

      <hr className="rule" />

      <section className="essay-grid about-grid" aria-label="Personal background and tech stack">
        {/* Left column: Personal Background */}
        <article className="essay-col">
          <h2 className="section-eyebrow">Personal Background</h2>
          <p>
            I&apos;m Isaac Kim, a developer and writer interested in the intersection of
            software engineering, philosophy, and accessibility.
          </p>
          <p className="indent">
            I completed a double major in Computer Science and German Studies at the
            University of Michigan, including a year-long exchange at the University of
            Freiburg in Germany. My engineering work spans full-stack web applications,
            accessible community tools, distributed systems, and applied AI / RAG
            pipelines—alongside reading, taking notes, and building small independent
            projects.
          </p>

          <dl className="profile-facts">
            <div className="profile-fact">
              <dt className="caption meta-label">Based In</dt>
              <dd className="caption profile-fact-val">Bergen County, NJ, USA</dd>
            </div>
            <div className="profile-fact">
              <dt className="caption meta-label">Education</dt>
              <dd className="caption profile-fact-val">
                <em className="profile-fact-highlight">University of Michigan</em>
                <span className="profile-fact-sub">
                  B.S. in Computer Science &amp; German Studies · 2022–2026
                </span>
                <em className="profile-fact-highlight profile-fact-highlight--spaced">
                  University of Freiburg
                </em>
                <span className="profile-fact-sub">
                  Year-Long Exchange Program, Germany · 2025–2026
                </span>
              </dd>
            </div>
            <div className="profile-fact">
              <dt className="caption meta-label">Focus</dt>
              <dd className="caption profile-fact-val">Full-Stack Web, Systems, AI</dd>
            </div>
            <div className="profile-fact">
              <dt className="caption meta-label">Languages</dt>
              <dd className="caption profile-fact-val">English, Korean, German</dd>
            </div>
            <ResumeModalTrigger />
          </dl>
        </article>

        {/* Right column: Tech Stack */}
        <article className="essay-col">
          <h2 className="section-eyebrow">Tech Stack</h2>
          <p>
            <em>Here are some tools I&apos;ve learned to use over the years:</em>
          </p>

          <div className="stack-groups">
            <div className="stack-group">
              <h3 className="stack-category">Languages</h3>
              <p className="stack-items">
                C/C++, Go, Swift, Python, Java, JavaScript, SQL, HTML/CSS, Bash
              </p>
            </div>

            <div className="stack-group">
              <h3 className="stack-category">Frameworks</h3>
              <p className="stack-items">
                React, Node.js, Flask, Spring Boot, SwiftUI, Bootstrap
              </p>
            </div>

            <div className="stack-group">
              <h3 className="stack-category">Cloud &amp; Data</h3>
              <p className="stack-items">
                AWS, Google Cloud, Firebase, Cloudflare, Oracle DB, MongoDB
              </p>
            </div>

            <div className="stack-group">
              <h3 className="stack-category">Tools &amp; AI</h3>
              <p className="stack-items">Git, LLM / RAG pipelines, OpenAI API</p>
            </div>
          </div>

          <p className="para-gap">
            Relevant coursework includes Operating Systems, Distributed Systems (Go), Web
            Systems, Data Structures &amp; Algorithms, Machine Learning, Image Processing
            &amp; Computer Graphics, and AI App Development.
          </p>
          <p className="para-gap">
            <em>Always open to thoughtful conversations and collaborations.</em>
          </p>
        </article>
      </section>

      <hr className="rule" />

      <section className="notes-grid" aria-label="Experience and timeline">
        <div className="notes-body">
          <h2 className="section-eyebrow section-eyebrow--centered-list">
            Experience &amp; Timeline
          </h2>
          <ol className="notes-list caption">
            <li>
              <strong>Sep 2025 – Aug 2026 · University of Freiburg</strong> (Freiburg,
              Germany) — Official year-long exchange program focusing on Machine Learning,
              Image Processing, and Computer Graphics (B.S. conferred May 2026).
            </li>
            <li>
              <strong>May 2025 – Aug 2025 · LG CNS America Inc.</strong> (Englewood Cliffs,
              NJ) — Software Engineer Intern. Built an Oracle/Python anomaly-detection
              pipeline scanning 500K+ shipment logs/month (cutting manual detection time by
              60%), deployed an on-prem LLM + RAG pipeline reducing correction turnaround
              from 3 business days to 3 hours, and developed a React / Flask / Spring Boot
              review interface.
            </li>
            <li>
              <strong>Aug 2023 – May 2025 · U-M Tech for Social Good</strong> (Ann Arbor,
              MI) — Software Engineer (Student Volunteer). Led Ballet&amp;Books&apos; cloud
              migration from Firebase to AWS EC2, and re-architected WashtenawWelcome in
              reusable React components with mobile-first layouts and WCAG-compliant
              accessibility.
            </li>
            <li>
              <strong>Aug 2022 – May 2026 · University of Michigan</strong> (Ann Arbor, MI)
              — B.S. in Computer Science and German Studies (Double Major).
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
