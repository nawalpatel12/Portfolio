import { useEffect, useState } from 'react';
import Navbar from './Components/Navbar';
import HeroSection from './Components/Herosection';
import AboutSection from './Components/AboutSection';
import SkillsSection from './Components/SkillsSection';
import ExperienceSection from './Components/ExperienceSection';
import ProjectsSection from './Components/ProjectsSection';
import ContactSection from './Components/ContactSection';
import Footer from './Components/Footer';
import ScrollToTopButton from './Components/ScrollToTopButton';
import { NAV_ITEMS } from './data/DataSection';

export default function App() {
  const [currentSection, setCurrentSection] = useState('home');

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    const targets = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setCurrentSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0,
      },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="ambient ambient-left" aria-hidden="true"></div>
      <div className="ambient ambient-right" aria-hidden="true"></div>

      <Navbar currentSection={currentSection} />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
        <Footer />
        <ScrollToTopButton />
      </main>
    </>
  );
}