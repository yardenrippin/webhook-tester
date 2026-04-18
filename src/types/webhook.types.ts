export type Action = 'Buy' | 'Sell';
export type OrderType = 'Market' | 'Limit';
export type BracketOrderType = 'Limit' | 'Stop';
export type ExitReason = 'tp' | 'sl' | 'manual' | 'reverse';
export type SignalSource = 'tradingview' | 'tradovate_ws';

export interface BracketDto {
  action: Action;
  orderType: BracketOrderType;
  price?: number;
  stopPrice?: number;
  isOffset?: boolean;
  offset?: number;
}

export interface EntryPayload {
  secret: string;
  tradeId: string;
  symbol: string;
  action: Action;
  quantity?: number;
  orderType?: OrderType;
  price?: number;
  bracket1?: BracketDto;
  bracket2?: BracketDto;
  source?: SignalSource;
}

export interface ExitPayload {
  secret: string;
  tradeId: string;
  symbol: string;
  reason: ExitReason;
  quantity?: number;
  source?: SignalSource;
}

export interface UpdateBracketsPayload {
  secret: string;
  tradeId: string;
  symbol: string;
  stopLoss?: number;
  takeProfit?: number;
  source?: SignalSource;
}

export interface WebhookResponse {
  success: boolean;
  message?: string;
}
