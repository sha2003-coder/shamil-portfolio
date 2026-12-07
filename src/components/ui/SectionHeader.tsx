import { motion } from 'framer-motion';

interface SectionHeaderProps {
  code: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ code, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 sm:mb-12"
    >
      <p className="font-mono text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
        {code}
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
