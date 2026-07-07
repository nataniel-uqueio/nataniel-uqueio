/* eslint-disable @typescript-eslint/no-explicit-any */
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { useState } from 'react';
import ModalCarousel from './ModalCarousel';
import { SectionTitle } from '../../common';
import { projects } from '../../../data/projects';
import { useLanguage } from '../../../hooks/useLanguage';

export const Projects = () => {
  const { t, language } = useLanguage();
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  const [openProject, setOpenProject] = useState<any | null>(null);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 16,
      },
    },
  };

  return (
    <section
      id="projects"
      ref={ref}
      className="relative py-20 md:py-24 px-4 md:px-8 overflow-hidden"
    >
      <div className="absolute inset-0 bg-slate-50/70 dark:bg-slate-950/70" />
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/5" />

      <div className="relative mx-auto max-w-7xl">
        <SectionTitle
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid gap-8 mx-auto max-w-lg md:max-w-3xl lg:grid-cols-2 lg:max-w-4xl xl:grid-cols-3 xl:max-w-full "
        >
          {projects.map((project) => {
            const data = project[language];
            const thumbnail = project.images && project.images[0];
            return (
              <motion.article
                key={project.id}
                variants={itemVariants}
                className="
                  flex items-center flex-col md:flex-row lg:flex-col
                  group relative overflow-hidden
                  rounded-[28px]
                  border border-slate-200/70
                  bg-white/80 backdrop-blur-xl
                  shadow-[0_20px_70px_rgba(15,23,42,0.08)]
                  transition-all duration-300
                  dark:border-slate-800/70 dark:bg-slate-900/70
                "
              >
                {/* IMAGE SECTION */}
                {thumbnail && (
                  <div className="relative  h-55 md:h-75 lg:h-55  w-full overflow-hidden">
                    <img
                      src={thumbnail}
                      alt={data.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* gradient overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />

                    {/* TITLE OVER IMAGE */}
                    <div className="absolute bottom-4 left-5 right-5">
                      <p className="text-xs font-medium uppercase tracking-[0.25em] text-white/70">
                        Case Study
                      </p>

                      <h3 className="mt-1 text-2xl font-semibold text-white leading-tight">
                        {data.title}
                      </h3>
                    </div>

                    {/* arrow badge */}
                    <div className="absolute right-4 top-4 rounded-2xl bg-black/30 p-2 text-white backdrop-blur-md opacity-80 group-hover:opacity-100 transition">
                      <FiArrowUpRight className="h-5 w-5" />
                    </div>
                  </div>
                )}

                {/* CONTENT */}
                <div className="p-6">
                  <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {data.description}
                  </p>

                  {/* TECH */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="
                          rounded-full
                          border border-slate-200/70
                          bg-slate-50/70
                          px-3 py-1.5
                          text-xs font-medium
                          text-slate-700
                          dark:border-slate-700
                          dark:bg-slate-800/60
                          dark:text-slate-300
                        "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* ACTIONS */}
                  <div className="mt-7 flex items-center justify-between">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        inline-flex items-center gap-2
                        text-sm font-medium
                        text-slate-700 dark:text-slate-300
                        hover:text-blue-600 dark:hover:text-teal-300
                        transition
                      "
                    >
                      <FiGithub className="h-4 w-4" />
                      {t('projects.github')}
                    </a>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setOpenProject(project);
                      }}
                      className="
                        rounded-full
                        bg-slate-900
                        px-4 py-2
                        text-sm font-medium text-white
                        hover:bg-blue-600
                        transition
                      "
                    >
                      {t('projects.cta')}
                    </button>
                  </div>
                </div>

                {/* hover border glow */}
                <div className="absolute inset-0 rounded-[28px] border border-transparent group-hover:border-blue-500/20 pointer-events-none transition" />
              </motion.article>
            );
          })}
        </motion.div>

        {/* Modal */}
        <ModalCarousel
          open={Boolean(openProject)}
          onClose={() => setOpenProject(null)}
          title={openProject ? openProject[language].title : ''}
          images={openProject ? openProject.images : []}
          tools={openProject ? openProject[language].tools : []}
          description={openProject ? openProject[language].description : ''}
        />
      </div>
    </section>
  );
};
