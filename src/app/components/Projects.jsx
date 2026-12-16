'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import SectionHeader from './SectionHeader';
import projects from '../data/projects';

function useScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll('.project-item');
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
}

function CaseStudyModal({ project, onClose }) {
  const cs = project.caseStudy || {};

  // Trap focus & close on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
    >
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-panel">
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close case study"
          autoFocus
        >
          ✕
        </button>
        <div className="modal-eyebrow">PROJECT {project.number} — CASE STUDY</div>
        <h3 className="modal-title" id="modalTitle">{project.title}</h3>
        <div className="modal-sub">{project.subtitle}</div>

        {cs.overview && (
          <div className="modal-section">
            <h4>OVERVIEW</h4>
            <p>{cs.overview}</p>
          </div>
        )}
        {cs.problem && (
          <div className="modal-section">
            <h4>PROBLEM</h4>
            <p>{cs.problem}</p>
          </div>
        )}
        {cs.solution && (
          <div className="modal-section">
            <h4>SOLUTION</h4>
            <p>{cs.solution}</p>
          </div>
        )}
        {cs.features?.length > 0 && (
          <div className="modal-section">
            <h4>FEATURES</h4>
            <ul>
              {cs.features.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>
        )}
        {cs.technology && (
          <div className="modal-section">
            <h4>TECHNOLOGY</h4>
            <p>{cs.technology}</p>
          </div>
        )}
        {cs.learned && (
          <div className="modal-section">
            <h4>WHAT I LEARNED</h4>
            <p>{cs.learned}</p>
          </div>
        )}

        <div className="modal-stack">
          {project.technologies.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeModal, setActiveModal] = useState(null);
  useScrollReveal();

  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <SectionHeader num="03" label="PROJECTS" status={`${projects.length} BUILDS LOGGED`} />

      <div className="section-head reveal-on-scroll">
        <h2 className="section-heading" id="projects-heading">
          SELECTED<br /><span className="text-accent">WORK</span>
        </h2>
        <p className="section-sub">
          Things I&apos;ve built while learning, experimenting and improving.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project, i) => (
          <article key={project.id} className="project-item">
            <div className={`project-visual ${project.visualClass}${project.imageUrl ? ' has-image' : ''}`}>
              {project.imageUrl ? (
                <Image
                  src={project.imageUrl}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              ) : (
                <span>{project.visualLabel}</span>
              )}
              <div className="pv-scan" />
            </div>
            <div className="project-info">
              <span className="project-number">PROJECT {project.number}</span>
              <h3 className="project-title">{project.title}</h3>
              <div className="project-subtitle">{project.subtitle}</div>
              <p className="project-desc">{project.description}</p>
              <div className="project-stack">
                {project.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="project-links">
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    LIVE DEMO
                  </a>
                ) : (
                  <span className="disabled">COMING SOON</span>
                )}
                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    GITHUB
                  </a>
                ) : (
                  <span className="disabled">NOT PUBLIC</span>
                )}
                <button
                  type="button"
                  onClick={() => setActiveModal(i)}
                  aria-label={`View case study for ${project.title}`}
                >
                  CASE STUDY →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {activeModal !== null && (
        <CaseStudyModal
          project={projects[activeModal]}
          onClose={() => setActiveModal(null)}
        />
      )}
    </section>
  );
}
