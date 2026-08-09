import { useTheme } from '../../hooks/useTheme';
import { useLanguage } from '../../hooks/useLanguage';
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi2';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className={clsx(
        'inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-sm backdrop-blur-xl transition-all duration-300',
        'border-slate-200/80 bg-white/80 text-slate-700 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md',
        'dark:border-white/10 dark:bg-[#171720]/80 dark:text-[#e6f1ff] dark:hover:border-cyan-400/40 dark:hover:bg-[#1f2234]',
      )}
      aria-label={t('theme.toggle')}
    >
      <motion.div
        key={theme}
        initial={{ translateY: -20, opacity: 0, rotate: -20 }}
        animate={{ translateY: 0, opacity: 1, rotate: 0 }}
        exit={{ translateY: 20, opacity: 0, rotate: 20 }}
        transition={{ duration: 0.2 }}
      >
        {theme === 'light' ? (
          <HiOutlineMoon className="h-5 w-5" />
        ) : (
          <HiOutlineSun className="h-5 w-5 text-[#64ffda]" />
        )}
      </motion.div>
    </motion.button>
  );
};
