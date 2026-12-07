import { motion } from 'framer-motion';
import { journeyItems } from '../../data/journey';
import { SectionHeader } from '../ui/SectionHeader';

export function LearningJourneySection() {
  return (
    <section
      id="learning"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-slate)]/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          code="05 // LEARNING JOURNEY"
          title="Continuous progression."
          subtitle="Where my current undergraduate foundation, shipped projects, and next engineering goals intersect."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {journeyItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6"
            >
              <div>
                <span className="inline-block rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] tracking-wider text-[var(--text-muted)]">
                  {item.phase}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">{item.context}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-4">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] text-[var(--text-muted)]"
                  >
                    #{tag.toLowerCase().replace(/\s+/g, '-')}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
