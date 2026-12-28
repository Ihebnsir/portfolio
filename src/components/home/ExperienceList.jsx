import { Link } from 'react-router-dom';
import { experiences } from '../../data/experiences';
import { education } from '../../data/profile';
import { preloadProps } from '../../routes';

// The data writes focus areas as one string: "Telecommunications • Network Access • IP-MSAN".
const splitTags = (text = '') => text.split('•').map((tag) => tag.trim()).filter(Boolean);

function ExperienceList() {
  return (
    <section id="experience" className="band band-alt" aria-labelledby="experience-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="experience-title">Experience and education</h2>
        </header>

        <ol className="timeline">
          {experiences.map((item) => (
            <li key={item.id} className="timeline-row">
              <p className="timeline-when">{item.date}</p>
              <div className="timeline-what">
                <h3>{item.title}</h3>
                <p className="timeline-org">{item.type} at {item.organization}, {item.location}</p>
                <p className="timeline-text">{item.description}</p>
                {item.training && <p className="timeline-text timeline-note">{item.training}</p>}
                <ul className="tag-list" aria-label="Focus areas">
                  {splitTags(item.category).map((tag) => <li key={tag} className="tag">{tag}</li>)}
                </ul>
                {item.route && (
                  <Link className="text-link" to={item.route} {...preloadProps(item.route)}>Read internship details</Link>
                )}
                {item.relatedProject && (
                  <Link className="text-link" to={item.relatedProject.route} {...preloadProps(item.relatedProject.route)}>
                    {item.relatedProject.label}
                  </Link>
                )}
              </div>
            </li>
          ))}
          {education.map((item) => (
            <li key={item.id} className="timeline-row">
              <p className="timeline-when">{item.when}</p>
              <div className="timeline-what">
                <h3>{item.title}</h3>
                <p className="timeline-org">{item.organization}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default ExperienceList;
