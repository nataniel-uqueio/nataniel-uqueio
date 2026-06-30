import { useLanguage } from '../../hooks/useLanguage';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleLanguage}
      className={clsx(
        'px-3 py-2 rounded-lg font-semibold text-sm',
        'bg-slate-100 dark:bg-slate-800',
        'hover:bg-slate-200 dark:hover:bg-slate-700',
        'transition-colors duration-200',
        'text-slate-900 dark:text-slate-50'
      )}
      aria-label="Toggle language"
    >
      <motion.span
        key={language}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {language === 'pt' ? 'EN' : 'PT'}
      </motion.span>
    </motion.button>
  );
};