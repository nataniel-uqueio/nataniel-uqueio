import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ScrollCardProps {
  children: ReactNode;
}

export const ScrollCard = ({ children }: ScrollCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, translateY: 60 }}
      whileInView={{ opacity: 1, translateY: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      exit={{ opacity: 0, translateY: -60 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0"
    >
      {children}
    </motion.div>
  );
};
