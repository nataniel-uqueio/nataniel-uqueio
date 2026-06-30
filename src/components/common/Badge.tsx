import clsx from 'clsx';
import type { ReactNode } from 'react';

type BadgeVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export const Badge = ({
  children,
  variant = 'primary',
  className,
}: BadgeProps) => {
  return (
    <span
      className={clsx(
        'inline-block px-3 py-1 rounded-full text-sm font-medium transition-colors',
        variant === 'primary' &&
          'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
        variant === 'secondary' &&
          'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300',
        variant === 'success' &&
          'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
        variant === 'warning' &&
          'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
        variant === 'danger' &&
          'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
        variant === 'info' &&
          'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
        className
      )}
    >
      {children}
    </span>
  );
};