import { motion } from 'framer-motion';
import {
  RiExternalLinkLine,
  RiGithubLine,
  RiFileList3Line,
  RiArrowRightUpLine,
} from 'react-icons/ri';
import type { Project } from '../types';
import { OptimizedBackgroundImage } from './OptimizedBackgroundImage';
import { playClickSound } from '../utils/sounds';

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenCaseStudy?: (project: Project) => void;
  featuredLayout?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onOpenCaseStudy,
  featuredLayout = false,
}) => {
  const hasCaseStudy = Boolean(project.approach || project.results?.length);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 12 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index, 5) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -7 }}
      className={`group relative flex h-full overflow-hidden rounded-[1.6rem] border border-[var(--color-border)] bg-[var(--color-bg)] shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:border-[var(--color-accent)]/40 hover:shadow-[0_30px_70px_rgba(232,164,53,0.14)] transition-[border-color,box-shadow] duration-300 ${
        featuredLayout
          ? 'flex-col lg:flex-row lg:col-span-3 min-h-0'
          : 'flex-col'
      }`}
    >
      {/* Hover shine */}
      <div className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden">
        <div className="absolute -inset-y-8 -left-1/3 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent translate-x-0 group-hover:translate-x-[350%] transition-transform duration-1000 ease-out" />
      </div>

      {/* Image */}
      <div
        className={`relative overflow-hidden bg-[var(--color-surface)] ${
          featuredLayout
            ? 'h-64 sm:h-72 lg:h-auto lg:w-[48%] lg:min-h-[340px] shrink-0'
            : 'h-56 sm:h-60'
        }`}
      >
        <OptimizedBackgroundImage
          src={project.image}
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent pointer-events-none" />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(ellipse_at_top_right,rgba(232,164,53,0.22),transparent_55%)] pointer-events-none" />

        <div className="absolute top-3.5 left-3.5 z-10 flex flex-wrap gap-1.5">
          {project.featured && (
            <span className="bg-[var(--color-accent)] text-charcoal-900 text-[10px] font-body font-semibold px-2.5 py-1 rounded-full uppercase tracking-[0.14em] shadow-[0_8px_18px_rgba(232,164,53,0.4)]">
              Featured
            </span>
          )}
          {project.category && (
            <span className="bg-white/90 text-charcoal-900 text-[10px] font-body font-semibold px-2.5 py-1 rounded-full uppercase tracking-[0.12em] backdrop-blur-md">
              {project.category}
            </span>
          )}
        </div>

        <div className="absolute top-3.5 right-3.5 z-10 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          {project.liveUrl !== '#' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClickSound()}
              className="w-9 h-9 bg-white/95 rounded-full flex items-center justify-center text-charcoal-900 hover:bg-[var(--color-accent)] transition-colors shadow-lg"
              aria-label={`Visit ${project.title} live`}
            >
              <RiExternalLinkLine size={15} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClickSound()}
              className="w-9 h-9 bg-white/95 rounded-full flex items-center justify-center text-charcoal-900 hover:bg-[var(--color-accent)] transition-colors shadow-lg"
              aria-label={`View ${project.title} on GitHub`}
            >
              <RiGithubLine size={15} />
            </a>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-10 p-4 sm:p-5 flex items-end justify-between gap-3">
          <div className="flex flex-wrap gap-1.5 max-w-[80%]">
            {project.tech.slice(0, featuredLayout ? 4 : 3).map((t) => (
              <span
                key={t}
                className="text-[10px] font-body font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider bg-white/15 text-white border border-white/20 backdrop-blur-md"
              >
                {t}
              </span>
            ))}
          </div>
          <span className="font-display text-4xl sm:text-5xl font-bold text-white/20 leading-none select-none group-hover:text-[var(--color-accent)]/50 transition-colors">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Body */}
      <div
        className={`relative flex flex-col flex-1 ${
          featuredLayout ? 'p-6 sm:p-8 lg:justify-center' : 'p-5 sm:p-6'
        }`}
      >
        <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <h3
          className={`font-display font-bold text-[var(--color-text)] leading-snug mb-2 group-hover:text-[var(--color-accent)] transition-colors ${
            featuredLayout ? 'text-2xl sm:text-3xl' : 'text-xl'
          }`}
        >
          {project.title}
        </h3>

        <p
          className={`font-body text-[var(--color-text-muted)] leading-relaxed mb-5 ${
            featuredLayout
              ? 'text-sm sm:text-base line-clamp-3 max-w-xl min-h-[4.5rem]'
              : 'text-sm line-clamp-2 min-h-[2.75rem]'
          }`}
        >
          {project.description}
        </p>

        {/* Compact problem / impact — fixed min heights keep cards aligned */}
        <div
          className={`grid gap-3 mb-5 flex-1 content-start ${
            featuredLayout ? 'sm:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          <div className="relative pl-3 min-h-[4.75rem]">
            <span className="absolute left-0 top-0 bottom-0 w-[2px] rounded-full bg-[var(--color-accent)]/70" />
            <div className="text-[10px] font-body font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)] mb-1">
              Problem
            </div>
            <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed line-clamp-2">
              {project.problem}
            </p>
          </div>
          <div className="relative pl-3 min-h-[4.75rem]">
            <span className="absolute left-0 top-0 bottom-0 w-[2px] rounded-full bg-[var(--color-text)]/25 group-hover:bg-[var(--color-accent)]/40 transition-colors" />
            <div className="text-[10px] font-body font-semibold uppercase tracking-[0.14em] text-[var(--color-text)] mb-1">
              Impact
            </div>
            <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed line-clamp-2">
              {project.impact}
            </p>
          </div>
        </div>

        {/* Footer actions — consistent height & GitHub always right */}
        <div className="mt-auto flex items-center gap-2 pt-4 border-t border-[var(--color-border)]/80 min-h-[3.5rem]">
          <div className="flex flex-1 flex-wrap items-center gap-2 min-w-0">
            {hasCaseStudy && onOpenCaseStudy && (
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  playClickSound();
                  onOpenCaseStudy(project);
                }}
                className="btn-primary text-xs px-4 py-2.5 justify-center shrink-0 shadow-[0_10px_24px_rgba(232,164,53,0.28)]"
              >
                <RiFileList3Line size={14} /> Case Study
              </motion.button>
            )}
            {project.liveUrl !== '#' && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                onClick={() => playClickSound()}
                className="btn-outline text-xs px-4 py-2.5 justify-center shrink-0"
              >
                Live Demo <RiExternalLinkLine size={13} />
              </motion.a>
            )}
            {project.githubUrl && project.liveUrl === '#' && !hasCaseStudy && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="btn-outline text-xs px-4 py-2.5 justify-center shrink-0"
              >
                <RiGithubLine size={14} /> Code
              </a>
            )}
            {!hasCaseStudy && project.liveUrl === '#' && !project.githubUrl && (
              <span className="inline-flex items-center gap-1 text-xs font-body text-[var(--color-text-muted)]">
                Details soon <RiArrowRightUpLine size={13} />
              </span>
            )}
            {featuredLayout && hasCaseStudy && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-body text-[var(--color-text-muted)]">
                Full breakdown inside
                <RiArrowRightUpLine size={13} className="text-[var(--color-accent)]" />
              </span>
            )}
          </div>

          {project.githubUrl && (project.liveUrl !== '#' || hasCaseStudy) ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClickSound()}
              className="inline-flex items-center justify-center rounded-full border border-[var(--color-border)] w-10 h-10 shrink-0 text-[var(--color-text-muted)] hover:border-[var(--color-accent)]/45 hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/5 transition-colors"
              aria-label={`View ${project.title} code`}
            >
              <RiGithubLine size={15} />
            </a>
          ) : (
            <span className="w-10 h-10 shrink-0 invisible" aria-hidden />
          )}
        </div>
      </div>
    </motion.article>
  );
};
