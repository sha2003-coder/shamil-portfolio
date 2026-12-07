import { motion } from 'framer-motion';
import { skillGroups } from '../../data/skills';
import { SectionHeader } from '../ui/SectionHeader';

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[var(--border-hairline)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          code="03 // TECHNICAL SKILLS"
          title="Tools and technologies I build with."
          subtitle="Grouped by application layer—grounded in shipped projects and active study."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-colors duration-200 hover:border-[var(--border-strong)]"
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)]">
                  {group.code}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  {group.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {group.description}
                </p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
