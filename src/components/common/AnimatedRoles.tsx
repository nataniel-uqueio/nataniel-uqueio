import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AnimatedRolesProps {
  roles: string[];
  className?: string;
}

export const AnimatedRoles = ({ roles, className }: AnimatedRolesProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <div className="flex items-center gap-1">
      <div className="relative  flex items-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={currentIndex}
            initial={{ translateY: 40, opacity: 0, filter: 'blur(8px)' }}
            animate={{ translateY: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={{ translateY: -40, opacity: 0, filter: 'blur(8px)' }}
            transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={className}
          >
            {roles[currentIndex]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
};
