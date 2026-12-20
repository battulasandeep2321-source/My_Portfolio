import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, FolderGit2, Globe, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/12 bg-[#101110] p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <div className="mb-2 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#B8FF2C]">
                  <span>{project.index}</span>
                  <span className="h-[1px] w-6 bg-[#B8FF2C]/40" />
                  <span className="text-[#969891]">{project.repoName}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold leading-tight text-[#F2F2EE] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 font-serif text-lg italic text-[#969891]">
                  {project.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#969891] transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-6 space-y-6">
              <p className="text-sm leading-relaxed text-[#D0D1CC] sm:text-base">
                {project.description}
              </p>

              {/* Verified Highlights */}
              <div>
                <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#62645E]">
                  Verified Repository Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#C7C8C2]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8FF2C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#62645E]">
                  Technologies Detected
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#E6E6E1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Repository files */}
              <div>
                <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#62645E]">
                  Repository Structure
                </h4>
                <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/[0.07] bg-[#080808] p-3.5 font-mono text-[11px] text-[#969891]">
                  {project.files.map((file) => (
                    <span
                      key={file}
                      className="rounded border border-white/[0.07] bg-white/[0.03] px-2 py-0.5"
                    >
                      {file}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B8FF2C] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] transition-transform hover:scale-[1.02]"
                >
                  <FolderGit2 className="h-4 w-4" />
                  View Source
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F2F2EE] transition-colors hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
                  >
                    <Globe className="h-4 w-4" />
                    Live Deployment
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
