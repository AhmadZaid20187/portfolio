'use client';

import { useEffect, useRef } from 'react';

export default function Preloader() {
  const preloaderRef = useRef(null);
  const fillRef = useRef(null);
  const statusRef = useRef(null);

  useEffect(() => {
    const preloader = preloaderRef.current;
    const fill = fillRef.current;
    const status = statusRef.current;
    if (!preloader || !fill || !status) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      preloader.classList.add('hidden');
      document.body.classList.add('loaded');
      return;
    }

    const messages = ['LOADING ASSETS...', 'ESTABLISHING CONNECTION...', 'SYSTEM READY'];
    let pct = 0;
    let msgIndex = 0;
    status.textContent = messages[0];

    const interval = setInterval(() => {
      pct += Math.random() * 22 + 8;
      if (pct >= 100) pct = 100;
      fill.style.width = pct + '%';

      if (pct > 40 && msgIndex === 0) { msgIndex = 1; status.textContent = messages[1]; }
      if (pct >= 100 && msgIndex < 2) { msgIndex = 2; status.textContent = messages[2]; }

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          preloader.classList.add('hidden');
          document.body.classList.add('loaded');
        }, 220);
      }
    }, 90);

    // Safety timeout
    const safety = setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.classList.add('loaded');
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(safety);
    };
  }, []);

  return (
    <div id="preloader" ref={preloaderRef} aria-hidden="true">
      <div className="preloader-inner">
        <div className="preloader-label">
          INITIALIZING AHMAD.ZAID<span className="dots" />
        </div>
        <div className="preloader-bar">
          <div className="preloader-fill" ref={fillRef} />
        </div>
        <div className="preloader-status" ref={statusRef}>LOADING ASSETS...</div>
      </div>
    </div>
  );
}
