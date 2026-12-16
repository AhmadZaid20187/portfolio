import CyberGrid from '../components/CyberGrid';
import Navbar from '../components/Navbar';
import Preloader from '../components/Preloader';
import CustomCursor from '../components/CustomCursor';
import Footer from '../components/Footer';
import GlobalScrollReveal from '../components/GlobalScrollReveal';

export default function SiteLayout({ children }) {
  return (
    <>
      {/* System-level overlays */}
      <Preloader />
      <CustomCursor />
      <CyberGrid />

      {/* Skip navigation */}
      <a className="skip-link" href="#main">Skip to content</a>

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main id="main">
        {children}
      </main>

      {/* Footer */}
      <Footer />

      {/* Global scroll reveal observer */}
      <GlobalScrollReveal />
    </>
  );
}
