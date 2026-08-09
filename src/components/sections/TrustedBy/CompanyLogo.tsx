import type { Company } from '../../../data/companies';
import clsx from 'clsx';
import { motion } from 'framer-motion';


interface CompanyLogoProps {
  company: Company;
  label: string;
}

export const CompanyLogo = ({ company, label }: CompanyLogoProps) => {
  return (
    <motion.a
      href={company.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.96 }}
      className={clsx(
        'group relative flex items-center justify-center',
        'h-12 md:h-14',
        'px-4',
        'rounded-xl',
        'transition-all duration-300',
      )}
    >
      <span
        className={clsx(
          'absolute -top-10 left-1/2 -translate-x-1/2',
          'px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap',
          'bg-slate-900 dark:bg-slate-100',
          'text-white dark:text-slate-900',
          'opacity-0 group-hover:opacity-100',
          'translate-y-1 group-hover:translate-y-0',
          'transition-all duration-200',
          'pointer-events-none',
          'shadow-lg',
        )}
      >
        {label}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-slate-100" />
      </span>

      <img
        src={company.logo}
        alt={company.name}
        width={120}
        height={48}
        loading="lazy"
        decoding="async"
        className={clsx(
          'h-15 md:h-15 w-auto object-contain',
          'grayscale opacity-50',
          'group-hover:grayscale-0 group-hover:opacity-100',
          'transition-all duration-300 ease-out',
        )}
      />
    </motion.a>
  );
};