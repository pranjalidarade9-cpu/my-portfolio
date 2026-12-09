import { projects } from '../data/projects.js'

function Projects() {
  return (
    <section className="section" id="projects">
      <h2>Featured Projects</h2>
      <p>Here are a few projects I’ve been working on.</p>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <p className="project-type">{project.type}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <ul className="project-tags">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>

            {project.liveUrl && (
              <div className="project-links">
                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                  Live demo
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects