import { motion } from 'framer-motion';
import {
  RiGithubLine,
  RiLinkedinBoxLine,
  RiMailLine,
  RiArrowRightUpLine,
} from 'react-icons/ri';
import { scrollToSection, scrollToTop } from '../utils/scrollTo';
import { playClickSound } from '../utils/sounds';

const NAV_LINKS = [
  { label: 'About', href: 'about' },
  { label: 'Projects', href: 'projects' },
  { label: 'Skills', href: 'skills' },
  { label: 'Experience', href: 'experience' },
  { label: 'Contact', href: 'contact' },
];

const SOCIAL = [
  {
    icon: <RiGithubLine size={18} />,
    href: 'https://github.com/Ahmad-Rabani',
    label: 'GitHub',
    handle: '@Ahmad-Rabani',
  },
  {
    icon: <RiLinkedinBoxLine size={18} />,
    href: 'https://www.linkedin.com/in/ahmad-ali-rabani-879a12256/',
    label: 'LinkedIn',
    handle: 'Ahmad Ali Rabani',
  },
  {
    icon: <RiMailLine size={18} />,
    href: 'mailto:ahmadalirabani07@gmail.com',
    label: 'Email',
    handle: 'Write me',
  },
];

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(232,164,53,0.1),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(245,199,106,0.07),transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, var(--color-text) 1px, transparent 0)',
            backgroundSize: '26px 26px',
          }}
        />
        <motion.div
          className="absolute -top-24 left-[20%] w-72 h-72 rounded-full bg-[var(--color-accent)]/12 blur-3xl"
          animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.08, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(28rem,70%)] h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/50 to-transparent" />

      <div className="section-container relative pt-14 pb-8">
        <div className="grid lg:grid-cols-[1.35fr_0.85fr_1fr] gap-10 lg:gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <button
              type="button"
              onClick={() => {
                playClickSound();
                scrollToTop();
              }}
              className="flex items-center gap-2.5 mb-4 group"
            >
              <div className="w-9 h-9 bg-[var(--color-accent)] rounded-xl flex items-center justify-center shadow-[0_10px_24px_rgba(232,164,53,0.3)] group-hover:rotate-12 transition-transform duration-300">
                <span className="font-display font-bold text-charcoal-900 text-sm">R</span>
              </div>
              <span className="font-display font-bold text-[var(--color-text)] text-lg tracking-tight">
                Rabani<span className="text-[var(--color-accent)]">.</span>
              </span>
            </button>

            <p className="font-body text-sm text-[var(--color-text-muted)] leading-relaxed max-w-sm mb-5">
              Frontend developer crafting clean, fast interfaces — from product dashboards to
              polished marketing experiences.
            </p>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] animate-ping opacity-55" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
              </span>
              <span className="text-[11px] font-body font-semibold text-[var(--color-text)] uppercase tracking-[0.12em]">
                Available for work
              </span>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.06 }}
          >
            <p className="font-body text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-[0.18em] mb-4">
              Navigation
            </p>
            <ul className="space-y-1">
              {NAV_LINKS.map(({ label, href }, i) => (
                <li key={href}>
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound();
                      scrollToSection(href);
                    }}
                    className="group flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left hover:bg-[var(--color-bg)]/70 transition-colors"
                  >
                    <span className="text-[10px] font-body tabular-nums text-[var(--color-accent)]/70 group-hover:text-[var(--color-accent)] transition-colors">
                      0{i + 1}
                    </span>
                    <span className="font-body text-sm font-medium text-[var(--color-text-muted)] group-hover:text-[var(--color-text)] transition-colors">
                      {label}
                    </span>
                    <RiArrowRightUpLine
                      size={13}
                      className="ml-auto text-transparent group-hover:text-[var(--color-accent)] transition-colors"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <p className="font-body text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-[0.18em] mb-4">
              Find me on
            </p>
            <div className="space-y-2">
              {SOCIAL.map(({ icon, href, label, handle }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ x: 3 }}
                  onClick={() => playClickSound()}
                  className="group flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/55 px-3.5 py-3 hover:border-[var(--color-accent)]/40 hover:shadow-[0_12px_28px_rgba(232,164,53,0.08)] transition-[border-color,box-shadow] duration-300"
                >
                  <div className="w-9 h-9 rounded-xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] shrink-0 group-hover:bg-[var(--color-accent)] group-hover:text-charcoal-900 group-hover:border-[var(--color-accent)] transition-colors">
                    {icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-body font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                      {label}
                    </p>
                    <p className="text-sm font-body font-medium text-[var(--color-text)] truncate">
                      {handle}
                    </p>
                  </div>
                  <RiArrowRightUpLine
                    size={14}
                    className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors shrink-0"
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="relative border-t border-[var(--color-border)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-[var(--color-text-muted)] order-2 sm:order-1">
            © {year} Ahmad Ali Rabani. All rights reserved.
          </p>

          <p className="order-1 sm:order-2 font-body text-xs text-[var(--color-text-muted)]">
            Built with{' '}
            <span className="text-[var(--color-accent)] font-semibold">React</span>
            {', '}
            <span className="text-[var(--color-accent)] font-semibold">TypeScript</span>
            {' & '}
            <span className="text-[var(--color-accent)] font-semibold">Tailwind</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
