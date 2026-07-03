import clsx from 'clsx';

export const ContactFooter = ({ className }: { className?: string }) => {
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
          <span>
            Open to software engineering opportunities, technical consulting,
            and digital projects requiring modern, secure, and scalable
            solutions.
          </span>
        </li>

        <li className="flex items-start gap-3">
          <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
          <span>
            Every engagement is driven by code quality, engineering best
            practices, transparent communication, and on-time delivery.
          </span>
        </li>

        <li className="flex items-start gap-3">
          <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
          <span>All inquiries are answered within 24 business hours.</span>
        </li>
      </ul>
    </div>
  );
};
