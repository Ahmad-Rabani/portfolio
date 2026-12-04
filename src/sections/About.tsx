import { motion } from 'framer-motion';
import {
  RiArrowRightUpLine,
  RiCheckLine,
  RiCodeSSlashLine,
  RiReactjsLine,
} from 'react-icons/ri';
import { SiTypescript, SiNextdotjs } from 'react-icons/si';
import { scrollToSection } from '../utils/scrollTo';
import { playClickSound } from '../utils/sounds';

const HIGHLIGHTS = [
  {
    title: 'Problem-solving mindset',
    detail: 'Complex challenges broken into clean, shippable solutions.',
  },
  {
    title: 'UI / UX attention',
    detail: 'Every pixel matters — how it looks and how it feels.',
  },
  {
    title: 'Clear communication',
    detail: 'Stakeholders stay informed; teams stay aligned.',
  },
  {
    title: 'Continuous learner',
    detail: 'New tools and shifting requirements, picked up fast.',
  },
];

const STATS = [
  { val: '3+', label: 'Years' },
  { val: '15+', label: 'Projects' },
  { val: '8+', label: 'Clients' },
];

const STACK = [
  { label: 'React', icon: <RiReactjsLine size={14} /> },
  { label: 'TypeScript', icon: <SiTypescript size={12} /> },
  { label: 'Next.js', icon: <SiNextdotjs size={12} /> },
];

const CODE_LINES = [
  { indent: 0, parts: [{ c: 'kw', t: 'const' }, { c: 'plain', t: ' ' }, { c: 'accent', t: 'developer' }, { c: 'plain', t: ' = {' }] },
  { indent: 1, parts: [{ c: 'key', t: 'name' }, { c: 'plain', t: ': ' }, { c: 'str', t: '"Ahmad Ali Rabani"' }, { c: 'plain', t: ',' }] },
  { indent: 1, parts: [{ c: 'key', t: 'role' }, { c: 'plain', t: ': ' }, { c: 'str', t: '"Frontend Developer"' }, { c: 'plain', t: ',' }] },
  { indent: 1, parts: [{ c: 'key', t: 'focus' }, { c: 'plain', t: ': ' }, { c: 'str', t: '"React · UX · Speed"' }, { c: 'plain', t: ',' }] },
  { indent: 1, parts: [{ c: 'key', t: 'ships' }, { c: 'plain', t: ': ' }, { c: 'bool', t: 'true' }, { c: 'plain', t: ',' }] },
  { indent: 0, parts: [{ c: 'plain', t: '}' }], cursor: true },
];

const tokenClass: Record<string, string> = {
  kw: 'text-[#569CD6]',
  accent: 'text-[var(--color-accent)]',
  key: 'text-[#9CDCFE]',
  str: 'text-[#CE9178]',
  bool: 'text-[#B5CEA8]',
  plain: 'text-[var(--color-text-muted)]',
};

