import type { ElementType, ReactNode } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface SectionTitleProps {
  title: ReactNode;
  subtitle?: ReactNode;
  centered?: boolean;
  className?: string;
  as?: ElementType;
  divider?: boolean;
}

export function SectionTitle({
  title,
  subtitle,
  centered = true,
  className,
  as: Heading = 'h2',
  divider = true,
}: SectionTitleProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={clsx(
        'mb-14 md:mb-16',
        centered && 'text-center',
        className
      )}
    >
      <Heading
        className={clsx(
          'text-3xl md:text-4xl',
          'font-semibold',
          'tracking-tight',
          'leading-tight',
          'text-slate-800 dark:text-slate-100'
        )}
      >
        {title}
      </Heading>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className={clsx(
            'mt-5',
            'max-w-2xl',
            'text-base md:text-lg',
            'leading-8',
            'text-slate-600 dark:text-slate-400',
            centered && 'mx-auto'
          )}
        >
          {subtitle}
        </motion.p>
      )}

      {divider && (
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: 48, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className={clsx(
            'mt-7',
            'h-1',
            'rounded-full',
            'bg-blue-500 dark:bg-blue-400',
            centered && 'mx-auto'
          )}
        />
      )}
    </motion.header>
  );
}