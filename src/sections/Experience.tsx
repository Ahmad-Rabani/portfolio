import { motion } from 'framer-motion';
import {
  RiMapPinLine,
  RiCalendarLine,
  RiCheckLine,
  RiDownload2Line,
  RiBriefcaseLine,
  RiArrowRightUpLine,
  RiGraduationCapLine,
  RiTimeLine,
} from 'react-icons/ri';
import type { Experience as ExperienceItem } from '../types';
import { CV_DOWNLOAD_PATH } from '../constants/cv';
import { playClickSound } from '../utils/sounds';

type Role = ExperienceItem & {
  duration: string;
  focus: string[];
};

const EXPERIENCES: Role[] = [
  {
    id: 1,
    role: 'React Developer',
    company: 'En Route Technologies',
    period: 'Jun 2024 – Present',
    location: 'Onsite',
    current: true,
    duration: '1.5+ yrs',
    focus: ['React', 'TypeScript', 'Ant Design', 'UX flows'],
    achievements: [
      'Shipped Garage Management System modules that unify vehicle intake, inspections, jobs, and invoicing for daily shop use',
      'Cut booking friction with vehicle-first search, debounced APIs, and a multi-step wizard that skips irrelevant steps',
      'Replaced vague inspection notes with SVG damage marking and precise coordinate capture',
      'Launched invoice + public star-rating feedback so customers can review completed work',
      'Rolled out multi-language UI and privilege-based menus so teams only see what they can act on',
    ],
  },
  {
    id: 2,
    role: 'React Developer',
    company: 'Precise Tech',
    period: 'Jan 2024 – Jun 2024',
    location: 'Remote',
    current: false,
    duration: '6 mo',
    focus: ['React', 'Next.js', 'Performance'],
    achievements: [
      'Delivered responsive React apps with reusable UI systems that sped up feature delivery across the team',
      'Improved load and interaction performance through careful state management and API integration',
      'Partnered with design and backend to ship production features and resolve production bugs quickly',
      'Adopted Next.js patterns for faster routes and cleaner data-fetching in client projects',
    ],
  },
  {
    id: 3,
    role: 'React Developer',
    company: 'Elitx Technologies',
    period: 'Aug 2023 – Jan 2024',
    location: 'Onsite',
    current: false,
    duration: '6 mo',
    focus: ['React', 'TypeScript', 'Next.js'],
    achievements: [
      'Converted an internship into a full-time frontend role by shipping reliable React/TypeScript UI',
      'Built and polished interfaces that improved usability on production web apps',
      'Helped the team maintain scalable React/Next.js features with clear component boundaries',
    ],
  },
];

const EDUCATION = [
  {
    title: 'Bachelor of Science in Computer Science',
    place: 'Islamia University Peshawar',
    period: '2019 – 2023',
  },
  {
    title: 'F.Sc. (Pre-Engineering)',
    place: 'Paradise Children Colleges, Hangu',
    period: '2 years',
  },
  {
    title: 'Matriculation',
    place: 'Paradise Children Colleges, Hangu',
    period: '2 years',
  },
];

