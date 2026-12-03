import { projects } from "../data/projects";
import { useI18n } from "../i18n";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const { t } = useI18n();

  return (
    <section className="section" id="projects">
      <h2 className="section__title">{t.projectsTitle}</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
