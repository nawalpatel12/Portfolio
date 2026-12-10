import { ABOUT_CARDS } from '../data/DataSection';
import Photo from "../assets/image.png";

function InfoIcon({ icon }) {
  switch (icon) {
    case 'role':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 7h-5V4c0-1.1-.9-2-2-2h-2c-1.1 0-2 .9-2 2v3H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zM9 12c.83 0 1.5.67 1.5 1.5S9.83 15 9 15s-1.5-.67-1.5-1.5S8.17 12 9 12zm3 6H6v-.75c0-1 2-1.5 3-1.5s3 .5 3 1.5V18zm1-9h-2V4h2v5zm5 7.5h-4V15h4v1.5zm0-3h-4V12h4v1.5z" />
        </svg>
      );
    case 'company':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
        </svg>
      );
    case 'education':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
        </svg>
      );
  }
}

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div>
        <p className="eyebrow1">GET TO KNOW ME</p>
        <div className="SDportrait">
          <img className="portrait" src={Photo} alt="Nawal Patel" />
        </div>
      </div>

      <div>
        <div className="section-heading">
          <h2>
            About <span>Me</span>
          </h2>
        </div>

        <div className="section-body">
          <h3>Passionate About Technology. Driven by Innovation.</h3>

          <p>
            I'm Nawal Kishor Patel, a Computer Science graduate passionate about
            technology and software development. I enjoy exploring how
            technology can solve real-world problems and transform ideas into
            meaningful digital experiences. I believe in continuous learning,
            logical thinking, and building solutions that deliver real value.
          </p>

          <p>
            I hold a Bachelor of Technology in Computer Science and Engineering with a specialization in Data Science
            and Analytics from DIT University, Dehradun, India. and Also Worked in React, JavaScript,
            React.js, Tailwind CSS, ASP.NET Core (Clean Architecture / CQRS),
            SQL, and MongoDB. I focus on building clean, modular
            architectures, GIS and analytics dashboards, RBAC workflows, and
            high-performance user experiences.
          </p>

          <div className="aboutgrid">
            {ABOUT_CARDS.map((card) => (
              <div className="abtsocial-card" key={card.key}>
                <div className="social-icon">
                  <InfoIcon icon={card.icon} />
                </div>
                <h4>{card.title}</h4>
                <p>
                  {card.href ? (
                    <a
                      className="view"
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {card.text}
                    </a>
                  ) : (
                    card.text
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}