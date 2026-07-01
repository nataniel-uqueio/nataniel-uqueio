import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../hooks/useLanguage';
import { skillCategories } from '../../data/skills';
import clsx from 'clsx';

export const Skills = () => {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('languages');
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, y: 10 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 200,
        damping: 20,
      },
    },
  };

  const titleVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const activeData = skillCategories[activeCategory];

  return (
    <section
      id="skills"
      ref={ref}
      className="relative py-24 md:py-32 px-4 md:px-8 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-500/5 dark:bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          variants={titleVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-4">
            {language === 'pt' ? 'O que sei fazer' : 'What I know'}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            {language === 'pt' ? 'Habilidades' : 'Skills'}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            {language === 'pt'
              ? 'Tecnologias e ferramentas que uso para construir produtos modernos'
              : 'Technologies and tools I use to build modern products'}
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          variants={titleVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className={clsx(
            'flex flex-wrap justify-center gap-2 md:gap-3 mb-12',
          )}
        >
          {Object.entries(skillCategories).map(([key, category]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={clsx(
                'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium',
                'transition-all duration-200',
                activeCategory === key
                  ? 'bg-blue-600 dark:bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : clsx(
                      'bg-slate-100 dark:bg-white/5',
                      'text-slate-700 dark:text-slate-400',
                      'hover:bg-slate-200 dark:hover:bg-white/10',
                      'border border-slate-200 dark:border-white/10'
                    )
              )}
            >
              <span>{category.icon}</span>
              <span>{category[language].label}</span>
            </button>
          ))}
        </motion.div>

        {/* Active Category Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Category Header */}
            <div className="text-center mb-8">
              <p className="text-slate-500 dark:text-slate-500 text-sm">
                {activeData[language].description}
              </p>
            </div>

            {/* Skills Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap justify-center gap-3 md:gap-4"
            >
              {activeData.skills.map((skill) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  whileHover={{ scale: 1.06, y: -3 }}
                  className={clsx(
                    'group relative',
                    'flex items-center gap-3',
                    'px-5 py-3 rounded-2xl',
                    'bg-white dark:bg-white/5',
                    'border border-slate-200 dark:border-white/10',
                    'shadow-sm dark:shadow-none',
                    'hover:border-blue-400 dark:hover:border-blue-500/50',
                    'hover:shadow-md hover:shadow-blue-500/10',
                    'transition-all duration-200 cursor-default'
                  )}
                >
                  {/* Skill Name */}
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {skill.name}
                  </span>

                  {/* Level Dots */}
                  {skill.level && (
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={clsx(
                            'w-1.5 h-1.5 rounded-full transition-colors duration-200',
                            i < skill.level!
                              ? 'bg-blue-500 dark:bg-blue-400 group-hover:bg-blue-600 dark:group-hover:bg-blue-300'
                              : 'bg-slate-200 dark:bg-white/15'
                          )}
                        />
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};