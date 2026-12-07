function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-header">
        <h3>{project.title}</h3>
        <span className="project-status">{project.status}</span>
      </div>

      <p className="project-description">
        {project.description}
      </p>

      <ul className="project-technologies">
        {project.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>

      {project.liveUrl && (
        <a
          className="project-link"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Live Demo ↗
        </a>
      )}
    </article>
  )
}

export default ProjectCard