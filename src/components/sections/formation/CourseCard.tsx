import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import clsx from 'clsx';
import type { CourseItem } from '../../../data/formations';
import { StatusBadge } from './StatusBadge';
import { Badge } from '../../common/Badge';
import {
  HiOutlineArrowTopRightOnSquare,
  HiOutlineBookOpen,
} from 'react-icons/hi2';

interface CourseCardProps {
  item: CourseItem;
  language: string;
  inView: boolean;
  index: number;
}

const providerColors: Record<string, string> = {
  Udemy:
    'bg-orange-100 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400',
  UniAthena:
    'bg-teal-100 dark:bg-teal-500/10 text-teal-700 dark:text-teal-400',
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 80,
      damping: 18,
      delay: index * 0.08,
    },
  }),
};

export const CourseCard = ({
  item,
  language,
  inView,
  index,
}: CourseCardProps) => {
  const data = item[language as 'pt' | 'en'];
  const providerColor =
    providerColors[data.provider] ??
    'bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300';

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className={clsx(
        'group relative p-5 rounded-2xl h-full',
        'bg-white dark:bg-white/5',
        'border border-slate-200 dark:border-white/10',
        'shadow-sm hover:shadow-lg dark:hover:shadow-blue-500/5',
        'hover:border-blue-300 dark:hover:border-blue-500/30',
        'transition-all duration-300',
        'flex flex-col gap-4'
      )}
    >
      {/* Top Row */}
      <div className="flex items-start justify-between gap-2">
        {/* Provider Badge */}
        <span
          className={clsx(
            'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold',
            providerColor
          )}
        >
          <HiOutlineBookOpen className="w-3.5 h-3.5" />
          {data.provider}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <StatusBadge status={item.status} language={language} />

          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={clsx(
                'p-1.5 rounded-lg shrink-0',
                'text-slate-400 hover:text-blue-600 dark:hover:text-blue-400',
                'hover:bg-blue-50 dark:hover:bg-blue-500/10',
                'transition-all duration-200',
                'opacity-0 group-hover:opacity-100'
              )}
            >
              <HiOutlineArrowTopRightOnSquare className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Title */}
      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-snug">
        {data.title}
      </h3>

      {/* Description */}
      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-1">
        {data.description}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5">
        {item.tech.map((t) => (
          <Badge key={t} variant="secondary" className="text-xs">
            {t}
          </Badge>
        ))}
      </div>
    </motion.div>
  );
};