import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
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

      {/* MOBILE NAVIGATION - Overlay Menu */}
      <motion.nav
        initial={false}
        animate={{
          x: isOpen ? 0 : '-100%',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={clsx(
          'fixed top-0 left-0 md:hidden',
          'h-screen w-64',
          'bg-white dark:bg-[#09090b]',
          'z-50 shadow-lg',
          'flex flex-col',
          'p-6'
        )}
      >
        {/* Close Button */}
        <button
          onClick={handleNavClick}
          className="absolute top-6 right-6 p-2 hover:bg-slate-100 dark:hover:bg-white/10 rounded-lg transition-colors"
          aria-label="Close menu"
        >
          <HiOutlineXMark className="w-6 h-6 text-slate-900 dark:text-[#f4f4f5]" />
        </button>

        {/* Mobile Navigation Links */}
        <div className="flex flex-col gap-2 mt-12">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              label={t(link.key)}
              onClick={handleNavClick}
              isMobile
            />
          ))}
        </div>
      </motion.nav>

      {/* DESKTOP NAVIGATION - Inline Menu */}
      <nav className="hidden md:flex md:items-center md:gap-1">
        {navLinks.map((link) => (
          <NavLink
            key={link.href}
            href={link.href}
            label={t(link.key)}
            onClick={handleNavClick}
            isMobile={false}
          />
        ))}
      </nav>
    </>
  );
};

interface NavLinkProps {
  href: string;
  label: string;
  onClick?: () => void;
  isMobile?: boolean;
}

const NavLink = ({ href, label, onClick, isMobile = false }: NavLinkProps) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={clsx(
        'relative font-medium transition-colors duration-200',
        isMobile
          ? 'block px-4 py-3 text-slate-900 dark:text-[#f4f4f5] hover:text-[#7c82ff] dark:hover:text-[#7c82ff]'
          : 'inline-flex px-4 py-2 text-slate-900 dark:text-[#f4f4f5] hover:text-[#7c82ff] dark:hover:text-[#7c82ff]'
      )}
    >
      {label}

      {/* Animated Underline - Desktop Only */}
      {!isMobile && (
        <motion.div
          className="absolute bottom-1 left-4 right-4 h-[2px] bg-linear-to-r from-[#7c82ff] via-[#8b5cf6] to-[#a855f7] rounded-full"
          initial={{ scaleX: 0, originX: '0%' }}
          whileHover={{ scaleX: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 40 }}
        />
      )}
    </a>
  );
};