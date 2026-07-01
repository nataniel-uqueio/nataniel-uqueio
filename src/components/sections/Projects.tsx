/* eslint-disable @typescript-eslint/no-explicit-any */
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { useState } from 'react';
import ModalCarousel from '../common/ModalCarousel';
import { SectionTitle } from '../common';
import { projects } from '../../data/projects';
import { useLanguage } from '../../hooks/useLanguage';

export const Projects = () => {
  const { language } = useLanguage();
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

  const content =
    language === 'pt'
      ? {
          title: 'Projectos',
          subtitle:
            'Algumas experiências onde a estratégia, o produto e o código se alinham.',
        }
      : {
          title: 'Projects',
          subtitle:
            'A few experiences where strategy, product thinking and code come together.',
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
        <SectionTitle title={content.title} subtitle={content.subtitle} />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid gap-8 lg:grid-cols-3"
        >
          {projects.map((project) => {
            const data = project[language];
            const thumbnail = project.images && project.images[0];
            return (
              <motion.article
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white/80 shadow-[0_20px_70px_rgba(15,23,42,0.06)] backdrop-blur-xl transition-all duration-300 dark:border-slate-800/70 dark:bg-slate-900/70"
              >
                <div className="absolute inset-x-0 bottom-0 h-1 bg-linear-to-r from-blue-500 to-teal-400" />

                {thumbnail && (
                  <div className="h-44 w-full overflow-hidden">
                    <img
                      src={thumbnail}
                      alt={data.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                        {language === 'pt' ? 'Case Study' : 'Case Study'}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-50">
                        {data.title}
                      </h3>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-2 text-slate-600 transition-colors duration-200 group-hover:border-blue-400 group-hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                      <FiArrowUpRight className="h-5 w-5" />
                    </div>
                  </div>

                  <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-400">
                    {data.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition-all duration-200 hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-teal-400 dark:hover:text-teal-300"
                    >
                      <FiGithub className="h-4 w-4" />
                      GitHub
                    </a>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setOpenProject(project);
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition-all duration-200 hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-teal-400 dark:hover:text-teal-300"
                    >
                      {language === 'pt'
                        ? 'Ver toda descrição'
                        : 'See full description'}
                    </button>
                  </div>
                </div>

                <div className="absolute inset-0 rounded-[28px] border border-transparent transition-all duration-300 group-hover:border-blue-400/30 pointer-events-none" />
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
          tools={openProject ? openProject.tools : []}
          description={openProject ? openProject[language].description : ''}
        />
      </div>
    </section>
  );
};
