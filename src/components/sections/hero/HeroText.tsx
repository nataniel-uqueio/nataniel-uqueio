import { motion, type Variants } from 'framer-motion';
import { Button } from '../../common/Button';
import clsx from 'clsx';
import { BiDownload } from 'react-icons/bi';
import { AnimatedRoles } from '../../common';
import { SocialLink } from './SocialLink';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

interface HeroTextProps {
  containerVariants: Variants;
  itemVariants: Variants;
  t: (key: string) => string;
  language: 'pt' | 'en';
}
export const HeroText = ({
  containerVariants,
  itemVariants,
  t,
  language,
}: HeroTextProps) => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex max-w-2xl flex-col gap-5"
    >
      {/* Greeting */}
      <motion.div variants={itemVariants}>
        <p className="text-md  font-medium italic text-slate-600 dark:text-slate-400">
          👋 {t('hero.greeting')}
        </p>
      </motion.div>

      {/* Main Heading */}
      <motion.div variants={itemVariants}>
        <h1 className={clsx('text-5xl  xl:text-6xl font-bold leading-tight')}>
          <span className="bg-linear-to-r  from-[#2563eb] to-[#A855F7] bg-clip-text text-transparent">
            {t('hero.name')}
          </span>
        </h1>
      </motion.div>

      {/* Subtitle */}

      <motion.div variants={itemVariants}>
        <AnimatedRoles
          roles={
            language === 'en'
              ? [
                  'Backend Developer',
                  'Frontend Developer',
                  'Software Enginner',
                  'Web Programming Coach',
                ]
              : [
                  'Desenvolvedor Backend',
                  'Desenvolvedor Frontend',
                  'Engenheiro de Software',
                  'Instrutor de Programação Web',
                ]
          }
          className="text-2xl xl:text-3xl font-medium text-slate-800 dark:text-slate-100"
        />
      </motion.div>

      {/* Description */}
      <motion.div variants={itemVariants}>
        <p
          className={clsx(
            'text-lg leading-relaxed max-w-lg lg:max-w-xl',
            'text-slate-600 dark:text-slate-400',
          )}
        >
          {t('hero.description.lineBef')}{' '}
          <span className="font-semibold text-slate-900 dark:text-[#64ffda]">
            React
          </span>
          ,{' '}
          <span className="font-semibold text-slate-900 dark:text-[#64ffda]">
            Node
          </span>{' '}
          &{' '}
          <span className="font-semibold text-slate-900 dark:text-[#64ffda]">
            ExpressJS
          </span>
          {t('hero.description.lineAfter')}
        </p>
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col min-[450px]:flex-row  lg:flex-row gap-4 pt-2"
      >
        <a
          href={
            language === 'pt'
              ? './cv/pt/Nataniel_Uqueio-CV.pdf'
              : './cv/en/Nataniel-Uqueio_CV.pdf'
          }
          target="_blank"
        >
          <Button
            size="lg"
            className="w-70 min-[450px]:w-auto sm:w-auto  flex items-center justify-center gap-2 group"
          >
            {t('hero.cta.cvDownload')}
            <BiDownload className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </Button>
        </a>
        <a href="#contact">
          <Button
            size="lg"
            variant="ghost"
            className="w-70 min-[450px]:w-auto sm:w-auto"
          >
            {t('hero.cta.mailTo')}
          </Button>
        </a>
      </motion.div>

      {/* Social Links */}
      <motion.div variants={itemVariants} className="flex gap-4 pt-1 pl-3">
        <SocialLink
          href="https://github.com/nataniel-uqueio"
          arialLabel="Nataniel Uqueio on GitHub"
          icon={<FaGithub size={20} />}
        />
        <SocialLink
          href="https://linkedin.com/in/nataniel-uqueio"
          arialLabel="Nataniel Uqueio on LinkedIn"
          icon={<FaLinkedin size={20} />}
        />
        <SocialLink
          href="https://wa.me/258861547071?text=Olá%20Nataniel%2C%20vim%20através%20do%20seu%20portfólio%20e%20gostaria%20de%20conversar%20consigo."
          arialLabel="Nataniel Uqueio on WhatsApp"
          icon={<FaWhatsapp size={20} />}
        />
      </motion.div>
    </motion.div>
  );
};
