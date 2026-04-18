export type Tab = 'entry' | 'exit' | 'update-brackets';

interface TabConfig {
  id: Tab;
  label: string;
  badge: string;
  method: string;
  path: string;
}

const TABS: TabConfig[] = [
  {
    id: 'entry',
    label: 'Entry Signal',
    badge: 'OPEN',
    method: 'POST',
    path: '/webhook/entry',
  },
  {
    id: 'exit',
    label: 'Exit Signal',
    badge: 'CLOSE',
    method: 'POST',
    path: '/webhook/exit',
  },
  {
    id: 'update-brackets',
    label: 'Update Brackets',
    badge: 'SL/TP',
    method: 'POST',
    path: '/webhook/update-brackets',
  },
];

const BADGE_COLORS: Record<Tab, string> = {
  entry: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
  exit: 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400',
  'update-brackets': 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400',
};

interface Props {
  active: Tab;
  onChange: (tab: Tab) => void;
}

export function TabNav({ active, onChange }: Props) {
  return (
    <nav
      className="flex gap-1 border-b border-slate-200 bg-white px-4 dark:border-slate-700/60 dark:bg-slate-900"
      aria-label="Signal type"
    >
      {TABS.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={[
              'group flex flex-col items-start gap-1 border-b-2 px-4 py-3 text-left transition-all duration-150',
              'focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-400',
              isActive
                ? 'border-indigo-600 dark:border-indigo-400'
                : 'border-transparent hover:border-slate-300 dark:hover:border-slate-600',
            ].join(' ')}
          >
            <div className="flex items-center gap-2">
              <span
                className={[
                  'text-sm font-semibold leading-none transition-colors',
                  isActive
                    ? 'text-indigo-700 dark:text-indigo-300'
                    : 'text-slate-500 group-hover:text-slate-800 dark:text-slate-400 dark:group-hover:text-slate-200',
                ].join(' ')}
              >
                {tab.label}
              </span>
              <span
                className={[
                  'rounded px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none',
                  BADGE_COLORS[tab.id],
                ].join(' ')}
              >
                {tab.badge}
              </span>
            </div>
            <span className="font-mono text-[10px] text-slate-400 opacity-70 dark:text-slate-500">
              {tab.method} {tab.path}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
