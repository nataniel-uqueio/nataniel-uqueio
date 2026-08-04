import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { HiOutlineArrowTopRightOnSquare } from 'react-icons/hi2';
import clsx from 'clsx';
import type { ExperienceItem } from '../../../data/experience';
import { ExperienceDot } from './ExperienceDot';
import { ExperienceAchievements } from './ExperienceAchievements';
import { ExperienceTechStack } from './ExperienceTechStack';
import { getDuration, formatPeriod } from '../../../utils/formatDate';
import { useLanguage } from '../../../hooks/useLanguage';

interface ExperienceCardProps {
  exp: ExperienceItem;
  index: number;
  language: string;
  inView: boolean;
}

export const ExperienceCard = ({
  exp,
  index,
  language,
  inView,
}: ExperienceCardProps) => {
  const { t } = useLanguage();
  const isEven = index % 2 === 0;
  const data = exp[language as 'pt' | 'en'];
  const isPresent = exp.period.end === null;

  const cardVariants: Variants = {
    hidden: { opacity: 0, translateX: isEven ? -40 : 40 },
    visible: {
      opacity: 1,
      translateX: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 80,
        damping: 18,
        delay: index * 0.15,
      },
    },
  };

  return (
    <div className="relative flex w-full items-start justify-center xl:justify-start">
      {/* Dot */}
      <ExperienceDot isPresent={isPresent} index={index} inView={inView} />

      {/* Card */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className={clsx(
          'relative z-10 w-full max-w-xl mx-auto',
          'xl:absolute xl:w-xl',
          isEven ? 'xl:left-0 xl:pr-16' : 'xl:right-0 xl:left-auto xl:pl-16',
          'xl:top-0',
        )}
      >
        <motion.div
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className={clsx(
            'group relative p-6 rounded-2xl',
            'bg-white dark:bg-white/5',
            'border border-slate-200 dark:border-white/10',
            'shadow-sm hover:shadow-lg dark:hover:shadow-blue-500/5',
            'hover:border-blue-300 dark:hover:border-blue-500/30',
            'transition-all duration-300',
          )}
        >
          {/* Top Row */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400">
                  {data.type}
                </span>
                {isPresent && (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400">
                    {t('experience.current')}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 truncate">
                {data.role}
              </h3>
            </div>

            {exp.url && (
              <a
                href={exp.url}
                target="_blank"
                rel="noopener noreferrer"
                className={clsx(
                  'p-2 rounded-lg shrink-0',
                  'text-slate-400 hover:text-blue-600 dark:hover:text-blue-400',
                  'hover:bg-blue-50 dark:hover:bg-blue-500/10',
                  'transition-all duration-200',
                  'opacity-0 group-hover:opacity-100',
                )}
              >
                <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Company + Period */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              {data.company}
            </p>
            <div className="text-right">
              <p className="text-xs text-slate-500 dark:text-slate-500">
                {formatPeriod(exp.period.start, exp.period.end, language)}
              </p>
              <p className="text-xs font-medium text-slate-400 dark:text-slate-600">
                {getDuration(exp.period.start, exp.period.end, language)}
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-2 leading-relaxed">
            {data.description}
          </p>

          {/* Achievements */}
          <ExperienceAchievements
            achievements={data.achievements}
            index={index}
            inView={inView}
          />

          {/* Tech Stack */}
          <ExperienceTechStack tech={exp.tech} />
        </motion.div>
      </motion.div>

      {/* Desktop spacer */}
      <div className="hidden xl:block xl:w-full" style={{ minHeight: '1px' }} />
    </div>
  );
};
