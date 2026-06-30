// import { useState } from 'react';
import { motion } from 'framer-motion';
import  { useLanguage } from '../../hooks/useLanguage';
import { HiOutlineXMark } from 'react-icons/hi2';
import clsx from 'clsx';

interface NavLink {
  key: string;
  href: string;
}

const navLinks: NavLink[] = [
  { key: 'nav.home', href: '#home' },
  { key: 'nav.about', href: '#about' },
  { key: 'nav.projects', href: '#projects' },
  { key: 'nav.skills', href: '#skills' },
  { key: 'nav.experience', href: '#experience' },
  { key: 'nav.contact', href: '#contact' },
];

interface NavigationProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Navigation = ({ isOpen = false, onClose }: NavigationProps) => {
  const { t } = useLanguage();

  const handleNavClick = () => {
    onClose?.();
  };

  return (
    <>
      {/* Mobile Menu Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleNavClick}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        />
      )}

      {/* Navigation Menu */}
      <motion.nav
        initial={false}
        animate={{
          x: isOpen ? 0 : '-100%',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={clsx(
          'fixed md:static',
          'top-0 left-0 h-screen md:h-auto',
          'w-64 md:w-auto',
          'bg-white dark:bg-slate-900 md:bg-transparent md:dark:bg-transparent',
          'z-50 md:z-auto',
          'shadow-lg md:shadow-none',
          'flex flex-col md:flex-row md:items-center',
          'p-6 md:p-0'
        )}
      >
        {/* Close Button (Mobile Only) */}
        <button
          onClick={handleNavClick}
          className="md:hidden absolute top-6 right-6 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          aria-label="Close menu"
        >
          <HiOutlineXMark className="w-6 h-6" />
        </button>

        {/* Navigation Links */}
        <div className="flex flex-col md:flex-row md:gap-2 lg:gap-1 mt-12 md:mt-0">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              label={t(link.key)}
              onClick={handleNavClick}
            />
          ))}
        </div>
      </motion.nav>
    </>
  );
};

interface NavLinkProps {
  href: string;
  label: string;
  onClick?: () => void;
}

const NavLink = ({ href, label, onClick }: NavLinkProps) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className="group relative px-4 py-3 md:py-2 text-slate-900 dark:text-slate-50 font-medium transition-colors duration-200 hover:text-blue-600 dark:hover:text-blue-400"
    >
      {/* Animated Underline */}
      <span className="relative inline-block">
        {label}
        <motion.span
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-blue-500 dark:from-blue-400 dark:to-blue-300 rounded-full"
          initial={{ scaleX: 0, originX: '0%' }}
          whileHover={{ scaleX: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      </span>
    </a>
  );
};