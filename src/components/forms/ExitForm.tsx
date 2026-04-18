import { useState } from 'react';
import type { ExitPayload, ExitReason } from '../../types/webhook.types';
import type { SharedFields } from '../../App';
import { sendExit } from '../../services/webhook.service';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';

interface Props {
  baseUrl: string;
  secret: string;
  shared: SharedFields;
  onSharedChange: (partial: Partial<SharedFields>) => void;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}

interface LocalState {
  reason: ExitReason;
  quantity: string;
}

const LOCAL_INITIAL: LocalState = {
  reason: 'manual',
  quantity: '0',
};

export function ExitForm({ baseUrl, secret, shared, onSharedChange, onSuccess, onError }: Props) {
  const [local, setLocal] = useState<LocalState>(LOCAL_INITIAL);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});

  const patchLocal = (partial: Partial<LocalState>) => setLocal((s) => ({ ...s, ...partial }));

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!shared.tradeId.trim()) next.tradeId = 'Required';
    if (!shared.symbol.trim()) next.symbol = 'Required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload: ExitPayload = {
      secret,
      tradeId: shared.tradeId.trim(),
      symbol: shared.symbol.trim().toUpperCase(),
      reason: local.reason,
      quantity: local.quantity !== '' ? Number(local.quantity) : undefined,
      source: shared.source,
    };

    try {
      setLoading(true);
      await sendExit(baseUrl, payload);
      onSuccess('Exit signal sent successfully');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Trade ID"
          required
          placeholder="strategy.order.id"
          value={shared.tradeId}
          onChange={(e) => onSharedChange({ tradeId: e.target.value })}
          error={errors.tradeId}
        />
        <Input
          label="Symbol"
          required
          placeholder="MESZ4"
          value={shared.symbol}
          onChange={(e) => onSharedChange({ symbol: e.target.value })}
          error={errors.symbol}
        />
        <Select
          label="Reason"
          required
          value={local.reason}
          onChange={(e) => patchLocal({ reason: e.target.value as ExitReason })}
          options={[
            { value: 'manual', label: 'Manual' },
            { value: 'tp', label: 'Take Profit (TP)' },
            { value: 'sl', label: 'Stop Loss (SL)' },
            { value: 'reverse', label: 'Reverse' },
          ]}
        />
        <Input
          label="Quantity"
          type="number"
          min="0"
          step="1"
          hint="0 = full close, >0 = partial close"
          value={local.quantity}
          onChange={(e) => patchLocal({ quantity: e.target.value })}
        />
        <Select
          label="Source"
          value={shared.source}
          onChange={(e) => onSharedChange({ source: e.target.value as SharedFields['source'] })}
          options={[
            { value: 'tradingview', label: 'TradingView' },
            { value: 'tradovate_ws', label: 'Tradovate WS' },
          ]}
        />
      </div>

      <div className="flex justify-end border-t border-slate-100 pt-2 dark:border-slate-800">
        <Button type="submit" loading={loading} className="px-8">
          Send Exit Signal
        </Button>
      </div>
    </form>
  );
}
