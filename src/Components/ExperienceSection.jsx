import { EXPERIENCE } from "../data/DataSection";

export default function ExperienceSection() {
  return (
    <section id="experience" className="content-section">
      <div className="section-body">
        <div className="section-heading">
          <span className="section-subtitle">MY JOURNEY</span>
          <h2>
            Professional <span>Experience</span>
          </h2>
          <br />
          <br />
          <p>
            My professional journey, practical experience, and continuous
            learning in software development.
          </p>
        </div>

        <div className="experience-container">
          <div className="experience-card">
            <div className="experience-top">
              <div className="experience-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                  aria-hidden="true"
                >
                  <path d="m18 16 4-4-4-4" />
                  <path d="m6 8-4 4 4 4" />
                  <path d="m14.5 4-5 16" />
                </svg>
              </div>

              <div className="experience-status">
                <span className="status-dot"></span>
                {EXPERIENCE.badge}
              </div>
            </div>

            <div className="experience-details">
              <h3>{EXPERIENCE.role}</h3>
              <h4>{EXPERIENCE.organization}</h4>

              <p className="experience-description">
                <span>Overview</span>
                <br />
                {EXPERIENCE.overview}
              </p>

              <h5>Key Responsibilities</h5>

              <ul className="experience-list">
                {EXPERIENCE.responsibilities.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>

              <h5>Technologies Used</h5>

              <div className="experience-tech">
                {EXPERIENCE.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
