import SectionHeader from './SectionHeader';

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <SectionHeader num="02" label="ABOUT" status="IDENTITY VERIFIED" />

      <div className="about-grid">
        {/* Portrait */}
        <div className="about-portrait reveal-on-scroll">
          <div className="portrait-frame" role="img" aria-label="Ahmad Zaid identity frame">
            <div className="portrait-mark" aria-hidden="true">AZ</div>
            <div className="portrait-scan" aria-hidden="true" />
            <span className="portrait-corner tl" aria-hidden="true" />
            <span className="portrait-corner tr" aria-hidden="true" />
            <span className="portrait-corner bl" aria-hidden="true" />
            <span className="portrait-corner br" aria-hidden="true" />
          </div>
          <div className="portrait-id">
            <span className="portrait-id-tag">[ IDENTITY VERIFIED ]</span>
            <span className="portrait-id-name">AHMAD ZAID</span>
            <span className="portrait-id-role">DEVELOPER — SECURITY ENTHUSIAST</span>
          </div>
        </div>

        {/* Bio */}
        <div className="about-body reveal-on-scroll">
          <h2 className="about-heading" id="about-heading">
            WHO IS<br />
            <span className="text-accent">AHMAD?</span>
          </h2>
          <p className="about-text">
            I&apos;m Ahmad Zaid, a developer who enjoys turning ideas into real-world applications.
            My journey started with cybersecurity and gradually expanded into web development.
          </p>
          <p className="about-text">
            Today, I&apos;m focused on becoming a strong full-stack developer while continuing to
            build on my foundation in networking, Linux and web security.
          </p>

          <div className="about-profile">
            <div className="about-profile-col">
              <span className="about-profile-label">CURRENT FOCUS</span>
              <ul>
                <li>JavaScript</li>
                <li>React</li>
                <li>Next.js</li>
                <li>Backend</li>
              </ul>
            </div>
            <div className="about-profile-col">
              <span className="about-profile-label">BACKGROUND</span>
              <ul>
                <li>Networking</li>
                <li>Linux</li>
                <li>Web Security</li>
                <li>Security Labs</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
