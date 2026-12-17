import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { ProjectDetailModal } from './ProjectDetailModal';

export function ProjectsHorizontal() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<string | null>(null);

  const selectedProject =
    t.projects.items.find((p) => p.index === selectedIndex) ?? null;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-66%']);
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <>
      <section
        id="projets-split"
        ref={containerRef}
        className="relative h-[260vh] border-t border-white/8 bg-[#050608]"
      >
        <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden px-6 py-12 sm:px-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#5C8EFF]">
                {t.projects.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                {t.projects.heading}
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#6E7787]">
                {t.projects.hintTop}
              </span>
              <div className="h-0.5 w-28 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  style={{ scaleX: progressScaleX }}
                  className="h-full w-full origin-left bg-[#2D68FF]"
                />
              </div>
            </div>
          </div>

          <div className="my-auto overflow-visible py-6">
            <motion.div style={{ x }} className="flex w-max gap-8 pr-24">
              {t.projects.items.map((project) => (
                <button
                  key={project.index}
                  type="button"
                  onClick={() => setSelectedIndex(project.index)}
                  className="group relative flex w-[82vw] sm:w-[540px] lg:w-[600px] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#0A0E17] to-[#06070B] p-8 sm:p-10 text-left transition-colors hover:border-[#2D68FF]/65 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 -bottom-8 font-display text-[160px] font-bold leading-none text-white/[0.025] transition-colors duration-500 group-hover:text-[#2D68FF]/10"
                  >
                    {project.index}
                  </span>

                  <div className="relative z-10 w-full">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#5C8EFF]">
                        {project.index} · {project.context}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#8B95A7] transition-all group-hover:border-[#2D68FF] group-hover:bg-[#2D68FF] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#7D8799]">
                      {project.subtitle}
                    </p>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9AA3B5]">
                      {project.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-8 flex w-full flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#B8C0CE]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[11px] text-[#5C8EFF] opacity-80 group-hover:opacity-100">
                      {t.projects.detailsCta}
                    </span>
                  </div>
                </button>
              ))}
            </motion.div>
          </div>

          <div className="font-mono text-[11px] text-[#555D6D]">
            {t.projects.hintBottom}
          </div>
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedIndex(null)}
      />
    </>
  );
}
