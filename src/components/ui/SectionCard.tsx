import type { ReactNode } from 'react';

interface Props {
  title: string;
  children: ReactNode;
  collapsible?: boolean;
  enabled?: boolean;
  onToggle?: (enabled: boolean) => void;
}

export function SectionCard({ title, children, collapsible = false, enabled, onToggle }: Props) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/80 dark:border-slate-700/60 dark:bg-slate-800/50">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-700/60">
        <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300">{title}</h3>
        {collapsible && onToggle !== undefined && (
          <div className="flex items-center gap-2.5">
            <span className="text-xs text-slate-400 dark:text-slate-500">
              {enabled ? 'Enabled' : 'Disabled'}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={enabled}
              onClick={() => onToggle(!enabled)}
              className={[
                'relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200',
                'focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1 dark:focus:ring-offset-slate-800',
                enabled
                  ? 'bg-indigo-600 dark:bg-indigo-500'
                  : 'bg-slate-300 dark:bg-slate-600',
              ].join(' ')}
            >
              <span
                className={[
                  'pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow transition-transform duration-200',
                  enabled ? 'translate-x-4' : 'translate-x-0',
                ].join(' ')}
              />
            </button>
          </div>
        )}
      </div>
      {(!collapsible || enabled) && (
        <div className="p-4">{children}</div>
      )}
    </div>
  );
}
