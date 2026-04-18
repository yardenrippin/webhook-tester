import type { InputHTMLAttributes } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

export function Input({ label, hint, error, id, className, ...rest }: Props) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
        {rest.required && <span className="ml-0.5 text-rose-500">*</span>}
      </label>
      <input
        id={inputId}
        className={[
          'rounded-lg border px-3 py-2.5 text-sm text-slate-900 outline-none transition',
          'placeholder:text-slate-400 dark:placeholder:text-slate-600',
          'dark:bg-slate-800 dark:text-slate-100',
          error
            ? 'border-rose-400 bg-rose-50/50 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 dark:border-rose-700 dark:bg-rose-950/30 dark:focus:ring-rose-900'
            : 'border-slate-300 bg-white hover:border-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-600 dark:bg-slate-800 dark:hover:border-slate-500 dark:focus:border-indigo-500 dark:focus:ring-indigo-950',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      />
      {hint && !error && (
        <p className="text-xs text-slate-500 dark:text-slate-500">{hint}</p>
      )}
      {error && <p className="text-xs font-medium text-rose-500 dark:text-rose-400">{error}</p>}
    </div>
  );
}