const STATS = [
  { value: '3+', label: 'Years shipping UI' },
  { value: '3', label: 'Product teams' },
  { value: '15+', label: 'Projects delivered' },
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="section-padding relative overflow-hidden bg-[var(--color-surface)]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(232,164,53,0.11),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(245,199,106,0.08),transparent_50%)]" />
        <motion.div
          className="absolute top-[18%] left-[12%] w-64 h-64 rounded-full bg-[var(--color-accent)]/14 blur-3xl"
          animate={{ x: [0, 20, 0], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[20%] right-[8%] w-80 h-80 rounded-full bg-[var(--color-accent-light)]/12 blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.38, 0.2] }}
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
            <span className="label-text">Career</span>
            <div className="divider-line my-3" />
            <h2 className="section-heading">
              Work{' '}
              <span className="relative inline-block font-display italic font-normal text-[var(--color-text-muted)]">
                experience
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
            transition={{ duration: 0.5, delay: 0.1 }}
            className="body-text text-sm max-w-sm lg:text-right"
          >
            Measurable product work — shipping interfaces teams rely on every day.
          </motion.p>
        </div>

        {/* Career snapshot */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mb-10 grid grid-cols-3 gap-3 sm:gap-4"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.06 }}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/80 px-3 py-4 sm:px-5 text-center"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-accent)] leading-none">
                {stat.value}
              </div>
              <div className="mt-2 text-[10px] sm:text-[11px] font-body uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Modern stacked timeline */}
        <div className="relative max-w-4xl">
          <div className="absolute left-[1.15rem] sm:left-[1.35rem] top-4 bottom-4 w-px bg-[var(--color-border)]" />
          <motion.div
            className="absolute left-[1.15rem] sm:left-[1.35rem] top-4 w-px origin-top bg-gradient-to-b from-[var(--color-accent)] via-[var(--color-accent)]/60 to-transparent"
            style={{ height: '88%' }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, i) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-12 sm:pl-14"
              >
                {/* Node */}
                <div
                  className={`absolute left-0 top-7 w-[2.3rem] h-[2.3rem] sm:w-[2.7rem] sm:h-[2.7rem] rounded-full border-2 flex items-center justify-center z-10 ${
                    exp.current
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-charcoal-900 shadow-[0_0_20px_rgba(232,164,53,0.45)]'
                      : 'border-[var(--color-accent)]/50 bg-[var(--color-bg)] text-[var(--color-accent)]'
                  }`}
                >
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-[var(--color-accent)] animate-ping opacity-30" />
                  )}
                  <span className="relative font-mono text-[10px] sm:text-[11px] font-bold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <motion.div
                  whileHover={{ y: -4 }}
                  className={`group relative overflow-hidden rounded-[1.35rem] border bg-[var(--color-bg)]/95 transition-[border-color,box-shadow] duration-300 ${
                    exp.current
                      ? 'border-[var(--color-accent)]/40 shadow-[0_24px_55px_rgba(232,164,53,0.12)]'
                      : 'border-[var(--color-border)] shadow-[0_16px_40px_rgba(0,0,0,0.04)] hover:border-[var(--color-accent)]/30 hover:shadow-[0_22px_48px_rgba(232,164,53,0.09)]'
                  }`}
                >
                  {/* Top accent */}
                  <div
                    className={`h-1 w-full ${
                      exp.current
                        ? 'bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-light)] to-[var(--color-accent)]'
                        : 'bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent group-hover:via-[var(--color-accent)]/50'
                    }`}
                  />

                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-[var(--color-accent)]/[0.06] via-transparent to-transparent pointer-events-none" />

                  <div className="relative p-5 sm:p-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                      <div className="flex items-start gap-3 min-w-0">
                        <div
                          className={`flex w-11 h-11 rounded-xl border items-center justify-center shrink-0 ${
                            exp.current
                              ? 'bg-[var(--color-accent)] text-charcoal-900 border-[var(--color-accent)]'
                              : 'bg-[var(--color-accent)]/10 text-[var(--color-accent)] border-[var(--color-accent)]/20 group-hover:bg-[var(--color-accent)] group-hover:text-charcoal-900 group-hover:border-[var(--color-accent)] transition-colors'
                          }`}
                        >
                          <RiBriefcaseLine size={20} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            {exp.current && (
                              <span className="inline-flex items-center gap-1.5 text-[10px] font-body font-semibold px-2.5 py-1 bg-[var(--color-accent)] text-charcoal-900 rounded-full uppercase tracking-[0.12em]">
                                <span className="relative flex h-1.5 w-1.5">
                                  <span className="absolute inline-flex h-full w-full rounded-full bg-charcoal-900 animate-ping opacity-50" />
                                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-charcoal-900" />
                                </span>
                                Current
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 text-[10px] font-body font-medium text-[var(--color-text-muted)]">
                              <RiTimeLine size={11} className="text-[var(--color-accent)]" />
                              {exp.duration}
                            </span>
                          </div>
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--color-text)] leading-tight">
                            {exp.role}
                          </h3>
                          <p className="mt-1 font-body text-sm font-semibold text-[var(--color-accent)]">
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 shrink-0">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/80 px-2.5 py-1 text-[11px] font-body text-[var(--color-text)]">
                          <RiCalendarLine size={12} className="text-[var(--color-accent)]" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-body text-[var(--color-text-muted)]">
                          <RiMapPinLine size={12} />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Focus chips */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {exp.focus.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 px-2.5 py-1 text-[10px] font-body font-semibold uppercase tracking-wider text-[var(--color-accent)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Achievements */}
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, ai) => (
                        <motion.li
                          key={ai}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 + ai * 0.04, duration: 0.3 }}
                          className="flex items-start gap-2.5 rounded-xl border border-transparent px-2.5 py-2 -mx-1 hover:border-[var(--color-border)] hover:bg-[var(--color-surface)]/70 transition-colors"
                        >
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-[var(--color-accent)]/15 flex items-center justify-center shrink-0">
                            <RiCheckLine size={12} className="text-[var(--color-accent)]" />
                          </span>
                          <span className="font-body text-sm text-[var(--color-text-muted)] leading-relaxed">
                            {achievement}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="mb-8 max-w-xl">
            <span className="label-text">Education</span>
            <div className="divider-line my-3" />
            <h3 className="section-heading">
              Academic{' '}
              <span className="relative inline-block font-display italic font-normal text-[var(--color-text-muted)]">
                background
                <motion.span
                  className="absolute -bottom-1 left-0 right-0 h-[0.12em] rounded-full bg-[var(--color-accent)]/40"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  style={{ transformOrigin: 'left' }}
                />
              </span>
            </h3>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={edu.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                whileHover={{ y: -3 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/90 p-5 hover:border-[var(--color-accent)]/35 hover:shadow-[0_18px_40px_rgba(232,164,53,0.1)] transition-[border-color,box-shadow] duration-300"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-10 h-10 rounded-xl bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 text-[var(--color-accent)] flex items-center justify-center mb-4 group-hover:bg-[var(--color-accent)] group-hover:text-charcoal-900 transition-colors">
                  <RiGraduationCapLine size={18} />
                </div>
                <div className="text-[10px] font-body font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-2">
                  {edu.period}
                </div>
                <p className="font-body font-semibold text-sm text-[var(--color-text)] leading-snug mb-1">
                  {edu.title}
                </p>
                <p className="font-body text-xs text-[var(--color-text-muted)]">{edu.place}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.45 }}
            className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/70 px-5 py-4 backdrop-blur-sm"
          >
            <div>
              <p className="font-body text-sm font-semibold text-[var(--color-text)]">Want the full resume?</p>
              <p className="font-body text-sm text-[var(--color-text-muted)] mt-0.5">
                Download a PDF with experience, skills, and selected work.
              </p>
            </div>
            <a
              href={CV_DOWNLOAD_PATH}
              download
              onClick={() => playClickSound()}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-body font-semibold text-[var(--color-text)] hover:border-[var(--color-accent)]/40 hover:text-[var(--color-accent)] transition-colors"
            >
              <RiDownload2Line size={16} />
              Download CV
              <RiArrowRightUpLine size={15} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
