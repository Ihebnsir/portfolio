import NidsVisual from './NidsVisual';
import { getProjectBySlug } from '../../data/projects';
import '../../pages/detail.css';

// A real screenshot (project.image) wins, in a phone frame when image.device is 'phone';
// NIDS has no screenshot and keeps its drawn visual.
function ProjectVisual({ slug, priority = false }) {
  const image = getProjectBySlug(slug)?.image;

  if (image) {
    const phone = image.device === 'phone';
    const img = (
      <img
        className={phone ? undefined : 'shot'}
        src={image.src}
        srcSet={image.srcSet}
        sizes={phone ? '300px' : '(min-width: 1024px) 540px, 100vw'}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    );
    return phone ? <div className="phone phone--hero">{img}</div> : img;
  }

  return slug === 'nids' ? <NidsVisual /> : null;
}

export default ProjectVisual;
