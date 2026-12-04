import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiReactjsLine,
  RiJavascriptLine,
  RiHtml5Line,
  RiCss3Line,
  RiGitBranchLine,
  RiCodeSSlashLine,
  RiLayout2Line,
  RiSmartphoneLine,
  RiAppsLine,
  RiTerminalBoxLine,
  RiGlobalLine,
  RiBarcodeLine,
  RiScanLine,
  RiBrushLine,
  RiShapeLine,
  RiSparkling2Fill,
} from 'react-icons/ri';
import {
  SiTypescript,
  SiTailwindcss,
  SiVite,
  SiNextdotjs,
  SiAntdesign,
  SiMui,
  SiStyledcomponents,
  SiBitbucket,
  SiShadcnui,
  SiReactquery,
  SiSocketdotio,
  SiLeaflet,
  SiMapbox,
  SiStrapi,
  SiAngular,
} from 'react-icons/si';
import { playClickSound } from '../utils/sounds';

interface SkillItem {
  name: string;
  icon: React.ReactNode;
  level: number;
  blurb: string;
}

interface SkillGroup {
  id: string;
  category: string;
  description: string;
  highlight: string;
  /** Optional display average (e.g. 4.4) when set */
  rating?: number;
  skills: SkillItem[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Core technologies I use daily to build interfaces',
    highlight: 'Component-driven apps with strong TypeScript habits',
    skills: [
      { name: 'React', icon: <RiReactjsLine size={24} />, level: 5, blurb: 'Hooks, composition, and production UI patterns' },
      { name: 'TypeScript', icon: <SiTypescript size={20} />, level: 4, blurb: 'Safer contracts across features and APIs' },
      { name: 'JavaScript', icon: <RiJavascriptLine size={24} />, level: 5, blurb: 'Modern ES patterns for fast delivery' },
      { name: 'HTML5', icon: <RiHtml5Line size={24} />, level: 5, blurb: 'Semantic structure and accessible markup' },
      { name: 'CSS3', icon: <RiCss3Line size={24} />, level: 5, blurb: 'Layout, motion, and responsive polish' },
      { name: 'Next.js', icon: <SiNextdotjs size={20} />, level: 4, blurb: 'App Router, SEO routes, and shipping speed' },
      { name: 'Angular', icon: <SiAngular size={20} />, level: 4, blurb: 'Standalone apps, Material, and ERP screens' },
      { name: 'Vite', icon: <SiVite size={20} />, level: 4, blurb: 'Fast local builds and lean toolchains' },
    ],
  },
  {
    id: 'styling',
    category: 'Styling & State',
    description: 'Tools for beautiful UIs and predictable state handling',
    highlight: 'Design systems that stay consistent under pressure',
    rating: 4.4,
    skills: [
      { name: 'Tailwind CSS', icon: <SiTailwindcss size={20} />, level: 5, blurb: 'Utility-first systems with custom tokens' },
      { name: 'Bootstrap', icon: <RiLayout2Line size={24} />, level: 4, blurb: 'Rapid layouts when speed matters' },
      { name: 'Styled Components', icon: <SiStyledcomponents size={20} />, level: 4, blurb: 'Scoped styles tied to component logic' },
      { name: 'Redux', icon: <RiCodeSSlashLine size={24} />, level: 4, blurb: 'Shared state for complex product flows' },
      { name: 'Context API', icon: <RiAppsLine size={24} />, level: 4, blurb: 'Lightweight app-wide state without overhead' },
      { name: 'React Query', icon: <SiReactquery size={20} />, level: 4, blurb: 'Server state, caching, and sync' },
    ],
  },
  {
    id: 'ui',
    category: 'UI Libraries',
    description: 'Component systems for polished product interfaces',
    highlight: 'Ship dense admin and product UIs without reinventing controls',
    rating: 4.4,
    skills: [
      { name: 'Ant Design', icon: <SiAntdesign size={22} />, level: 5, blurb: 'Enterprise tables, forms, and workflows' },
      { name: 'Material-UI', icon: <SiMui size={22} />, level: 4, blurb: 'Themed Material surfaces and dense layouts' },
      { name: 'Shadcn UI', icon: <SiShadcnui size={22} />, level: 4, blurb: 'Composable primitives with full design control' },
    ],
  },
  {
    id: 'maps',
    category: 'Maps & Tracking',
    description: 'Real-time location features and interactive mapping',
    highlight: 'Location UX for tracking, routes, and live ops',
    skills: [
      { name: 'React Leaflet', icon: <SiLeaflet size={22} />, level: 4, blurb: 'Interactive maps embedded in React apps' },
      { name: 'Mapbox GL', icon: <SiMapbox size={22} />, level: 3, blurb: 'Rich map styling and geo visualization' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools & Services',
    description: 'Development workflow and backend integration',
    highlight: 'From Git to APIs — the glue around the UI',
    skills: [
      { name: 'Git & GitHub', icon: <RiGitBranchLine size={24} />, level: 5, blurb: 'Branching, reviews, and clean delivery' },
      { name: 'REST APIs', icon: <RiGlobalLine size={24} />, level: 5, blurb: 'Reliable client contracts and error states' },
      { name: 'Socket.io', icon: <SiSocketdotio size={20} />, level: 3, blurb: 'Realtime updates when polling is not enough' },
      { name: 'Bitbucket', icon: <SiBitbucket size={20} />, level: 3, blurb: 'Team repos and pipeline collaboration' },
      { name: 'Azure', icon: <RiTerminalBoxLine size={24} />, level: 3, blurb: 'Cloud hosting and service wiring' },
      { name: 'Firebase', icon: <RiSmartphoneLine size={24} />, level: 3, blurb: 'Auth, data, and fast app backends' },
      { name: 'Strapi CMS', icon: <SiStrapi size={20} />, level: 3, blurb: 'Editable content for marketing sites' },
    ],
  },
  {
    id: 'special',
    category: 'Specialized',
    description: 'Barcode scanning, OCR, and rich media rendering',
    highlight: 'Browser capabilities that unlock niche product features',
    skills: [
      { name: 'ZXing Scanner', icon: <RiBarcodeLine size={24} />, level: 4, blurb: 'In-browser barcode and IMEI capture' },
      { name: 'Tesseract.js', icon: <RiScanLine size={24} />, level: 4, blurb: 'OCR for documents and scanned text' },
      { name: 'Canvas API', icon: <RiBrushLine size={24} />, level: 4, blurb: 'Drawing tools and visual markup' },
      { name: 'SVG Animation', icon: <RiShapeLine size={24} />, level: 4, blurb: 'Precise vector motion and markers' },
    ],
  },
];

const CORE_STACK = [
  { name: 'React', icon: <RiReactjsLine size={16} /> },
  { name: 'TypeScript', icon: <SiTypescript size={14} /> },
  { name: 'Next.js', icon: <SiNextdotjs size={14} /> },
  { name: 'Tailwind', icon: <SiTailwindcss size={14} /> },
  { name: 'Ant Design', icon: <SiAntdesign size={14} /> },
  { name: 'Angular', icon: <SiAngular size={14} /> },
];

const LevelBar: React.FC<{ level: number; delay?: number }> = ({ level, delay = 0 }) => (
  <div className="mt-4 flex gap-1.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <div key={i} className="h-1.5 flex-1 rounded-full bg-[var(--color-border)] overflow-hidden">
        {i <= level && (
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-light)]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: delay + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left' }}
          />
        )}
      </div>
    ))}
  </div>
);

