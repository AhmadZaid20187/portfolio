import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

import CyberGrid from './components/CyberGrid';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import GlobalScrollReveal from './components/GlobalScrollReveal';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport = {
  themeColor: '#05060A',
};

export const metadata = {
  title: 'Ahmad Zaid — Full-Stack Developer & Security Enthusiast',
  description:
    'Ahmad Zaid is a developer building modern web applications with a security-minded approach.',
  keywords: ['Ahmad Zaid', 'Full-Stack Developer', 'Security Enthusiast', 'Next.js', 'React', 'Web Development'],
  authors: [{ name: 'Ahmad Zaid' }],
  creator: 'Ahmad Zaid',
  metadataBase: new URL('https://ahmadzaid.dev'),
  alternates: {
    canonical: 'https://ahmadzaid.dev/',
  },
  openGraph: {
    type: 'website',
    url: 'https://ahmadzaid.dev/',
    title: 'Ahmad Zaid — Full-Stack Developer & Security Enthusiast',
    description:
      'Ahmad Zaid is a developer building modern web applications with a security-minded approach.',
    siteName: 'Ahmad Zaid',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmad Zaid — Full-Stack Developer & Security Enthusiast',
    description:
      'Ahmad Zaid is a developer building modern web applications with a security-minded approach.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>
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
      </body>
    </html>
  );
}
