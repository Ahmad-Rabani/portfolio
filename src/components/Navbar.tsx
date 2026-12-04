import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiMenuLine, RiCloseLine, RiArrowRightUpLine } from 'react-icons/ri';
import { useDarkMode } from '../hooks/useDarkMode';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { AppearanceSettings } from './AppearanceSettings';
import { scrollToSection, scrollToTop } from '../utils/scrollTo';
import { playClickSound } from '../utils/sounds';
import type { NavLink } from '../types';

const NAV_LINKS: NavLink[] = [
  { label: 'About', href: 'about' },
  { label: 'Projects', href: 'projects' },
  { label: 'Skills', href: 'skills' },
  { label: 'Experience', href: 'experience' },
  { label: 'Contact', href: 'contact' },
];

const SECTION_IDS = NAV_LINKS.map((l) => l.href);

const MoonIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const SunIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isDark, toggleDark] = useDarkMode();
  const activeSection = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(y / max, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleNav = (href: string) => {
    playClickSound();
    scrollToSection(href);
    setIsOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 pt-3 sm:pt-4"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--color-border)]/40 overflow-hidden">
          <motion.div
            className="h-full bg-[var(--color-accent)] origin-left"
            style={{ scaleX: progress }}
          />
        </div>

        <div
          className={`relative mx-auto max-w-6xl rounded-2xl sm:rounded-full border transition-all duration-500 ${
            scrolled
              ? 'border-[var(--color-border)] bg-[var(--color-bg)]/80 backdrop-blur-2xl shadow-[0_16px_50px_rgba(0,0,0,0.14)] scale-[0.99]'
              : 'border-[var(--color-border)]/60 bg-[var(--color-bg)]/50 backdrop-blur-xl shadow-[0_10px_36px_rgba(0,0,0,0.05)]'
          }`}
        >
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/60 to-transparent pointer-events-none" />
          <div className="absolute -inset-px rounded-2xl sm:rounded-full bg-gradient-to-r from-[var(--color-accent)]/10 via-transparent to-[var(--color-accent)]/10 pointer-events-none" />

          <nav className="relative flex items-center justify-between gap-3 h-[64px] px-3 sm:px-4 lg:px-5">
            <button
              onClick={() => {
                playClickSound();
                scrollToTop();
              }}
              className="flex items-center gap-2.5 group shrink-0"
              aria-label="Go to top"
            >
              <div className="relative w-9 h-9 rounded-full bg-[var(--color-accent)] flex items-center justify-center shadow-[0_6px_18px_rgba(232,164,53,0.4)] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                <span className="font-display font-bold text-charcoal-900 text-sm leading-none">R</span>
                <span className="absolute -right-0.5 -top-0.5 w-2.5 h-2.5 rounded-full bg-[var(--color-accent)] border-2 border-[var(--color-bg)] shadow-[0_0_0_1px_rgba(232,164,53,0.35)]" />
              </div>
              <div className="hidden sm:block text-left leading-none">
                <span className="font-display font-bold text-[var(--color-text)] text-[17px] tracking-tight">
                  Rabani<span className="text-[var(--color-accent)]">.</span>
                </span>
              </div>
            </button>

            <ul className="hidden lg:flex items-center gap-0.5">
              {NAV_LINKS.map(({ label, href }) => {
                const isActive = activeSection === href;
                return (
                  <li key={href}>
                    <button
                      onClick={() => handleNav(href)}
                      className={`relative px-3.5 py-2 text-[13px] font-body font-medium rounded-full transition-colors duration-200 ${
                        isActive
                          ? 'text-charcoal-900'
                          : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-[var(--color-accent)]"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              <div className="hidden md:flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-1">
                <AppearanceSettings />
                <button
                  onClick={() => {
                    playClickSound();
                    toggleDark();
                  }}
                  className="p-2 rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg)] transition-all duration-200"
                  aria-label="Toggle dark mode"
                >
                  {isDark ? <SunIcon /> : <MoonIcon />}
                </button>
              </div>

              <div className="flex md:hidden items-center">
                <AppearanceSettings />
                <button
                  onClick={() => {
                    playClickSound();
                    toggleDark();
                  }}
                  className="p-2 rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface)] transition-all duration-200"
                  aria-label="Toggle dark mode"
                >
                  {isDark ? <SunIcon /> : <MoonIcon />}
                </button>
              </div>

              <button
                onClick={() => handleNav('contact')}
                className="group/hire hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--color-text)] text-[var(--color-bg)] text-xs font-body font-semibold px-4 py-2.5 hover:bg-[var(--color-accent)] hover:text-charcoal-900 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(232,164,53,0.35)]"
              >
                Hire Me
                <RiArrowRightUpLine
                  size={14}
                  className="transition-transform duration-200 group-hover/hire:translate-x-0.5 group-hover/hire:-translate-y-0.5"
                />
              </button>

              <button
                onClick={() => setIsOpen((p) => !p)}
                className="lg:hidden p-2.5 rounded-full text-[var(--color-text)] hover:bg-[var(--color-surface)] transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <RiCloseLine size={22} /> : <RiMenuLine size={22} />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[var(--color-bg)] lg:hidden flex flex-col"
          >
            <div className="h-[88px]" />
            <div className="flex-1 flex flex-col justify-center px-8 pb-12">
              <p className="label-text mb-6">Menu</p>
              <ul className="space-y-1">
                {NAV_LINKS.map(({ label, href }, i) => (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <button
                      onClick={() => handleNav(href)}
                      className={`w-full text-left py-3 font-display text-4xl font-bold transition-colors ${
                        activeSection === href
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-text)] hover:text-[var(--color-accent)]'
                      }`}
                    >
                      {label}
                    </button>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-10 flex flex-wrap gap-3"
              >
                <button onClick={() => handleNav('contact')} className="btn-primary">
                  Let's Talk
                </button>
                <button onClick={() => handleNav('projects')} className="btn-outline">
                  View Work
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
