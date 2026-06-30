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
        'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md',
        'border-b border-slate-200 dark:border-slate-800',
        'transition-colors duration-200'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.a
            href="#home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3 group"
            onClick={() => setIsMenuOpen(false)}
          >
            <div
              className={clsx(
                'w-10 h-10 md:w-12 md:h-12 rounded-lg',
                'bg-gradient-to-br from-blue-600 to-blue-500 dark:from-blue-500 dark:to-blue-400',
                'flex items-center justify-center',
                'text-white font-bold text-lg md:text-xl',
                'group-hover:shadow-lg group-hover:scale-110 transition-all duration-200'
              )}
            >
              UQ
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-slate-900 dark:text-slate-50 text-sm md:text-base">
                UQ2 Dev
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Full-Stack Developer
              </p>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <Navigation />
          </div>

          {/* Right Section - Controls */}
          <div className="flex items-center gap-3 md:gap-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2"
            >
              <ThemeToggle />
              <LanguageToggle />
            </motion.div>

            {/* Mobile Menu Toggle */}
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={clsx(
                'md:hidden p-2 rounded-lg',
                'hover:bg-slate-100 dark:hover:bg-slate-800',
                'transition-colors duration-200'
              )}
              aria-label="Toggle menu"
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <HiOutlineBars3 className="w-6 h-6 text-slate-900 dark:text-slate-50" />
              </motion.div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <motion.div className="md:hidden">
        <Navigation isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      </motion.div>
    </header>
  );
};