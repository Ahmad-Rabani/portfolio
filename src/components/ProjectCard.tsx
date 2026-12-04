import { motion } from 'framer-motion';
import { RiExternalLinkLine, RiGithubLine, RiFileList3Line } from 'react-icons/ri';
import type { Project } from '../types';
import { OptimizedBackgroundImage } from './OptimizedBackgroundImage';
import { playClickSound } from '../utils/sounds';

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenCaseStudy?: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onOpenCaseStudy }) => {
  const hasCaseStudy = Boolean(project.approach || project.results?.length);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group card-base overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300"
    >
      <OptimizedBackgroundImage
        src={project.image}
        className="relative overflow-hidden h-48 bg-[var(--color-surface)] bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {project.featured && (
          <div className="absolute top-3 left-3 bg-[var(--color-accent)] text-charcoal-900 text-[10px] font-body font-semibold px-2.5 py-1 rounded-full uppercase tracking-widest">
            Featured
          </div>
        )}

        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.liveUrl !== '#' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center text-charcoal-900 hover:bg-[var(--color-accent)] transition-colors"
              aria-label={`Visit ${project.title} live`}
            >
              <RiExternalLinkLine size={14} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center text-charcoal-900 hover:bg-[var(--color-accent)] transition-colors"
              aria-label={`View ${project.title} on GitHub`}
            >
              <RiGithubLine size={14} />
            </a>
          )}
        </div>
      </OptimizedBackgroundImage>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tech.slice(0, 3).map((t) => (
            <span
              key={t}
              className="text-[10px] font-body font-semibold px-2 py-0.5 bg-[var(--color-accent)]/10 text-[var(--color-accent)] rounded-full uppercase tracking-wider"
            >
              {t}
            </span>
          ))}
        </div>

        <h3 className="font-display text-xl font-bold text-[var(--color-text)] mb-2 group-hover:text-[var(--color-accent)] transition-colors">
          {project.title}
        </h3>

        <p className="font-body text-sm text-[var(--color-text-muted)] leading-relaxed mb-3">
          {project.description}
        </p>

        <div className="space-y-2 mb-5 flex-1">
          <div className="flex gap-2 text-sm">
            <span className="text-[var(--color-accent)] font-semibold shrink-0">Problem</span>
            <span className="text-[var(--color-text-muted)]">{project.problem}</span>
          </div>
          <div className="flex gap-2 text-sm">
            <span className="text-[var(--color-text)] font-semibold shrink-0">Impact</span>
            <span className="text-[var(--color-text-muted)]">{project.impact}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--color-border)]">
          {hasCaseStudy && onOpenCaseStudy && (
            <button
              type="button"
              onClick={() => {
                playClickSound();
                onOpenCaseStudy(project);
              }}
              className="btn-primary text-xs px-4 py-2.5 justify-center flex-1"
            >
              <RiFileList3Line size={14} /> Case Study
            </button>
          )}
          {project.liveUrl !== '#' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-outline text-xs px-4 py-2.5 justify-center ${hasCaseStudy ? '' : 'flex-1'}`}
            >
              Live Demo <RiExternalLinkLine size={13} />
            </a>
          )}
          {project.githubUrl && project.liveUrl === '#' && !hasCaseStudy && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs px-4 py-2.5 flex-1 justify-center"
            >
              <RiGithubLine size={14} /> Code
            </a>
          )}
          {project.githubUrl && (project.liveUrl !== '#' || hasCaseStudy) && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs px-4 py-2.5"
              aria-label={`View ${project.title} code`}
            >
              <RiGithubLine size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};
