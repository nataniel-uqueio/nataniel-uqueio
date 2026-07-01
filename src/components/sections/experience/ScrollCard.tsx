import { motion, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import type { ReactNode } from 'react';

interface ScrollCardProps {
  children: ReactNode;
  scrollYProgress: MotionValue<number>;
  start: number;
  end: number;
}

export const ScrollCard = ({
  children,
  scrollYProgress,
  start,
  end,
}: ScrollCardProps) => {
  const opacity = useTransform(
    scrollYProgress,
    [start, start + 0.08, end, end + 0.04],
    [0, 1, 1, 1]
  );

  const y = useTransform(
    scrollYProgress,
    [start, start + 0.08],
    [60, 0]
  );

  return (
    <motion.div style={{ opacity, y }}>
      {children}
    </motion.div>
  );
};