import { useLanguage } from '../../hooks/useLanguage';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export const LanguageToggle = () => {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleLanguage}
      className={clsx(
        'inline-flex min-w-[3.2rem] items-center justify-center rounded-full border px-3 py-2 text-sm font-semibold tracking-[0.2em] shadow-sm backdrop-blur-xl transition-all duration-300',
        'border-slate-200/80 bg-white/80 text-slate-700 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md',
        'dark:border-white/10 dark:bg-[#171720]/80 dark:text-[#f4f4f5] dark:hover:border-cyan-400/40 dark:hover:bg-[#1f2234]',
      )}
      aria-label={t('language.toggle')}
    >
      <motion.span
        key={language}
        initial={{ translateY: -20, opacity: 0 }}
        animate={{ translateY: 0, opacity: 1 }}
        exit={{ translateY: 20, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {language === 'pt' ? 'EN' : 'PT'}
      </motion.span>
    </motion.button>
  );
};
