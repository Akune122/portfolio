import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../../i18n/LanguageContext';

export function ExperiencesInteractive() {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState('alternance');
  const active =
    t.experiences.items.find((e) => e.id === selectedId) ?? t.experiences.items[0];

  return (
    <section
      id="experiences-split"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-12 border-t border-white/8"
    >
      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#5C8EFF]">
            {t.experiences.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {t.experiences.heading}
          </h2>
        </div>

        <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-[#080B12] p-1.5">
          {t.experiences.items.map((exp) => {
            const isSelected = exp.id === selectedId;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedId(exp.id)}
                className={`relative rounded-xl px-5 py-2.5 text-left transition-colors cursor-pointer ${
                  isSelected ? 'text-white' : 'text-[#8B95A7] hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="exp-tab-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#2D68FF]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-3 font-mono text-xs">
                  <span className="font-semibold">{exp.type}</span>
                  <span className="opacity-70">{exp.period}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl border border-white/10 bg-[#080B12] p-7">
            <div>
              <span className="inline-block rounded-full border border-[#2D68FF]/40 bg-[#2D68FF]/10 px-3 py-1 font-mono text-[11px] text-[#8AB0FF]">
                {active.rythme}
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                {active.role}
              </h3>
              <p className="mt-1.5 text-sm text-[#5C8EFF]">{active.company}</p>
            </div>

            <div className="mt-8 space-y-3 border-t border-white/8 pt-5">
              {active.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="font-mono text-[#6E7787]">{stat.label}</span>
                  <span className="font-medium text-[#D1D7E3]">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 rounded-3xl border border-white/10 bg-[#080B12] p-7 sm:p-9">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#5C8EFF]">
              {t.experiences.missionsLabel}
            </p>
            <div className="mt-6 space-y-5">
              {active.missions.map((mission, idx) => (
                <motion.div
                  key={mission}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="flex items-start gap-4 border-l-2 border-[#2D68FF]/50 pl-4 py-1"
                >
                  <span className="font-mono text-xs text-[#5C8EFF]">
                    0{idx + 1}
                  </span>
                  <p className="text-sm sm:text-base leading-relaxed text-[#C8D0DF]">
                    {mission}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
