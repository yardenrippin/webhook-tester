import { useState } from 'react';
import type { Config } from '../../hooks/useConfig';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

interface Props {
  config: Config;
  onSave: (config: Config) => void;
}

export function ConfigPanel({ config, onSave }: Props) {
  const [draft, setDraft] = useState<Config>(config);

  return (
    <div className="animate-[slideDown_0.2s_ease] border-b border-slate-200 bg-gradient-to-r from-slate-50 to-indigo-50/40 px-6 py-5 dark:border-slate-700/60 dark:from-slate-800/80 dark:to-indigo-950/40">
      <div className="mx-auto max-w-4xl">
        <div className="mb-4 flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-indigo-500" />
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Server Configuration
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <Input
              label="Base URL"
              type="url"
              placeholder="http://localhost:3000"
              value={draft.baseUrl}
              onChange={(e) => setDraft((d) => ({ ...d, baseUrl: e.target.value }))}
            />
          </div>
          <div className="flex-1">
            <Input
              label="Webhook Secret"
              type="password"
              placeholder="your-secret-here"
              value={draft.secret}
              onChange={(e) => setDraft((d) => ({ ...d, secret: e.target.value }))}
            />
          </div>
          <Button
            type="button"
            variant="secondary"
            onClick={() => onSave(draft)}
            className="shrink-0"
          >
            Save &amp; Close
          </Button>
        </div>
        <p className="mt-3 text-xs text-slate-400 dark:text-slate-600">
          Settings are persisted in your browser&apos;s localStorage.
        </p>
      </div>
    </div>
  );
}
