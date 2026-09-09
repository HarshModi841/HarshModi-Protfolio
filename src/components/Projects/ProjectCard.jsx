import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./ProjectCard.css";

function ProjectCard({ project, index }) {
  return (
    <article className="project-card">

      {/* Project Image */}
      <div className="project-image">
        <img
          src={project.image}
          alt={`${project.title} project preview`}
        />

        <div className="project-image-overlay"></div>

        <span className="project-number">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="project-card-links">

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
          >
            <FaGithub />
          </a>

          {project.demo && project.demo !== "#" && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live demo`}
            >
              <FaExternalLinkAlt />
            </a>
          )}

        </div>
      </div>

      {/* Project Content */}
      <div className="project-content">

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="project-technologies">
          {project.technologies.map((technology, techIndex) => (
            <span key={techIndex}>
              {technology}
            </span>
          ))}
        </div>

      </div>

    </article>
  );
}

export default ProjectCard;