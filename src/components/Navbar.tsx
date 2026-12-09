import React from 'react';
import { Moon, Printer, Sun } from 'lucide-react';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onPrintCV: () => void;
}

const NAV_LINKS = [
  { href: '#toolkit', label: 'Skills & Education' },
  { href: '#publications', label: 'Papers & Molecules' },
  { href: '#projects', label: 'Shivam Explains' },
  { href: '#gallery', label: 'Personal' },
  { href: '#reading', label: 'Books' },
];

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme, onPrintCV }) => {
  return (
    <header className="no-print sticky top-0 z-40 backdrop-blur-md bg-[var(--bg-primary)]/85 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-9 h-9 rounded-xl bg-[var(--accent-teal)] text-white flex items-center justify-center font-serif-display font-bold text-base shadow-sm group-hover:scale-105 transition-transform">
            SR
          </span>
          <div className="leading-tight whitespace-nowrap">
            <div className="font-semibold text-sm text-[var(--text-primary)]">Shivam Rawat</div>
            <div className="text-[11px] font-mono-code text-[var(--text-muted)]">
              Ph.D. · IIT Roorkee
            </div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-0.5" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-2 lg:px-2.5 py-1.5 rounded-lg text-[13px] lg:text-sm font-medium whitespace-nowrap text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrintCV}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] cursor-pointer transition"
            title="Print or save academic CV as PDF"
          >
            <Printer className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
            <span className="hidden sm:inline">Print CV</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="p-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] cursor-pointer transition"
            title={`Switch to ${theme === 'light' ? 'Quantum Dark' : 'Lab Monograph Light'} theme`}
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>
        </div>
      </div>
    </header>
  );
};
