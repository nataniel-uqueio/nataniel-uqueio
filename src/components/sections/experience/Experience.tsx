import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '../../../hooks/useLanguage';
import { SectionTitle } from '../../common/SectionTitle';
import { ExperienceCard } from './ExperienceCard';
import { ScrollCard } from './ScrollCard';
import { experiences } from '../../../data/experience';
import clsx from 'clsx';

export const Experience = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const cardCount = experiences.length;

  // Linha cresce conforme o scroll avança
  const lineScaleY = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);

  // Barra de progresso horizontal
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="experience"
      ref={sectionRef}
      // Header (1 * 100vh) + cada card (1 * 100vh)
      style={{ minHeight: `${(cardCount + 1) * 100}vh` }}
      className="relative px-4 md:px-8"
    >
      {/* Sticky wrapper */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        {/* Background */}
        <div className="absolute inset-0 bg-slate-50/60 dark:bg-white/1.5 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />

        {/* Glows */}
        <div className="absolute top-1/3 -right-48 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 -left-48 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative h-full max-w-5xl mx-auto w-full flex flex-col py-12 md:py-16">
          {/* Header — fixo dentro do sticky */}
          <div className="shrink-0 mb-6">
            <p className="text-center text-sm font-semibold tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-4">
              {language === 'pt' ? 'Onde estive' : 'Where I have been'}
            </p>
            <SectionTitle
              title={language === 'pt' ? 'Experiência' : 'Experience'}
              subtitle={
                language === 'pt'
                  ? 'Projetos e contextos onde apliquei e desenvolvi as minhas competências'
                  : 'Projects and contexts where I applied and developed my skills'
              }
              centered
            />

            {/* Barra de progresso */}
            <div className="mt-6 flex items-center gap-4 px-2">
              <div className="flex-1 h-0.5 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  style={{ width: progressWidth }}
                  className="h-full bg-linear-to-r from-blue-500 to-blue-400 rounded-full"
                />
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-500 shrink-0">
                {cardCount} {language === 'pt' ? 'experiências' : 'experiences'}
              </p>
            </div>
          </div>

          {/* Slot único para os cards — todos no mesmo lugar */}
          <div className="relative flex-1">
            {/* Linha vertical animada */}
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
              className={clsx(
                'absolute left-6 md:left-1/2 top-0 bottom-0 w-px',
                'bg-linear-to-b from-blue-500 via-blue-400/50 to-transparent',
                'dark:from-blue-500 dark:via-blue-500/30 dark:to-transparent',
                'md:-translate-x-px',
              )}
            />

            {/* Cards — todos posicionados absolutamente no mesmo slot */}
            {experiences.map((exp, index) => {
              const sliceSize = 0.85 / cardCount;
              const start = 0.05 + index * sliceSize;
              const end = start + sliceSize;

              return (
                <ScrollCard
                  key={exp.id}
                  scrollYProgress={scrollYProgress}
                  start={start}
                  end={end}
                  isLast={index === cardCount - 1}
                >
                  <ExperienceCard
                    exp={exp}
                    index={index}
                    language={language}
                    inView={true}
                  />
                </ScrollCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
