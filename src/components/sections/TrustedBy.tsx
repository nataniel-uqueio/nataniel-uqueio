import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../hooks/useLanguage';
import { companies } from '../../data/companies';
import type { Company } from '../../data/companies';
import clsx from 'clsx';
import { SectionTitle } from '../common';

export const TrustedBy = () => {
  const { language } = useLanguage();
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      ref={ref}
      className="relative py-16 md:py-20 px-4 md:px-8 overflow-hidden"
    >
      {/* Background Base */}
      <div className="absolute inset-0 bg-slate-100/80 dark:bg-white/[0.02]" />

      {/* Radial Glow - esquerda */}
      <div
        className={clsx(
          'absolute -left-32 top-1/2 -translate-y-1/2',
          'w-96 h-96 rounded-full',
          'bg-blue-500/10 dark:bg-blue-500/5',
          'blur-3xl pointer-events-none',
        )}
      />

      {/* Radial Glow - direita */}
      <div
        className={clsx(
          'absolute -right-32 top-1/2 -translate-y-1/2',
          'w-96 h-96 rounded-full',
          'bg-teal-500/10 dark:bg-teal-500/5',
          'blur-3xl pointer-events-none',
        )}
      />

      {/* Borda superior suave */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />

      {/* Borda inferior suave */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />

      {/* Conteúdo */}
      <div className="relative max-w-7xl mx-auto">
        {/* Divider + Label */}
        <SectionTitle title="Trusted By" className="font-medium" />
        <div className="flex items-center gap-4 mb-12">
          <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
          <p className="text-sm font-medium tracking-widest uppercase text-slate-500 dark:text-slate-500 text-center whitespace-wrap">
            {language === 'pt'
              ? 'Empresas & Organizações que confiaram os meus services'
              : 'Companies & Organizations'}
          </p>
          <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
        </div>

        {/* Logos Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className={clsx(
            'w-60 py-5 sm:w-full sm:py-0  mx-auto grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-row md:flex-wrap',
            'items-center justify-center',
            'gap-8 md:gap-12 lg:gap-16',
          )}
        >
          {companies.map((company) => (
            <motion.div
              key={company.name}
              variants={itemVariants}
              className="flex items-center justify-center"
            >
              <CompanyLogo company={company} label={company[language].label} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface CompanyLogoProps {
  company: Company;
  label: string;
}

const CompanyLogo = ({ company, label }: CompanyLogoProps) => {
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
      {/* Tooltip */}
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
        {/* Tooltip Arrow */}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-slate-100" />
      </span>

      {/* Logo Image */}
      <img
        src={company.logo}
        alt={company.name}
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
