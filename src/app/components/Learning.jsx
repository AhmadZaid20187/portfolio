'use client';

import { useEffect } from 'react';
import SectionHeader from './SectionHeader';
import learningQueue from '../data/learning';

export default function Learning() {
  useEffect(() => {
    const items = document.querySelectorAll('.learning-item');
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

  return (
    <section className="section" id="learning" aria-labelledby="learning-heading">
      <SectionHeader num="07" label="SYSTEM UPGRADE" status="UPGRADE QUEUE" />

      <div className="section-head reveal-on-scroll">
        <h2 className="section-heading" id="learning-heading">
          SYSTEM<br /><span className="text-accent">UPGRADE</span>
        </h2>
        <p className="section-sub">
          What I&apos;m actively reviewing, learning and exploring right now.
        </p>
      </div>

      <div className="learning-queue" role="list" aria-label="Currently learning">
        {learningQueue.map((item, i) => (
          <div key={item.title} className="learning-item" role="listitem">
            <span className="learning-num">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <div className="learning-title">{item.title}</div>
              <div className="learning-desc">{item.desc}</div>
            </div>
            <span className={`learning-status ${item.status}`}>
              {item.status.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
