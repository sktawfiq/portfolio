import projects from "../data/projects.js"
import ProjectCard from "./ProjectCard.jsx"

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <h2>Featured Projects</h2>

      <p className="projects-intro">
        A selection of projects I've built while developing
        my frontend and web development skills.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects