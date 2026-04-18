import { useState } from 'react';
import type { EntryPayload, OrderType, BracketDto } from '../../types/webhook.types';
import type { SharedFields } from '../../App';
import { sendEntry } from '../../services/webhook.service';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { BracketSection } from './BracketSection';

interface Props {
  baseUrl: string;
  secret: string;
  shared: SharedFields;
  onSharedChange: (partial: Partial<SharedFields>) => void;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}

interface LocalState {
  orderType: OrderType;
  quantity: string;
  price: string;
}

const LOCAL_INITIAL: LocalState = {
  orderType: 'Market',
  quantity: '1',
  price: '',
};

export function EntryForm({ baseUrl, secret, shared, onSharedChange, onSuccess, onError }: Props) {
  const [local, setLocal] = useState<LocalState>(LOCAL_INITIAL);
  const [bracket1, setBracket1] = useState<BracketDto | undefined>(undefined);
  const [bracket2, setBracket2] = useState<BracketDto | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});

  const patchLocal = (partial: Partial<LocalState>) => setLocal((s) => ({ ...s, ...partial }));

  // Brackets always use the opposite action to close the position
  const bracketAction = shared.action === 'Buy' ? 'Sell' : 'Buy';

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!shared.tradeId.trim()) next.tradeId = 'Required';
    if (!shared.symbol.trim()) next.symbol = 'Required';
    if (local.orderType === 'Limit' && !local.price) next.price = 'Required for Limit orders';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload: EntryPayload = {
      secret,
      tradeId: shared.tradeId.trim(),
      symbol: shared.symbol.trim().toUpperCase(),
      action: shared.action,
      quantity: local.quantity ? Number(local.quantity) : undefined,
      orderType: local.orderType,
      price: local.price ? Number(local.price) : undefined,
      source: shared.source,
      ...(bracket1 && { bracket1 }),
      ...(bracket2 && { bracket2 }),
    };

    try {
      setLoading(true);
      await sendEntry(baseUrl, payload);
      onSuccess('Entry signal sent successfully');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      {/* Shared + entry-specific fields */}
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
          label="Action"
          required
          value={shared.action}
          onChange={(e) => onSharedChange({ action: e.target.value as SharedFields['action'] })}
          options={[
            { value: 'Buy', label: 'Buy' },
            { value: 'Sell', label: 'Sell' },
          ]}
        />
        <Select
          label="Order Type"
          value={local.orderType}
          onChange={(e) => patchLocal({ orderType: e.target.value as OrderType })}
          options={[
            { value: 'Market', label: 'Market' },
            { value: 'Limit', label: 'Limit' },
          ]}
        />
        <Input
          label="Quantity"
          type="number"
          min="1"
          step="1"
          placeholder="1"
          value={local.quantity}
          onChange={(e) => patchLocal({ quantity: e.target.value })}
        />
        {local.orderType === 'Limit' && (
          <Input
            label="Price"
            type="number"
            step="any"
            required
            placeholder="0.00"
            value={local.price}
            onChange={(e) => patchLocal({ price: e.target.value })}
            error={errors.price}
          />
        )}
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

      {/* Brackets — action and orderType are auto-derived */}
      <BracketSection
        title="Bracket 1 — Take Profit"
        derivedAction={bracketAction}
        derivedOrderType="Limit"
        value={bracket1}
        onChange={setBracket1}
      />
      <BracketSection
        title="Bracket 2 — Stop Loss"
        derivedAction={bracketAction}
        derivedOrderType="Stop"
        value={bracket2}
        onChange={setBracket2}
      />

      <div className="flex justify-end border-t border-slate-100 pt-2 dark:border-slate-800">
        <Button type="submit" loading={loading} className="px-8">
          Send Entry Signal
        </Button>
      </div>
    </form>
  );
}
