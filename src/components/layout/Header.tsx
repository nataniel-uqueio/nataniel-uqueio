import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineBars3 } from 'react-icons/hi2';
import clsx from 'clsx';
import { Navigation } from './Navigation';
import { ThemeToggle } from '../common/ThemeToggle';
import { LanguageToggle } from '../common/LanguageToggle';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header
      className={clsx(
        'sticky top-0 z-40',
        'bg-white/95 dark:bg-[#09090b]/95 backdrop-blur-xl',
        'border-b border-slate-200 dark:border-white/10',
        'transition-colors duration-200'
      )}
    >
      {/* Container Centralizado */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-6">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          {/* Logo - Esquerda */}
          <motion.a
            href="#home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3 group shrink-0"
            onClick={() => setIsMenuOpen(false)}
          >
            <div
              className={clsx(
                'w-10 h-10 md:w-12 md:h-12 rounded-lg',
                'bg-linear-to-br from-[#6366f1] to-[#22d3ee]',
                'flex items-center justify-center',
                'text-white font-bold text-lg md:text-xl',
                'group-hover:shadow-lg group-hover:shadow-[#6366f1]/50 group-hover:scale-110 transition-all duration-200'
              )}
            >
              UQ
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-slate-900 dark:text-[#f4f4f5] text-sm md:text-base">
                UQ2 Dev
              </p>
              <p className="text-xs text-slate-600 dark:text-[#a1a1aa]">
                Full-Stack Developer
              </p>
            </div>
          </motion.a>

          {/* Navigation - Centro (Desktop Only) */}
          <div className="flex-1 flex justify-center">
            <Navigation isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
          </div>

          {/* Controls - Direita */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 md:gap-4 shrink-0"
          >
            <ThemeToggle />
            <LanguageToggle />

            {/* Mobile Menu Toggle */}
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={clsx(
                'md:hidden p-2 rounded-lg',
                'hover:bg-slate-100 dark:hover:bg-white/10',
                'transition-colors duration-200'
              )}
              aria-label="Toggle menu"
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <HiOutlineBars3 className="w-6 h-6 text-slate-900 dark:text-[#f4f4f5]" />
              </motion.div>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </header>
  );
};