const ProficiencyRing: React.FC<{ value: number; label: string }> = ({ value, label }) => {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const progress = (value / 5) * circumference;

  return (
    <div className="relative w-[120px] h-[120px] mx-auto">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--color-border)" strokeWidth="8" />
        <motion.circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - progress }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-2xl font-bold text-[var(--color-text)] leading-none">
          {value.toFixed(1)}
        </span>
        <span className="mt-1 text-[10px] font-body uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
          {label}
        </span>
      </div>
    </div>
  );
};

export const Skills: React.FC = () => {
  const [active, setActive] = useState(SKILL_GROUPS[0].id);
  const activeGroup = SKILL_GROUPS.find((g) => g.id === active) ?? SKILL_GROUPS[0];

  const avgLevel = useMemo(() => {
    if (typeof activeGroup.rating === 'number') return activeGroup.rating;
    const total = activeGroup.skills.reduce((sum, s) => sum + s.level, 0);
    return total / activeGroup.skills.length;
  }, [activeGroup]);

  const compact = activeGroup.skills.length <= 3;

  return (
    <section id="skills" className="section-padding pt-14 sm:pt-16 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(232,164,53,0.12),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(245,199,106,0.08),transparent_50%)]" />
        <motion.div
          className="absolute top-[18%] left-[8%] w-64 h-64 rounded-full bg-[var(--color-accent)]/14 blur-3xl"
          animate={{ x: [0, 24, 0], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[16%] right-[10%] w-80 h-80 rounded-full bg-[var(--color-accent-light)]/12 blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="section-container relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <span className="label-text">Expertise</span>
            <div className="divider-line my-3" />
            <h2 className="section-heading">
              Skills &{' '}
              <span className="relative inline-block font-display italic font-normal text-[var(--color-text-muted)]">
                technologies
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
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="body-text text-sm max-w-sm lg:text-right"
          >
            Focused on the frontend — with a strong eye for polish, performance, and shippable UX.
          </motion.p>
        </div>

        {/* Core stack */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mb-7 relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/80 px-4 py-4 sm:px-5"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-accent)]/[0.08] via-transparent to-[var(--color-accent-light)]/[0.06] pointer-events-none" />
          <div className="relative flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <div className="shrink-0 flex items-center gap-2">
              <RiSparkling2Fill className="text-[var(--color-accent)]" size={16} />
              <div>
                <div className="text-[10px] font-body font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                  Core stack
                </div>
                <div className="text-xs font-body text-[var(--color-text-muted)]">Daily drivers</div>
              </div>
            </div>
            <div className="hidden sm:block w-px self-stretch bg-[var(--color-border)]" />
            <div className="flex flex-wrap gap-2">
              {CORE_STACK.map((item, i) => (
                <motion.span
                  key={item.name}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.18 + i * 0.05, duration: 0.35 }}
                  whileHover={{ y: -2, scale: 1.03 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent)]/25 bg-[var(--color-accent)]/10 px-3 py-1.5 text-xs font-body font-semibold text-[var(--color-text)]"
                >
                  <span className="text-[var(--color-accent)]">{item.icon}</span>
                  {item.name}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Category rail */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="relative mb-7"
        >
          <div className="overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-1 px-1">
            <div
              role="tablist"
              aria-label="Skill categories"
              className="inline-flex min-w-full sm:min-w-0 sm:flex sm:flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-md shadow-[0_14px_36px_rgba(0,0,0,0.045)]"
            >
              {SKILL_GROUPS.map((group) => {
                const isActive = active === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      playClickSound();
                      setActive(group.id);
                    }}
                    className={`relative shrink-0 px-3.5 sm:px-4 py-2 rounded-full text-xs font-body font-semibold tracking-wide transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                      isActive
                        ? 'text-charcoal-900'
                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-filter-pill"
                        className="absolute inset-0 rounded-full bg-[var(--color-accent)] shadow-[0_8px_22px_rgba(232,164,53,0.32)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{group.category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Stage */}
        <div className="relative rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-bg)]/70 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.06)]">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/[0.07] via-transparent to-transparent pointer-events-none" />
          <motion.div
            className="absolute -right-10 -top-10 w-40 h-40 rounded-full border border-dashed border-[var(--color-accent)]/20 pointer-events-none"
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeGroup.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative p-5 sm:p-7 lg:p-8"
            >
              <div className="grid lg:grid-cols-[1fr_200px] gap-6 lg:gap-8 mb-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)]/25 bg-[var(--color-accent)]/10 px-3 py-1 text-[10px] font-body font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-3">
                    {activeGroup.category}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-text)] leading-tight">
                    {activeGroup.highlight}
                  </h3>
                  <p className="mt-2 font-body text-sm text-[var(--color-text-muted)] max-w-xl">
                    {activeGroup.description}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 p-4 flex flex-col items-center justify-center gap-2">
                  <ProficiencyRing value={avgLevel} label="avg level" />
                  <div className="text-[11px] font-body text-[var(--color-text-muted)]">
                    {activeGroup.skills.length} skills in this set
                  </div>
                </div>
              </div>

              <div
                className={`grid gap-4 ${
                  compact
                    ? 'sm:grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                }`}
              >
                {activeGroup.skills.map((skill, si) => {
                  const featured = compact || si === 0;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: si * 0.05, duration: 0.35 }}
                      whileHover={{ y: -5 }}
                      className={`group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 hover:border-[var(--color-accent)]/45 hover:shadow-[0_20px_44px_rgba(232,164,53,0.14)] transition-[border-color,box-shadow] duration-300 ${
                        featured && !compact && si === 0 ? 'sm:col-span-2 xl:col-span-1' : ''
                      } ${compact ? 'p-5 sm:p-6' : 'p-4 sm:p-5'}`}
                    >
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-[var(--color-accent)]/[0.10] via-transparent to-transparent pointer-events-none" />
                      <div className="absolute top-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                      <div className="relative flex items-start justify-between gap-3 mb-4">
                        <motion.div
                          whileHover={{ rotate: -6, scale: 1.05 }}
                          className={`rounded-2xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center group-hover:bg-[var(--color-accent)] group-hover:text-charcoal-900 group-hover:border-[var(--color-accent)] transition-colors ${
                            compact ? 'w-14 h-14' : 'w-11 h-11'
                          }`}
                        >
                          {skill.icon}
                        </motion.div>
                        <div className="text-right">
                          <div className="text-[10px] font-body uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                            Level
                          </div>
                          <div className="font-mono text-sm font-semibold text-[var(--color-accent)]">
                            {skill.level}/5
                          </div>
                        </div>
                      </div>

                      <div className="relative">
                        <div
                          className={`font-display font-bold text-[var(--color-text)] leading-snug group-hover:text-[var(--color-accent)] transition-colors ${
                            compact ? 'text-xl' : 'text-base sm:text-lg'
                          }`}
                        >
                          {skill.name}
                        </div>
                        <p className="mt-1.5 font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                          {skill.blurb}
                        </p>
                        <LevelBar level={skill.level} delay={0.08 + si * 0.03} />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm font-body text-[var(--color-text-muted)]"
        >
          <div className="flex items-center gap-3">
            <div className="flex gap-1 w-28">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full ${
                    i <= 3 ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-border)]'
                  }`}
                />
              ))}
            </div>
            <span>1 = learning · 5 = expert</span>
          </div>
          <span>Always adding tools that help ship better frontend experiences</span>
        </motion.div>
      </div>
    </section>
  );
};
