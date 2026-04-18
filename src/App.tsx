import { useState } from 'react';
import { useConfig } from './hooks/useConfig';
import { useToast } from './hooks/useToast';
import { useTheme } from './hooks/useTheme';
import { Header } from './components/layout/Header';
import { TabNav } from './components/layout/TabNav';
import type { Tab } from './components/layout/TabNav';
import { ConfigPanel } from './components/config/ConfigPanel';
import { EntryForm } from './components/forms/EntryForm';
import { ExitForm } from './components/forms/ExitForm';
import { UpdateBracketsForm } from './components/forms/UpdateBracketsForm';
import { ToastContainer } from './components/ui/Toast';
import type { Action, SignalSource } from './types/webhook.types';

/**
 * Shared fields that persist across all three tabs.
 * Changing Trade ID on the Entry tab keeps the value when you switch to Exit.
 */
export interface SharedFields {
  tradeId: string;
  symbol: string;
  action: Action;
  source: SignalSource;
  takeProfit: string;
  stopLoss: string;
}

const SHARED_INITIAL: SharedFields = {
  tradeId: '',
  symbol: '',
  action: 'Buy',
  source: 'tradingview',
  takeProfit: '',
  stopLoss: '',
};

export function App() {
  const { config, saveConfig } = useConfig();
  const { toasts, showToast, dismiss } = useToast();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<Tab>('entry');
  const [configOpen, setConfigOpen] = useState(!config.secret);
  const [shared, setShared] = useState<SharedFields>(SHARED_INITIAL);

  const patchShared = (partial: Partial<SharedFields>) =>
    setShared((s) => ({ ...s, ...partial }));

  const baseProps = {
    baseUrl: config.baseUrl,
    secret: config.secret,
    shared,
    onSharedChange: patchShared,
    onSuccess: (msg: string) => showToast('success', msg),
    onError: (msg: string) => showToast('error', msg),
  };

  const TAB_TITLES: Record<Tab, { title: string; description: string }> = {
    entry: {
      title: 'Entry Signal',
      description: 'Trigger a new position — Buy or Sell with optional bracket orders.',
    },
    exit: {
      title: 'Exit Signal',
      description: 'Close an open position fully or partially.',
    },
    'update-brackets': {
      title: 'Update Brackets',
      description: 'Modify the Stop Loss or Take Profit on an existing position.',
    },
  };

  const { title, description } = TAB_TITLES[activeTab];

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 dark:bg-slate-950">
      <Header
        configOpen={configOpen}
        onToggleConfig={() => setConfigOpen((o) => !o)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {configOpen && (
        <ConfigPanel
          config={config}
          onSave={(next) => {
            saveConfig(next);
            setConfigOpen(false);
          }}
        />
      )}

      <TabNav active={activeTab} onChange={setActiveTab} />

      <main className="flex-1 px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-2xl">
          {/* Form heading */}
          <div className="mb-5">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{description}</p>
          </div>

          {/* Form card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700/60 dark:bg-slate-900">
            {activeTab === 'entry' && <EntryForm {...baseProps} />}
            {activeTab === 'exit' && <ExitForm {...baseProps} />}
            {activeTab === 'update-brackets' && <UpdateBracketsForm {...baseProps} />}
          </div>

          <p className="mt-4 text-center text-xs text-slate-400 dark:text-slate-600">
            Signals are sent to{' '}
            <span className="font-mono font-medium text-slate-500 dark:text-slate-500">
              {config.baseUrl}
            </span>
          </p>
        </div>
      </main>

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}

export default App;
