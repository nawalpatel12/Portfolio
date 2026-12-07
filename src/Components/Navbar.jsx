import { NAV_ITEMS } from "../data/DataSection";

export default function Navbar({ currentSection }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="Nawal Kishor Patel home">
          Nawal<span>.</span>
        </a>

        <nav className="primary-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={currentSection === item.id ? "active" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
