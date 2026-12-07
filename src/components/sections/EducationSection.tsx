import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { profileData } from '../../data/profile';
import { SectionHeader } from '../ui/SectionHeader';

export function EducationSection() {
  const { education, qualifications } = profileData;

  return (
    <section
      id="education"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-slate)]/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          code="02 // EDUCATION"
          title="Academic foundation."
          subtitle="Undergraduate Computer Science studies and qualifying academic credentials."
        />

        <div className="space-y-6">
          {/* Primary University Degree */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-8"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                {/* University Crest */}
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--border-hairline)] bg-white p-1.5 shadow-sm">
                  <img
                    src={education.logoSrc}
                    alt={`${education.institution} official crest`}
                    className="h-full w-full rounded-full object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                    <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>{education.year}</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                    {education.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)] sm:text-base">
                    {education.degree}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 sm:flex-col sm:items-end sm:gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-primary)]">
                  <Calendar className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.75} />
                  Class of {education.expectedGraduation}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {education.location}
                </span>
              </div>
            </div>
          </motion.article>

          {/* G.C.E. Advanced Level (A/L) Qualification */}
          {qualifications.map((qual) => (
            <motion.article
              key={qual.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-center">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                    <Award className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>{qual.code}</span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl">
                    {qual.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                    {qual.highlight}
                  </p>
                </div>

                <div className="shrink-0">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 font-mono text-xs text-[var(--text-primary)]">
                    <span className="text-[var(--text-muted)]">Z-Score</span>
                    <span className="font-semibold">{qual.zScore}</span>
                  </span>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {qual.subjects.map((subject) => (
                  <div
                    key={subject.name}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-3"
                  >
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {subject.name}
                    </span>
                    <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                      {subject.grade}
                    </span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
