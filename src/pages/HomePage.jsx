import { useRef } from 'react';
import CertificationList from '../components/home/CertificationList';
import Contact from '../components/home/Contact';
import ExperienceList from '../components/home/ExperienceList';
import Hero from '../components/home/Hero';
import ProjectList from '../components/home/ProjectList';
import SkillsList from '../components/home/SkillsList';
import useReveal from '../hooks/useReveal';
import './home.css';

function HomePage() {
  const rootRef = useRef(null);
  useReveal(rootRef);

  return (
    <div className="home" ref={rootRef}>
      <Hero />
      <ProjectList />
      <ExperienceList />
      <SkillsList />
      <CertificationList />
      <Contact />
    </div>
  );
}

export default HomePage;
