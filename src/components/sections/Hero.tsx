import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
// import { useLanguage } from '../../hooks/useLanguage';
import { Button } from '../common/Button';
import clsx from 'clsx';
import { HiArrowRight } from 'react-icons/hi2';

export const Hero = () => {
//   const { t } = useLanguage();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
        damping: 15,
      },
    },
  };

  return (
    <section
      id="home"
      className={clsx(
        'relative min-h-screen  mt-0 flex items-center justify-center',
        'pt-20 pb-20 md:pt-0 md:pb-0 px-4 md:px-8'
      )}
    >
      {/* Background Gradient Blob (decorativo) */}
      <div
        className={clsx(
          'absolute inset-0 -z-10 overflow-hidden',
          'before:absolute before:top-0 before:left-1/4 before:w-96 before:h-96',
          "before:bg-gradient-to-r before:from-[#2563eb]/18 before:to-[#14b8a6]/18 before:rounded-full before:blur-3xl",
          'after:absolute after:bottom-0 after:right-1/4 after:w-96 after:h-96',
          "after:bg-gradient-to-r after:from-[#14b8a6]/18 after:to-[#2563eb]/18 after:rounded-full after:blur-3xl",
          'dark:before:from-[#2563eb]/12 dark:before:to-[#14b8a6]/12',
          'dark:after:from-[#14b8a6]/12 dark:after:to-[#2563eb]/12'
        )}
      />

      {/* Container */}
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Greeting */}
            <motion.div variants={itemVariants}>
              <p className="text-lg md:text-xl font-medium italic text-slate-600 dark:text-slate-400">
                👋 Olá! Bem-vindo ao meu portfolio
              </p>
            </motion.div>

           {/* Main Heading */}
            <motion.div variants={itemVariants}>
              <h1
                className={clsx(
                  'text-5xl md:text-7xl font-bold leading-tight',
                  'text-slate-950 dark:text-slate-100'
                )}
              >
                <span className="bg-gradient-to-r from-[#2563eb] to-[#14b8a6] bg-clip-text text-transparent">
                  Nataniel Uqueio
                </span>
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div variants={itemVariants}>
              <h2
                className={clsx(
                  'text-2xl md:text-4xl font-bold',
                  'text-slate-700 dark:text-slate-300'
                )}
              >
                Full-Stack Developer
              </h2>
            </motion.div>

            {/* Description */}
            <motion.div variants={itemVariants}>
              <p
                className={clsx(
                  'text-lg leading-relaxed max-w-xl',
                  'text-slate-600 dark:text-slate-400'
                )}
              >
                Construo experiências web modernas e acessíveis com{' '}
                <span className="font-semibold text-slate-900 dark:text-[#64ffda]">
                  React
                </span>
                ,{' '}
                <span className="font-semibold text-slate-900 dark:text-[#64ffda]">
                  Next.js
                </span>{' '}
                e{' '}
                <span className="font-semibold text-slate-900 dark:text-[#64ffda]">
                  PHP
                </span>
                . Focado em design pixel-perfect e código limpo.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <a href="#projects">
                <Button className="w-full sm:w-auto flex items-center justify-center gap-2 group">
                  Ver Projetos
                  <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a href="#contact">
                <Button variant="ghost" className="w-full sm:w-auto">
                  Entre em Contato
                </Button>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex gap-6 pt-4">
              <SocialLink href="https://github.com" icon="GitHub" />
              <SocialLink href="https://linkedin.com" icon="LinkedIn" />
              <SocialLink href="mailto:hello@example.com" icon="Email" />
            </motion.div>
          </motion.div>

          {/* Right - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              type: 'spring',
              stiffness: 100,
              damping: 20,
              delay: 0.4,
            }}
            className="hidden md:flex justify-center"
          >
            <div
              className={clsx(
                'relative w-80 h-96 rounded-[1.75rem] overflow-hidden border border-white/50',
                'shadow-[0_24px_70px_rgba(37,99,235,0.16)] dark:border-white/10 dark:shadow-[0_24px_70px_rgba(2,8,23,0.35)]'
              )}
            >
              {/* Gradient Border */}
              <div
                className={clsx(
                  'absolute inset-0 rounded-2xl',
                  'bg-gradient-to-br from-[#2563eb] to-[#14b8a6]',
                  'p-1 -z-10'
                )}
              />

              {/* Image Container */}
              <div
                className={clsx(
                  'relative w-full h-full rounded-2xl overflow-hidden',
                  'bg-slate-200 dark:bg-slate-800'
                )}
              >
                {/* Placeholder Avatar - Grayscale to Color on Hover */}
                <motion.img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop"
                  alt="Profile"
                  initial={{ filter: 'grayscale(100%)' }}
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  transition={{ duration: 0.5 }}
                  className={clsx(
                    'w-full h-full object-cover  transition-all duration-500',
                  )}
                />

                {/* Overlay Gradient */}
                <div
                  className={clsx(
                    'absolute inset-0',
                    'bg-gradient-to-t from-[#07111f]/45 via-transparent to-transparent',
                    'dark:from-[#07111f]/65'
                  )}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        >
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Scroll para explorar
          </p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-[#5b8cff] rounded-full flex items-start justify-center p-2"
          >
            <motion.div className="w-1 h-2 bg-[#14b8a6] rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

interface SocialLinkProps {
  href: string;
  icon: string;
}

const SocialLink = ({ href, icon }: SocialLinkProps) => {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className={clsx(
        'text-slate-600 dark:text-slate-400',
        'hover:text-[#2563eb] dark:hover:text-[#5b8cff]',
        'transition-colors duration-200',
        'font-medium text-sm'
      )}
    >
      {icon}
    </motion.a>
  );
};