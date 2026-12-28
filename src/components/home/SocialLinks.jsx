import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { getEmailHref, profile } from '../../data/profile';

function SocialLinks({ includeEmail = false }) {
  return (
    <div className="profile-links">
      {includeEmail && (
        <a className="icon-link" href={getEmailHref()} aria-label="Send me an email">
          <FaEnvelope aria-hidden="true" />
          Email
        </a>
      )}
      <a className="icon-link" href={profile.social.github} target="_blank" rel="noreferrer">
        <FaGithub aria-hidden="true" />
        GitHub
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
      <a className="icon-link" href={profile.social.linkedin} target="_blank" rel="noreferrer">
        <FaLinkedinIn aria-hidden="true" />
        LinkedIn
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
    </div>
  );
}

export default SocialLinks;
