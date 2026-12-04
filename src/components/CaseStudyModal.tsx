import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiCloseLine, RiExternalLinkLine, RiGithubLine } from 'react-icons/ri';
import type { Project } from '../types';
import { OptimizedBackgroundImage } from './OptimizedBackgroundImage';
import { playClickSound } from '../utils/sounds';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close case study"
            className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
            onClick={() => {
              playClickSound();
              onClose();
            }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[var(--color-bg)] shadow-2xl border border-[var(--color-border)]"
          >
            <OptimizedBackgroundImage
              src={project.image}
              priority
              className="relative h-48 sm:h-56 bg-[var(--color-surface)] bg-cover bg-center"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  onClose();
                }}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-charcoal-900 flex items-center justify-center hover:bg-[var(--color-accent)] transition-colors"
                aria-label="Close"
              >
                <RiCloseLine size={18} />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-body font-semibold px-2 py-0.5 bg-white/15 text-white rounded-full uppercase tracking-wider backdrop-blur-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h2 id="case-study-title" className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {project.title}
                </h2>
                {project.role && (
                  <p className="mt-1 text-sm text-white/80 font-body">{project.role}</p>
                )}
              </div>
            </OptimizedBackgroundImage>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="body-text">{project.description}</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                  <p className="text-xs font-body font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-2">
                    Problem
                  </p>
                  <p className="font-body text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                  <p className="text-xs font-body font-semibold uppercase tracking-widest text-[var(--color-text)] mb-2">
                    Impact
                  </p>
                  <p className="font-body text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {project.impact}
                  </p>
                </div>
              </div>

              {project.approach && (
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--color-text)] mb-2">Approach</h3>
                  <p className="font-body text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {project.approach}
                  </p>
                </div>
              )}

              {project.results && project.results.length > 0 && (
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--color-text)] mb-3">Key results</h3>
                  <ul className="space-y-2">
                    {project.results.map((result) => (
                      <li
                        key={result}
                        className="flex gap-3 font-body text-sm text-[var(--color-text-muted)] leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0" />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2 border-t border-[var(--color-border)]">
                {project.liveUrl !== '#' && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClickSound()}
                    className="btn-primary text-sm px-5 py-2.5"
                  >
                    Live Demo <RiExternalLinkLine size={14} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClickSound()}
                    className="btn-outline text-sm px-5 py-2.5"
                  >
                    <RiGithubLine size={15} /> View Code
                  </a>
                )}
                {project.liveUrl === '#' && !project.githubUrl && (
                  <a
                    href="#contact"
                    onClick={() => {
                      playClickSound();
                      onClose();
                    }}
                    className="btn-primary text-sm px-5 py-2.5"
                  >
                    Request a demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
