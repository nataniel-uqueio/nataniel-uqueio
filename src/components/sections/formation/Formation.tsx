import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../../hooks/useLanguage';
import { SectionTitle } from '../../common/SectionTitle';
import { AcademicCard } from './AcademicCard';
import { CourseCard } from './CourseCard';
import { academics, courses } from '../../../data/formations';
import type { FormationStatus } from '../../../data/formations';
import clsx from 'clsx';
import {
  HiOutlineAcademicCap,
  HiOutlineBookOpen,
} from 'react-icons/hi2';

type Tab = 'academic' | 'courses';

type FilterStatus = 'all' | FormationStatus;

export const Formation = () => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<Tab>('academic');
  const [activeFilter, setActiveFilter] = useState<FilterStatus>('all');
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const titleVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 100, damping: 15 },
    },
  };

  const tabs = [
    {
      key: 'academic' as Tab,
      icon: HiOutlineAcademicCap,
      pt: 'Formação Académica',
      en: 'Academic Education',
    },
    {
      key: 'courses' as Tab,
      icon: HiOutlineBookOpen,
      pt: 'Cursos & Certificados',
      en: 'Courses & Certificates',
    },
  ];

  const filters: { key: FilterStatus; pt: string; en: string }[] = [
    { key: 'all', pt: 'Todos', en: 'All' },
    { key: 'completed', pt: 'Concluídos', en: 'Completed' },
    { key: 'in-progress', pt: 'Em Progresso', en: 'In Progress' },
    { key: 'finalist', pt: 'Finalista', en: 'Finalist' },
  ];

  const filteredCourses =
    activeFilter === 'all'
      ? courses
      : courses.filter((c) => c.status === activeFilter);

  return (
    <section
      id="formation"
      ref={ref}
      className="relative py-24 md:py-32 px-4 md:px-8 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-slate-50/60 dark:bg-white/1.5" />
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />

      {/* Glows */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          variants={titleVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-14"
        >
          <p className="text-center text-sm font-semibold tracking-widest uppercase text-purple-600 dark:text-purple-400 mb-4">
            {language === 'pt' ? 'Como me formei' : 'How I was trained'}
          </p>
          <SectionTitle
            title={language === 'pt' ? 'Formação' : 'Education'}
            subtitle={
              language === 'pt'
                ? 'Percurso académico e aprendizagem contínua ao longo da carreira'
                : 'Academic background and continuous learning throughout my career'
            }
            centered
          />
        </motion.div>

        {/* Tabs */}
        <motion.div
          variants={titleVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex justify-center gap-2 mb-8"
        >
          {tabs.map(({ key, icon: Icon, pt, en }) => (
            <button
              key={key}
              onClick={() => {
                setActiveTab(key);
                setActiveFilter('all');
              }}
              className={clsx(
                'flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold',
                'transition-all duration-200',
                activeTab === key
                  ? 'bg-purple-600 dark:bg-purple-600 text-white shadow-lg shadow-purple-600/25'
                  : clsx(
                      'bg-slate-100 dark:bg-white/5',
                      'text-slate-700 dark:text-slate-400',
                      'hover:bg-slate-200 dark:hover:bg-white/10',
                      'border border-slate-200 dark:border-white/10'
                    )
              )}
            >
              <Icon className="w-4 h-4" />
              {language === 'pt' ? pt : en}
            </button>
          ))}
        </motion.div>

        {/* Filters — apenas para cursos */}
        <AnimatePresence>
          {activeTab === 'courses' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex justify-center flex-wrap gap-2 mb-10 overflow-hidden"
            >
              {filters
                .filter((f) => f.key !== 'finalist')
                .map(({ key, pt, en }) => (
                  <button
                    key={key}
                    onClick={() => setActiveFilter(key)}
                    className={clsx(
                      'px-3 py-1.5 rounded-lg text-xs font-semibold',
                      'transition-all duration-200',
                      activeFilter === key
                        ? 'bg-blue-600 text-white'
                        : clsx(
                            'bg-slate-100 dark:bg-white/5',
                            'text-slate-600 dark:text-slate-400',
                            'hover:bg-slate-200 dark:hover:bg-white/10',
                            'border border-slate-200 dark:border-white/10'
                          )
                    )}
                  >
                    {language === 'pt' ? pt : en}
                    {/* Counter */}
                    <span
                      className={clsx(
                        'ml-1.5 px-1.5 py-0.5 rounded-md text-xs',
                        activeFilter === key
                          ? 'bg-white/20'
                          : 'bg-slate-200 dark:bg-white/10'
                      )}
                    >
                      {key === 'all'
                        ? courses.length
                        : courses.filter((c) => c.status === key).length}
                    </span>
                  </button>
                ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'academic' ? (
            <motion.div
              key="academic"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl mx-auto"
            >
              {academics.map((item) => (
                <AcademicCard
                  key={item.id}
                  item={item}
                  language={language}
                  inView={inView}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="courses"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredCourses.map((item, index) => (
                  <CourseCard
                    key={item.id}
                    item={item}
                    language={language}
                    inView={inView}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};