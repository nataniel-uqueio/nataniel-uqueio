import type { Variants } from 'framer-motion';
import { useLanguage } from '../../../hooks/useLanguage';
import clsx from 'clsx';
import { HeroText } from './HeroText';
import { HeroImage } from './HeroImage';

export const Hero = () => {
  const { t, language } = useLanguage();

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
    hidden: { opacity: 0, translateY: 20 },
    visible: {
      opacity: 1,
      translateY: 0,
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
      className={clsx('min-h-screen overflow-hidden relative', ' px-5 md:px-8')}
    >
      {/* Background Gradient Blob (decorativo) */}
      <div
        className={clsx(
          'absolute inset-0 -z-10 overflow-hidden',
          'before:absolute before:top-0 before:left-1/4 before:w-96 before:h-96',
          'before:bg-linear-to-r before:from-[#2563eb]/18 before:to-accent-alt/18 before:rounded-full before:blur-3xl',
          'after:absolute after:bottom-0 after:right-1/4 after:w-96 after:h-96',
          'after:bg-linear-to-r after:from-accent-alt/18 after:to-[#2563eb]/18 after:rounded-full after:blur-3xl',
          'dark:before:from-[#2563eb]/12 dark:before:to-accent-alt/12',
          'dark:after:from-accent-alt/12 dark:after:to-[#A855F7]/12',
        )}
      />

      {/* Container */}
      <div className="mx-auto container grid min-h-screen max-w-7xl grid-rows-[1fr_auto]">
        <div className=" grid place-items-center gap-12  lg:grid-cols-2 md:grid-cols-[2fr_1fr] lg:gap-20">
          {/* Left - Text Content */}

          <HeroText
            containerVariants={containerVariants}
            itemVariants={itemVariants}
            t={t}
            language={language}
          />
          {/* Right - Image */}
          <HeroImage t={t} />
        </div>
      </div>
    </section>
  );
};
