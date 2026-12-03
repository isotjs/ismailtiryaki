import type { Project } from "../data/projects";
import { useI18n } from "../i18n";
import GithubIcon from "./GithubIcon";

export default function ProjectCard({ project }: { project: Project }) {
  const { t, lang } = useI18n();

  return (
    <article className="m3-card">
      <div className="m3-card__header">
        <h3 className="m3-card__title">{project.name}</h3>
        <div className="m3-card__chips">
          {project.kind === "organization" && (
            <span className="chip chip--tonal">{t.organization}</span>
          )}
          <span className="chip">{project.language}</span>
        </div>
      </div>
      <p className="m3-card__desc">{project.description[lang]}</p>
      <div className="m3-card__actions">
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
    </article>
  );
}
