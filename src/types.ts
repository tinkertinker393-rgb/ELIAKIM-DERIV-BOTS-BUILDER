
export enum MarketType {
  SYNTHETIC = "synthetic_index",
  FOREX = "forex",
  COMMODITIES = "commodities",
  INDICES = "stock_indices"
}

export enum TradeType {
  DIGITS = "digits",
  UP_DOWN = "updown",
  OVER_UNDER = "overunder",
  EVEN_ODD = "evenodd"
}

export interface BotParameters {
  market: string;
  submarket: string;
  symbol: string;
  tradeType: string;
  contractType: string;
  stake: number;
  duration: number;
  durationUnit: 't' | 's' | 'm' | 'h' | 'd';
  prediction?: number;
}

export interface GeneratedBot {
  name: string;
  strategy: string;
  xml: string;
  description: string;
}
