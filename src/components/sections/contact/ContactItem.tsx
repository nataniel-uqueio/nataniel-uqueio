import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import clsx from 'clsx';

interface ContactItemProps {
  icon: IconType;
  label: string;
  value: string;
  href: string;
}

export const ContactItem = ({
  icon: Icon,
  label,
  value,
  href,
}: ContactItemProps) => {
  const isExternal = href.startsWith('http');

  return (
    <motion.a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      whileHover={{ translateY: -3 }}
      transition={{ duration: 0.2 }}
      className={clsx(
        'group relative z-10 pointer-events-auto flex items-center gap-4',
        'rounded-2xl border px-4 py-3',
        'transition-all duration-300',
        'border-slate-200/70 bg-slate-50/60',
        'hover:border-blue-400/40 hover:bg-white',
        'dark:border-slate-800 dark:bg-slate-800/40',
        'dark:hover:border-teal-400/40 dark:hover:bg-slate-800',
      )}
    >
      {/* Icon */}
      <span
        className={clsx(
          'flex h-10 w-10 items-center justify-center',
          'rounded-xl',
          'bg-blue-500/10 text-blue-600',
          'dark:bg-teal-500/10 dark:text-teal-400',
          'transition-transform duration-300',
          'group-hover:scale-110',
        )}
      >
        <Icon className="h-4 w-4" />
      </span>

      {/* Text */}
      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          {label}
        </span>

        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
          {value}
        </span>
      </div>

      {/* Arrow */}
      <div className="ml-auto flex items-center opacity-40 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </motion.a>
  );
};
