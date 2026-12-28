import { useEffect } from 'react';

// Elements that fade up once when they first scroll into view.
const SELECTOR = [
  '.section-head',
  '.work-item',
  '.timeline-row',
  '.skill-group',
  '.credential-row',
  '.closing-body',
  // Detail pages
  '.fact',
  '.card',
  '.step',
  '.flow',
  '.tag-group',
  '.callout-box',
  '.gallery-item',
  '.pager-link',
].join(', ');

const prefersReducedMotion = () => typeof window.matchMedia === 'function'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Content is only hidden after this hook confirms it can reveal it again
// (IntersectionObserver available, motion allowed), so it never stays invisible.
function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) return undefined;

    const nodes = Array.from(root.querySelectorAll(SELECTOR));
    // A small stagger between siblings that enter together (skill groups, rows).
    nodes.forEach((node) => {
      const siblings = Array.from(node.parentElement.children).filter((child) => child.matches(SELECTOR));
      node.style.setProperty('--i', String(Math.min(siblings.indexOf(node), 5)));
      node.dataset.reveal = '';
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.revealed = 'true';
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

    nodes.forEach((node) => observer.observe(node));
    root.classList.add('reveal-ready');

    return () => {
      observer.disconnect();
      root.classList.remove('reveal-ready');
    };
  }, [rootRef]);
}

export default useReveal;
