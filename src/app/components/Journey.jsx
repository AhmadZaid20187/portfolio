'use client';

import { useEffect } from 'react';
import SectionHeader from './SectionHeader';
import journey from '../data/journey';

export default function Journey() {
  useEffect(() => {
    const items = document.querySelectorAll('.journey-item');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      items.forEach((el) => el.classList.add('in-view'));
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
      { threshold: 0.15 }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const statusLabel = (s) => {
    if (s === 'foundation') return 'FOUNDATION';
    if (s === 'learning') return 'LEARNING';
    return 'UPCOMING';
  };

  return (
    <section className="section" id="journey" aria-labelledby="journey-heading">
      <SectionHeader num="05" label="JOURNEY" status={`${journey.length} MILESTONES`} />

      <div className="section-head reveal-on-scroll">
        <h2 className="section-heading" id="journey-heading">
          THE<br /><span className="text-accent">EVOLUTION</span>
        </h2>
        <p className="section-sub">
          From cybersecurity fundamentals to full-stack development — the path so far.
        </p>
      </div>

      <div className="journey-track" role="list" aria-label="Journey timeline">
        {journey.map((item, i) => (
          <div
            key={item.title}
            className={`journey-item status-${item.status}`}
            role="listitem"
          >
            <div className="journey-node" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </div>
            <div className="journey-title">{item.title}</div>
            <span className="journey-status">{statusLabel(item.status)}</span>
            <p className="journey-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
