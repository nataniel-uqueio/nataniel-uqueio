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
    hidden: { opacity: 0, translateY: 16 },
    visible: {
      opacity: 1,
      translateY: 0,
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
      <div className="absolute inset-0 bg-white dark:bg-white/1" />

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
          className={clsx('flex flex-wrap justify-center gap-6')}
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
