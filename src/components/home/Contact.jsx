import CvLanguageMenu from '../CvLanguageMenu';
import SocialLinks from './SocialLinks';

function Contact() {
  return (
    <section id="contact" className="band" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="closing-body">
          <h2 id="contact-title">Contact</h2>
          <p className="section-lead">
            Email is the fastest way to reach me. I&apos;m open to engineering internships and to
            conversations about networking, security and full-stack work.
          </p>
          <div className="action-row">
            <CvLanguageMenu buttonClassName="btn btn-secondary" showDownloadIcon />
          </div>
          <SocialLinks includeEmail />
        </div>
      </div>
    </section>
  );
}

export default Contact;
