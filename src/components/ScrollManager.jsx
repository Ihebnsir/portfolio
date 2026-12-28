import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const MAX_ATTEMPTS = 20;
const RETRY_DELAY = 50;
// Late content (e.g. certificate PDF previews) can shift the target after we scroll.
const SETTLE_CHECKS = [250, 600, 1200, 2000];

const prefersReducedMotion = () => typeof window.matchMedia === 'function'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scrolls without the global `scroll-behavior: smooth`.
const jump = (scroll) => {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  scroll();
  root.style.scrollBehavior = previous;
};

const headerOffset = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-offset')) || 0;

// Scrolls to the top on route change, or to the #hash target once it has mounted.
// Depends on location.key so clicking the same link twice still scrolls.
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const previousPathname = useRef(null);

  useEffect(() => {
    const changedPage = previousPathname.current !== pathname;
    previousPathname.current = pathname;

    if (!hash) {
      jump(() => window.scrollTo(0, 0));
      return undefined;
    }

    const id = decodeURIComponent(hash.slice(1));
    const timers = [];
    let attempts = 0;
    let userScrolled = false;
    const stopFollowing = () => { userScrolled = true; };
    const userEvents = ['wheel', 'touchstart', 'keydown', 'mousedown'];
    userEvents.forEach((type) => window.addEventListener(type, stopFollowing, { passive: true }));

    // Re-align instantly if the target drifted while the page was still settling.
    const realign = () => {
      const target = document.getElementById(id);
      if (!target || userScrolled) return;
      const drift = target.getBoundingClientRect().top - headerOffset();
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (Math.abs(drift) > 4 && !(drift > 0 && atBottom)) jump(() => target.scrollIntoView({ block: 'start' }));
    };

    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (target) {
        // Arriving from another page: jump, then follow layout shifts.
        // Same page: smooth scroll unless the user prefers reduced motion.
        if (changedPage || prefersReducedMotion()) {
          jump(() => target.scrollIntoView({ block: 'start' }));
          SETTLE_CHECKS.forEach((delay) => timers.push(setTimeout(realign, delay)));
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }
      attempts += 1;
      if (attempts < MAX_ATTEMPTS) timers.push(setTimeout(scrollToTarget, RETRY_DELAY));
    };

    scrollToTarget();
    return () => {
      timers.forEach(clearTimeout);
      userEvents.forEach((type) => window.removeEventListener(type, stopFollowing));
    };
  }, [pathname, hash, key]);

  return null;
}

export default ScrollManager;
