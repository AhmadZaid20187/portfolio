/* ======================================================================
   AHMAD ZAID — DIGITAL IDENTITY
   script.js — vanilla JS, no dependencies
====================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* ====================================================================
     CONTENT DATA — edit here to update the site
  ==================================================================== */

  const projects = [
    {
      number: '01',
      title: 'QurbaniHat',
      subtitle: 'Livestock Marketplace & Booking Platform',
      description: 'QurbaniHat is a modern livestock marketplace and booking platform built for Qurbani.',
      visualClass: 'pv-01',
      visualLabel: 'QURBANIHAT.APP',
      technologies: ['Next.js', 'MongoDB', 'Tailwind CSS', 'Authentication'],
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        overview: 'A livestock marketplace and booking platform built for the Qurbani season, letting people browse listings and book animals ahead of Eid ul Adha.',
        problem: 'Finding and booking Qurbani animals is usually informal and scattered across word of mouth and unstructured listings.',
        solution: 'A structured web app with animal listing cards, a details page, and booking and sign-up flows.',
        features: ['Animal listing cards with details pages', 'Booking and sign-up forms with toast feedback', 'Deployment on Vercel with Next.js image conventions'],
        technology: 'Next.js, MongoDB, Tailwind CSS, authentication, react-hot-toast for feedback.',
        learned: 'Working through Vercel deployment quirks and Next.js public image path conventions, and exploring react-spring for loading-state animation.'
      }
    },
    {
      number: '02',
      title: 'Job Application Tracker',
      subtitle: 'Application Management Interface',
      description: 'An interactive application tracker for managing job applications, interviews and rejections.',
      visualClass: 'pv-02',
      visualLabel: 'TRACKER.APP',
      technologies: ['React', 'JavaScript', 'Responsive UI', 'Local Storage'],
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        overview: 'A lightweight tracker for keeping job applications, interview stages and outcomes organized in one place.',
        problem: 'Job hunting across many companies gets hard to track without a dedicated system.',
        solution: 'A React-based interface that stores applications locally and lets the status of each be updated as it progresses.',
        features: ['Add, edit and remove applications', 'Track status: applied, interview, rejected', 'Persisted with local storage'],
        technology: 'React, JavaScript, local storage for persistence, responsive layout.',
        learned: 'Structuring component state for a CRUD-style interface without a backend.'
      }
    },
    {
      number: '03',
      title: 'Business Management Platform',
      subtitle: 'Dashboard & Business Analytics',
      description: 'A full-stack platform concept with dashboard, user management and business analytics.',
      visualClass: 'pv-03',
      visualLabel: 'DASHBOARD.APP',
      technologies: ['Next.js', 'Node.js', 'MongoDB', 'REST API'],
      liveUrl: null,
      githubUrl: null,
      caseStudy: {
        overview: 'A full-stack dashboard concept for managing users and viewing basic business analytics.',
        problem: 'Small businesses often lack an accessible, self-built system for managing users and reviewing activity.',
        solution: 'An admin dashboard with user management screens and analytics views, backed by a REST API.',
        features: ['Admin dashboard layout', 'User management views', 'REST API backend with MongoDB'],
        technology: 'Next.js, Node.js, MongoDB, REST APIs.',
        learned: 'Structuring a full-stack app with a clear separation between the dashboard UI and the API layer.'
      }
    }
  ];

  const skills = {
    frontend: [
      { name: 'HTML', status: 'active' },
      { name: 'CSS', status: 'active' },
      { name: 'JavaScript', status: 'active' },
      { name: 'React', status: 'active' },
      { name: 'Next.js', status: 'active' },
      { name: 'Tailwind CSS', status: 'active' }
    ],
    backend: [
      { name: 'Node.js', status: 'active' },
      { name: 'Express', status: 'active' },
      { name: 'REST APIs', status: 'active' },
      { name: 'MongoDB', status: 'active' }
    ],
    tools: [
      { name: 'Git', status: 'active' },
      { name: 'GitHub', status: 'active' },
      { name: 'Vercel', status: 'active' },
      { name: 'Postman', status: 'active' },
      { name: 'VS Code', status: 'active' }
    ],
    security: [
      { name: 'Linux', status: 'active' },
      { name: 'Networking', status: 'active' },
      { name: 'OWASP', status: 'active' },
      { name: 'Web Security', status: 'active' },
      { name: 'Burp Suite', status: 'active' },
      { name: 'TryHackMe', status: 'active' },
      { name: 'TypeScript', status: 'learning' }
    ]
  };

  const journey = [
    { title: 'Cybersecurity', status: 'foundation', desc: 'Explored cybersecurity fundamentals and security labs.' },
    { title: 'Networking & Linux', status: 'foundation', desc: 'Built foundational knowledge of networks and Linux.' },
    { title: 'Web Security', status: 'foundation', desc: 'Studied core web security concepts and common vulnerabilities.' },
    { title: 'Web Development', status: 'learning', desc: 'Transitioned toward building real web applications.' },
    { title: 'JavaScript', status: 'learning', desc: 'Reviewing and strengthening core JavaScript fundamentals.' },
    { title: 'React / Next.js', status: 'learning', desc: 'Deepening component architecture and full-stack app development.' },
    { title: 'Backend Development', status: 'upcoming', desc: 'Next up: going deeper into backend development.' },
    { title: 'Cloud & Security', status: 'upcoming', desc: 'Future direction: cloud infrastructure and applied security.' }
  ];

  const learningQueue = [
    { title: 'JavaScript', status: 'reviewing', desc: 'Reviewing core concepts and strengthening fundamentals.' },
    { title: 'TypeScript', status: 'learning', desc: 'Learning type-safe development.' },
    { title: 'React', status: 'learning', desc: 'Deepening component architecture and application development.' },
    { title: 'Next.js', status: 'learning', desc: 'Improving modern full-stack application development.' },
    { title: 'Backend', status: 'exploring', desc: 'Beginning deeper backend development.' },
    { title: 'Security', status: 'exploring', desc: 'Maintaining and rebuilding cybersecurity knowledge.' }
  ];

  /* ====================================================================
     PRELOADER
  ==================================================================== */

  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const fill = document.getElementById('preloaderFill');
    const status = document.getElementById('preloaderStatus');
    const messages = ['LOADING ASSETS...', 'ESTABLISHING CONNECTION...', 'SYSTEM READY'];

    if (prefersReducedMotion) {
      preloader.classList.add('hidden');
      document.body.classList.add('loaded');
      return;
    }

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

    // safety timeout in case something stalls
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.classList.add('loaded');
    }, 2200);
  }

  /* ====================================================================
     CUSTOM CURSOR
  ==================================================================== */

  function initCursor() {
    if (isTouch || prefersReducedMotion) {
      document.body.classList.add('no-cursor');
      return;
    }
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    });

    function raf() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    document.querySelectorAll('[data-cursor="hover"], a, button').forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
    });
  }

  /* ====================================================================
     NAVIGATION — scroll state, active section, mobile menu
  ==================================================================== */

  function initNavigation() {
    const header = document.getElementById('siteHeader');
    const navLinks = document.querySelectorAll('[data-nav]');
    const mobileLinks = document.querySelectorAll('[data-nav-mobile]');
    const toggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const sections = document.querySelectorAll('main section[id]');

    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });

    toggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileLinks.forEach((a) => a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));

    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === id));
          mobileLinks.forEach((a) => a.classList.toggle('active', a.dataset.navMobile === id));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach((sec) => activeObserver.observe(sec));
  }

  /* ====================================================================
     SCROLL REVEAL (Intersection Observer)
  ==================================================================== */

  function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal-on-scroll, .project-item, .journey-item, .learning-item');
    if (prefersReducedMotion) {
      targets.forEach((t) => t.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    targets.forEach((t) => observer.observe(t));
  }

  /* ====================================================================
     HERO GLITCH — subtle, occasional
  ==================================================================== */

  function initGlitch() {
    if (prefersReducedMotion) return;
    const target = document.querySelector('[data-glitch]');
    if (!target) return;

    function trigger() {
      target.classList.add('glitching');
      setTimeout(() => target.classList.remove('glitching'), 220);
      setTimeout(trigger, 4200 + Math.random() * 3600);
    }
    setTimeout(trigger, 2600);
  }

  /* ====================================================================
     RENDER: PROJECTS
  ==================================================================== */

  function renderProjects() {
    const list = document.getElementById('projectsList');
    list.innerHTML = projects.map((p, i) => `
      <article class="project-item" data-project-index="${i}">
        <div class="project-visual ${p.visualClass}">
          <span>${p.visualLabel}</span>
          <div class="pv-scan"></div>
        </div>
        <div class="project-info">
          <span class="project-number">PROJECT ${p.number}</span>
          <h3 class="project-title">${p.title}</h3>
          <div class="project-subtitle">${p.subtitle}</div>
          <p class="project-desc">${p.description}</p>
          <div class="project-stack">${p.technologies.map((t) => `<span>${t}</span>`).join('')}</div>
          <div class="project-links">
            ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener">LIVE DEMO</a>` : `<span class="disabled">COMING SOON</span>`}
            ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" rel="noopener">GITHUB</a>` : `<span class="disabled">NOT PUBLIC</span>`}
            <button type="button" data-case-study="${i}">CASE STUDY →</button>
          </div>
        </div>
      </article>
    `).join('');

    list.querySelectorAll('[data-case-study]').forEach((btn) => {
      btn.addEventListener('click', () => openCaseStudy(Number(btn.dataset.caseStudy)));
    });
  }

  /* ====================================================================
     RENDER: SKILLS / ARSENAL
  ==================================================================== */

  function renderSkills() {
    const grid = document.getElementById('skillsGrid');
    const groups = [
      { key: 'frontend', label: 'FRONTEND' },
      { key: 'backend', label: 'BACKEND' },
      { key: 'tools', label: 'TOOLS' },
      { key: 'security', label: 'SECURITY' }
    ];
    grid.innerHTML = groups.map((g) => `
      <div class="skill-col">
        <div class="skill-col-head"><span class="sq"></span>${g.label}</div>
        ${skills[g.key].map((s) => `
          <div class="skill-row">
            <span>${s.name}</span>
            <span class="skill-status ${s.status}">${s.status === 'active' ? 'ACTIVE' : 'LEARNING'}</span>
          </div>
        `).join('')}
      </div>
    `).join('');
  }

  /* ====================================================================
     RENDER: JOURNEY
  ==================================================================== */

  function renderJourney() {
    const track = document.getElementById('journeyTrack');
    track.innerHTML = journey.map((j, i) => `
      <div class="journey-item status-${j.status}">
        <div class="journey-node">${String(i + 1).padStart(2, '0')}</div>
        <div class="journey-title">${j.title}</div>
        <span class="journey-status">${j.status === 'foundation' ? 'FOUNDATION' : j.status === 'learning' ? 'LEARNING' : 'UPCOMING'}</span>
        <p class="journey-desc">${j.desc}</p>
      </div>
    `).join('');
  }

  /* ====================================================================
     RENDER: LEARNING QUEUE
  ==================================================================== */

  function renderLearning() {
    const queue = document.getElementById('learningQueue');
    queue.innerHTML = learningQueue.map((l, i) => `
      <div class="learning-item">
        <span class="learning-num">${String(i + 1).padStart(2, '0')}</span>
        <div>
          <div class="learning-title">${l.title}</div>
          <div class="learning-desc">${l.desc}</div>
        </div>
        <span class="learning-status ${l.status}">${l.status.toUpperCase()}</span>
      </div>
    `).join('');
  }

  /* ====================================================================
     CASE STUDY MODAL
  ==================================================================== */

  function openCaseStudy(index) {
    const p = projects[index];
    const modal = document.getElementById('caseStudyModal');
    const content = document.getElementById('modalContent');
    const cs = p.caseStudy;

    content.innerHTML = `
      <div class="modal-eyebrow">PROJECT ${p.number} — CASE STUDY</div>
      <h3 class="modal-title">${p.title}</h3>
      <div class="modal-sub">${p.subtitle}</div>

      <div class="modal-section"><h4>OVERVIEW</h4><p>${cs.overview}</p></div>
      <div class="modal-section"><h4>PROBLEM</h4><p>${cs.problem}</p></div>
      <div class="modal-section"><h4>SOLUTION</h4><p>${cs.solution}</p></div>
      <div class="modal-section"><h4>FEATURES</h4><p>${cs.features.join(' · ')}</p></div>
      <div class="modal-section"><h4>TECHNOLOGY</h4><p>${cs.technology}</p></div>
      <div class="modal-section"><h4>WHAT I LEARNED</h4><p>${cs.learned}</p></div>

      <div class="modal-stack">${p.technologies.map((t) => `<span>${t}</span>`).join('')}</div>
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('modalClose').focus();
  }

  function initModal() {
    const modal = document.getElementById('caseStudyModal');
    const closeBtn = document.getElementById('modalClose');
    const backdrop = document.getElementById('modalBackdrop');

    function close() {
      modal.hidden = true;
      document.body.style.overflow = '';
    }
    closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });
  }

  /* ====================================================================
     CONTACT FORM — validation + states
     (No backend connected yet — this is the integration point for one.)
  ==================================================================== */

  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    const statusEl = document.getElementById('cfStatus');
    const submitBtn = document.getElementById('cfSubmit');

    const fields = {
      name: { input: document.getElementById('cf-name'), error: document.getElementById('err-name') },
      email: { input: document.getElementById('cf-email'), error: document.getElementById('err-email') },
      message: { input: document.getElementById('cf-message'), error: document.getElementById('err-message') }
    };

    function validate() {
      let valid = true;

      Object.values(fields).forEach((f) => {
        f.input.closest('.form-field').classList.remove('error');
        f.error.textContent = '';
      });

      if (!fields.name.input.value.trim()) {
        fields.name.error.textContent = 'Please enter your name.';
        fields.name.input.closest('.form-field').classList.add('error');
        valid = false;
      }

      const emailVal = fields.email.input.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailPattern.test(emailVal)) {
        fields.email.error.textContent = 'Please enter a valid email.';
        fields.email.input.closest('.form-field').classList.add('error');
        valid = false;
      }

      if (!fields.message.input.value.trim()) {
        fields.message.error.textContent = 'Please enter a message.';
        fields.message.input.closest('.form-field').classList.add('error');
        valid = false;
      }

      return valid;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      statusEl.className = 'form-status';

      if (!validate()) {
        statusEl.textContent = 'Please fix the fields above.';
        statusEl.classList.add('error');
        return;
      }

      submitBtn.setAttribute('disabled', 'true');
      statusEl.textContent = 'TRANSMITTING...';

      // Integration point: replace this simulated delay with a real
      // fetch() call to an email/backend service when one is connected.
      setTimeout(() => {
        submitBtn.removeAttribute('disabled');
        statusEl.textContent = 'Message ready — connect a backend/email service to actually send this.';
        statusEl.classList.add('success');
        form.reset();
      }, 900);
    });
  }

  /* ====================================================================
     INIT
  ==================================================================== */

  document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    renderSkills();
    renderJourney();
    renderLearning();

    initPreloader();
    initCursor();
    initNavigation();
    initScrollReveal();
    initGlitch();
    initModal();
    initContactForm();
  });
})();
