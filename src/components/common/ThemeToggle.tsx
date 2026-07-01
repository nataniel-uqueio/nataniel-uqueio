import { useTheme } from '../../hooks/useTheme';
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi2';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className={clsx(
        'p-2 rounded-lg font-semibold transition-all duration-200',
        'bg-slate-200 dark:bg-[#171720]',
        'hover:bg-slate-300 dark:hover:bg-white/20',
        'border border-slate-300 dark:border-white/10'
      )}
      aria-label="Toggle theme"
    >
      <motion.div
        key={theme}
        initial={{ y: -20, opacity: 0, rotate: -20 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        exit={{ y: 20, opacity: 0, rotate: 20 }}
        transition={{ duration: 0.2 }}
      >
        {theme === 'light' ? (
          <HiOutlineMoon className="w-5 h-5 text-slate-800" />
        ) : (
          <HiOutlineSun className="w-5 h-5 text-[#64ffda]" />
        )}
      </motion.div>
    </motion.button>
  );
};