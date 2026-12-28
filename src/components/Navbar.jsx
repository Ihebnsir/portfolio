import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaMoon, FaSun, FaXmark } from 'react-icons/fa6';
import { navItems, profile } from '../data/profile';
import CvLanguageMenu from './CvLanguageMenu';
import useTheme from '../hooks/useTheme';

const routeSections = [
  { prefix: '/projects', section: 'projects' },
  { prefix: '/experience', section: 'experience' },
];

function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const { theme, toggle } = useTheme();
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-30% 0px -55% 0px' });
    document.querySelectorAll('.site-main section[id]').forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    // While the menu covers the page, keep focus and screen readers inside it.
    const behind = [document.getElementById('main'), document.querySelector('.site-footer')].filter(Boolean);
    const menuButton = menuButtonRef.current;
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    behind.forEach((node) => { node.inert = true; });
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      behind.forEach((node) => { node.inert = false; });
      if (menuButton && document.activeElement && !document.activeElement.closest('#main')) menuButton.focus();
    };
  }, [menuOpen]);

  const current = isHome ? activeSection : routeSections.find(({ prefix }) => pathname.startsWith(prefix))?.section;
  const closeMenu = () => setMenuOpen(false);
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  const links = navItems.map((item) => (
    <Link
      key={item.section}
      to={`/#${item.section}`}
      aria-current={current === item.section ? 'location' : undefined}
      onClick={closeMenu}
    >
      {item.label}
    </Link>
  ));

  return (
    <header className="topbar">
      <nav className="wrap topbar-inner" aria-label="Main">
        <Link className="wordmark" to="/#home" onClick={closeMenu} translate="no">{profile.name}</Link>
        <div className="topbar-links">{links}</div>
        <div className="topbar-actions">
          <CvLanguageMenu buttonClassName="btn btn-secondary btn-small topbar-cv" />
          <button className="icon-button" type="button" onClick={toggle} aria-label={`Switch to ${nextTheme} theme`}>
            {theme === 'dark' ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
          </button>
          <button
            ref={menuButtonRef}
            className="icon-button menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </nav>
      <div className="mobile-menu" id="mobile-menu" hidden={!menuOpen}>
        {links}
        <CvLanguageMenu buttonClassName="btn btn-primary" onOptionSelect={closeMenu} />
      </div>
    </header>
  );
}

export default Navbar;
