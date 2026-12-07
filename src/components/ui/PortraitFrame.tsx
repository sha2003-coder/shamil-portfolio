import { motion } from 'framer-motion';
import portraitImg from '../../assets/portrait.webp';
import { useTheme } from '../../context/ThemeContext';

export function PortraitFrame() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-xl lg:max-w-none"
    >
      {/* Subtle monochrome ambient studio glow behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-3xl opacity-90 blur-2xl"
        style={{ background: 'var(--hero-glow)' }}
      />

      {/* Natural 16:9 / 16:10 frame preserving face clarity and original composition */}
      <figure
        className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
          isDark
            ? 'border-white/10 bg-[#070708] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]'
            : 'border-black/10 bg-white shadow-[0_24px_64px_-20px_rgba(0,0,0,0.16)]'
        }`}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={portraitImg}
            alt="Portrait of A.J.M.SHAMIL standing beside natural window light in monochrome lighting"
            className="h-full w-full object-cover object-[28%_22%] transition-transform duration-700 ease-out hover:scale-[1.015]"
            loading="eager"
            decoding="async"
          />

          {/* Seamless atmospheric edge-blending in dark mode without obscuring the face */}
          {isDark && (
            <div
              aria-hidden="true"
              className="portrait-vignette-dark pointer-events-none absolute inset-0"
            />
          )}
        </div>

        {/* Minimal Template E monochrome caption bar */}
        <figcaption
          className={`flex items-center justify-between border-t px-4 py-2.5 font-mono text-[11px] tracking-wide ${
            isDark
              ? 'border-white/8 bg-[#0b0c0e]/90 text-[#8b919b]'
              : 'border-black/8 bg-[#fafafa] text-[#6e6e73]'
          }`}
        >
          <span>portrait.webp</span>
          <span>A.J.M.SHAMIL · UoJ CS &apos;28</span>
        </figcaption>
      </figure>
    </motion.div>
  );
}
