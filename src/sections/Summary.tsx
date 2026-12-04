import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiArrowRightUpLine,
  RiBriefcaseLine,
  RiCodeSSlashLine,
  RiSpeedLine,
} from 'react-icons/ri';
import { scrollToSection } from '../utils/scrollTo';
import { playClickSound } from '../utils/sounds';

const PILLARS = [
  {
    value: '3+',
    label: 'Years of Experience',
    description: 'Building production-grade web apps across startups and agencies.',
    icon: RiBriefcaseLine,
    tags: ['Startups', 'Agencies', 'Shipping'],
    metric: { label: 'Consistency', pct: 92 },
  },
  {
    value: 'React & TS',
    label: 'Core Specialist',
    description: 'Deep expertise in the React ecosystem — hooks, state, and performance patterns.',
    icon: RiCodeSSlashLine,
    tags: ['Hooks', 'State', 'Perf'],
    metric: { label: 'Stack depth', pct: 96 },
  },
  {
    value: 'UX',
    label: 'Performance & UX',
    description: 'Obsessed with load times, accessibility, and delightful micro-interactions.',
    icon: RiSpeedLine,
    tags: ['A11y', 'Speed', 'Motion'],
    metric: { label: 'Craft focus', pct: 94 },
  },
];

/** Soft arch arrow — draw-in, flowing dashes, traveling bead */
const CurveArrow: React.FC<{ lit?: boolean; delay?: number; bow?: 'up' | 'down' }> = ({
  lit = false,
  delay = 0,
  bow = 'up',
}) => {
  const path = bow === 'up' ? 'M6 34 C 36 4, 84 4, 114 28' : 'M6 10 C 36 40, 84 40, 114 14';
  const tip =
    bow === 'up'
      ? { line: 'M102 18 L114 28 L100 32', cx: 114, cy: 28 }
      : { line: 'M102 24 L114 14 L100 10', cx: 114, cy: 14 };

  return (
    <motion.svg
      viewBox="0 0 120 44"
      className={`w-full h-11 overflow-visible transition-colors duration-300 ${
        lit ? 'text-[var(--color-accent)]' : 'text-[var(--color-accent)]/40'
      }`}
      fill="none"
      aria-hidden
      animate={{ y: bow === 'up' ? [0, -2, 0] : [0, 2, 0] }}
      transition={{ duration: lit ? 2.4 : 3.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Soft base curve */}
      <motion.path
        d={path}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity={0.35}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Flowing dash overlay */}
      <motion.path
        d={path}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="7 11"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        animate={{ strokeDashoffset: lit ? [0, -36] : [0, -18] }}
        transition={{
          pathLength: { delay, duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          opacity: { delay, duration: 0.4 },
          strokeDashoffset: {
            delay: delay + 0.75,
            duration: lit ? 1.1 : 2.2,
            repeat: Infinity,
            ease: 'linear',
          },
        }}
      />

      {/* Traveling bead along the curve */}
      <motion.circle
        r={lit ? 2.75 : 2.1}
        fill="currentColor"
        style={{ offsetPath: `path('${path}')`, offsetRotate: 'auto' }}
        initial={{ offsetDistance: '0%', opacity: 0 }}
        animate={{
          offsetDistance: ['0%', '100%'],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: lit ? 1.55 : 2.6,
          delay: delay + 0.55,
          repeat: Infinity,
          ease: 'easeInOut',
          repeatDelay: 0.4,
        }}
      />

      {/* Arrow tip */}
      <motion.path
        d={tip.line}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        animate={lit ? { opacity: [0.65, 1, 0.65] } : { opacity: 0.7 }}
        transition={{
          opacity: lit
            ? { delay: delay + 0.5, duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
            : { delay: delay + 0.5, duration: 0.3 },
        }}
      />
      <motion.circle
        cx={tip.cx}
        cy={tip.cy}
        r="2.4"
        fill="currentColor"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        animate={lit ? { scale: [1, 1.25, 1], opacity: [0.75, 1, 0.75] } : { scale: 1 }}
        transition={{
          scale: lit
            ? { delay: delay + 0.55, duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
            : { delay: delay + 0.55, type: 'spring', stiffness: 260, damping: 16 },
          opacity: { duration: 1.4, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
    </motion.svg>
  );
};

export const Summary: React.FC = () => {
  const [active, setActive] = useState(1);

  return (
    <section id="summary" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(232,164,53,0.11),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(245,199,106,0.07),transparent_50%)]" />
        <motion.div
          className="absolute top-[25%] left-[20%] w-72 h-72 rounded-full bg-[var(--color-accent)]/14 blur-3xl"
          animate={{ x: [0, 40, 0], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[15%] right-[15%] w-80 h-80 rounded-full bg-[var(--color-accent-light)]/12 blur-3xl"
          animate={{ x: [0, -30, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.055]"
          style={{
            backgroundImage:
              'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse at center, black 12%, transparent 70%)',
          }}
        />
      </div>

      <div className="section-container relative">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <span className="label-text">What I Bring</span>
            <div className="divider-line my-3" />
            <h2 className="section-heading">
              Professional{' '}
              <span className="relative inline-block font-display italic font-normal text-[var(--color-text-muted)]">
                at a glance
                <motion.span
                  className="absolute -bottom-1 left-0 right-0 h-[0.12em] rounded-full bg-[var(--color-accent)]/40"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left' }}
                />
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="body-text max-w-sm lg:text-right"
          >
            Experience, stack depth, and craft — the three things I bring into every product team.
          </motion.p>
        </div>

        {/* Advanced stage */}
        <div className="relative">
          <div className="relative grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 sm:gap-2 lg:gap-3 items-stretch">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              const isActive = active === i;

              return (
                <div key={pillar.label} className="contents">
                  <motion.button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: 0.12 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -6 }}
                    className={`group relative text-left rounded-[1.5rem] border p-6 sm:p-7 overflow-hidden transition-shadow duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                      isActive
                        ? 'border-[var(--color-accent)]/45 bg-[var(--color-bg)] shadow-[0_28px_60px_rgba(232,164,53,0.14)]'
                        : 'border-[var(--color-border)] bg-[var(--color-surface)]/75 shadow-[0_16px_40px_rgba(0,0,0,0.04)]'
                    }`}
                  >
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          key="glow"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 pointer-events-none bg-gradient-to-br from-[var(--color-accent)]/[0.12] via-transparent to-[var(--color-accent-light)]/[0.06]"
                        />
                      )}
                    </AnimatePresence>

                    <motion.div
                      className="absolute top-0 left-6 right-6 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent"
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0, scaleX: isActive ? 1 : 0.6 }}
                      transition={{ duration: 0.35 }}
                    />

                    <div className="relative flex items-start justify-between mb-7">
                      <motion.div
                        animate={isActive ? { scale: 1.05, rotate: -6 } : { scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                          isActive
                            ? 'bg-[var(--color-accent)] text-charcoal-900 border-[var(--color-accent)] shadow-[0_10px_24px_rgba(232,164,53,0.35)]'
                            : 'bg-[var(--color-accent)]/10 text-[var(--color-accent)] border-[var(--color-accent)]/20'
                        }`}
                      >
                        <Icon size={22} />
                      </motion.div>

                      <span
                        className={`font-display text-6xl font-bold leading-none select-none transition-colors ${
                          isActive ? 'text-[var(--color-accent)]/20' : 'text-[var(--color-accent)]/[0.08]'
                        }`}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="relative">
                      <div className="font-display text-[1.85rem] sm:text-[2.05rem] font-bold text-[var(--color-text)] leading-[1.05] tracking-tight mb-2">
                        {pillar.value}
                      </div>
                      <div className="font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)] mb-3">
                        {pillar.label}
                      </div>
                      <p className="font-body text-sm text-[var(--color-text-muted)] leading-relaxed mb-5">
                        {pillar.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {pillar.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full px-2.5 py-1 text-[10px] font-body font-medium tracking-wide border transition-colors ${
                              isActive
                                ? 'border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 text-[var(--color-text)]'
                                : 'border-[var(--color-border)] bg-[var(--color-bg)]/60 text-[var(--color-text-muted)]'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-body uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                            {pillar.metric.label}
                          </span>
                          <span className="text-[10px] font-mono text-[var(--color-accent)]">
                            {pillar.metric.pct}%
                          </span>
                        </div>
                        <div className="h-1 rounded-full bg-[var(--color-border)]/80 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-light)]"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${pillar.metric.pct}%` }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.45 + i * 0.12, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.button>

                  {i < PILLARS.length - 1 && (
                    <div className="hidden sm:flex items-center justify-center w-14 lg:w-20 self-center pointer-events-none">
                      <CurveArrow
                        lit={active >= i}
                        delay={0.45 + i * 0.12}
                        bow={i % 2 === 0 ? 'up' : 'down'}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 px-5 py-4 backdrop-blur-sm"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] animate-ping opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
            </span>
            <p className="font-body text-sm text-[var(--color-text-muted)]">
              Available for freelance & full-time frontend roles
            </p>
          </div>
          <button
            onClick={() => {
              playClickSound();
              scrollToSection('contact');
            }}
            className="inline-flex items-center gap-2 text-sm font-body font-semibold text-[var(--color-accent)] hover:gap-3 transition-all"
          >
            Start a conversation
            <RiArrowRightUpLine size={16} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
