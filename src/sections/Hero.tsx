import { motion } from 'framer-motion';
import {
  RiArrowDownLine,
  RiDownload2Line,
  RiGithubFill,
  RiLinkedinBoxFill,
  RiSparkling2Fill,
} from 'react-icons/ri';
import { scrollToSection } from '../utils/scrollTo';
import { playClickSound } from '../utils/sounds';
import { OptimizedImage } from '../components/OptimizedImage';
import { CV_DOWNLOAD_PATH } from '../constants/cv';

const fadeUp = (delay: number = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
});

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/Ahmad-Rabani', icon: <RiGithubFill size={18} /> },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ahmad-ali-rabani-879a12256/',
    icon: <RiLinkedinBoxFill size={18} />,
  },
];

const TECH_CHIPS = ['React', 'TypeScript', 'Next.js'];

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-[96px]"
    >
      {/* Layered atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(232,164,53,0.16),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(245,199,106,0.10),transparent_50%)]" />
        <motion.div
          className="absolute top-[12%] right-[8%] w-72 h-72 rounded-full bg-[var(--color-accent)]/20 blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[10%] left-[5%] w-80 h-80 rounded-full bg-[var(--color-accent-light)]/15 blur-3xl"
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.055]"
          style={{
            backgroundImage:
              'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
          }}
        />
      </div>

      <div className="section-container relative w-full">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-8 items-center py-10 sm:py-14 lg:py-16">
          {/* Copy */}
          <div className="order-2 lg:order-1 relative z-10">
            <motion.div {...fadeUp(0.05)} className="mb-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/30 px-3 py-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] animate-ping opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                </span>
                <span className="text-[11px] font-body font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  Available for work
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/70 px-3 py-1.5 text-[11px] font-body text-[var(--color-text-muted)]">
                <RiSparkling2Fill className="text-[var(--color-accent)]" size={12} />
                Pakistan · Remote-friendly
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.12)} className="mb-4">
              <span className="block font-display text-[clamp(2.6rem,6vw,4.6rem)] font-bold leading-[0.95] tracking-tight text-[var(--color-text)]">
                Ahmad Ali
                <br />
                <span className="text-[var(--color-accent)]">Rabani</span>
              </span>
              <span className="mt-4 block font-display text-xl sm:text-2xl lg:text-3xl italic font-normal text-[var(--color-text-muted)] leading-snug">
                Frontend developer crafting{' '}
                <span className="not-italic font-semibold text-[var(--color-text)]">clean</span>,{' '}
                <span className="text-[var(--color-accent)] not-italic font-semibold">
                  user-friendly
                </span>{' '}
                experiences
              </span>
            </motion.h1>

            <motion.p {...fadeUp(0.24)} className="body-text max-w-lg mb-7">
              I build fast React apps for products that need clarity — garage ops, warehouse tools,
              and polished marketing sites. Clean code, thoughtful UX, shipped on time.
            </motion.p>

            <motion.div {...fadeUp(0.3)} className="flex flex-wrap gap-2 mb-8">
              {TECH_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/80 px-3 py-1 text-xs font-body font-medium text-[var(--color-text-muted)]"
                >
                  {chip}
                </span>
              ))}
            </motion.div>

            <motion.div {...fadeUp(0.38)} className="flex flex-wrap items-center gap-3 mb-8">
              <button
                onClick={() => {
                  playClickSound();
                  scrollToSection('projects');
                }}
                className="btn-primary shadow-[0_14px_34px_rgba(232,164,53,0.32)]"
              >
                View My Work
                <RiArrowDownLine size={16} />
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  scrollToSection('contact');
                }}
                className="btn-outline"
              >
                Contact Me
              </button>
              <a
                href={CV_DOWNLOAD_PATH}
                download
                onClick={() => playClickSound()}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/70 px-4 py-3 text-sm font-body font-medium text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]/40 transition-colors"
              >
                <RiDownload2Line size={16} />
                CV
              </a>
            </motion.div>

            <motion.div {...fadeUp(0.48)} className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/70 px-3.5 py-2 text-sm font-body font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-accent)]/40 transition-colors"
                >
                  {icon}
                  {label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Portrait stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-[min(100%,420px)] aspect-square">
              {/* Backdrop panel */}
              <div className="absolute inset-[8%] rounded-[2rem] bg-gradient-to-br from-[var(--color-accent)]/20 via-[var(--color-surface)] to-transparent border border-[var(--color-border)]/70 rotate-3" />
              <div className="absolute inset-[8%] rounded-[2rem] bg-[var(--color-bg)]/40 border border-[var(--color-border)] -rotate-2 backdrop-blur-sm" />

              <motion.div
                className="absolute inset-0 rounded-full border border-[var(--color-accent)]/25"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                style={{ inset: '4%' }}
              >
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_16px_rgba(232,164,53,0.8)]" />
              </motion.div>

              <div className="absolute inset-[12%] rounded-full overflow-hidden border-[5px] border-[var(--color-bg)] shadow-[0_30px_80px_rgba(0,0,0,0.28)]">
                <OptimizedImage
                  src="/Hero/hero.jpg"
                  alt="Ahmad Ali Rabani"
                  className="w-full h-full object-cover scale-105"
                  priority={true}
                  objectPosition="center 20%"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/5" />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75, duration: 0.5 }}
                className="absolute right-0 top-[14%] rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-xl px-4 py-3 shadow-xl"
              >
                <div className="text-2xl font-display font-bold text-[var(--color-text)] leading-none">3+</div>
                <div className="mt-1 text-[11px] font-body text-[var(--color-text-muted)]">Years Exp.</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="absolute left-0 bottom-[16%] rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-xl px-4 py-3 shadow-xl"
              >
                <div className="text-2xl font-display font-bold text-[var(--color-text)] leading-none">15+</div>
                <div className="mt-1 text-[11px] font-body text-[var(--color-text-muted)]">Projects Done</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.05, duration: 0.45 }}
                className="absolute left-[18%] top-[6%] rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-md px-3 py-1.5 text-[11px] font-body font-semibold text-[var(--color-text)] shadow-md"
              >
                React Specialist
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="flex justify-center pb-5"
        >
          <button
            onClick={() => {
              playClickSound();
              scrollToSection('about');
            }}
            className="group flex flex-col items-center gap-2 text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
          >
            <span className="text-[11px] font-body uppercase tracking-[0.22em]">Explore</span>
            <span className="w-px h-8 bg-gradient-to-b from-[var(--color-accent)] to-transparent group-hover:h-10 transition-all" />
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            >
              <RiArrowDownLine size={18} />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
