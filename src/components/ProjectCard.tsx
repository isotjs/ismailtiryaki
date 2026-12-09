import { useState } from "react";
import type { Project } from "../data/projects";
import { useI18n } from "../i18n";
import ArrowRightIcon from "./ArrowRightIcon";
import ExternalLinkIcon from "./ExternalLinkIcon";
import GithubIcon from "./GithubIcon";
import ProjectDialog from "./ProjectDialog";

export default function ProjectCard({ project }: { project: Project }) {
  const { t, lang } = useI18n();
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <article className="project-card">
      <div className="project-card__body">
        <div className="project-card__header">
          <h3 className="project-card__title">{project.name}</h3>
          <span className="project-card__meta">
            {project.kind === "organization" && (
              <>
                {t.organization}
                <span aria-hidden="true"> · </span>
              </>
            )}
            {project.language}
          </span>
        </div>
        <p className="project-card__desc">{project.description[lang]}</p>
      </div>

      <div className="project-card__footer">
        <button
          type="button"
          className="project-card__details"
          onClick={() => setDetailsOpen(true)}
        >
          {t.details}
          <ArrowRightIcon />
        </button>
        <div className="project-card__links">
          <a
            className="project-card__icon-link"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} · GitHub`}
          >
            <GithubIcon />
          </a>
          {project.external && (
            <a
              className="project-card__icon-link"
              href={project.external}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} · ${t.visit}`}
            >
              <ExternalLinkIcon />
            </a>
          )}
        </div>
      </div>

      <ProjectDialog
        project={project}
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
      />
    </article>
  );
}
