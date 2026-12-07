import { PROJECTS } from '../data/DataSection';

export default function ProjectsSection() {
  return (
    <section className="content-section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">WHAT I'VE BUILT</p>
        <h2>
          My <span>Projects</span>
        </h2>
      </div>

      <div className="section-body">
        <p>
          A collection of practical projects where I apply my technical
          knowledge to solve real-world problems.
        </p>

        {PROJECTS.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="project-image">
              <img src={project.image} alt={project.alt} />
              <p className="project-caption">{project.caption}</p>
              <a
                className="view"
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
              </a>
            </div>

            <div className="project-info">
              <h4>{project.title}</h4>
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}