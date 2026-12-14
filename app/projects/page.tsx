import type { Metadata } from "next";
import Image from "next/image";
import { Fragment } from "react";
import { FormattedText } from "@/components/FormattedProse";
import { PROJECTS } from "@/data/projects";
import { splitParagraphs } from "@/lib/prose";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected software and engineering projects by Isaac Kim.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="display-hero" aria-label="Page title">
        <h1 className="display-title">Projects</h1>
      </section>

      <hr className="rule" />

      <section id="projects-list" className="projects-list" aria-label="Project archive">
        {PROJECTS.length === 0 ? (
          <p className="caption projects-empty">
            No projects listed yet. Add entries in data/projects.ts.
          </p>
        ) : (
          PROJECTS.map((project, index) => {
            const num = String(index + 1).padStart(2, "0");
            const metaParts = [num, project.year, project.status].filter(Boolean);
            const leadParagraphs = splitParagraphs(project.lead);
            const bodyParagraphs = splitParagraphs(project.paragraphs);
            const hasStack = project.stack.length > 0;
            const hasLinks = Boolean(project.links && project.links.length > 0);

            return (
              <Fragment key={project.id}>
                {index > 0 && <hr className="rule" />}
                <article id={project.id} className="project-entry">
                  <div className="project-media">
                    <figure className="project-figure">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          width={850}
                          height={764}
                          sizes="(max-width: 768px) 220px, 245px"
                          priority={index === 0}
                          className={
                            project.invertImage
                              ? "project-img project-img--invert"
                              : "project-img"
                          }
                        />
                      ) : (
                        <div className="project-placeholder" aria-hidden="true">
                          <span className="project-placeholder-code">{`FIG. ${num}`}</span>
                          <span className="project-placeholder-label">
                            {project.year ? `${project.title} · ${project.year}` : project.title}
                          </span>
                        </div>
                      )}
                      <figcaption className="caption project-caption">
                        {project.caption ||
                          `Fig. ${num} — ${project.title}${project.year ? ` (${project.year})` : ""}`}
                      </figcaption>
                    </figure>
                  </div>

                  <div className="essay-col project-body">
                    <header className="project-header">
                      <div className="project-title-row">
                        <h2 className="project-title">{project.title}</h2>
                        {metaParts.length > 0 && (
                          <span className="project-meta">{metaParts.join(" · ")}</span>
                        )}
                      </div>

                      {(hasStack || hasLinks) && (
                        <div className="project-subbar">
                          {hasStack && (
                            <span className="project-stack">{project.stack.join(" / ")}</span>
                          )}
                          {hasLinks && (
                            <div className="project-links">
                              {project.links?.map((link) => (
                                <a
                                  key={`${link.label}-${link.href}`}
                                  className="caption meta-link"
                                  href={link.href}
                                  target={/^https?:\/\//i.test(link.href) ? "_blank" : undefined}
                                  rel={
                                    /^https?:\/\//i.test(link.href)
                                      ? "noopener noreferrer"
                                      : undefined
                                  }
                                >
                                  {link.label}
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </header>

                    {leadParagraphs.map((text, lIdx) => (
                      <p
                        key={lIdx}
                        className={lIdx === 0 ? "project-lead" : "project-lead para-gap"}
                      >
                        <em>{text}</em>
                      </p>
                    ))}

                    {bodyParagraphs.map((text, pIdx) => (
                      <p key={pIdx} className={pIdx === 0 ? "para-gap" : "indent"}>
                        <FormattedText text={text} />
                      </p>
                    ))}
                  </div>
                </article>
              </Fragment>
            );
          })
        )}
      </section>
    </>
  );
}
