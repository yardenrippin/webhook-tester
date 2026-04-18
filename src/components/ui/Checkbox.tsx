import type { InputHTMLAttributes } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
}

export function Checkbox({ label, description, id, ...rest }: Props) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <label
      htmlFor={inputId}
      className="flex cursor-pointer items-start gap-3 rounded-lg p-2 transition hover:bg-slate-50 dark:hover:bg-slate-700/40"
    >
      <input
        type="checkbox"
        id={inputId}
        className="mt-0.5 h-4 w-4 cursor-pointer rounded border-slate-300 accent-indigo-600 dark:border-slate-600"
        {...rest}
      />
      <span className="flex flex-col">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
        {description && (
          <span className="text-xs text-slate-500 dark:text-slate-500">{description}</span>
        )}
      </span>
    </label>
  );
}
