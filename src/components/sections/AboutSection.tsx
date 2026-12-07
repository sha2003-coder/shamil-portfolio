import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { profileData } from '../../data/profile';
import { SectionHeader } from '../ui/SectionHeader';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[var(--border-hairline)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          code="01 // ABOUT"
          title="Engineering with clarity and purpose."
          subtitle="Focused on reliable software architecture, thoughtful interfaces, and practical problem-solving."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base sm:leading-[1.75] lg:col-span-7"
          >
            {profileData.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>

          {/* Template E: Studio Mono Profile Spec Panel */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 font-mono text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5" strokeWidth={1.75} />
                profile.spec.ts
              </span>
              <span>readonly</span>
            </div>

            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                  Career Identity
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-2">
                  {profileData.careerIdentities.map((role) => (
                    <span
                      key={role}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {role}
                    </span>
                  ))}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                  Core Technical Interests
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-2">
                  {profileData.technicalInterests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-slate)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {interest}
                    </span>
                  ))}
                </dd>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-[var(--border-hairline)] pt-4">
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                    Location
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--text-primary)]">
                    {profileData.location}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                    Expected Grad
                  </dt>
                  <dd className="mt-1 font-mono font-medium text-[var(--text-primary)]">
                    {profileData.education.expectedGraduation}
                  </dd>
                </div>
              </div>
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
