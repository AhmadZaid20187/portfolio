'use client';

import { useEffect, useRef } from 'react';
import social from '../data/social';

export default function Hero() {
  const glitchRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const target = glitchRef.current;
    if (!target) return;

    let timeoutId;
    function trigger() {
      target.classList.add('glitching');
      timeoutId = setTimeout(() => {
        target.classList.remove('glitching');
        timeoutId = setTimeout(trigger, 4200 + Math.random() * 3600);
      }, 220);
    }
    timeoutId = setTimeout(trigger, 2600);

    return () => clearTimeout(timeoutId);
  }, []);

  const handleScroll = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const navH = 76;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="home" aria-label="Hero — Introduction">
      <div className="hero-inner">
        {/* Left column */}
        <div className="hero-left">
          <p className="reveal reveal-1 hero-tag">SYSTEM ONLINE — // PORTFOLIO NODE 01</p>

          <h1 className="hero-title">
            <span className="reveal reveal-2 hero-hello">HELLO, I&apos;M</span>
            <span className="reveal reveal-3 hero-name hero-name-white">AHMAD</span>
            <span
              className="reveal reveal-4 hero-name hero-name-accent"
              data-glitch="ZAID"
              ref={glitchRef}
            >
              ZAID
            </span>
          </h1>

          <p className="reveal reveal-5 hero-role">
            FULL-STACK DEVELOPER <span className="amp">&amp;</span> SECURITY ENTHUSIAST
          </p>

          <p className="reveal reveal-6 hero-desc">
            I build modern web applications with a security-minded approach. Currently focused on
            strengthening my JavaScript, React, Next.js and backend development skills while
            rebuilding my cybersecurity foundation.
          </p>

          <div className="reveal reveal-7 hero-actions">
            <a
              href="#projects"
              className="btn btn-primary"
              data-cursor="hover"
              onClick={(e) => handleScroll(e, 'projects')}
            >
              <span className="btn-txt">VIEW PROJECTS</span>
            </a>
            <a
              href="#contact"
              className="btn btn-ghost"
              data-cursor="hover"
              onClick={(e) => handleScroll(e, 'contact')}
            >
              <span className="btn-txt">CONTACT ME</span>
            </a>
          </div>

          <div className="reveal reveal-8 hero-social">
            <a href={social.github.url} target="_blank" rel="noopener noreferrer" data-cursor="hover">
              GitHub
            </a>
            <a href={social.linkedin.url} target="_blank" rel="noopener noreferrer" data-cursor="hover">
              LinkedIn
            </a>
            <a href={social.email.url} data-cursor="hover">
              Email
            </a>
          </div>
        </div>

        {/* Right column — dev node */}
        <div className="hero-right reveal reveal-9">
          <div className="dev-node">
            <div className="dev-node-head">
              <span className="dev-node-id">AHMAD.ZAID / DEV.NODE</span>
              <span className="dev-node-status">
                <i className="pulse-dot" />ONLINE
              </span>
            </div>
            <pre className="dev-node-code">
              <code>
                <span className="tk-key">const</span> developer = {'{'}
                {'\n'}  focus: <span className="tk-str">&quot;full-stack&quot;</span>,{'\n'}
                {'  '}stack: [<span className="tk-str">&quot;JS&quot;</span>,{' '}
                <span className="tk-str">&quot;React&quot;</span>,{' '}
                <span className="tk-str">&quot;Next.js&quot;</span>],{'\n'}
                {'  '}security: <span className="tk-bool">true</span>,{'\n'}
                {'  '}status: <span className="tk-str">&quot;building&quot;</span>{'\n'}
                {'}'}<span className="tk-cursor">_</span>
              </code>
            </pre>
            <div className="dev-node-foot">
              <div className="dev-metric">
                <span className="dev-metric-label">NETWORK</span>
                <span className="dev-metric-val ok">STABLE</span>
              </div>
              <div className="dev-metric">
                <span className="dev-metric-label">DATABASE</span>
                <span className="dev-metric-val ok">CONNECTED</span>
              </div>
              <div className="dev-metric">
                <span className="dev-metric-label">SECURITY</span>
                <span className="dev-metric-val warn">MONITORING</span>
              </div>
            </div>
          </div>
          <div className="dev-node-satellite s1">NODE_04</div>
          <div className="dev-node-satellite s2">SEC_LAYER</div>
          <svg className="dev-node-lines" viewBox="0 0 400 400" aria-hidden="true">
            <line x1="40" y1="60" x2="150" y2="120" />
            <line x1="360" y1="90" x2="260" y2="140" />
            <line x1="50" y1="340" x2="150" y2="280" />
          </svg>
        </div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span>SCROLL</span>
        <div className="scroll-line">
          <div className="scroll-line-fill" />
        </div>
      </div>
    </section>
  );
}
