// Detail pages are split into their own chunks: the home page never downloads
// them. The same loaders are reused to preload a page when a visitor shows
// intent (hover or focus on a link to it), so the click feels instant.
export const loadCaseStudy = () => import('./pages/CaseStudyPage');
export const loadSkillBridge = () => import('./pages/SkillBridgeProject');
export const loadTunisieTelecom = () => import('./pages/TunisieTelecomExperience');

const loaderFor = (path) => {
  if (path === '/projects/skillbridge') return loadSkillBridge;
  if (path.startsWith('/projects/')) return loadCaseStudy;
  if (path.startsWith('/experience/')) return loadTunisieTelecom;
  return null;
};

// Returns event props for a <Link>: <Link to={route} {...preloadProps(route)} />
export const preloadProps = (path) => {
  const load = loaderFor(path);
  if (!load) return {};
  const preload = () => { load().catch(() => {}); };
  return { onMouseEnter: preload, onFocus: preload, onTouchStart: preload };
};
