import { useState } from 'react';
import type { BracketDto, Action, BracketOrderType } from '../../types/webhook.types';
import { SectionCard } from '../ui/SectionCard';
import { Input } from '../ui/Input';
import { Checkbox } from '../ui/Checkbox';

interface Props {
  title: string;
  /** Action is auto-derived from the entry side — not user-selectable. */
  derivedAction: Action;
  /** Order type is auto-derived (Limit for TP, Stop for SL) — not user-selectable. */
  derivedOrderType: BracketOrderType;
  value: BracketDto | undefined;
  onChange: (value: BracketDto | undefined) => void;
}

export function BracketSection({ title, derivedAction, derivedOrderType, value, onChange }: Props) {
  const [enabled, setEnabled] = useState(false);

  const handleToggle = (next: boolean) => {
    setEnabled(next);
    onChange(
      next ? { action: derivedAction, orderType: derivedOrderType } : undefined,
    );
  };

  const patch = (partial: Partial<BracketDto>) => {
    const base: BracketDto = value ?? { action: derivedAction, orderType: derivedOrderType };
    onChange({ ...base, ...partial, action: derivedAction, orderType: derivedOrderType });
  };

  return (
    <SectionCard title={title} collapsible enabled={enabled} onToggle={handleToggle}>
      {enabled && value && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Derived fields shown as read-only badges */}
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Action</span>
            <span className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {derivedAction}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Order Type</span>
            <span className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {derivedOrderType}
            </span>
          </div>

          {derivedOrderType === 'Limit' && (
            <Input
              label="Price"
              type="number"
              step="any"
              placeholder="0.00"
              value={value.price ?? ''}
              onChange={(e) => patch({ price: e.target.value ? Number(e.target.value) : undefined })}
            />
          )}
          {derivedOrderType === 'Stop' && (
            <Input
              label="Stop Price"
              type="number"
              step="any"
              placeholder="0.00"
              value={value.stopPrice ?? ''}
              onChange={(e) =>
                patch({ stopPrice: e.target.value ? Number(e.target.value) : undefined })
              }
            />
          )}
          <div className="sm:col-span-2">
            <Checkbox
              label="Use Offset"
              description="Price is expressed as an offset from current price"
              checked={value.isOffset ?? false}
              onChange={(e) => patch({ isOffset: e.target.checked })}
            />
          </div>
          {value.isOffset && (
            <Input
              label="Offset"
              type="number"
              step="1"
              min="1"
              placeholder="1"
              value={value.offset ?? ''}
              onChange={(e) =>
                patch({ offset: e.target.value ? Number(e.target.value) : undefined })
              }
            />
          )}
        </div>
      )}
    </SectionCard>
  );
}
