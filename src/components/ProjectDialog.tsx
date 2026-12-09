import { useEffect, useId, useRef } from "react";
import type { Project } from "../data/projects";
import { useI18n } from "../i18n";
import GithubIcon from "./GithubIcon";

type Props = {
  project: Project;
  open: boolean;
  onClose: () => void;
};

export default function ProjectDialog({ project, open, onClose }: Props) {
  const { t, lang } = useI18n();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const { details } = project;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      contentRef.current?.scrollTo(0, 0);
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div ref={contentRef} className="project-dialog__content">
        <div className="project-dialog__header">
          <div className="project-dialog__heading">
            <h2 id={titleId} className="project-dialog__title">
              {project.name}
            </h2>
            <div className="project-dialog__chips">
              {project.kind === "organization" && (
                <span className="chip chip--tonal">{t.organization}</span>
              )}
              <span className="chip">{project.language}</span>
            </div>
          </div>
          <button
            type="button"
            className="project-dialog__close"
            onClick={onClose}
            aria-label={t.close}
          >
            ×
          </button>
        </div>

        <section className="project-dialog__section">
          <h3 className="project-dialog__section-title">{t.overviewTitle}</h3>
          <p className="project-dialog__summary">{details.summary[lang]}</p>
        </section>

        <section className="project-dialog__section">
          <h3 className="project-dialog__section-title">
            {t.contributionTitle}
          </h3>
          <div className="project-dialog__stats">
            {details.stats.map((stat) => (
              <div className="project-stat" key={stat.label.en}>
                <span className="project-stat__value">{stat.value}</span>
                <span className="project-stat__label">{stat.label[lang]}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="project-dialog__section">
          <h3 className="project-dialog__section-title">
            {t.highlightsTitle}
          </h3>
          <ul className="project-dialog__highlights">
            {details.highlights.map((highlight) => (
              <li key={highlight.en}>{highlight[lang]}</li>
            ))}
          </ul>
        </section>

        <div className="project-dialog__actions">
          <a
            className="m3-button m3-button--text"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon />
            {t.viewOnGitHub}
          </a>
          {project.external && (
            <a
              className="m3-button m3-button--tonal"
              href={project.external}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.visit}
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
