import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import clsx from 'clsx';

interface ExperienceDotProps {
  isPresent: boolean;
  index: number;
  inView: boolean;
}

const dotVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (index: number) => ({
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 200,
      damping: 15,
      delay: index * 0.15 + 0.1,
    },
  }),
};

export const ExperienceDot = ({
  isPresent,
  index,
  inView,
}: ExperienceDotProps) => {
  return (
    <motion.div
      custom={index}
      variants={dotVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={clsx(
        'hidden xl:flex relative z-10 shrink-0',
        'items-center justify-center',
        'w-12 h-12 rounded-full',
        'absolute left-1/2 -translate-x-1/2 top-6',
        isPresent
          ? 'bg-blue-600 dark:bg-blue-500 shadow-lg shadow-blue-500/40'
          : 'bg-white dark:bg-slate-900 border-2 border-blue-500 dark:border-blue-500',
      )}
    >
      {isPresent ? (
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-3 h-3  rounded-full bg-white"
        />
      ) : (
        <div className="w-3 h-3  rounded-full bg-blue-500 dark:bg-blue-400" />
      )}
    </motion.div>
  );
};
