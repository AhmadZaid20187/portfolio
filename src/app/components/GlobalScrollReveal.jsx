'use client';

import { useEffect } from 'react';

/**
 * GlobalScrollReveal — attaches IntersectionObserver to all .reveal-on-scroll
 * elements site-wide. Placed once in layout so it catches all sections.
 */
export default function GlobalScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal-on-scroll');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      targets.forEach((t) => t.classList.add('in-view'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return null;
}
