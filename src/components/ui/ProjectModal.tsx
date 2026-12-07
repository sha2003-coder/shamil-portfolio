import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { GitHubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setActiveSlide((prev) => (prev + 1) % project.screenshots.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveSlide((prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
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
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-5 shadow-2xl sm:p-8"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
              <div>
                <p className="font-mono text-xs tracking-[0.14em] text-[var(--text-muted)]">
                  {project.index} // CASE STUDY
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                >
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{project.tagline}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Interactive Screenshot Gallery */}
            <div className="mt-6">
              <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-slate)]">
                <div className="aspect-[16/10] w-full">
                  <img
                    src={project.screenshots[activeSlide].src}
                    alt={project.screenshots[activeSlide].alt}
                    className="h-full w-full object-contain"
                  />
                </div>

                {project.screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide(
                          (prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length
                        )
                      }
                      aria-label="Previous screenshot"
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-white/15 bg-black/70 p-2 text-white transition hover:bg-black cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) => (prev + 1) % project.screenshots.length)
                      }
                      aria-label="Next screenshot"
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-white/15 bg-black/70 p-2 text-white transition hover:bg-black cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-4 font-mono text-xs text-[var(--text-muted)]">
                <span>{project.screenshots[activeSlide].caption}</span>
                <span className="shrink-0">
                  {activeSlide + 1} / {project.screenshots.length}
                </span>
              </div>

              {project.screenshots.length > 1 && (
                <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                  {project.screenshots.map((shot, idx) => (
                    <button
                      key={shot.caption}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                      className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition cursor-pointer ${
                        idx === activeSlide
                          ? 'border-[var(--text-primary)] opacity-100'
                          : 'border-[var(--border-hairline)] opacity-55 hover:opacity-90'
                      }`}
                    >
                      <img
                        src={shot.src}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Project Breakdown */}
            <div className="mt-7 grid gap-6 border-t border-[var(--border-hairline)] pt-6 md:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <h4 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                    Problem Solved
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.problemSolved}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                    Overview
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                    My Contribution
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.contribution}
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <h4 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                    Main Features
                  </h4>
                  <ul className="mt-2 space-y-2 text-sm text-[var(--text-secondary)]">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-primary)]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                    Stack
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* External Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-fill)] px-5 py-2.5 text-xs font-medium text-[var(--accent-text)] transition-opacity hover:opacity-90"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View GitHub Repository</span>
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <ExternalLink className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.75} />
                  <span>Open Live Demo</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
