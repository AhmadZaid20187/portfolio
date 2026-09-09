'use client';

import { useEffect, useRef, useState } from 'react';
import social from '../data/social';

const navItems = [
  { id: 'home', label: 'HOME', num: '01' },
  { id: 'about', label: 'ABOUT', num: '02' },
  { id: 'projects', label: 'PROJECTS', num: '03' },
  { id: 'skills', label: 'SKILLS', num: '04' },
  { id: 'journey', label: 'JOURNEY', num: '05' },
  { id: 'security', label: 'SECURITY', num: '06' },
  { id: 'contact', label: 'CONTACT', num: '07' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Close menu on scroll
  useEffect(() => {
    if (menuOpen) {
      const close = () => setMenuOpen(false);
      window.addEventListener('scroll', close, { once: true, passive: true });
      return () => window.removeEventListener('scroll', close);
    }
  }, [menuOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header
      ref={headerRef}
      className={`site-header${scrolled ? ' scrolled' : ''}`}
      id="siteHeader"
    >
      <div className="nav-inner">
        <a href="#home" className="nav-logo" onClick={(e) => handleNavClick(e, 'home')} aria-label="Ahmad Zaid — Home">
          <span className="nav-logo-mark">AZ</span>
          <span className="nav-logo-name">AHMAD ZAID</span>
        </a>

        <nav className="nav-links" id="navLinks" aria-label="Primary navigation">
          {navItems.map(({ id, label, num }) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? 'active' : ''}
              onClick={(e) => handleNavClick(e, id)}
            >
              {num} <span>{label}</span>
            </a>
          ))}
        </nav>

        <div className="nav-social">
          <a href={social.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            GitHub
          </a>
          <a href={social.linkedin.url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            LinkedIn
          </a>
        </div>

        <button
          className={`nav-toggle${menuOpen ? ' open' : ''}`}
          id="navToggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobileMenu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`mobile-menu${menuOpen ? ' open' : ''}`}
        id="mobileMenu"
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {navItems.map(({ id, label, num }) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? 'active' : ''}
              onClick={(e) => handleNavClick(e, id)}
            >
              {num} / {label}
            </a>
          ))}
        </nav>
        <div className="mobile-social">
          <a href={social.github.url} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={social.linkedin.url} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={social.email.url}>Email</a>
        </div>
      </div>
    </header>
  );
}
