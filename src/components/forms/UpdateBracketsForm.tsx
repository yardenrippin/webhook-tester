import { useState } from 'react';
import type { UpdateBracketsPayload } from '../../types/webhook.types';
import type { SharedFields } from '../../App';
import { sendUpdateBrackets } from '../../services/webhook.service';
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

export function UpdateBracketsForm({ baseUrl, secret, shared, onSharedChange, onSuccess, onError }: Props) {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!shared.tradeId.trim()) next.tradeId = 'Required';
    if (!shared.symbol.trim()) next.symbol = 'Required';
    if (!shared.stopLoss && !shared.takeProfit) {
      next.stopLoss = 'Provide at least one of Stop Loss or Take Profit';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload: UpdateBracketsPayload = {
      secret,
      tradeId: shared.tradeId.trim(),
      symbol: shared.symbol.trim().toUpperCase(),
      stopLoss: shared.stopLoss ? Number(shared.stopLoss) : undefined,
      takeProfit: shared.takeProfit ? Number(shared.takeProfit) : undefined,
      source: shared.source,
    };

    try {
      setLoading(true);
      await sendUpdateBrackets(baseUrl, payload);
      onSuccess('Update brackets signal sent successfully');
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
        <Input
          label="Stop Loss"
          type="number"
          step="any"
          placeholder="Leave blank to keep unchanged"
          value={shared.stopLoss}
          onChange={(e) => onSharedChange({ stopLoss: e.target.value })}
          error={errors.stopLoss}
        />
        <Input
          label="Take Profit"
          type="number"
          step="any"
          placeholder="Leave blank to keep unchanged"
          value={shared.takeProfit}
          onChange={(e) => onSharedChange({ takeProfit: e.target.value })}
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
          Send Update Signal
        </Button>
      </div>
    </form>
  );
}
