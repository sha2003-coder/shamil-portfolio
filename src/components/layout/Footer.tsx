import { ArrowUp } from 'lucide-react';
import { profileData } from '../../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8">
        <div className="font-mono">
          <span>&copy; {currentYear} {profileData.fullName}</span>
          <span className="mx-2 text-[var(--border-strong)]">|</span>
          <span>{profileData.location}</span>
        </div>

        <div className="flex items-center gap-5">
          <a href="#projects" className="transition-colors hover:text-[var(--text-primary)]">
            Projects
          </a>
          <a href="#contact" className="transition-colors hover:text-[var(--text-primary)]">
            Contact
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 font-mono transition-colors hover:text-[var(--text-primary)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
