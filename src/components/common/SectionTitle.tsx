import type { ReactNode } from 'react';
import clsx from 'clsx';

interface SectionTitleProps {
  title: string;
  subtitle?: ReactNode;
  centered?: boolean;
  className?: string;
}

export const SectionTitle = ({
  title,
  subtitle,
  centered = true,
  className,
}: SectionTitleProps) => {
  return (
    <div
      className={clsx(
        'mb-12',
        centered && 'text-center',
        className
      )}
    >
      <h2
        className={clsx(
          'text-4xl md:text-5xl font-bold mb-4',
          'text-slate-900 dark:text-slate-50',
          'animate-slideUp'
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={clsx(
            'text-lg md:text-xl',
            'text-slate-600 dark:text-slate-400',
            'max-w-2xl',
            centered && 'mx-auto'
          )}
        >
          {subtitle}
        </p>
      )}

      {centered && (
        <div className="h-1 w-16 bg-blue-600 dark:bg-blue-500 rounded-full mx-auto mt-6" />
      )}
    </div>
  );
};