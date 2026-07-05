import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import clsx from 'clsx';
import { FiArrowRight, FiCode, FiLayers, FiZap } from 'react-icons/fi';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionTitle } from '../common';
import { FaReact } from 'react-icons/fa';

const stack = [
  { name: 'React', icon: FaReact },
  { name: 'Next.js', icon: FiLayers },
  { name: 'TypeScript', icon: FiZap },
  { name: 'NodeJS', icon: FiCode },
];

export const About = () => {
  const { t } = useLanguage();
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 16,
      },
    },
  };

  const highlights = [
    t('about.highlights.first'),
    t('about.highlights.second'),
    t('about.highlights.third'),
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-20 md:py-24 px-4 md:px-8 overflow-hidden"
    >
      <div className="absolute inset-0 bg-linear-to-b from-slate-50/80 via-white/60 to-slate-100/80 dark:from-slate-950/70 dark:via-slate-900/70 dark:to-slate-950/90" />
      <div className="absolute left-0 top-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/5" />
      <div className="absolute right-0 bottom-10 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-500/5" />

      <div className="relative mx-auto max-w-7xl">
        <SectionTitle title={t('about.title')} subtitle={t('about.subtitle')} />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid items-start max-w-xl mx-auto lg:max-w-7xl  gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="relative overflow-hidden rounded-4xl border border-slate-200/80 bg-white/80 p-8 shadow-[0_24px_90px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/75">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-400">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-blue-500 to-teal-400" />
                {t('about.badge')}
              </div>

              <p className="mt-6 text-lg leading-8 text-slate-700 dark:text-slate-300">
                {t('about.intro')}
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-400">
                {t('about.body')}
              </p>
              <a
                href="#projects"
                className={clsx(
                  'mt-8 inline-flex items-center gap-2 text-sm font-semibold',
                  'text-accent dark:text-teal-500 transition-all duration-200 hover:text-white',
                  'group',
                )}
              >
                {t('about.cta.projects')}
                <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="relative overflow-hidden rounded-4xl border border-slate-200/70 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-8 text-white shadow-[0_24px_90px_rgba(15,23,42,0.24)] dark:border-slate-800/70">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_35%)]" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-white/10 p-3">
                    <FiZap className="h-5 w-5 text-teal-300" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">
                      {t('about.stackTitle')}
                    </p>
                    <motion.div
                      variants={itemVariants}
                      className="flex flex-wrap pt-1 gap-3"
                    >
                      {stack.map((item) => {
                        const Icon = item.icon;
                        return (
                          <motion.div
                            key={item.name}
                            whileHover={{ y: -3, scale: 1.02 }}
                            className="flex items-center  gap-1 text-xs font-medium text-slate-400  transition-colors duration-200  dark:text-slate-300"
                          >
                            <Icon className="h-4 w-4 text-blue-600 dark:text-teal-400" />
                            {item.name}{' '}
                            <span className="pl-1 text-slate-500">|</span>
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  </div>
                </div>

                <ul className="mt-8 space-y-4">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-7 text-slate-300"
                    >
                      <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-linear-to-r from-blue-400 to-teal-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#skills"
                  className={clsx(
                    'mt-8 inline-flex items-center gap-2 text-sm font-semibold',
                    'text-teal-300 transition-all duration-200 hover:text-white',
                    'group',
                  )}
                >
                  {t('about.cta.skills')}
                  <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
