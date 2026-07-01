import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../../hooks/useLanguage';
import { SectionTitle } from '../../common/SectionTitle';
import { ExperienceCard } from './ExperienceCard';
import { experiences } from '../../../data/experience';
import clsx from 'clsx';

export const Experience = () => {
  const { language } = useLanguage();
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const titleVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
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
      id="experience"
      ref={ref}
      className="relative py-24 md:py-32 px-4 md:px-8 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-slate-50/60 dark:bg-white/1.5" />
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />

      {/* Glows */}
      <div className="absolute top-1/3 -right-48 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -left-48 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          variants={titleVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-20"
        >
          <p className="text-center text-sm font-semibold tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-4">
            {language === 'pt' ? 'Onde estive' : 'Where I have been'}
          </p>
          <SectionTitle
            title={language === 'pt' ? 'Experiência' : 'Experience'}
            subtitle={
              language === 'pt'
                ? 'Projetos e contextos onde apliquei e desenvolvi as minhas competências'
                : 'Projects and contexts where I applied and developed my skills'
            }
            centered
          />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <motion.div
            initial={{ scaleY: 0, originY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className={clsx(
              'absolute left-6 md:left-1/2 top-0 bottom-0 w-px',
              'bg-linear-to-b from-blue-500 via-blue-400/50 to-transparent',
              'dark:from-blue-500 dark:via-blue-500/30 dark:to-transparent',
              'md:-translate-x-px'
            )}
          />

          {/* Cards */}
          <div className="flex flex-col gap-12 md:gap-16">
            {experiences.map((exp, index) => (
              <ExperienceCard
                key={exp.id}
                exp={exp}
                index={index}
                language={language}
                inView={inView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};