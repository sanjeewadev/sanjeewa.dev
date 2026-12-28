import { projects } from "@/data/projects";

function ProjectImage({ image, className }) {
  return (
    <img
      className={className}
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      decoding="async"
    />
  );
}

function Project({ project }) {
  return (
    <article id={project.id} className="project" aria-labelledby={project.id + "-title"}>
      <div className="project-identity">
        <h3 id={project.id + "-title"}>{project.name}</h3>
        <p className="project-context">{project.context}</p>
      </div>

      <div className="project-content">
        <div className={project.cover ? "project-overview has-cover" : "project-overview"}>
          <p>{project.summary}</p>
          {project.cover && <ProjectImage image={project.cover} className="project-cover" />}
        </div>

        <details className="project-details">
          <summary aria-label={"Project details: " + project.name}>
            Project details <span className="project-toggle" aria-hidden="true" />
          </summary>

          <div className="project-expanded">
            <h4>My contribution</h4>
            <ul>
              {project.contributions.map((contribution) => (
                <li key={contribution}>{contribution}</li>
              ))}
            </ul>

            {project.technologies && (
              <p className="project-technologies">
                <strong>Tools and technologies</strong>
                {project.technologies.join(" · ")}
              </p>
            )}

            {project.screenshots && (
              <div className="project-screenshots">
                {project.screenshots.map((image) => (
                  <ProjectImage key={image.src} image={image} />
                ))}
              </div>
            )}

            {project.testimonial && (
              <figure className="project-testimonial">
                <blockquote>“{project.testimonial.quote}”</blockquote>
                <figcaption>{project.testimonial.author}</figcaption>
              </figure>
            )}

            {project.website && (
              <a className="project-website" href={project.website}>
                Visit {project.name} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </details>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="selected-work" aria-labelledby="work-title">
      <div className="container">
        <div className="work-layout">
          <h2 id="work-title">Selected work.</h2>
          <div className="project-list">
            {projects.map((project) => <Project key={project.id} project={project} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
