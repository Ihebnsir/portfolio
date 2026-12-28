import './styles/system.css';
import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollManager from './components/ScrollManager';
import { cvOptions, profile } from './data/profile';
import HomePage from './pages/HomePage';
import { loadCaseStudy, loadSkillBridge, loadTunisieTelecom } from './routes';

const CaseStudyPage = lazy(loadCaseStudy);
const SkillBridgeProject = lazy(loadSkillBridge);
const TunisieTelecomExperience = lazy(loadTunisieTelecom);

const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };

const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: 'Telecommunications Engineering Student & Full-Stack Developer',
  url: 'https://ihebncir.tech/',
  image: 'https://ihebncir.tech/portrait-880.webp',
  email: `mailto:${profile.email}`,
  subjectOf: cvOptions.map(({ label, language, url }) => ({
    '@type': 'DigitalDocument',
    name: `Curriculum Vitae (${label})`,
    inLanguage: language,
    url: new URL(url, 'https://ihebncir.tech/').href,
  })),
  sameAs: [profile.social.github, profile.social.linkedin],
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'ENET\'Com, École Nationale d\'Electronique et des Télécommunications de Sfax',
  },
  knowsAbout: [
    'Telecommunications',
    'Networking',
    'Cybersecurity',
    'Full-stack development',
    'Machine learning',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: profile.location.split(',')[0].trim(),
    addressCountry: 'TN',
  },
};

// Keeps the footer below the fold while a detail page chunk loads.
const routeFallback = <div className="route-loading" aria-busy="true" />;

function App() {
  return (
    <Router future={routerFuture}>
      <script type="application/ld+json">{JSON.stringify(personStructuredData)}</script>
      <ScrollManager />
      <div className="App site">
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar />
        <main id="main" className="site-main" tabIndex={-1}>
          <Suspense fallback={routeFallback}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects/skillbridge" element={<SkillBridgeProject />} />
              <Route path="/projects/:slug" element={<CaseStudyPage />} />
              <Route path="/experience/tunisie-telecom" element={<TunisieTelecomExperience />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <footer className="site-footer">
          <div className="wrap">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>{profile.location}</span>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
