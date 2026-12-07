import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react';
import { profileData } from '../../data/profile';
import { PortraitFrame } from '../ui/PortraitFrame';
import { GitHubIcon } from '../ui/SocialIcons';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const githubSocial = profileData.socials.find((s) => s.id === 'github' && s.url);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle monochrome top radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--hero-glow)' }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Editorial Identity & CTAs */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-[var(--text-secondary)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-primary)]" />
            <span>status: {profileData.availabilityStatus}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mt-6 font-mono text-xs tracking-[0.18em] text-[var(--text-muted)] uppercase">
              {profileData.fullName}
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {profileData.displayName}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 space-y-1"
          >
            <p className="text-lg font-medium tracking-tight text-[var(--text-primary)] sm:text-xl">
              {profileData.headline}
            </p>
            <p className="font-mono text-xs tracking-wide text-[var(--text-muted)] sm:text-[13px]">
              {profileData.subHeadline}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px] sm:leading-[1.7]"
          >
            {profileData.intro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-fill)] px-5 py-2.5 text-sm font-medium text-[var(--accent-text)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-strong)] cursor-pointer"
            >
              <Download className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.75} />
              <span>Download CV</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text-primary)]"
            >
              <span>Get in touch</span>
            </a>
          </motion.div>

          {/* Quick Verified Meta Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-hairline)] pt-5 font-mono text-xs text-[var(--text-muted)]"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
              {profileData.location}
            </span>
            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
              {profileData.email}
            </a>
            {githubSocial && (
              <a
                href={githubSocial.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                {githubSocial.handle}
              </a>
            )}
          </motion.div>
        </div>

        {/* Right Column: Photo-Led Portrait */}
        <div className="lg:col-span-6">
          <PortraitFrame />
        </div>
      </div>
    </section>
  );
}
