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
          'fixed top-0 left-0 lg:hidden',
          'h-screen w-64',
          'border-r border-slate-200/70 bg-white/95 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/95',
          'z-50 shadow-[0_20px_60px_rgba(15,23,42,0.12)]',
          'flex flex-col',
          'p-6'
        )}
      >
        {/* Close Button */}
        <button
          onClick={handleNavClick}
          className="absolute top-6 right-6 rounded-lg p-2 transition-colors hover:bg-slate-100 dark:hover:bg-white/10"
          aria-label="Close menu"
        >
          <HiOutlineXMark className="h-6 w-6 text-slate-700 dark:text-slate-100" />
        </button>

        {/* Mobile Navigation Links */}
        <div className="flex flex-col  gap-2 mt-12">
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
      <nav className="hidden  lg:flex lg:items-center lg:gap-1">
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
          ? 'block px-4 py-3 text-slate-700 hover:text-[#2563eb] dark:text-slate-200 dark:hover:text-[#5b8cff]'
          : 'inline-flex px-4 py-2 text-slate-700 hover:text-[#2563eb] dark:text-slate-500 dark:hover:text-accent-dark'
      )}
    >
      {label}

      {/* Animated Underline - Desktop Only */}
      {!isMobile && (
        <motion.div
          className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-[#2563eb] via-[#5b8cff] to-[#14b8a6]"
          initial={{ scaleX: 0, originX: '0%' }}
          whileHover={{ scaleX: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 40 }}
        />
      )}
    </a>
  );
};