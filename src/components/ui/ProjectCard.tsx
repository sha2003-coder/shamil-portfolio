import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Images } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { GitHubIcon } from './SocialIcons';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const isReversed = index % 2 === 1;
  const cover = project.screenshots[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group grid items-center gap-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-7 lg:grid-cols-12 lg:gap-10"
    >
      {/* Preview Image */}
      <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : ''}`}>
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Inspect ${project.name} screenshots and case study`}
          className="relative block w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)] cursor-pointer"
        >
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={cover.src}
              alt={cover.alt}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 px-4 py-2.5 font-mono text-[11px] text-[var(--text-muted)]">
            <span className="truncate">{cover.caption}</span>
            <span className="ml-3 inline-flex shrink-0 items-center gap-1 text-[var(--text-primary)]">
              <Images className="h-3.5 w-3.5" strokeWidth={1.75} />
              {project.screenshots.length}
            </span>
          </div>
        </button>
      </div>

      {/* Details Column */}
      <div className={`flex flex-col justify-between lg:col-span-5 ${isReversed ? 'lg:order-1' : ''}`}>
        <div>
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)]">
            <span>{project.index}</span>
            <span>{project.screenshots.length} SCREENSHOTS</span>
          </div>

          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            {project.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
            {project.tagline}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.problemSolved}
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-fill)] px-4 py-2 text-xs font-medium text-[var(--accent-text)] transition-opacity hover:opacity-90 cursor-pointer"
          >
            <span>Inspect Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            <span>GitHub</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.75} />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
