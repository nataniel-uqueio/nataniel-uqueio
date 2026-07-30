import type { ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const Card = ({
  children,
  header,
  footer,
  className,
  hoverable = false,
}: CardProps) => {
  return (
    <div
      className={clsx(
        'rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-md dark:shadow-lg transition-all duration-200',
        hoverable && 'hover:shadow-lg dark:hover:shadow-xl hover:scale-105',
        className
      )}
    >
      {header && (
        <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-4">
          {header}
        </div>
      )}

      <div className="px-6 py-4">
        {children}
      </div>

      {footer && (
        <div className="border-t border-slate-200 dark:border-slate-800 px-6 py-4 bg-slate-50 dark:bg-slate-800/50 rounded-b-lg">
          {footer}
        </div>
      )}
    </div>
  );
};