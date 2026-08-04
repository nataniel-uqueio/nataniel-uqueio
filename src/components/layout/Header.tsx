import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineBars3 } from 'react-icons/hi2';
import clsx from 'clsx';
import { useLanguage } from '../../hooks/useLanguage';
import { Navigation } from './Navigation';
import { ThemeToggle } from '../common/ThemeToggle';
import { LanguageToggle } from '../common/LanguageToggle';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <header
      className={clsx(
        'sticky top-0 z-40 ',
        'backdrop-blur-2xl shadow-[0_8px_35px_rgba(15,23,42,0.08)] dark:border-white/10  dark:shadow-[0_10px_35px_rgba(2,8,23,0.3)]',
        'transition-all duration-300',
      )}
    >
      {/* Container Centralizado */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-6">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          {/* Logo - Esquerda */}
          <motion.a
            href="#home"
            initial={{ opacity: 0, translateX: -20 }}
            animate={{ opacity: 1, translateX: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3 group shrink-0"
            onClick={() => setIsMenuOpen(false)}
          >
            <div
              className="
                w-11 h-11
                rounded-2xl
                bg-black/90
                flex items-center justify-center
                text-slate-200 font-bold
                shadow-[0_0_30px_rgba(124,130,255,.25)]
                group-hover:scale-105
                transition-all duration-300
                "
            >
              UQ
            </div>
            <div className="max-sm:hidden  min-[1024px]:hidden min-[1080px]:block">
              <p className="font-bold  dark:text-slate-600 text-sm md:text-base">
                {t('hero.name')}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('header.role')}
              </p>
            </div>
          </motion.a>

          {/* Navigation - Centro (Desktop Only) */}
          <div className="flex-1 flex justify-center">
            <Navigation
              isOpen={isMenuOpen}
              onClose={() => setIsMenuOpen(false)}
            />
          </div>

          {/* Controls - Direita */}
          <motion.div
            initial={{ opacity: 0, translateX: 20 }}
            animate={{ opacity: 1, translateX: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 lg:gap-4 shrink-0"
          >
            <ThemeToggle />
            <LanguageToggle />

            {/* Mobile Menu Toggle */}
            <motion.button
              initial={{ opacity: 0, translateX: 20 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{ delay: 0.15 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={clsx(
                'lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/85 text-slate-700 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md',
                'dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-[#5b8cff]/40 dark:hover:bg-slate-800/90',
              )}
              aria-label={t('header.toggleMenu')}
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <HiOutlineBars3 className="w-6 h-6 text-slate-700 dark:text-slate-100" />
              </motion.div>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </header>
  );
};
