import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/hero/Hero';
import { DeveloperStats } from '../components/hero/DeveloperStats';
import { About } from '../components/about/About';
import { Skills } from '../components/skills/Skills';
import { Projects } from '../components/projects/Projects';
import { GithubActivity } from '../components/projects/GithubActivity';
import { Experience } from '../components/experience/Experience';
import { Services } from '../components/services/Services';
import { Contact } from '../components/contact/Contact';

export function Home() {
  const location = useLocation();

  useEffect(() => {
    const pathId = location.pathname.replace('/', '');
    const id = location.hash ? location.hash.replace('#', '') : pathId;
    if (!id) return;
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
    }
  }, [location.hash, location.pathname]);

  return (
    <>
      <Hero />
      <DeveloperStats />
      <About />
      <Skills />
      <Projects />
      <GithubActivity />
      <Experience />
      <Services />
      <Contact />
    </>
  );
}
