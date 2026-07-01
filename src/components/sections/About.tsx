import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import clsx from 'clsx';
import { FiArrowRight, FiCode, FiLayers, FiStar, FiZap } from 'react-icons/fi';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionTitle } from '../common';

const stack = [
  { name: 'React', icon: FiCode },
  { name: 'Next.js', icon: FiLayers },
  { name: 'TypeScript', icon: FiZap },
  { name: 'PHP', icon: FiCode },
];

export const About = () => {
  const { language } = useLanguage();
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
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
          title: 'About',
          subtitle:
            'Construo produtos digitais com foco em clareza, performance e presença.',
          intro:
            'Sou um desenvolvedor full-stack que transforma ideias em experiências web claras, rápidas e memoráveis. Gosto de trabalhar na interseção entre design, código e estratégia, para que cada projeto não seja apenas bonito, mas também útil e fácil de manter.',
          body: 'Acredito que as melhores soluções surgem quando a técnica serve a intenção. Por isso, costumo unir boa arquitetura, interface cuidada e atenção aos detalhes para entregar produtos que realmente fazem diferença.',
          highlights: [
            'Foco em interfaces limpas, acessíveis e com identidade forte.',
            'Prefiro soluções simples, escaláveis e bem pensadas.',
            'Trabalho com uma mentalidade prática, colaborativa e orientada a resultados.',
          ],
          stackTitle: 'Stack que mais uso',
          cta: 'Ver projetos',
        }
      : {
          title: 'About',
          subtitle:
            'I build digital products with a sharp focus on clarity, performance and presence.',
          intro:
            'I am a full-stack developer who turns ideas into web experiences that are clear, fast and memorable. I enjoy working at the intersection of design, code and strategy so each project is not only attractive, but also useful and easy to maintain.',
          body: 'I believe the best solutions come when technique serves intention. That is why I combine solid architecture, thoughtful interfaces and attention to detail to deliver products that truly make a difference.',
          highlights: [
            'Focused on clean, accessible interfaces with a strong identity.',
            'I prefer simple, scalable and well-structured solutions.',
            'I work with a practical, collaborative and results-driven mindset.',
          ],
          stackTitle: 'Stack I use most',
          cta: 'See projects',
        };

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-20 md:py-24 px-4 md:px-8 overflow-hidden"
    >
      <div className="absolute inset-0 bg-linear-to-b from-slate-50/80 via-white/60 to-slate-100/80 dark:from-slate-950/70 dark:via-slate-900/70 dark:to-slate-950/90" />
      <div className="absolute left-0 top-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/5" />
      <div className="absolute right-0 bottom-10 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-500/5" />

      <div className="relative mx-auto max-w-7xl">
        <SectionTitle title={content.title} subtitle={content.subtitle} />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="relative overflow-hidden rounded-[32px] border border-slate-200/80 bg-white/80 p-8 shadow-[0_24px_90px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/75">
              <div className="absolute right-6 top-6 rounded-full border border-blue-400/20 bg-blue-500/10 p-2 text-blue-600 dark:text-blue-300">
                <FiStar className="h-4 w-4" />
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-400">
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-teal-400" />
                {language === 'pt' ? 'Perfil estratégico' : 'Strategic profile'}
              </div>

              <p className="mt-6 text-lg leading-8 text-slate-700 dark:text-slate-300">
                {content.intro}
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-400">
                {content.body}
              </p>
            </div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3"
            >
              {stack.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.name}
                    whileHover={{ y: -3, scale: 1.02 }}
                    className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
                  >
                    <Icon className="h-4 w-4 text-blue-600 dark:text-teal-400" />
                    {item.name}
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="relative overflow-hidden rounded-[32px] border border-slate-200/70 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-8 text-white shadow-[0_24px_90px_rgba(15,23,42,0.24)] dark:border-slate-800/70">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_35%)]" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-white/10 p-3">
                    <FiZap className="h-5 w-5 text-teal-300" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">
                      {content.stackTitle}
                    </p>
                    <h3 className="text-xl font-semibold text-white">
                      {language === 'pt' ? 'O que me move' : 'What drives me'}
                    </h3>
                  </div>
                </div>

                <ul className="mt-8 space-y-4">
                  {content.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-7 text-slate-300"
                    >
                      <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-linear-to-r from-blue-400 to-teal-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#projects"
                  className={clsx(
                    'mt-8 inline-flex items-center gap-2 text-sm font-semibold',
                    'text-teal-300 transition-all duration-200 hover:text-white',
                    'group',
                  )}
                >
                  {content.cta}
                  <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
