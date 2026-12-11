import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Info, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Project } from '../../types/portfolio';
import { isValidHttpUrl } from '../../utils/url';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

/**
 * Accessible modal displaying full project details, features,
 * technology stack, and repository/live links.
 */
export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const hasRealRepo = project ? isValidHttpUrl(project.repoUrl) : false;
  const hasRealLive = project ? isValidHttpUrl(project.liveUrl) : false;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Panel */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0B1120] shadow-2xl"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-[#111827]/90 text-[#94A3B8] transition-colors hover:text-[#F8FAFC] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <ProjectThumbnail
              project={project}
              className="aspect-[16/9] w-full border-b border-slate-800"
            />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="accent">{project.category}</Badge>
                {project.featured && (
                  <span className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
                    Featured Project
                  </span>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 text-2xl font-bold tracking-tight text-[#F8FAFC]"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
                {project.description}
              </p>

              {project.features.length > 0 && (
                <div className="mt-6 border-t border-slate-800/80 pt-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
                    Implemented Features
                  </h4>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <div className="flex flex-wrap items-center gap-3">
                  {hasRealRepo ? (
                    <Button
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                    >
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                      View GitHub Repository
                    </Button>
                  ) : (
                    <div className="flex w-full items-start gap-2.5 rounded-lg border border-slate-800 bg-[#111827] px-4 py-3 text-xs text-[#94A3B8]">
                      <Info
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium text-[#F8FAFC]">
                          GitHub repository URL placeholder:{' '}
                          <code className="font-mono text-[#60A5FA]">
                            {project.repoUrl}
                          </code>
                        </p>
                        <p className="mt-0.5 text-[#94A3B8]">
                          Replace this placeholder in{' '}
                          <code className="font-mono">src/data/portfolio.ts</code>{' '}
                          with the live GitHub URL.
                        </p>
                      </div>
                    </div>
                  )}

                  {hasRealLive && project.liveUrl && (
                    <Button
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="md"
                    >
                      Live Demo
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
