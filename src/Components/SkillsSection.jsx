import { EXTRA_TECH, SKILL_GROUPS } from '../data/DataSection';

function TechBadge({ item }) {
  return (
    <span className="skill-chip">
      {item.customApiSvg ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 5h16v4H4zM4 11h16v4H4zM4 17h16v2H4z" fill="currentColor" />
          <circle cx="7" cy="7" r="1" fill="#101521" />
          <circle cx="7" cy="13" r="1" fill="#101521" />
        </svg>
      ) : (
        <img src={item.logo} alt="" />
      )}
      {item.name}
    </span>
  );
}

export default function SkillsSection() {
  return (
    <section className="content-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">MY EXPERTISE</p>
        <h2>
          Technical <span>Skills</span>
        </h2>
      </div>

      <div className="section-body">
        <p>
          Technologies and tools I use to develop modern applications
          and solve technical problems.
        </p>

        <div className="skill-card">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-item" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.summary}</p>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <TechBadge key={skill.name} item={skill} />
                ))}
              </div>

              <p className="skill-description">{group.footer}</p>
            </div>
          ))}
        </div>

        <div className="extra-skills">
          <h3>ADDITIONAL LANGUAGES, LIBRARIES & INFRASTRUCTURE</h3>

          <div className="extra-skill-list">
            {EXTRA_TECH.map((tech) => (
              <TechBadge key={tech.name} item={tech} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}