export const About: React.FC = () => {
  return (
    <section id="about" className="section-padding relative overflow-hidden bg-[var(--color-surface)]">
      {/* Section atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(232,164,53,0.10),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(245,199,106,0.08),transparent_50%)]" />
        <motion.div
          className="absolute top-[18%] left-[6%] w-64 h-64 rounded-full bg-[var(--color-accent)]/15 blur-3xl"
          animate={{ scale: [1, 1.14, 1], opacity: [0.28, 0.52, 0.28], x: [0, 12, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[12%] right-[10%] w-72 h-72 rounded-full bg-[var(--color-accent-light)]/12 blur-3xl"
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.22, 0.42, 0.22] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse at 30% 50%, black 15%, transparent 70%)',
          }}
        />
      </div>

      <div className="section-container relative">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          {/* Left — Code stage */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Dual orbit rings */}
            <motion.div
              className="absolute rounded-full border border-[var(--color-accent)]/15 pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              style={{ inset: '-7%' }}
            >
              <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--color-accent)] shadow-[0_0_12px_rgba(232,164,53,0.85)]" />
            </motion.div>
            <motion.div
              className="absolute rounded-full border border-dashed border-[var(--color-accent)]/20 pointer-events-none"
              animate={{ rotate: -360 }}
              transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
              style={{ inset: '-3%' }}
            />

            {/* Floating chips — clear of Open to work */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: [0, -6, 0] }}
              viewport={{ once: true }}
              transition={{
                opacity: { duration: 0.45, delay: 0.55 },
                y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
              }}
              className="absolute -right-2 top-[18%] z-20 hidden sm:flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur-md px-3 py-1.5 text-[11px] font-mono text-[var(--color-text)] shadow-lg"
            >
              <span className="text-[#9CDCFE]">ships</span>
              <span className="text-[var(--color-text-muted)]">:</span>
              <span className="text-[#B5CEA8]">true</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: [0, 5, 0] }}
              viewport={{ once: true }}
              transition={{
                opacity: { duration: 0.45, delay: 0.7 },
                y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 },
              }}
              className="absolute -left-3 bottom-[22%] z-20 hidden sm:flex items-center gap-1.5 rounded-full border border-[var(--color-accent)]/25 bg-[var(--color-bg)]/95 backdrop-blur-md px-3 py-1.5 text-[11px] font-body font-semibold text-[var(--color-text)] shadow-lg"
            >
              <span className="text-[var(--color-accent)]">UX</span>
              first
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.35 }}
              className="relative rounded-[1.75rem] overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg)] shadow-[0_28px_70px_rgba(0,0,0,0.12)]"
            >
              <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full bg-[var(--color-accent)]/20 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-28 -left-20 w-80 h-80 rounded-full bg-[var(--color-accent-light)]/15 blur-3xl pointer-events-none" />
              <div
                className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06] pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle, var(--color-text) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              <div className="relative p-5 sm:p-7">
                {/* Top meta row */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap gap-2">
                    {STACK.map((item, i) => (
                      <motion.span
                        key={item.label}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 + i * 0.06, duration: 0.4 }}
                        whileHover={{ y: -2, scale: 1.03 }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/90 px-2.5 py-1 text-[10px] font-body font-semibold tracking-wide text-[var(--color-text)] shadow-sm hover:border-[var(--color-accent)]/35 transition-colors"
                      >
                        <span className="text-[var(--color-accent)]">{item.icon}</span>
                        {item.label}
                      </motion.span>
                    ))}
                  </div>

                  <motion.span
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.35, duration: 0.4 }}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] text-charcoal-900 px-3 py-1.5 text-[10px] font-body font-semibold uppercase tracking-[0.12em] shadow-[0_8px_22px_rgba(232,164,53,0.35)]"
                  >
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-charcoal-900 animate-ping opacity-50" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-charcoal-900" />
                    </span>
                    Open to work
                  </motion.span>
                </div>

                {/* Editor */}
                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-md shadow-xl overflow-hidden">
                  <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-bg)]/55">
                    <RiCodeSSlashLine size={14} className="text-[var(--color-accent)]" />
                    <span className="text-[11px] font-mono text-[var(--color-text)]">about.ts</span>
                    <span className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-body font-medium text-[var(--color-accent)]">
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"
                        animate={{ opacity: [1, 0.35, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      saved
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-[12.5px] leading-7">
                    {CODE_LINES.map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -6 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25 + i * 0.05, duration: 0.35 }}
                        className={`flex rounded-md -mx-1.5 px-1.5 ${
                          line.cursor ? 'bg-[var(--color-accent)]/[0.07]' : 'hover:bg-[var(--color-bg)]/60'
                        }`}
                        style={{ paddingLeft: `calc(${line.indent}rem + 0.375rem)` }}
                      >
                        <span className="select-none w-5 shrink-0 text-[var(--color-border)] text-[10px] leading-7">
                          {i + 1}
                        </span>
                        <span>
                          {line.parts.map((p, j) => (
                            <span key={j} className={tokenClass[p.c]}>
                              {p.t}
                            </span>
                          ))}
                          {line.cursor && (
                            <motion.span
                              aria-hidden
                              className="inline-block w-[7px] h-[1.05em] ml-0.5 align-[-0.15em] bg-[var(--color-accent)]"
                              animate={{ opacity: [1, 0, 1] }}
                              transition={{ duration: 1.1, repeat: Infinity }}
                            />
                          )}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Stats strip */}
                <div className="mt-4 grid grid-cols-3 divide-x divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/80 backdrop-blur-sm overflow-hidden">
                  {STATS.map(({ val, label }, i) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.45 + i * 0.07, duration: 0.4 }}
                      whileHover={{ backgroundColor: 'rgba(232,164,53,0.06)' }}
                      className="px-2 py-3.5 text-center cursor-default transition-colors"
                    >
                      <div className="font-display font-bold text-xl sm:text-2xl text-[var(--color-accent)] leading-none">
                        {val}
                      </div>
                      <div className="mt-1.5 font-body text-[10px] text-[var(--color-text-muted)] uppercase tracking-[0.14em]">
                        {label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Copy */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="label-text">About Me</span>
            <div className="divider-line my-3" />

            <h2 className="section-heading mb-5">
              I turn complex problems{' '}
              <span className="relative inline-block font-display italic font-normal text-[var(--color-text-muted)]">
                into simple
                <motion.span
                  className="absolute -bottom-1 left-0 h-[0.12em] w-full rounded-full bg-[var(--color-accent)]/40"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left' }}
                />
              </span>{' '}
              <span className="text-[var(--color-accent)]">experiences</span>
            </h2>

            <p className="body-text mb-4">
              Hi, I'm{' '}
              <strong className="text-[var(--color-text)] font-semibold">Ahmad Ali Rabani</strong> — a
              frontend developer who genuinely cares about the people using the products I build. The best
              software gets out of the way and just works.
            </p>

            <p className="body-text mb-7">
              With 3+ years of hands-on experience, I specialise in React apps that are fast, accessible, and
              a pleasure to use — shipping with designers and product teams, on time and with quality.
            </p>

            <ul className="space-y-2 mb-8">
              {HIGHLIGHTS.map((item, i) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.07, duration: 0.4 }}
                  whileHover={{ x: 4 }}
                  className="group flex items-start gap-3 rounded-xl border border-transparent px-3 py-2.5 -mx-3 transition-colors hover:border-[var(--color-border)] hover:bg-[var(--color-bg)]/70"
                >
                  <div className="w-6 h-6 rounded-full bg-[var(--color-accent)]/15 flex items-center justify-center mt-0.5 shrink-0 group-hover:bg-[var(--color-accent)] group-hover:text-charcoal-900 transition-colors">
                    <RiCheckLine size={13} className="text-[var(--color-accent)] group-hover:text-charcoal-900 transition-colors" />
                  </div>
                  <div>
                    <div className="font-body text-sm font-semibold text-[var(--color-text)] leading-snug">
                      {item.title}
                    </div>
                    <div className="mt-0.5 font-body text-sm text-[var(--color-text-muted)] leading-relaxed">
                      {item.detail}
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.4 }}
              whileHover={{ x: 3 }}
              onClick={() => {
                playClickSound();
                scrollToSection('contact');
              }}
              className="inline-flex items-center gap-2 text-sm font-body font-semibold text-[var(--color-accent)] hover:gap-3 transition-all"
            >
              Let's build something
              <RiArrowRightUpLine size={16} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
