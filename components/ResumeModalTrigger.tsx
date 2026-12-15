"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const RESUME_PDF_PATH = "/media/resume.pdf";

export function ResumeModalTrigger() {
  const [isOpen, setIsOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    document.body.classList.add("modal-open");
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [isOpen]);

  const closeModal = () => {
    setIsOpen(false);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  return (
    <>
      <div className="profile-fact">
        <dt className="caption meta-label">Resume</dt>
        <dd className="caption profile-fact-val resume-fact-actions">
          <button
            ref={triggerRef}
            type="button"
            className="caption meta-link filter-btn"
            aria-haspopup="dialog"
            onClick={() => setIsOpen(true)}
          >
            View PDF ↗
          </button>
          <a
            className="caption meta-link"
            href={RESUME_PDF_PATH}
            download="Isaac_Kim_Resume.pdf"
          >
            Download ↓
          </a>
        </dd>
      </div>

      {isOpen &&
        createPortal(
          <div
            className="reading-modal-backdrop"
            onClick={(event) => {
              if (event.target === event.currentTarget) closeModal();
            }}
          >
            <div
              className="reading-modal resume-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="resume-modal-title"
            >
              <header className="reading-modal-header">
                <div className="reading-modal-top">
                  <span className="section-eyebrow reading-modal-eyebrow">
                    Curriculum Vitae · PDF
                  </span>
                  <div className="resume-modal-actions">
                    <a
                      className="caption meta-link"
                      href={RESUME_PDF_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Tab ↗
                    </a>
                    <a
                      className="caption meta-link"
                      href={RESUME_PDF_PATH}
                      download="Isaac_Kim_Resume.pdf"
                    >
                      Download ↓
                    </a>
                    <button
                      ref={closeBtnRef}
                      type="button"
                      className="caption meta-link filter-btn"
                      aria-label="Close resume viewer"
                      onClick={closeModal}
                    >
                      Close ×
                    </button>
                  </div>
                </div>

                <div className="reading-modal-title-row">
                  <h2 id="resume-modal-title" className="reading-modal-title">
                    Isaac Kim — Resume
                  </h2>
                  <span className="project-meta">PDF</span>
                </div>
              </header>

              <div className="resume-modal-body">
                <iframe
                  src={`${RESUME_PDF_PATH}#navpanes=0&pagemode=none&toolbar=0&view=FitH`}
                  title="Isaac Kim Resume PDF"
                  className="resume-pdf-frame"
                />
              </div>

              <footer className="reading-modal-footer resume-modal-footer">
                <span className="caption meta-label">
                  If the inline preview doesn&apos;t load on your browser, use{" "}
                  <a
                    className="meta-link"
                    href={RESUME_PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Tab ↗
                  </a>{" "}
                  or{" "}
                  <a
                    className="meta-link"
                    href={RESUME_PDF_PATH}
                    download="Isaac_Kim_Resume.pdf"
                  >
                    Download ↓
                  </a>
                  .
                </span>
              </footer>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
