import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../../hooks/useLanguage';
import { companies } from '../../../data/companies';
import clsx from 'clsx';
import { SectionTitle } from '../../common';
import { CompanyLogo } from './CompanyLogo';

export const TrustedBy = () => {
  const { t, language } = useLanguage();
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
      id="trustedBy"
      ref={ref}
      className="relative py-16 md:py-20 px-4 md:px-8 overflow-hidden"
    >
      {/* Background Base */}
      <div className="absolute inset-0 bg-slate-100/80 dark:bg-white/2" />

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
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />

      {/* Borda inferior suave */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />

      {/* Conteúdo */}
      <div className="relative max-w-7xl mx-auto">
        {/* Divider + Label */}
        <SectionTitle
          title={t('trustedBy.title')}
          subtitle={t('trustedBy.subtitle')}
        />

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


