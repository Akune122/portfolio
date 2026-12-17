import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Image as ImageIcon, X } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import type { PortfolioProject } from '../../i18n/translations';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#090C12] p-6 sm:p-9 shadow-[0_32px_100px_rgba(0,0,0,0.9)]"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#090C12]/95 pb-5 backdrop-blur-md">
              <div>
                <span className="font-mono text-xs text-[#5C8EFF]">
                  {project.index} · {project.context}
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[#8B95A7]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.modal.closeAria}
                className="rounded-full border border-white/12 bg-white/[0.04] p-2.5 text-[#8B95A7] transition-colors hover:border-white/30 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {project.metrics && project.metrics.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {project.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="rounded-lg border border-[#2D68FF]/35 bg-[#2D68FF]/10 px-3 py-1.5 font-mono text-xs text-[#8AB0FF]"
                  >
                    {metric}
                  </span>
                ))}
              </div>
            )}

            <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#C8D0DF]">
              {project.description}
            </p>

            <div className="mt-7 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#5C8EFF]">
                {t.projects.modal.architectureTitle}
              </p>
              {project.highlights.map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm text-[#A1AAB9]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2D68FF]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#5C8EFF]">
                {t.projects.modal.screenshotsTitle}
              </p>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.screenshots.map((shot) => (
                  <div
                    key={shot.label}
                    className="flex flex-col justify-between rounded-2xl border border-dashed border-white/15 bg-[#050608] p-4"
                  >
                    <div className="flex aspect-[16/10] items-center justify-center rounded-xl bg-white/[0.02]">
                      <div className="flex flex-col items-center gap-2 text-center px-4">
                        <ImageIcon className="h-6 w-6 text-[#2D68FF]/70" />
                        <span className="font-mono text-[11px] text-[#7D8799]">
                          {shot.label}
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-[#8B95A7]">{shot.caption}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-[#B8C0CE]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2D68FF] px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[#3A74FF]"
                >
                  <span>{t.projects.modal.githubCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
