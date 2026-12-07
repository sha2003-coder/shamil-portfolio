import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import { profileData } from '../../data/profile';
import { projectsData } from '../../data/projects';
import { skillGroups } from '../../data/skills';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-6 shadow-2xl sm:p-8"
          >
            {/* Header Bar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <p className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                  CURRICULUM VITAE // SUMMARY
                </p>
                <h3 id="resume-modal-title" className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
                  {profileData.fullName} — Resume Preview
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {profileData.resumePdfUrl ? (
                  <a
                    href={profileData.resumePdfUrl}
                    download="AJM_Shamil_CV.pdf"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-fill)] px-4 py-2 text-xs font-medium text-[var(--accent-text)] transition-opacity hover:opacity-90"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-fill)] px-4 py-2 text-xs font-medium text-[var(--accent-text)] transition-opacity hover:opacity-90 cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print / Save as PDF</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Verified Monochrome CV Document */}
            <div className="mt-6 space-y-6 text-sm text-[var(--text-secondary)]">
              <div className="border-b border-[var(--border-hairline)] pb-4">
                <h4 className="text-xl font-semibold text-[var(--text-primary)]">
                  {profileData.fullName}
                </h4>
                <p className="mt-1 font-medium text-[var(--text-primary)]">
                  {profileData.headline} · {profileData.subHeadline}
                </p>
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                  {profileData.location} · {profileData.email} · https://github.com/sha2003-coder
                </p>
              </div>

              <div>
                <h5 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                  Profile
                </h5>
                <p className="mt-2 leading-relaxed">{profileData.intro}</p>
              </div>

              <div>
                <h5 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                  Education
                </h5>
                <div className="mt-2 space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">
                        {profileData.education.institution}
                      </p>
                      <p>{profileData.education.degree} ({profileData.education.year})</p>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      Expected {profileData.education.expectedGraduation}
                    </span>
                  </div>

                  {profileData.qualifications.map((qual) => (
                    <div
                      key={qual.id}
                      className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5"
                    >
                      <div>
                        <p className="font-medium text-[var(--text-primary)]">{qual.title}</p>
                        <p>
                          {qual.subjects.map((s) => `${s.name}: ${s.grade}`).join(' · ')} — {qual.highlight}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        Z-Score: {qual.zScore}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                  Technical Skills
                </h5>
                <div className="mt-2 space-y-2">
                  {skillGroups.map((group) => (
                    <p key={group.id}>
                      <span className="font-medium text-[var(--text-primary)]">{group.title}: </span>
                      <span>{group.items.join(', ')}</span>
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                  Projects
                </h5>
                <div className="mt-2 space-y-4">
                  {projectsData.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-medium text-[var(--text-primary)]">{proj.name}</p>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          {proj.technologies.join(' · ')}
                        </span>
                      </div>
                      <p className="mt-1 leading-relaxed">{proj.problemSolved}</p>
                    </div>
                  ))}
                </div>
              </div>

              {!profileData.resumePdfUrl && (
                <p className="no-print rounded-xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-3 font-mono text-[11px] text-[var(--text-muted)]">
                  Tip: Place your static PDF in <code className="text-[var(--text-primary)]">public/resume.pdf</code> and set{' '}
                  <code className="text-[var(--text-primary)]">resumePdfUrl: &apos;./resume.pdf&apos;</code> in{' '}
                  <code className="text-[var(--text-primary)]">src/data/profile.ts</code> for direct one-click PDF downloads.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
