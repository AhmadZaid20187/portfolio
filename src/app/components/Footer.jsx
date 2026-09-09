import social from '../data/social';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-name">AHMAD ZAID</span>
          <span className="footer-tags">BUILDING · LEARNING · SECURING</span>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href={social.github.url} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={social.linkedin.url} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={social.email.url}>Email</a>
        </nav>
        <div className="footer-status">
          <span>
            <i className="pulse-dot" />
            SYSTEM STATUS: ONLINE
          </span>
          <span>© 2026 AHMAD ZAID</span>
        </div>
      </div>
      <div className="footer-line" aria-hidden="true" />
    </footer>
  );
}
