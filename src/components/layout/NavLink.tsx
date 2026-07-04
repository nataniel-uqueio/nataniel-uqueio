import clsx from 'clsx';
import { motion } from 'framer-motion';
interface NavLinkProps {
  href: string;
  label: string;
  onClick?: () => void;
  isMobile?: boolean;
}

export const NavLink = ({ href, label, onClick, isMobile = false }: NavLinkProps) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={clsx(
        'relative font-medium transition-colors duration-200',
        isMobile
          ? 'block px-4 py-3 text-slate-700 hover:text-[#2563eb] dark:text-slate-200 dark:hover:text-accent'
          : 'inline-flex px-4 py-2 text-slate-700 hover:text-[#2563eb] dark:text-slate-500 dark:hover:text-accent-dark',
      )}
    >
      {label}

      {/* Animated Underline - Desktop Only */}
      {!isMobile && (
        <motion.div
          className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-linear-to-r from-[#2563eb] via-[#5b8cff] to-[#14b8a6]"
          initial={{ scaleX: 0, originX: '0%' }}
          whileHover={{ scaleX: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 40 }}
        />
      )}
    </a>
  );
};