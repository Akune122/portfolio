import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

type FilterId = 'all' | 'systems' | 'network' | 'security';

export function SkillsVault() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleSkills =
    activeFilter === 'all'
      ? t.skills.items
      : t.skills.items.filter((s) => s.category === activeFilter);

  return (
    <section
      id="competences-split"
      className="mx-auto max-w-7xl px-6 py-28 sm:px-12 border-t border-white/8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#5C8EFF]">
            {t.skills.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {t.skills.heading}
          </h2>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-full border border-white/10 bg-[#080B12] p-1">
          {t.skills.filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`relative rounded-full px-4 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-[#7D8799] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#2D68FF]"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="mt-10 flex flex-wrap gap-3">
        {visibleSkills.map((skill) => (
          <motion.span
            layout
            key={skill.name}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.22 }}
            className="rounded-xl border border-white/10 bg-white/[0.025] px-4 py-2.5 text-sm text-[#D1D7E3] transition-colors hover:border-[#2D68FF]/60 hover:bg-[#2D68FF]/10 hover:text-white"
          >
            {skill.name}
          </motion.span>
        ))}
      </motion.div>

      <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 border-t border-white/8 pt-12">
        <div className="lg:col-span-7 space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#5C8EFF]">
            {t.skills.certificationsTitle}
          </p>
          <div className="divide-y divide-white/8 border-y border-white/8">
            {t.skills.certifications.map((cert) => (
              <div
                key={cert.title}
                className="flex items-center justify-between gap-4 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <Award className="h-4 w-4 shrink-0 text-[#2D68FF]" />
                  <span className="text-sm font-medium text-white">
                    {cert.title}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#7D8799] shrink-0">
                  {cert.issuer}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:pl-8 lg:border-l lg:border-white/8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#5C8EFF]">
              {t.skills.languagesTitle}
            </p>
            <div className="mt-4 space-y-3">
              {t.skills.languages.map((language) => (
                <div key={language.name}>
                  <div className="flex justify-between text-xs text-[#D1D7E3]">
                    <span>{language.name}</span>
                    <span
                      className={`font-mono ${
                        language.accent ? 'text-[#5C8EFF]' : 'text-[#7D8799]'
                      }`}
                    >
                      {language.level}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1 w-full rounded-full bg-white/10">
                    {language.accent ? (
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full ${language.widthClass} origin-left rounded-full bg-[#2D68FF]`}
                      />
                    ) : (
                      <div
                        className={`h-full ${language.widthClass} rounded-full bg-white/50`}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#5C8EFF]">
              {t.skills.interestsTitle}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {t.skills.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-[#9AA3B5]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
