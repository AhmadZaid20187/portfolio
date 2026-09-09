import SectionHeader from './SectionHeader';

const securityItems = [
  { label: 'NETWORKING', badge: 'FOUNDATION', type: 'foundation' },
  { label: 'LINUX', badge: 'FOUNDATION', type: 'foundation' },
  { label: 'WEB SECURITY', badge: 'FOUNDATION', type: 'foundation' },
  { label: 'OWASP', badge: 'EXPLORED', type: 'explored' },
  { label: 'VULNERABILITY ASSESSMENT', badge: 'EXPLORED', type: 'explored' },
  { label: 'SECURITY LABS', badge: 'FOUNDATION', type: 'foundation' },
  { label: 'TRYHACKME', badge: 'PRACTICE', type: 'explored' },
];

export default function Security() {
  return (
    <section className="section" id="security" aria-labelledby="security-heading">
      <SectionHeader num="06" label="SECURITY" status="SUBSYSTEM ACTIVE" />

      <div className="security-grid">
        <div className="security-text reveal-on-scroll">
          <h2 className="section-heading" id="security-heading">
            SECURITY<br /><span className="text-accent">BACKGROUND</span>
          </h2>
          <p className="section-sub">
            Before focusing heavily on web development, I spent significant time exploring
            cybersecurity through networking, Linux, web security, ethical hacking concepts and
            hands-on security labs.
          </p>
          <p className="section-sub" style={{ marginTop: '16px' }}>
            I&apos;m currently keeping that foundation active while developing my software
            engineering skills.
          </p>
        </div>

        <div className="security-panel reveal-on-scroll">
          <div className="terminal-head">
            <span className="terminal-title">SECURITY SUBSYSTEM</span>
            <span className="terminal-status">
              <i className="pulse-dot" />STATUS: ACTIVE
            </span>
          </div>
          <ul className="security-list" aria-label="Security skills">
            {securityItems.map((item) => (
              <li key={item.label}>
                <span>{item.label}</span>
                <span className={`badge badge-${item.type}`}>{item.badge}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
