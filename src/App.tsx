import { useEffect, useState } from 'react';
import { Award, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from './data/profileData';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { PrintCVSheet } from './components/PrintCVSheet';
import { ProjectsSection, ReadingSection } from './components/ProjectsAndReadingSection';
import { PublicationsSection } from './components/PublicationsSection';
import { ToolkitSection } from './components/ToolkitAndTimeline';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('sr-theme-mode');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('sr-theme-mode', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  const handlePrintCV = () => window.print();

  return (
    <>
      <div className="no-print min-h-screen flex flex-col">
        <Navbar theme={theme} onToggleTheme={toggleTheme} onPrintCV={handlePrintCV} />

        <main className="flex-1">
          <HeroSection />
          <ToolkitSection />
          <PublicationsSection />
          <ProjectsSection />
          <PhotoGallerySection />
          <ReadingSection />
        </main>

        <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="font-serif-display text-lg font-semibold text-[var(--text-primary)]">
                {PROFILE.name} · Ph.D. in Chemistry (IIT Roorkee)
              </div>
              <p className="text-xs text-[var(--text-muted)] max-w-xl">{PROFILE.availability}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono-code text-[var(--text-secondary)]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-teal)]"
              >
                <Mail className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
                {PROFILE.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                {PROFILE.phone}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
                {PROFILE.location}
              </span>
              <a
                href={PROFILE.courseraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-teal)]"
              >
                <Award className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                Google Python Cert
              </a>
            </div>
          </div>
        </footer>
      </div>

      <PrintCVSheet />
    </>
  );
}

export default App;
