import { CONTACT_ITEMS } from '../data/DataSection';

function ContactSvg({ id }) {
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
  if (id === 'email') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.5 5.5h17A1.5 1.5 0 0 1 22 7v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 17V7a1.5 1.5 0 0 1 1.5-1.5Zm.1 2 8.4 6.1 8.4-6.1H3.6Zm16.4 9V9.4l-7.4 5.4a1 1 0 0 1-1.2 0L4 9.4v7.1h16Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export default function ContactSection() {
  return (
    <section className="content-section" id="contact">
      <div className="section-heading">
        <p className="eyebrow">LET'S CONNECT</p>
        <h2>
          Get In <span>Touch</span>
        </h2>
      </div>

      <div className="section-body">
        <h3>Have an opportunity or an interesting idea?</h3>

        <p>
          I'm always interested in connecting with developers, recruiters, and
          people working on exciting projects. Feel free to reach out.
        </p>

        <div className="social-links-card">
          {CONTACT_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="social-card"
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
            >
              <div className="social-icon">
                <ContactSvg id={item.id} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}