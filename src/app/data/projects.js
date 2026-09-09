const projects = [
  {
    id: 'qurbanihat',
    number: '01',
    title: 'QurbaniHat',
    subtitle: 'Livestock Marketplace & Booking Platform',
    description:
      'QurbaniHat is a modern livestock marketplace and booking platform built for Qurbani season, letting people browse listings and book animals ahead of Eid ul Adha.',
    visualClass: 'pv-01',
    visualLabel: 'QURBANIHAT.APP',
    technologies: ['Next.js', 'MongoDB', 'Tailwind CSS', 'Authentication'],
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      overview:
        'A livestock marketplace and booking platform built for the Qurbani season, letting people browse listings and book animals ahead of Eid ul Adha.',
      problem:
        'Finding and booking Qurbani animals is usually informal and scattered across word of mouth and unstructured listings.',
      solution:
        'A structured web app with animal listing cards, a details page, and booking and sign-up flows.',
      features: [
        'Animal listing cards with details pages',
        'Booking and sign-up forms with toast feedback',
        'Deployment on Vercel with Next.js image conventions',
      ],
      technology:
        'Next.js, MongoDB, Tailwind CSS, authentication, react-hot-toast for feedback.',
      learned:
        'Working through Vercel deployment quirks and Next.js public image path conventions, and exploring react-spring for loading-state animation.',
    },
  },
  {
    id: 'job-tracker',
    number: '02',
    title: 'Job Application Tracker',
    subtitle: 'Application Management Interface',
    description:
      'An interactive application tracker for managing job applications, interviews and rejections in one place.',
    visualClass: 'pv-02',
    visualLabel: 'TRACKER.APP',
    technologies: ['React', 'JavaScript', 'Responsive UI', 'Local Storage'],
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      overview:
        'A lightweight tracker for keeping job applications, interview stages and outcomes organized in one place.',
      problem:
        'Job hunting across many companies gets hard to track without a dedicated system.',
      solution:
        'A React-based interface that stores applications locally and lets the status of each be updated as it progresses.',
      features: [
        'Add, edit and remove applications',
        'Track status: applied, interview, rejected',
        'Persisted with local storage',
      ],
      technology:
        'React, JavaScript, local storage for persistence, responsive layout.',
      learned:
        'Structuring component state for a CRUD-style interface without a backend.',
    },
  },
  {
    id: 'business-platform',
    number: '03',
    title: 'Business Management Platform',
    subtitle: 'Dashboard & Business Analytics',
    description:
      'A full-stack platform concept with dashboard, user management and business analytics views.',
    visualClass: 'pv-03',
    visualLabel: 'DASHBOARD.APP',
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'REST API'],
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      overview:
        'A full-stack dashboard concept for managing users and viewing basic business analytics.',
      problem:
        'Small businesses often lack an accessible, self-built system for managing users and reviewing activity.',
      solution:
        'An admin dashboard with user management screens and analytics views, backed by a REST API.',
      features: [
        'Admin dashboard layout',
        'User management views',
        'REST API backend with MongoDB',
      ],
      technology: 'Next.js, Node.js, MongoDB, REST APIs.',
      learned:
        'Structuring a full-stack app with a clear separation between the dashboard UI and the API layer.',
    },
  },
];

export default projects;
