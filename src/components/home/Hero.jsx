import { FaEnvelope } from 'react-icons/fa6';
import { getEmailHref, profile } from '../../data/profile';
import CvLanguageMenu from '../CvLanguageMenu';
import SocialLinks from './SocialLinks';

function Hero() {
  const { portrait } = profile;

  return (
    <section id="home" className="intro" aria-labelledby="intro-title">
      <div className="wrap intro-grid">
        <div className="intro-photo" data-enter style={{ '--d': '120ms' }}>
          <img
            className="intro-portrait"
            src={portrait.src}
            srcSet={portrait.srcSet}
            sizes="(min-width: 1024px) 400px, 200px"
            width={portrait.width}
            height={portrait.height}
            alt={portrait.alt}
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="intro-copy">
          <h1 id="intro-title">
            <span className="intro-name" translate="no" data-enter style={{ '--d': '0ms' }}>{profile.name}</span>
            <span className="intro-role" data-enter style={{ '--d': '70ms' }}>{profile.role}</span>
          </h1>

          <ul className="chip-row intro-facts" data-enter style={{ '--d': '150ms' }}>
            <li className="chip"><span className="dot dot-accent" aria-hidden="true" />{profile.status}</li>
            <li className="chip">{profile.school}</li>
            <li className="chip">{profile.location}</li>
          </ul>

          <div className="action-row" data-enter style={{ '--d': '210ms' }}>
            <CvLanguageMenu buttonClassName="btn btn-primary" showDownloadIcon />
            <a className="btn btn-secondary" href={getEmailHref()}>
              <FaEnvelope aria-hidden="true" />
              Email me
            </a>
          </div>

          <div data-enter style={{ '--d': '260ms' }}>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
