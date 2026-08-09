import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import clsx from 'clsx';
import type { AcademicItem } from '../../../data/formations';
import { StatusBadge } from './StatusBadge';
import { formatPeriod } from '../../../utils/formatDate';
import {
  HiOutlineAcademicCap,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineMapPin,
} from 'react-icons/hi2';

interface AcademicCardProps {
  item: AcademicItem;
  language: string;
  inView: boolean;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, translateY: 40 },
  visible: {
    opacity: 1,
    translateY: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 80,
      damping: 18,
    },
  },
};

export const AcademicCard = ({ item, language, inView }: AcademicCardProps) => {
  const data = item[language as 'pt' | 'en'];

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      whileHover={{ translateY: -4 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className={clsx(
        'group relative p-8 rounded-2xl max-w-xl mx-auto',
        'bg-white dark:bg-white/5',
        'border border-slate-200 dark:border-white/10',
        'shadow-sm hover:shadow-xl dark:hover:shadow-purple-500/5',
        'hover:border-purple-300 dark:hover:border-purple-500/30',
        'transition-all duration-300',
        'overflow-hidden',
      )}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/5 dark:bg-purple-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none" />

      {/* Top Row */}
      <div className="flex items-start justify-between gap-4 mb-6">
        {/* Icon */}
        <div
          className={clsx(
            'shrink-0 w-14 h-14 rounded-2xl ',
            'bg-purple-100 dark:bg-purple-500/10',
            'flex items-center justify-center',
            'border border-purple-200 dark:border-purple-500/20',
          )}
        >
          <HiOutlineAcademicCap className="w-7 h-7 text-purple-600 dark:text-purple-400" />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <StatusBadge status={item.status} language={language} />

          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={clsx(
                'p-1.5 rounded-lg',
                'text-slate-400 hover:text-purple-600 dark:hover:text-purple-400',
                'hover:bg-purple-50 dark:hover:bg-purple-500/10',
                'transition-all duration-200',
                'opacity-0 group-hover:opacity-100',
              )}
            >
              <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-2 mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-purple-600 dark:text-purple-400">
          {data.degree}
        </p>
        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          {data.field}
        </h3>

        <div className="flex items-center gap-2">
          <HiOutlineMapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
            {data.institution}
          </p>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-500">
          {formatPeriod(item.period.start, item.period.end, language)}
        </p>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        {data.description}
      </p>
    </motion.div>
  );
};
