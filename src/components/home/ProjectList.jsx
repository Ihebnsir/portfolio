import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import { preloadProps } from '../../routes';
import LabTopology from './LabTopology';

// Points shown under each project: the first three features from the data.
const POINTS = 3;

const isPhone = (project) => project.image?.device === 'phone';

const mediaClass = (project) => {
  if (!project.image) return 'work-media work-media--diagram';
  return isPhone(project) ? 'work-media work-media--phone' : 'work-media';
};

function ProjectMedia({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image.src}
        srcSet={project.image.srcSet}
        sizes={isPhone(project) ? '(min-width: 1024px) 240px, 46vw' : '(min-width: 1024px) 640px, 100vw'}
        width={project.image.width}
        height={project.image.height}
        alt={project.image.alt}
        loading="lazy"
        decoding="async"
      />
    );
  }
  if (project.slug === 'nids') return <LabTopology />;
  return null;
}

function ProjectList() {
  return (
    <section id="projects" className="band" aria-labelledby="projects-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="projects-title">Projects</h2>
          <p className="section-lead">An Android security app, web security, machine-learning intrusion detection and a full-stack learning platform, each with a case study.</p>
        </header>

        <ul className="work-list">
          {projects.map((project) => {
            const name = project.shortName || project.name;
            return (
              <li key={project.slug} className="work-item">
                <Link
                  to={project.route}
                  className={mediaClass(project)}
                  tabIndex={-1}
                  aria-hidden="true"
                  {...preloadProps(project.route)}
                >
                  <ProjectMedia project={project} />
                </Link>

                <div className="work-body">
                  <p className="chip work-status">
                    <span className={project.statusTone === 'live' ? 'dot dot-accent' : 'dot'} aria-hidden="true" />
                    {project.status}
                  </p>
                  <h3 translate={project.shortName ? undefined : 'no'}>{project.name}</h3>
                  <p className="work-summary">{project.description}</p>
                  <ul className="work-points">
                    {project.features.slice(0, POINTS).map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <ul className="tag-list" aria-label={`${name} technologies`}>
                    {project.featuredTechnologies.map((tech) => <li key={tech} className="tag">{tech}</li>)}
                  </ul>
                  <div className="action-row">
                    <Link
                      to={project.route}
                      className="btn btn-primary"
                      aria-label={`Read the ${name} case study`}
                      {...preloadProps(project.route)}
                    >
                      Read case study
                    </Link>
                    {project.downloadUrl && (
                      <a
                        className="btn btn-secondary"
                        href={project.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Download ${name} for Android (opens in a new tab)`}
                      >
                        Download
                      </a>
                    )}
                    {project.sourceUrl && (
                      <a
                        className="btn btn-secondary"
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${name} source code on GitHub (opens in a new tab)`}
                      >
                        Source code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        className="btn btn-secondary"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${name} live demo (opens in a new tab)`}
                      >
                        Open live demo
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default ProjectList;
