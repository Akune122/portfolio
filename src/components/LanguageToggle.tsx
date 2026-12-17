import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import type { Lang } from '../i18n/translations';

const OPTIONS: { id: Lang; label: string }[] = [
  { id: 'fr', label: 'FR' },
  { id: 'en', label: 'EN' },
];

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="fixed top-5 right-5 sm:right-6 z-40 inline-flex items-center gap-0.5 rounded-full border border-white/12 bg-[#0A0D14]/80 p-1 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.6)]"
    >
      {OPTIONS.map((opt) => {
        const isActive = lang === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setLang(opt.id)}
            aria-pressed={isActive}
            className={`relative rounded-full px-3 py-1 font-mono text-[11px] font-medium tracking-wider transition-colors cursor-pointer ${
              isActive ? 'text-white' : 'text-[#7D8799] hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="lang-toggle-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                className="absolute inset-0 rounded-full bg-[#2D68FF]"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
