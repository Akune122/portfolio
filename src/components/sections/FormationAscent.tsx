import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../i18n/LanguageContext';

export function FormationAscent() {
  const { t } = useLanguage();
  const [focusedId, setFocusedId] = useState<string>('ais');

  return (
    <section
      id="formation-split"
      className="relative mx-auto max-w-7xl px-6 py-28 sm:px-12 border-t border-white/8"
    >
      <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#5C8EFF]">
            {t.formation.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {t.formation.heading}
          </h2>
        </div>
        <p className="font-mono text-xs text-[#6E7787]">{t.formation.summary}</p>
      </div>

      <div className="grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 lg:grid-cols-3 lg:divide-y-0 lg:divide-x">
        {t.formation.items.map((edu, idx) => {
          const isFocused = focusedId === edu.id;
          return (
            <motion.div
              key={edu.id}
              onMouseEnter={() => setFocusedId(edu.id)}
              onFocus={() => setFocusedId(edu.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative flex flex-col justify-between px-2 py-8 lg:px-8 lg:py-10 transition-colors duration-300 ${
                isFocused ? 'bg-white/[0.02]' : 'opacity-75 hover:opacity-100'
              }`}
            >
              {isFocused && (
                <motion.div
                  layoutId="formation-active-bar"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-x-0 top-0 h-0.5 bg-[#2D68FF]"
                />
              )}

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    className={`font-display text-3xl sm:text-4xl font-bold tracking-tight transition-colors duration-300 ${
                      isFocused ? 'text-white' : 'text-white/35'
                    }`}
                  >
                    {edu.step}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase shrink-0 ${
                      edu.isUpcoming
                        ? 'border border-[#2D68FF]/40 bg-[#2D68FF]/15 text-[#8AB0FF]'
                        : 'bg-white/[0.05] text-[#8B95A7]'
                    }`}
                  >
                    {edu.status}
                  </span>
                </div>

                <p className="mt-4 font-mono text-xs text-[#5C8EFF]">{edu.period}</p>
                <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-white">
                  {edu.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#9AA3B5]">
                  {edu.school}
                </p>
              </div>

              <p className="mt-8 text-xs sm:text-sm leading-relaxed text-[#8B95A7]">
                {edu.detail}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
