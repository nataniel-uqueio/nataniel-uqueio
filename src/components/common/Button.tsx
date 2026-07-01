import clsx from 'clsx';
import type { ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  isLoading?: boolean;
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  isLoading = false,
  className,
  children,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center rounded-2xl border transition-all duration-200 cursor-pointer font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:opacity-50 disabled:cursor-not-allowed dark:focus-visible:ring-offset-slate-950',
        // Size variants
        size === 'sm' && 'px-3 py-1.5 text-sm',
        size === 'md' && 'px-4 py-2 text-base',
        size === 'lg' && 'px-6 py-3 text-lg',
        // Color variants
        variant === 'primary' &&
          'bg-gradient-to-r from-[#2563eb] to-[#A855F7] text-white shadow-[0_10px_30px_rgba(37,99,235,0.18)]  hover:shadow-[0_14px_36px_rgba(37,99,235,0.24)] active:translate-y-0 active:shadow-[0_8px_24px_rgba(37,99,235,0.2)]',
        variant === 'secondary' &&
          'border border-slate-200 bg-slate-100 text-slate-900 hover:bg-slate-200 active:bg-slate-300 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:bg-slate-700 dark:active:bg-slate-600',
        variant === 'ghost' &&
          'text-slate-900 hover:bg-slate-100 hover:border-accent active:bg-slate-200 dark:text-slate-50 dark:hover:bg-slate-700 dark:active:bg-slate-700',
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? 'Carregando...' : children}
    </button>
  );
};