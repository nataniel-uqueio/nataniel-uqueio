import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ScrollCardProps {
  children: ReactNode;
}

export const ScrollCard = ({ children }: ScrollCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -60 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0"
    >
      {children}
    </motion.div>
  );
};