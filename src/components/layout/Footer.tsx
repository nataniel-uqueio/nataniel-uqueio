import clsx from 'clsx';
import { FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../../hooks/useLanguage';

const year = new Date().getFullYear();

export const Footer = () => {
  const { language } = useLanguage();

  return (
    <footer
      className={clsx(
        'relative border-t border-slate-200/70 dark:border-slate-800',
        'bg-slate-50/70 dark:bg-slate-950/40 backdrop-blur-sm',
        'px-6 py-12'
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center">
        {/* Quote */}
        <div className="max-w-2xl">
          <blockquote className="text-base italic leading-8 text-slate-600 dark:text-slate-300">
            {language === 'pt'
              ? '"Acredito que um bom software nasce da combinação entre engenharia sólida, design cuidadoso e atenção aos detalhes."'
              : '"Great software is built through the combination of solid engineering, thoughtful design, and attention to detail."'}
          </blockquote>

          <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">
            — Nataniel Uqueio
          </p>
        </div>

        {/* Divider */}
        <div className="h-px w-20 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

        {/* Bottom */}
        <div className="flex w-full flex-col items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400 md:flex-row">
          <p>
            © {year} <strong className="font-semibold text-slate-800 dark:text-slate-200">Nataniel Uqueio</strong>.
            {' '}
            {language === 'pt'
              ? 'Todos os direitos reservados.'
              : 'All rights reserved.'}
          </p>

          <p className="flex items-center gap-2">
            {language === 'pt'
              ? 'Construído com'
              : 'Built with'}

            <span className="font-medium text-slate-800 dark:text-slate-200">
              React
            </span>

            •

            <span className="font-medium text-slate-800 dark:text-slate-200">
              Vite
            </span>

            •

            <span className="font-medium text-slate-800 dark:text-slate-200">
              Tailwind CSS
            </span>
          </p>
        </div>

        {/* Small CTA */}
        <a
          href="#home"
          className="group inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
        >
          {language === 'pt'
            ? 'Voltar ao topo'
            : 'Back to top'}

          <FiArrowUpRight className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </a>
      </div>
    </footer>
  );
};