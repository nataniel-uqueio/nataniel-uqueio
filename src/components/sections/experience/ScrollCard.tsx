import { motion, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import type { ReactNode } from 'react';

interface ScrollCardProps {
  children: ReactNode;
  scrollYProgress: MotionValue<number>;
  start: number;
  end: number;
  isLast: boolean;
}

export const ScrollCard = ({
  children,
  scrollYProgress,
  start,
  end,
  isLast,
}: ScrollCardProps) => {
  const fadeIn = start + 0.04;
  const fadeOut = end - 0.04;

  // Slide de baixo para cima ao entrar, sai pelo topo
  const y = useTransform(
    scrollYProgress,
    [start, fadeIn, fadeOut, end],
    [80, 0, 0, isLast ? 0 : -80]
  );

  const opacity = useTransform(
    scrollYProgress,
    [start, fadeIn, fadeOut, end],
    [0, 1, 1, isLast ? 1 : 0]
  );

  return (
    <motion.div
      style={{ y, opacity }}
      className="absolute inset-0 overflow-y-auto"
    >
      {children}
    </motion.div>
  );
};