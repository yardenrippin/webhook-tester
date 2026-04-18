import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
  children: ReactNode;
}

const VARIANTS: Record<Variant, string> = {
  primary: [
    'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25',
    'hover:from-indigo-500 hover:to-violet-500 hover:shadow-indigo-500/35',
    'active:from-indigo-700 active:to-violet-700',
    'disabled:from-indigo-300 disabled:to-violet-300 disabled:shadow-none',
    'dark:shadow-indigo-900/50',
  ].join(' '),
  secondary: [
    'bg-white text-slate-700 border border-slate-300 shadow-sm',
    'hover:bg-slate-50 hover:border-slate-400',
    'active:bg-slate-100',
    'disabled:opacity-50',
    'dark:bg-slate-800 dark:text-slate-300 dark:border-slate-600',
    'dark:hover:bg-slate-700 dark:hover:border-slate-500',
  ].join(' '),
  ghost: [
    'text-slate-600 hover:bg-slate-100 active:bg-slate-200 disabled:opacity-50',
    'dark:text-slate-400 dark:hover:bg-slate-800',
  ].join(' '),
};

export function Button({
  variant = 'primary',
  loading = false,
  children,
  className,
  disabled,
  ...rest
}: Props) {
  return (
    <button
      disabled={disabled || loading}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-150',
        'focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1 dark:focus:ring-offset-slate-900',
        'cursor-pointer disabled:cursor-not-allowed',
        VARIANTS[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {loading && (
        <svg
          className="h-4 w-4 animate-spin"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
