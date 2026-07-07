import clsx from 'clsx';
import type { FormationStatus } from '../../../data/formations';
import {
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineAcademicCap,
} from 'react-icons/hi2';

interface StatusBadgeProps {
  status: FormationStatus;
  language: string;
}

const config = {
  completed: {
    pt: '',
    en: '',
    icon: HiOutlineCheckCircle,
    className:
      'text-green-700 dark:text-green-400 border-green-200 dark:border-green-500/20',
  },
  'in-progress': {
    pt: 'Em Progresso',
    en: 'In Progress',
    icon: HiOutlineClock,
    className:
      'text-blue-700 dark:text-slate-400 border-blue-200 dark:border-blue-500/20',
  },
  finalist: {
    pt: 'Finalista',
    en: 'Finalist',
    icon: HiOutlineAcademicCap,
    className:
      'bg-purple-100 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-500/20',
  },
};

export const StatusBadge = ({ status, language }: StatusBadgeProps) => {
  const { icon: Icon, className } = config[status];
  const label = config[status][language as 'pt' | 'en'];

  return (
    
    <span
      className={clsx(
        'inline-flex items-center gap-1.5',
        'px-2.5 py-1',
        'text-xs font-semibold',
        className
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      {label}
    </span>
  );
}