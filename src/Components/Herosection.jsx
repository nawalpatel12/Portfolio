import { useEffect, useState } from 'react';
import { HEADER_SOCIALS, RESUME_LINK, ROLES } from '../data/DataSection';
import Photo from "../assets/image.png";
function SocialIcon({ id }) {
  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.31-3.76-1.31-.5-1.3-1.23-1.65-1.23-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.03.75 2.08v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 10.1H5.7V18h2.64v-7.9ZM7.02 6a1.53 1.53 0 1 0 0 3.06 1.53 1.53 0 0 0 0-3.06ZM18.3 13.48c0-2.38-1.27-3.49-2.97-3.49a2.57 2.57 0 0 0-2.32 1.28V10.1h-2.64V18H13v-4.27c0-1.12.21-2.2 1.6-2.2 1.36 0 1.38 1.27 1.38 2.27V18h2.32v-4.52Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.5 5.5h17A1.5 1.5 0 0 1 22 7v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 17V7a1.5 1.5 0 0 1 1.5-1.5Zm.1 2 8.4 6.1 8.4-6.1H3.6Zm16.4 9V9.4l-7.4 5.4a1 1 0 0 1-1.2 0L4 9.4v7.1h16Z" />
    </svg>
  );
}

export default function HeroSection() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const activeRole = ROLES[roleIdx];
    let timeout = deleting ? 50 : 100;

    if (!deleting && charCount === activeRole.length) {
      timeout = 1800;
    } else if (deleting && charCount === 0) {
      timeout = 400;
    }

    const timer = setTimeout(() => {
      if (!deleting && charCount < activeRole.length) {
        setCharCount((c) => c + 1);
      } else if (!deleting && charCount === activeRole.length) {
        setDeleting(true);
      } else if (deleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIdx((r) => (r + 1) % ROLES.length);
      }
    }, timeout);

    return () => clearTimeout(timer);
  }, [charCount, deleting, roleIdx]);

  return (
    <section className="home" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Welcome</p>

        <h1 id="hero-title">
          <span className="intro">Hi, I'm</span>
          <span className="name">Nawal Kishor Patel</span>
        </h1>

        <p className="typewriter-line">
          <span id="typewriter">{ROLES[roleIdx].slice(0, charCount)}</span>
          <span className="cursor">|</span>
        </p>

        <p className="summary">
          I build modern, scalable web applications with clean architecture,
          thoughtful interfaces, and reliable backend systems.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href={RESUME_LINK}>
            Download Resume
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </a>
          <a className="button button-secondary" href="#contact">
            Contact Me
          </a>
        </div>

        <ul className="social-links" aria-label="Social links">
          {HEADER_SOCIALS.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                aria-label={link.label}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
              >
                <SocialIcon id={link.id} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="portrait-column">
        <div className="portrait-glow" aria-hidden="true"></div>
        <img className="portrait" src={Photo} alt="Nawal Patel" />
      </div>
    </section>
  );
}