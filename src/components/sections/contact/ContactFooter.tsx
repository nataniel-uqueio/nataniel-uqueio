import clsx from 'clsx';
import { useLanguage } from '../../../hooks/useLanguage';

export const ContactFooter = ({ className }: { className?: string }) => {
  const { t } = useLanguage();

  return (
    <div
      className={clsx(
        'rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-sm backdrop-blur-sm',
        'dark:border-slate-700/70 dark:bg-slate-900/70',
        className,
      )}
    >
      <ul className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
        <li className="flex items-start gap-3">
          <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
          <span>{t('contact.footer.item1')}</span>
        </li>

        <li className="flex items-start gap-3">
          <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
          <span>{t('contact.footer.item2')}</span>
        </li>

        <li className="flex items-start gap-3">
          <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
          <span>{t('contact.footer.item3')}</span>
        </li>
      </ul>
    </div>
  );
};
