import { Link } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';
import { getAdjacentProjects } from '../../data/projects';
import { preloadProps } from '../../routes';
import '../../pages/detail.css';

function ProjectPager({ currentSlug }) {
  const { previous, next } = getAdjacentProjects(currentSlug);
  if (!previous || !next) return null;

  return (
    <nav className="pager" aria-label="More projects">
      <div className="wrap pager-inner">
        <Link to={previous.route} className="pager-link pager-link--prev" {...preloadProps(previous.route)}>
          <span className="pager-dir"><FaArrowLeft aria-hidden="true" /> Previous project</span>
          <strong>{previous.shortName || previous.name}</strong>
        </Link>
        <Link to="/#projects" className="text-link pager-all">All projects</Link>
        <Link to={next.route} className="pager-link pager-link--next" {...preloadProps(next.route)}>
          <span className="pager-dir">Next project <FaArrowRight aria-hidden="true" /></span>
          <strong>{next.shortName || next.name}</strong>
        </Link>
      </div>
    </nav>
  );
}

export default ProjectPager;
